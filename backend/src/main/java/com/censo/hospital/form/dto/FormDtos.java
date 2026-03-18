package com.censo.hospital.form.dto;

import java.time.LocalDate;
import java.util.List;

public class FormDtos {

    public record QuestionRequest(String text) {}

    public record FormCreateRequest(
        String title,
        String wardName,
        List<QuestionRequest> questions
    ) {}

    public record QuestionResponse(
        Long id,
        String text
    ) {}

    public record FormSummaryResponse(
        Long id,
        String title,
        String wardName
    ) {}

    public record FormDetailResponse(
        Long id,
        String title,
        String wardName,
        List<QuestionResponse> questions
    ) {}

    public record AnswerRequest(
        Long questionId,
        String answerText
    ) {}

    public record FormResponseCreateRequest(
        Long formId,
        LocalDate date,
        Integer patientsCount,
        List<AnswerRequest> answers
    ) {}

    public record DailyPatientsPoint(
        LocalDate date,
        Integer totalPatients
    ) {}
}

