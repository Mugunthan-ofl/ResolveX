package com.resolvex.server.repository;

import com.resolvex.server.model.Complaint;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ComplaintRepository extends JpaRepository<Complaint, Long> {
    List<Complaint> findByCreatedByOrderByCreatedAtDesc(String createdBy);
    List<Complaint> findByDepartmentOrderByCreatedAtDesc(String department);
    List<Complaint> findAllByOrderByCreatedAtDesc();
}
