package OnlineTicket.service;

import OnlineTicket.dto.events.EventCreateUpdateRequest;
import OnlineTicket.dto.events.EventResponse;
import OnlineTicket.exception.ResourceNotFoundException;
import OnlineTicket.model.entity.Category;
import OnlineTicket.model.entity.Event;
import OnlineTicket.repository.CategoryRepository;
import OnlineTicket.repository.EventRepository;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@Transactional
public class EventService {
    private final EventRepository eventRepository;
    private final CategoryRepository categoryRepository;

    public EventService(EventRepository eventRepository, CategoryRepository categoryRepository) {
        this.eventRepository = eventRepository;
        this.categoryRepository = categoryRepository;
    }

    public List<EventResponse> getAll() {
        return eventRepository.findAll().stream().map(this::toResponse).collect(Collectors.toList());
    }

    public List<EventResponse> getAllForCurrentAdmin() {
        Long adminId = getAuthenticatedUserId();
        if (adminId == null) {
            return List.of();
        }
        return eventRepository.findByCreatedBy(adminId).stream().map(this::toResponse).collect(Collectors.toList());
    }

    public List<EventResponse> getByCategory(String categoryName) {
        Category category = categoryRepository.findByName(categoryName)
                .orElseThrow(() -> new ResourceNotFoundException("Category not found: " + categoryName));
        return eventRepository.findByCategory(category).stream().map(this::toResponse).collect(Collectors.toList());
    }

    public List<EventResponse> getByCategoryParam(String categoryParam) {
        if (categoryParam == null || categoryParam.isBlank()) {
            return getAll();
        }
        String normalized = normalizeCategoryParam(categoryParam);
        return getByCategory(normalized);
    }

    public List<EventResponse> getTrending() {
        return eventRepository.findByTrendingTrue().stream().map(this::toResponse).collect(Collectors.toList());
    }

    public List<EventResponse> getFeatured() {
        return eventRepository.findByIsFeaturedTrue().stream().map(this::toResponse).collect(Collectors.toList());
    }

    public EventResponse toggleFeatured(Long id) {
        Event e = eventRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Event not found: " + id));
        e.setFeatured(!e.isFeatured());
        return toResponse(eventRepository.save(e));
    }

    public EventResponse toggleTrending(Long id) {
        Event e = eventRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Event not found: " + id));
        e.setTrending(!e.isTrending());
        return toResponse(eventRepository.save(e));
    }

    public List<EventResponse> getUpcoming() {
        return eventRepository.findByStartTimeAfterOrderByStartTimeAsc(Instant.now())
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    public List<EventResponse> search(String q, String category) {
        String query = (q == null || q.isBlank()) ? null : q;
        String cat = (category == null || category.isBlank()) ? null : category;
        return eventRepository.search(query, cat).stream().map(this::toResponse).collect(Collectors.toList());
    }

    public EventResponse getOne(Long id) {
        Event e = eventRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Event not found: " + id));
        return toResponse(e);
    }

    public EventResponse create(EventCreateUpdateRequest req) {
        Category category = categoryRepository.findByName(req.getCategory())
                .orElseGet(() -> {
                    Category c = new Category();
                    c.setName(req.getCategory());
                    return categoryRepository.save(c);
                });
        Event e = new Event();
        e.setTitle(req.getTitle());
        e.setDescription(req.getDescription());
        e.setVenue(req.getVenue());
        e.setStartTime(req.getStartTime());
        e.setEndTime(req.getEndTime());
        e.setTrending(req.isTrending());
        e.setFeatured(req.isFeatured());
        e.setCategory(category);
        e.setPoster(req.getPoster());
        e.setRegularPrice(req.getRegularPrice());
        e.setVipPrice(req.getVipPrice());
        e.setPremiumPrice(req.getPremiumPrice());
        e.setTotalSeats(req.getTotalSeats());
        e.setAvailableSeats(req.getAvailableSeats());
        e.setRating(req.getRating());
        e.setTags(req.getTags());
        e.setStatus(req.getStatus() != null ? req.getStatus() : "upcoming");
        e.setTime(req.getTime());
        // set ownership from authenticated admin id in JWT claims stored as principal (email) + id in details is not present here,
        // so we store id in Authentication name if set, else skip
        Long adminId = getAuthenticatedUserId();
        if (adminId != null) {
            e.setCreatedBy(adminId);
        }
        return toResponse(eventRepository.save(e));
    }

    public EventResponse update(Long id, EventCreateUpdateRequest req) {
        Event e = eventRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Event not found: " + id));
        // ensure only owner can update
        Long adminId = getAuthenticatedUserId();
        if (adminId != null && e.getCreatedBy() != null && !adminId.equals(e.getCreatedBy())) {
            throw new IllegalStateException("Not allowed to modify this event");
        }
        Category category = categoryRepository.findByName(req.getCategory())
                .orElseThrow(() -> new ResourceNotFoundException("Category not found: " + req.getCategory()));
        e.setTitle(req.getTitle());
        e.setDescription(req.getDescription());
        e.setVenue(req.getVenue());
        e.setStartTime(req.getStartTime());
        e.setEndTime(req.getEndTime());
        e.setTrending(req.isTrending());
        e.setFeatured(req.isFeatured());
        e.setCategory(category);
        e.setPoster(req.getPoster());
        e.setRegularPrice(req.getRegularPrice());
        e.setVipPrice(req.getVipPrice());
        e.setPremiumPrice(req.getPremiumPrice());
        e.setTotalSeats(req.getTotalSeats());
        e.setAvailableSeats(req.getAvailableSeats());
        e.setRating(req.getRating());
        e.setTags(req.getTags());
        e.setStatus(req.getStatus() != null ? req.getStatus() : e.getStatus());
        e.setTime(req.getTime());
        return toResponse(eventRepository.save(e));
    }

    public void delete(Long id) {
        Event e = eventRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Event not found: " + id));
        Long adminId = getAuthenticatedUserId();
        if (adminId != null && e.getCreatedBy() != null && !adminId.equals(e.getCreatedBy())) {
            throw new IllegalStateException("Not allowed to delete this event");
        }
        eventRepository.delete(e);
    }

    private EventResponse toResponse(Event e) {
        EventResponse r = new EventResponse();
        r.setId(e.getId());
        r.setTitle(e.getTitle());
        r.setDescription(e.getDescription());
        r.setVenue(e.getVenue());
        r.setStartTime(e.getStartTime());
        r.setEndTime(e.getEndTime());
        r.setTrending(e.isTrending());
        r.setFeatured(e.isFeatured());
        r.setCategory(e.getCategory() != null ? e.getCategory().getName() : null);
        r.setPoster(e.getPoster());
        r.setTime(e.getTime());
        r.setStatus(e.getStatus());
        r.setRating(e.getRating());
        r.setTotalSeats(e.getTotalSeats());
        r.setAvailableSeats(e.getAvailableSeats());
        
        // Set price map
        if (e.getRegularPrice() != null || e.getVipPrice() != null || e.getPremiumPrice() != null) {
            Map<String, Double> priceMap = new HashMap<>();
            if (e.getRegularPrice() != null) priceMap.put("regular", e.getRegularPrice());
            if (e.getVipPrice() != null) priceMap.put("vip", e.getVipPrice());
            if (e.getPremiumPrice() != null) priceMap.put("premium", e.getPremiumPrice());
            r.setPrice(priceMap);
        }
        
        // Set tags list
        if (e.getTags() != null && !e.getTags().isEmpty()) {
            r.setTags(Arrays.asList(e.getTags().split(",")));
        }
        
        return r;
    }

    private Long getAuthenticatedUserId() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null) return null;
        try {
            // We stored id claim in token; principal is email, we don't have claim extractor here.
            // Some deployments may set auth.getDetails() as a Map; handle common cases.
            Object details = auth.getDetails();
            if (details instanceof java.util.Map<?, ?> map) {
                Object id = map.get("id");
                if (id instanceof Number) return ((Number) id).longValue();
                if (id instanceof String s) return Long.parseLong(s);
            }
        } catch (Exception ignored) {}
        return null;
    }

    private String normalizeCategoryParam(String raw) {
        String value = raw.trim();
        if (categoryRepository.existsByName(value)) return value;
        String upper = value.toUpperCase();
        switch (upper) {
            case "MOVIE":
            case "MOVIES":
                return "Movies";
            case "CONCERT":
            case "CONCERTS":
                return "Concerts";
            case "SPORT":
            case "SPORTS":
                return "Sports";
            default:
                return value;
        }
    }
}