package com.novacart.auth.controller;

import com.novacart.auth.entity.StoreUser;
import com.novacart.auth.repository.StoreUserRepository;

import jakarta.servlet.http.HttpSession;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.Map;
import java.security.MessageDigest;
import java.nio.charset.StandardCharsets;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final StoreUserRepository users;
    private final PasswordEncoder encoder;
    private final String adminRegistrationCode;

    public AuthController(
            StoreUserRepository users,
            PasswordEncoder encoder,
            @Value("${NAVIRA_ADMIN_REGISTRATION_CODE:}") String adminRegistrationCode) {

        this.users = users;
        this.encoder = encoder;
        this.adminRegistrationCode = adminRegistrationCode;
    }

    public record RegisterRequest(
            @NotBlank @Size(max = 120) String name,
            @Email @NotBlank String email,
            @NotBlank @Size(min = 8, max = 72) String password,
            String role,
            String adminRegistrationCode) {
    }

    public record LoginRequest(
            @Email @NotBlank String email,
            @NotBlank String password) {
    }

    public record ProfileRequest(
            @NotBlank @Size(max = 120) String name,
            String phone,
            String address) {
    }

    public record UserResponse(
            Long id,
            String name,
            String email,
            String role,
            String phone,
            String address) {

        static UserResponse from(StoreUser u) {
            return new UserResponse(
                    u.getId(),
                    u.getName(),
                    u.getEmail(),
                    u.getRole(),
                    u.getPhone(),
                    u.getAddress());
        }
    }

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public UserResponse register(
            @Valid @RequestBody RegisterRequest r,
            HttpSession session) {

        String email = r.email().trim().toLowerCase();

        if (users.existsByEmailIgnoreCase(email)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "An account with this email already exists");
        }

        String requestedRole = r.role() == null || r.role().isBlank()
                ? "USER"
                : r.role().trim().toUpperCase();

        if (!requestedRole.equals("USER") && !requestedRole.equals("ADMIN")) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Choose USER or ADMIN as the account role");
        }

        if (requestedRole.equals("ADMIN")) {

            String supplied = r.adminRegistrationCode() == null
                    ? ""
                    : r.adminRegistrationCode();

            boolean validCode = !adminRegistrationCode.isBlank()
                    && MessageDigest.isEqual(
                            adminRegistrationCode.getBytes(StandardCharsets.UTF_8),
                            supplied.getBytes(StandardCharsets.UTF_8));

            if (!validCode) {
                throw new ResponseStatusException(
                        HttpStatus.FORBIDDEN,
                        "A valid administrator registration code is required");
            }
        }

        StoreUser u = new StoreUser();
        u.setName(r.name().trim());
        u.setEmail(email);
        u.setPasswordHash(encoder.encode(r.password()));
        u.setRole(requestedRole);

        users.save(u);

        session.setAttribute("NOVACART_USER_ID", u.getId());

        return UserResponse.from(u);
    }

    @PostMapping("/login")
    public UserResponse login(
            @Valid @RequestBody LoginRequest r,
            HttpSession session) {

        StoreUser u = users.findByEmailIgnoreCase(r.email().trim())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED,
                        "Invalid email or password"));

        if (!encoder.matches(r.password(), u.getPasswordHash())) {
            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Invalid email or password");
        }

        session.setAttribute("NOVACART_USER_ID", u.getId());

        return UserResponse.from(u);
    }

    @GetMapping("/me")
    public UserResponse me(HttpSession s) {
        return UserResponse.from(current(s));
    }

    @PutMapping("/profile")
    public UserResponse profile(
            @Valid @RequestBody ProfileRequest r,
            HttpSession s) {

        StoreUser u = current(s);

        u.setName(r.name().trim());
        u.setPhone(r.phone());
        u.setAddress(r.address());

        return UserResponse.from(users.save(u));
    }

    @PostMapping("/logout")
    public Map<String, String> logout(HttpSession s) {
        s.invalidate();
        return Map.of("message", "Logged out");
    }

    public static StoreUser currentUser(
            HttpSession s,
            StoreUserRepository repo) {

        Object id = s.getAttribute("NOVACART_USER_ID");

        if (!(id instanceof Long)) {
            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Please log in");
        }

        return repo.findById((Long) id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED,
                        "Session expired"));
    }

    private StoreUser current(HttpSession s) {
        return currentUser(s, users);
    }
}