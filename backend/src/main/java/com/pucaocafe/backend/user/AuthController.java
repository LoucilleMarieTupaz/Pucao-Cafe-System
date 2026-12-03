package com.pucaocafe.backend.user;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class AuthController {

    private final UserRepository userRepository;
    private final NotificationRepository notificationRepository;

    public AuthController(UserRepository userRepository, NotificationRepository notificationRepository) {
        this.userRepository = userRepository;
        this.notificationRepository = notificationRepository;
    }

    @PostMapping("/auth/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> body) {
        String email = body.getOrDefault("email", "").trim();
        String password = body.getOrDefault("password", "");

        var userOpt = userRepository.findByEmailIgnoreCase(email);
        if (userOpt.isEmpty() || !userOpt.get().getPasswordHash().equals(password)) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("error", "Incorrect email or password"));
        }
        AppUser user = userOpt.get();
        if (!Boolean.TRUE.equals(user.getIsActive())) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body(Map.of("error", "This account has been deactivated"));
        }
        return ResponseEntity.ok(user);
    }

    @PostMapping("/auth/register")
    public ResponseEntity<?> register(@RequestBody Map<String, String> body) {
        String email = body.getOrDefault("email", "").trim();
        if (userRepository.findByEmailIgnoreCase(email).isPresent()) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("error", "Email is already registered"));
        }
        AppUser user = new AppUser();
        user.setFullName(body.getOrDefault("fullName", "Customer"));
        user.setEmail(email);
        user.setContactNumber(body.getOrDefault("contactNumber", ""));
        user.setPasswordHash(body.getOrDefault("password", ""));
        user.setRole("customer");
        user.setIsActive(true);
        return ResponseEntity.ok(userRepository.save(user));
    }

    @GetMapping("/users/staff")
    public List<AppUser> getStaffAccounts() {
        return userRepository.findByRoleInOrderByCreatedAtDesc(List.of("staff", "admin"));
    }

    @PostMapping("/users/staff")
    public ResponseEntity<?> createStaff(@RequestBody Map<String, String> body) {
        String email = body.getOrDefault("email", "").trim();
        if (userRepository.findByEmailIgnoreCase(email).isPresent()) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("error", "Email is already registered"));
        }
        AppUser staff = new AppUser();
        staff.setFullName(body.getOrDefault("fullName", "Staff Member"));
        staff.setEmail(email);
        staff.setContactNumber(body.getOrDefault("contactNumber", ""));
        staff.setPasswordHash(body.getOrDefault("password", ""));
        staff.setRole(body.getOrDefault("role", "staff"));
        staff.setIsActive(true);
        return ResponseEntity.ok(userRepository.save(staff));
    }

    @PutMapping("/users/{id}")
    public ResponseEntity<AppUser> updateUser(@PathVariable Long id, @RequestBody Map<String, Object> body) {
        return userRepository.findById(id)
                .map(existing -> {
                    if (body.containsKey("fullName")) existing.setFullName(String.valueOf(body.get("fullName")));
                    if (body.containsKey("contactNumber")) existing.setContactNumber(String.valueOf(body.get("contactNumber")));
                    if (body.containsKey("savedAddress")) existing.setSavedAddress(String.valueOf(body.get("savedAddress")));
                    if (body.containsKey("isActive")) existing.setIsActive(Boolean.valueOf(String.valueOf(body.get("isActive"))));
                    return ResponseEntity.ok(userRepository.save(existing));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/notifications/{userId}")
    public List<AppNotification> getNotifications(@PathVariable Long userId) {
        return notificationRepository.findByUserIDOrderByCreatedAtDesc(userId);
    }

    @PatchMapping("/notifications/{id}/read")
    public ResponseEntity<AppNotification> markNotificationRead(@PathVariable Long id) {
        return notificationRepository.findById(id)
                .map(n -> {
                    n.setIsRead(true);
                    return ResponseEntity.ok(notificationRepository.save(n));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @PatchMapping("/notifications/user/{userId}/read-all")
    public ResponseEntity<Void> markAllNotificationsRead(@PathVariable Long userId) {
        List<AppNotification> list = notificationRepository.findByUserIDOrderByCreatedAtDesc(userId);
        for (AppNotification n : list) {
            if (!Boolean.TRUE.equals(n.getIsRead())) {
                n.setIsRead(true);
            }
        }
        notificationRepository.saveAll(list);
        return ResponseEntity.noContent().build();
    }
}
