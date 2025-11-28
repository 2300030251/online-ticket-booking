package OnlineTicket.controller;

import OnlineTicket.dto.events.EventResponse;
import OnlineTicket.service.EventService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/events/public")
public class PublicEventController {
    private final EventService eventService;

    public PublicEventController(EventService eventService) {
        this.eventService = eventService;
    }

    @GetMapping
    public List<EventResponse> getAllPublicEvents(@RequestParam(value = "category", required = false) String category) {
        if (category != null && !category.isBlank()) {
            return eventService.getByCategoryParam(category);
        }
        return eventService.getAll();
    }

    @GetMapping("/{id}")
    public EventResponse getPublicEvent(@PathVariable Long id) {
        return eventService.getOne(id);
    }

    @GetMapping("/category/{name}")
    public List<EventResponse> getEventsByCategory(@PathVariable String name) {
        return eventService.getByCategory(name);
    }

    @GetMapping("/trending")
    public List<EventResponse> getTrendingEvents() {
        return eventService.getTrending();
    }

    @GetMapping("/featured")
    public List<EventResponse> getFeaturedEvents() {
        return eventService.getFeatured();
    }

    @GetMapping("/upcoming")
    public List<EventResponse> getUpcomingEvents() {
        return eventService.getUpcoming();
    }

    @GetMapping("/search")
    public List<EventResponse> searchEvents(@RequestParam(required = false) String q,
                                           @RequestParam(required = false) String category) {
        return eventService.search(q, category);
    }
}