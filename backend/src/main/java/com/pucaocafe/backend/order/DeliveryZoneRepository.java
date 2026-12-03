package com.pucaocafe.backend.order;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface DeliveryZoneRepository extends JpaRepository<DeliveryZone, Long> {
    List<DeliveryZone> findAllByOrderByZoneIDAsc();
}
