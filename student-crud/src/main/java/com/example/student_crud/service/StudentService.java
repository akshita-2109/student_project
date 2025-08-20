package com.example.student_crud.service;

import com.example.student_crud.model.Student;
import com.example.student_crud.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class StudentService {

    @Autowired
    private StudentRepository studentRepository;

    // CREATE / UPDATE
    public Student saveStudent(Student student) {
        return studentRepository.save(student);
    }

    // READ (All students)
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    // READ (Single student by ID)
    public Optional<Student> getStudentById(Long id) {
        return studentRepository.findById(id);
    }

    // DELETE
    public void deleteStudent(Long id) {
        studentRepository.deleteById(id);
    }
}
