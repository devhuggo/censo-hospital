package com.censo.hospital.form.service;

import com.censo.hospital.form.domain.Form;
import com.censo.hospital.form.domain.Question;
import com.censo.hospital.form.dto.FormDtos;
import com.censo.hospital.form.repository.FormRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class FormService {

    private final FormRepository formRepository;

    public FormService(FormRepository formRepository) {
        this.formRepository = formRepository;
    }

    @Transactional
    public Form create(FormDtos.FormCreateRequest request) {
        Form form = new Form();
        form.setTitle(request.title());
        form.setWardName(request.wardName());

        if (request.questions() != null) {
            for (FormDtos.QuestionRequest q : request.questions()) {
                Question question = new Question();
                question.setText(q.text());
                form.addQuestion(question);
            }
        }

        return formRepository.save(form);
    }

    public List<Form> findAll() {
        return formRepository.findAll();
    }

    public Form findById(Long id) {
        return formRepository.findById(id).orElseThrow();
    }

    @Transactional
    public Form update(Long id, FormDtos.FormCreateRequest request) {
        Form form = findById(id);
        form.setTitle(request.title());
        form.setWardName(request.wardName());

        form.getQuestions().clear();
        if (request.questions() != null) {
            for (FormDtos.QuestionRequest q : request.questions()) {
                Question question = new Question();
                question.setText(q.text());
                form.addQuestion(question);
            }
        }

        return form;
    }
}

