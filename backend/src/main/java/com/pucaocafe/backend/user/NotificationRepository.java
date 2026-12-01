package com.pucaocafe.backend.user;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface NotificationRepository extends JpaRepository<AppNotification, Long> {
    List<AppNotification> findByUserIDOrderByCreatedAtDesc(Long userID);
}
