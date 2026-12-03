package com.pucaocafe.backend.order;

import com.pucaocafe.backend.user.NotificationService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class OrderController {

    private final OrderRepository orderRepository;
    private final DeliveryZoneRepository zoneRepository;
    private final NotificationService notificationService;

    public OrderController(OrderRepository orderRepository, DeliveryZoneRepository zoneRepository, NotificationService notificationService) {
        this.orderRepository = orderRepository;
        this.zoneRepository = zoneRepository;
        this.notificationService = notificationService;
    }

    @GetMapping("/orders")
    public List<CafeOrder> getOrders(@RequestParam(required = false) String email) {
        if (email != null && !email.isBlank()) {
            return orderRepository.findByCustomerEmailOrderByCreatedAtDesc(email);
        }
        return orderRepository.findAllByOrderByCreatedAtDesc();
    }

    @PostMapping("/orders")
    public CafeOrder createOrder(@RequestBody CafeOrder order) {
        long count = orderRepository.count() + 1;
        if (order.getOrderCode() == null || order.getOrderCode().isBlank()) {
            order.setOrderCode(String.format("PC-%04d", count));
        }
        if (order.getStatus() == null || order.getStatus().isBlank()) {
            order.setStatus("Pending");
        }
        if (order.getItems() != null) {
            for (OrderItem item : order.getItems()) {
                item.setOrder(order);
            }
        }
        CafeOrder saved = orderRepository.save(order);
        String summary = String.format("Order %s (%s) — ₱%s", saved.getOrderCode(), saved.getFulfillmentType(), saved.getTotal());
        notificationService.notifyCustomerAndStaff(
                saved.getUserID(),
                saved.getCustomerEmail(),
                "Order " + saved.getOrderCode() + " placed",
                "Your order has been placed. Submit your QR payment reference to begin verification.",
                "New order " + saved.getOrderCode(),
                saved.getCustomerName() + " placed a " + saved.getFulfillmentType() + " order (₱" + saved.getTotal() + ").",
                "Pucào Café — Order " + saved.getOrderCode() + " Placed",
                "Hello " + saved.getCustomerName() + ",\n\n" + summary + " has been placed.\n\nThank you for ordering with Pucào Café!"
        );
        return saved;
    }

    @PatchMapping("/orders/{id}/status")
    public ResponseEntity<CafeOrder> updateOrderStatus(@PathVariable Long id, @RequestBody Map<String, String> body) {
        return orderRepository.findById(id)
                .map(existing -> {
                    if (body.containsKey("status")) {
                        existing.setStatus(body.get("status"));
                    }
                    if (body.containsKey("cancellationReason")) {
                        existing.setCancellationReason(body.get("cancellationReason"));
                    }
                    CafeOrder saved = orderRepository.save(existing);
                    String reasonSuffix = (saved.getCancellationReason() != null && !saved.getCancellationReason().isBlank())
                            ? " Reason: " + saved.getCancellationReason()
                            : "";
                    notificationService.notifyCustomerAndStaff(
                            saved.getUserID(),
                            saved.getCustomerEmail(),
                            "Order " + saved.getOrderCode() + " is now " + saved.getStatus(),
                            "Your order status was updated to " + saved.getStatus() + "." + reasonSuffix,
                            "Order " + saved.getOrderCode() + " updated",
                            saved.getOrderCode() + " (" + saved.getCustomerName() + ") is now " + saved.getStatus() + "." + reasonSuffix,
                            "Pucào Café — Order " + saved.getOrderCode() + " Status: " + saved.getStatus(),
                            "Hello " + saved.getCustomerName() + ",\n\nYour order " + saved.getOrderCode() + " status is now: " + saved.getStatus() + "." + reasonSuffix + "\n\nThank you,\nPucào Café"
                    );
                    return ResponseEntity.ok(saved);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/delivery-zones")
    public List<DeliveryZone> getZones() {
        return zoneRepository.findAllByOrderByZoneIDAsc();
    }

    @PostMapping("/delivery-zones")
    public DeliveryZone createZone(@RequestBody DeliveryZone zone) {
        if (zone.getIsActive() == null) zone.setIsActive(true);
        return zoneRepository.save(zone);
    }

    @PutMapping("/delivery-zones/{id}")
    public ResponseEntity<DeliveryZone> updateZone(@PathVariable Long id, @RequestBody DeliveryZone updated) {
        return zoneRepository.findById(id)
                .map(existing -> {
                    existing.setName(updated.getName());
                    existing.setFee(updated.getFee());
                    existing.setEstimatedTime(updated.getEstimatedTime());
                    if (updated.getIsActive() != null) {
                        existing.setIsActive(updated.getIsActive());
                    }
                    return ResponseEntity.ok(zoneRepository.save(existing));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/reports/summary")
    public Map<String, Object> getReportSummary() {
        List<CafeOrder> all = orderRepository.findAll();
        BigDecimal totalSales = all.stream()
                .filter(o -> !"Cancelled".equalsIgnoreCase(o.getStatus()))
                .map(CafeOrder::getTotal)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        long pickupCount = all.stream().filter(o -> "Pickup".equalsIgnoreCase(o.getFulfillmentType())).count();
        long deliveryCount = all.stream().filter(o -> "Delivery".equalsIgnoreCase(o.getFulfillmentType())).count();

        return Map.of(
                "totalSales", totalSales,
                "orderCount", all.size(),
                "pickupCount", pickupCount,
                "deliveryCount", deliveryCount
        );
    }
}
