package OnlineTicket.controller;

import OnlineTicket.dto.hotel.HotelBookingDTO;
import OnlineTicket.service.HotelBookingService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/hotel-bookings")
@CrossOrigin(origins = "http://localhost:3000")
public class HotelBookingController {

    @Autowired
    private HotelBookingService hotelBookingService;

    @PostMapping
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<HotelBookingDTO> createBooking(
            @Valid @RequestBody HotelBookingDTO bookingDTO,
            Authentication authentication) {
        String userEmail = authentication.getName();
        HotelBookingDTO createdBooking = hotelBookingService.createBooking(userEmail, bookingDTO);
        return ResponseEntity.ok(createdBooking);
    }

    @GetMapping("/user")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<List<HotelBookingDTO>> getUserBookings(Authentication authentication) {
        String userEmail = authentication.getName();
        List<HotelBookingDTO> bookings = hotelBookingService.getUserBookings(userEmail);
        return ResponseEntity.ok(bookings);
    }

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<HotelBookingDTO>> getAllBookings() {
        List<HotelBookingDTO> bookings = hotelBookingService.getAllBookings();
        return ResponseEntity.ok(bookings);
    }

    @PutMapping("/{id}/cancel")
    @PreAuthorize("hasRole('USER') or hasRole('ADMIN')")
    public ResponseEntity<HotelBookingDTO> cancelBooking(
            @PathVariable Long id,
            Authentication authentication) {
        String userEmail = authentication.getName();
        HotelBookingDTO cancelledBooking = hotelBookingService.cancelBooking(id, userEmail);
        return ResponseEntity.ok(cancelledBooking);
    }
}
