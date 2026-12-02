package com.pucaocafe.backend.order;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface OrderRepository extends JpaRepository<CafeOrder, Long> {
    List<CafeOrder> findAllByOrderByCreatedAtDesc();

    List<CafeOrder> findByCustomerEmailOrderByCreatedAtDesc(String customerEmail);
}