package com.censo.hospital.form.service;

import com.censo.hospital.form.domain.Form;
import com.censo.hospital.form.domain.FormResponse;
import com.censo.hospital.form.domain.FormResponseAnswer;
import com.censo.hospital.form.domain.Question;
import com.censo.hospital.form.dto.FormDtos;
import com.censo.hospital.form.repository.FormRepository;
import com.censo.hospital.form.repository.FormResponseRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class FormResponseService {

    private final FormRepository formRepository;
    private final FormResponseRepository responseRepository;

    public FormResponseService(FormRepository formRepository, FormResponseRepository responseRepository) {
        this.formRepository = formRepository;
        this.responseRepository = responseRepository;
    }

    @Transactional
    public FormResponse create(FormDtos.FormResponseCreateRequest request) {
        Form form = formRepository.findById(request.formId()).orElseThrow();

        FormResponse response = new FormResponse();
        response.setForm(form);
        response.setDate(request.date() != null ? request.date() : LocalDate.now());
        response.setPatientsCount(request.patientsCount());

        Map<Long, Question> questionById = form.getQuestions()
            .stream()
            .collect(Collectors.toMap(Question::getId, q -> q));

        if (request.answers() != null) {
            for (FormDtos.AnswerRequest a : request.answers()) {
                Question question = questionById.get(a.questionId());
                if (question == null) {
                    continue;
                }
                FormResponseAnswer answer = new FormResponseAnswer();
                answer.setQuestion(question);
                answer.setAnswerText(a.answerText());
                response.addAnswer(answer);
            }
        }

        return responseRepository.save(response);
    }

    public List<FormDtos.DailyPatientsPoint> getDailyPatients(Long formId, LocalDate start, LocalDate end) {
        Form form = formRepository.findById(formId).orElseThrow();
        LocalDate from = start != null ? start : LocalDate.now().minusDays(30);
        LocalDate to = end != null ? end : LocalDate.now();

        List<FormResponse> responses = responseRepository.findByFormAndDateBetween(form, from, to);

        return responses.stream()
            .collect(Collectors.groupingBy(FormResponse::getDate,
                Collectors.summingInt(FormResponse::getPatientsCount)))
            .entrySet()
            .stream()
            .map(e -> new FormDtos.DailyPatientsPoint(e.getKey(), e.getValue()))
            .sorted((a, b) -> a.date().compareTo(b.date()))
            .toList();
    }
}

