package com.censo.hospital.form.api;

import com.censo.hospital.form.domain.Form;
import com.censo.hospital.form.dto.FormDtos;
import com.censo.hospital.form.service.FormResponseService;
import com.censo.hospital.form.service.FormService;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/forms")
@CrossOrigin(origins = "*")
public class FormController {

    private final FormService formService;
    private final FormResponseService responseService;

    public FormController(FormService formService, FormResponseService responseService) {
        this.formService = formService;
        this.responseService = responseService;
    }

    @PostMapping
    public FormDtos.FormDetailResponse create(@RequestBody FormDtos.FormCreateRequest request) {
        Form form = formService.create(request);
        return toDetail(form);
    }

    @PutMapping("{id}")
    public FormDtos.FormDetailResponse update(@PathVariable Long id, @RequestBody FormDtos.FormCreateRequest request) {
        Form form = formService.update(id, request);
        return toDetail(form);
    }

    @GetMapping
    public List<FormDtos.FormSummaryResponse> list() {
        return formService.findAll()
            .stream()
            .map(f -> new FormDtos.FormSummaryResponse(f.getId(), f.getTitle(), f.getWardName()))
            .toList();
    }

    @GetMapping("{id}")
    public FormDtos.FormDetailResponse get(@PathVariable Long id) {
        return toDetail(formService.findById(id));
    }

    @PostMapping("/responses")
    public void createResponse(@RequestBody FormDtos.FormResponseCreateRequest request) {
        responseService.create(request);
    }

    @GetMapping("{id}/dashboard/daily-patients")
    public List<FormDtos.DailyPatientsPoint> dailyPatients(
        @PathVariable Long id,
        @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate start,
        @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate end
    ) {
        return responseService.getDailyPatients(id, start, end);
    }

    private FormDtos.FormDetailResponse toDetail(Form f) {
        return new FormDtos.FormDetailResponse(
            f.getId(),
            f.getTitle(),
            f.getWardName(),
            f.getQuestions()
                .stream()
                .map(q -> new FormDtos.QuestionResponse(q.getId(), q.getText()))
                .toList()
        );
    }
}

