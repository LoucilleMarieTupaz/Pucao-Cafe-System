package com.pucaocafe.backend.Service;

import com.pucaocafe.backend.Entity.AppNotification;
import com.pucaocafe.backend.Entity.AppUser;
import com.pucaocafe.backend.Repository.NotificationRepository;
import com.pucaocafe.backend.Repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.concurrent.CompletableFuture;

@Service
public class NotificationService {

    private static final Logger log = LoggerFactory.getLogger(NotificationService.class);

    private final NotificationRepository notificationRepository;
    private final UserRepository userRepository;
    private final JavaMailSender mailSender;

    @Value("${spring.mail.username:}")
    private String mailFrom;

    public NotificationService(
            NotificationRepository notificationRepository,
            UserRepository userRepository,
            ObjectProvider<JavaMailSender> mailSenderProvider) {
        this.notificationRepository = notificationRepository;
        this.userRepository = userRepository;
        this.mailSender = mailSenderProvider.getIfAvailable();
    }

    public void createInAppNotification(Long userId, String title, String message) {
        if (userId == null) return;
        AppNotification n = new AppNotification();
        n.setUserID(userId);
        n.setTitle(title);
        n.setMessage(message);
        n.setIsRead(false);
        notificationRepository.save(n);
    }

    public void notifyCustomerAndStaff(
            Long customerUserId,
            String customerEmail,
            String customerTitle,
            String customerMessage,
            String staffTitle,
            String staffMessage,
            String emailSubject,
            String emailBody) {

        Long resolvedCustomerId = customerUserId;
        if (resolvedCustomerId == null && customerEmail != null && !customerEmail.isBlank()) {
            resolvedCustomerId = userRepository.findByEmailIgnoreCase(customerEmail)
                    .map(AppUser::getId)
                    .orElse(null);
        }

        createInAppNotification(resolvedCustomerId, customerTitle, customerMessage);
        if (customerEmail != null && !customerEmail.isBlank()) {
            sendEmailAsync(customerEmail, emailSubject, emailBody);
        }

        List<AppUser> staffUsers = userRepository.findByRoleInOrderByCreatedAtDesc(List.of("staff", "admin"))
                .stream()
                .filter(u -> Boolean.TRUE.equals(u.getIsActive()))
                .toList();

        for (AppUser staff : staffUsers) {
            createInAppNotification(staff.getId(), staffTitle, staffMessage);
            if (staff.getEmail() != null && !staff.getEmail().isBlank() && !staff.getEmail().equalsIgnoreCase(customerEmail)) {
                sendEmailAsync(staff.getEmail(), "[Staff Alert] " + emailSubject, emailBody);
            }
        }
    }

    private void sendEmailAsync(String to, String subject, String body) {
        if (mailSender == null || mailFrom == null || mailFrom.isBlank()) {
            return;
        }
        CompletableFuture.runAsync(() -> {
            try {
                SimpleMailMessage msg = new SimpleMailMessage();
                msg.setFrom(mailFrom);
                msg.setTo(to);
                msg.setSubject(subject);
                msg.setText(body);
                mailSender.send(msg);
            } catch (Exception ex) {
                log.warn("Failed to send email to {}: {}", to, ex.getMessage());
            }
        });
    }
}
