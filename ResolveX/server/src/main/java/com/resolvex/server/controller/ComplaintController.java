package com.resolvex.server.controller;

import com.resolvex.server.model.Comment;
import com.resolvex.server.model.Complaint;
import com.resolvex.server.model.User;
import com.resolvex.server.repository.CommentRepository;
import com.resolvex.server.repository.ComplaintRepository;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.Map;

@RestController
@RequestMapping("/api/complaints")
public class ComplaintController {

    private final ComplaintRepository complaintRepository;
    private final CommentRepository commentRepository;

    public ComplaintController(ComplaintRepository complaintRepository, CommentRepository commentRepository) {
        this.complaintRepository = complaintRepository;
        this.commentRepository = commentRepository;
    }

    private User getUser(HttpServletRequest request) {
        return (User) request.getAttribute("user");
    }

    @GetMapping
    public ResponseEntity<?> getAllComplaints(HttpServletRequest request) {
        if (!"Admin".equalsIgnoreCase(getUser(request).getRole())) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }
        return ResponseEntity.ok(complaintRepository.findAllByOrderByCreatedAtDesc());
    }

    @PostMapping
    public ResponseEntity<?> createComplaint(@RequestBody Complaint complaint, HttpServletRequest request) {
        User user = getUser(request);
        complaint.setCreatedBy(user.getId());
        complaint.setCreatorName(user.getName());
        complaint.setCreatorRole(user.getRole());
        complaint.setCreatedAt(LocalDateTime.now());
        if (complaint.getPriority() == null) complaint.setPriority("Low");
        if (complaint.getStatus() == null) complaint.setStatus("Pending");
        if (complaint.getDepartment() == null) complaint.setDepartment("General");
        return ResponseEntity.status(HttpStatus.CREATED).body(complaintRepository.save(complaint));
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateComplaint(@PathVariable Long id, @RequestBody Map<String, Object> updates, HttpServletRequest request) {
        User user = getUser(request);
        if (!("Admin".equalsIgnoreCase(user.getRole()) || "Staff".equalsIgnoreCase(user.getRole()))) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }
        return complaintRepository.findById(id).map(complaint -> {
            if (updates.containsKey("status")) complaint.setStatus((String) updates.get("status"));
            if (updates.containsKey("department")) complaint.setDepartment((String) updates.get("department"));
            if (updates.containsKey("priority")) complaint.setPriority((String) updates.get("priority"));
            return ResponseEntity.ok(complaintRepository.save(complaint));
        }).orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<?> getUserComplaints(@PathVariable String userId) {
        return ResponseEntity.ok(complaintRepository.findByCreatedByOrderByCreatedAtDesc(userId));
    }

    @GetMapping("/department/{department}")
    public ResponseEntity<?> getDepartmentComplaints(@PathVariable String department) {
        return ResponseEntity.ok(complaintRepository.findByDepartmentOrderByCreatedAtDesc(department));
    }

    @PostMapping("/{id}/comment")
    public ResponseEntity<?> addComment(@PathVariable Long id, @RequestBody Map<String, String> body, HttpServletRequest request) {
        User user = getUser(request);
        return complaintRepository.findById(id).map(complaint -> {
            Comment comment = new Comment();
            comment.setComplaint(complaint);
            comment.setUser(user.getName());
            comment.setText(body.get("text"));
            comment.setCreatedAt(LocalDateTime.now());
            commentRepository.save(comment);
            return ResponseEntity.ok(complaintRepository.findById(id).orElse(complaint));
        }).orElse(ResponseEntity.notFound().build());
    }
}
