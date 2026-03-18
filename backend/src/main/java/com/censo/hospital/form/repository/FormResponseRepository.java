package com.censo.hospital.form.repository;

import com.censo.hospital.form.domain.Form;
import com.censo.hospital.form.domain.FormResponse;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface FormResponseRepository extends JpaRepository<FormResponse, Long> {

    List<FormResponse> findByFormAndDateBetween(Form form, LocalDate start, LocalDate end);
}

