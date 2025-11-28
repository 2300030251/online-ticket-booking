package OnlineTicket;

import OnlineTicket.model.entity.Category;
import OnlineTicket.model.entity.Event;
import OnlineTicket.repository.CategoryRepository;
import OnlineTicket.repository.EventRepository;
import OnlineTicket.service.EventService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.temporal.ChronoUnit;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
@ActiveProfiles("test")
@Transactional
public class FeaturedEventsTest {

    @Autowired
    private EventRepository eventRepository;
    
    @Autowired
    private CategoryRepository categoryRepository;
    
    @Autowired
    private EventService eventService;

    @Test
    public void testFeaturedEventsRepository() {
        // Create a test category
        Category category = new Category();
        category.setName("Test Category");
        category = categoryRepository.save(category);

        // Create a featured event
        Event featuredEvent = new Event();
        featuredEvent.setTitle("Featured Test Event");
        featuredEvent.setDescription("This is a featured event");
        featuredEvent.setVenue("Test Venue");
        featuredEvent.setStartTime(Instant.now().plus(1, ChronoUnit.DAYS));
        featuredEvent.setEndTime(Instant.now().plus(1, ChronoUnit.DAYS).plus(2, ChronoUnit.HOURS));
        featuredEvent.setFeatured(true);
        featuredEvent.setCategory(category);
        featuredEvent.setCreatedBy(1L);
        eventRepository.save(featuredEvent);

        // Create a non-featured event
        Event regularEvent = new Event();
        regularEvent.setTitle("Regular Test Event");
        regularEvent.setDescription("This is a regular event");
        regularEvent.setVenue("Test Venue");
        regularEvent.setStartTime(Instant.now().plus(2, ChronoUnit.DAYS));
        regularEvent.setEndTime(Instant.now().plus(2, ChronoUnit.DAYS).plus(2, ChronoUnit.HOURS));
        regularEvent.setFeatured(false);
        regularEvent.setCategory(category);
        regularEvent.setCreatedBy(1L);
        eventRepository.save(regularEvent);

        // Test repository method
        var featuredEvents = eventRepository.findByIsFeaturedTrue();
        assertEquals(1, featuredEvents.size());
        assertEquals("Featured Test Event", featuredEvents.get(0).getTitle());
        assertTrue(featuredEvents.get(0).isFeatured());

        // Test service method
        var featuredEventResponses = eventService.getFeatured();
        assertEquals(1, featuredEventResponses.size());
        assertEquals("Featured Test Event", featuredEventResponses.get(0).getTitle());
        assertTrue(featuredEventResponses.get(0).isFeatured());
    }
}