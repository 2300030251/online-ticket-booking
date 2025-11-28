package OnlineTicket.controller;

import OnlineTicket.model.entity.Event;
import OnlineTicket.model.entity.Booking;
import OnlineTicket.repository.BookingRepository;
import OnlineTicket.repository.EventRepository;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
public class AdminRevenueController {
    private final BookingRepository bookingRepository;
    private final EventRepository eventRepository;

    public AdminRevenueController(BookingRepository bookingRepository, EventRepository eventRepository) {
        this.bookingRepository = bookingRepository;
        this.eventRepository = eventRepository;
    }

    @GetMapping("/revenue")
    @PreAuthorize("hasRole('ADMIN')")
    public Map<String, Object> revenue() {
        Long adminId = getAuthenticatedUserId();
        if (adminId == null) {
            return Map.of("totalRevenue", BigDecimal.ZERO);
        }
        List<Event> myEvents = eventRepository.findByCreatedBy(adminId);
        BigDecimal total = myEvents.stream()
                .flatMap(e -> bookingRepository.findByEvent(e).stream())
                .map(Booking::getTotalAmount)
                .filter(a -> a != null)
                .map(a -> BigDecimal.valueOf(a.doubleValue()))
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        return Map.of("totalRevenue", total);
    }

    private Long getAuthenticatedUserId() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null) return null;
        try {
            Object details = auth.getDetails();
            if (details instanceof java.util.Map<?, ?> map) {
                Object id = map.get("id");
                if (id instanceof Number) return ((Number) id).longValue();
                if (id instanceof String s) return Long.parseLong(s);
            }
        } catch (Exception ignored) {}
        return null;
    }
}


