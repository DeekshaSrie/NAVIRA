package com.novacart.support.controller;

import com.novacart.support.entity.SupportMessage;
import com.novacart.support.entity.SupportReply;
import com.novacart.support.repository.SupportMessageRepository;
import com.novacart.support.repository.SupportReplyRepository;

import com.novacart.auth.controller.AuthController;
import com.novacart.auth.repository.StoreUserRepository;

import jakarta.servlet.http.HttpSession;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.data.domain.Sort;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/support")
public class SupportController {

    private final SupportMessageRepository repository;
    private final SupportReplyRepository replyRepository;
    private final StoreUserRepository users;

    public SupportController(
            SupportMessageRepository repository,
            SupportReplyRepository replyRepository,
            StoreUserRepository users) {

        this.repository = repository;
        this.replyRepository = replyRepository;
        this.users = users;
    }

    public record SupportRequest(
        @NotBlank @Size(max = 120) String name,
        @NotBlank @Email @Size(max = 180) String email,
        @NotBlank @Size(max = 160) String subject,
        @NotBlank @Size(max = 4000) String message
    ) {}

    public record ReplyRequest(
        @NotBlank @Size(max = 4000) String message
    ) {}

    public record StatusRequest(
        @NotBlank String status
    ) {}

    // USER: Submit a support request
    @PostMapping
    public ResponseEntity<?> submit(
            @Valid @RequestBody SupportRequest request) {

        SupportMessage ticket = new SupportMessage();

        ticket.setName(request.name().trim());
        ticket.setEmail(request.email().trim());
        ticket.setSubject(request.subject().trim());
        ticket.setMessage(request.message().trim());

        SupportMessage saved = repository.save(ticket);

        return ResponseEntity.status(HttpStatus.CREATED).body(
            Map.of(
                "id", saved.getId(),
                "status", saved.getStatus(),
                "message", "Your support request has been received."
            )
        );
    }

    // USER: Get only their own support requests
    @GetMapping("/my")
    public List<SupportMessage> getMySupportRequests(
            HttpSession session) {

        var currentUser =
            AuthController.currentUser(session, users);

        return repository.findByEmailIgnoreCaseOrderByCreatedAtDesc(
            currentUser.getEmail()
        );
    }

    // ADMIN: Get all support requests
    @GetMapping("/admin/all")
    public List<SupportMessage> getAllSupportRequests(
            HttpSession session) {

        var currentUser =
            AuthController.currentUser(session, users);

        checkAdmin(currentUser.getRole());

        return repository.findAll(
            Sort.by(Sort.Direction.DESC, "createdAt")
        );
    }

    // USER AND ADMIN: Get complete conversation
    @GetMapping("/{id}/replies")
    public List<SupportReply> getReplies(
            @PathVariable Long id,
            HttpSession session) {

        var currentUser =
            AuthController.currentUser(session, users);

        SupportMessage ticket = getTicket(id);

        checkTicketAccess(
            ticket,
            currentUser.getEmail(),
            currentUser.getRole()
        );

        return replyRepository
            .findBySupportMessageIdOrderByCreatedAtAsc(id);
    }

    // USER AND ADMIN: Send a reply
    @PostMapping("/{id}/replies")
    public ResponseEntity<?> sendReply(
            @PathVariable Long id,
            @Valid @RequestBody ReplyRequest request,
            HttpSession session) {

        var currentUser =
            AuthController.currentUser(session, users);

        SupportMessage ticket = getTicket(id);

        checkTicketAccess(
            ticket,
            currentUser.getEmail(),
            currentUser.getRole()
        );

        SupportReply reply = new SupportReply();

        reply.setSupportMessageId(id);
        reply.setSenderEmail(currentUser.getEmail());
        reply.setSenderRole(currentUser.getRole());
        reply.setMessage(request.message().trim());

        SupportReply saved = replyRepository.save(reply);

        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    // ADMIN: Update support request status
    @PatchMapping("/admin/{id}/status")
    public ResponseEntity<?> updateStatus(
            @PathVariable Long id,
            @Valid @RequestBody StatusRequest request,
            HttpSession session) {

        var currentUser =
            AuthController.currentUser(session, users);

        checkAdmin(currentUser.getRole());

        SupportMessage ticket = getTicket(id);

        String status = request.status().trim().toUpperCase();

        if (!List.of("NEW", "IN_PROGRESS", "RESOLVED")
                .contains(status)) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Invalid support status"
            );
        }

        ticket.setStatus(status);

        SupportMessage saved = repository.save(ticket);

        return ResponseEntity.ok(saved);
    }

    // Find support request
    private SupportMessage getTicket(Long id) {

        return repository.findById(id)
            .orElseThrow(() ->
                new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Support request not found"
                )
            );
    }

    // Admin access check
    private void checkAdmin(String role) {

        if (!"ADMIN".equals(role)) {
            throw new ResponseStatusException(
                HttpStatus.FORBIDDEN,
                "Administrator access required"
            );
        }
    }

    // Verify that the user owns the support request
    private void checkTicketAccess(
            SupportMessage ticket,
            String email,
            String role) {

        if ("ADMIN".equals(role)) {
            return;
        }

        if (!"USER".equals(role)
                || !ticket.getEmail().equalsIgnoreCase(email)) {

            throw new ResponseStatusException(
                HttpStatus.FORBIDDEN,
                "You cannot access this support conversation"
            );
        }
    }
}