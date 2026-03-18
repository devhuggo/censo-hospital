package com.censo.hospital.form.domain;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "form_responses")
@Getter
@Setter
@NoArgsConstructor
public class FormResponse {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "form_id", nullable = false)
    private Form form;

    @Column(nullable = false)
    private LocalDate date;

    @Column(nullable = false)
    private Integer patientsCount;

    @OneToMany(mappedBy = "response", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER)
    private List<FormResponseAnswer> answers = new ArrayList<>();

    public void addAnswer(FormResponseAnswer answer) {
        answer.setResponse(this);
        answers.add(answer);
    }
}

