package com.censo.hospital.form.repository;

import com.censo.hospital.form.domain.Form;
import org.springframework.data.jpa.repository.JpaRepository;

public interface FormRepository extends JpaRepository<Form, Long> {
}

