package com.pucaocafe.backend.payment;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface PaymentRepository extends JpaRepository<Payment, Long> {
    List<Payment> findAllByOrderBySubmittedAtDesc();
    List<Payment> findByOrderID(Long orderID);
}
