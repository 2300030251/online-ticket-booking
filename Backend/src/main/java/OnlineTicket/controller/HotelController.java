package OnlineTicket.controller;

import OnlineTicket.dto.hotel.HotelDTO;
import OnlineTicket.service.HotelService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/hotels")
@CrossOrigin(origins = "http://localhost:3000")
public class HotelController {

    @Autowired
    private HotelService hotelService;

    // Admin endpoints
    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<HotelDTO> createHotel(@Valid @RequestBody HotelDTO hotelDTO) {
        HotelDTO createdHotel = hotelService.createHotel(hotelDTO);
        return ResponseEntity.ok(createdHotel);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<HotelDTO> updateHotel(@PathVariable Long id, @Valid @RequestBody HotelDTO hotelDTO) {
        HotelDTO updatedHotel = hotelService.updateHotel(id, hotelDTO);
        return ResponseEntity.ok(updatedHotel);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteHotel(@PathVariable Long id) {
        hotelService.deleteHotel(id);
        return ResponseEntity.noContent().build();
    }

    // Public endpoints
    @GetMapping
    public ResponseEntity<List<HotelDTO>> getAllHotels(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        if (page == 0 && size == Integer.MAX_VALUE) {
            // Return all hotels without pagination
            List<HotelDTO> hotels = hotelService.getAllHotels();
            return ResponseEntity.ok(hotels);
        } else {
            // Return paginated results
            Pageable pageable = PageRequest.of(page, size);
            Page<HotelDTO> hotelPage = hotelService.getAllHotels(pageable);
            return ResponseEntity.ok(hotelPage.getContent());
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<HotelDTO> getHotelById(@PathVariable Long id) {
        HotelDTO hotel = hotelService.getHotelById(id);
        return ResponseEntity.ok(hotel);
    }

    // Filtering endpoints
    @GetMapping("/search")
    public ResponseEntity<List<HotelDTO>> searchHotels(
            @RequestParam(required = false) String city,
            @RequestParam(required = false) Double minPrice,
            @RequestParam(required = false) Double maxPrice,
            @RequestParam(required = false) String amenity) {

        List<HotelDTO> hotels;

        if (city != null && minPrice != null && maxPrice != null) {
            hotels = hotelService.getHotelsByCityAndPriceRange(city, minPrice, maxPrice);
        } else if (city != null) {
            hotels = hotelService.getHotelsByCity(city);
        } else if (minPrice != null && maxPrice != null) {
            hotels = hotelService.getHotelsByPriceRange(minPrice, maxPrice);
        } else if (amenity != null) {
            hotels = hotelService.getHotelsByAmenity(amenity);
        } else {
            hotels = hotelService.getAllHotels();
        }

        return ResponseEntity.ok(hotels);
    }
}
