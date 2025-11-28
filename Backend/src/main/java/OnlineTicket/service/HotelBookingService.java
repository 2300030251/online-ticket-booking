package OnlineTicket.service;

import OnlineTicket.dto.hotel.HotelBookingDTO;
import OnlineTicket.model.entity.Hotel;
import OnlineTicket.model.entity.HotelBooking;
import OnlineTicket.model.entity.User;
import OnlineTicket.model.enums.BookingStatus;
import OnlineTicket.repository.HotelBookingRepository;
import OnlineTicket.repository.HotelRepository;
import OnlineTicket.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@Transactional
public class HotelBookingService {

    @Autowired
    private HotelBookingRepository hotelBookingRepository;

    @Autowired
    private HotelRepository hotelRepository;

    @Autowired
    private UserRepository userRepository;

    public HotelBookingDTO createBooking(String userEmail, HotelBookingDTO bookingDTO) {
        // Get user
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Get hotel
        Hotel hotel = hotelRepository.findById(bookingDTO.getHotelId())
                .orElseThrow(() -> new RuntimeException("Hotel not found"));

        // Validate dates
        if (bookingDTO.getCheckInDate().isAfter(bookingDTO.getCheckOutDate())) {
            throw new RuntimeException("Check-in date must be before check-out date");
        }

        if (bookingDTO.getCheckInDate().isBefore(LocalDate.now())) {
            throw new RuntimeException("Check-in date cannot be in the past");
        }

        // Check room availability
        if (!isRoomAvailable(hotel, bookingDTO.getCheckInDate(), bookingDTO.getCheckOutDate(), bookingDTO.getRoomsBooked())) {
            throw new RuntimeException("Not enough rooms available for the selected dates");
        }

        // Calculate total price
        long nights = ChronoUnit.DAYS.between(bookingDTO.getCheckInDate(), bookingDTO.getCheckOutDate());
        double totalPrice = hotel.getPricePerNight() * bookingDTO.getRoomsBooked() * nights;

        // Create booking
        HotelBooking booking = new HotelBooking(
                user,
                hotel,
                bookingDTO.getCheckInDate(),
                bookingDTO.getCheckOutDate(),
                bookingDTO.getRoomsBooked(),
                totalPrice
        );

        HotelBooking savedBooking = hotelBookingRepository.save(booking);
        return convertToDTO(savedBooking);
    }

    @Transactional(readOnly = true)
    public List<HotelBookingDTO> getUserBookings(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return hotelBookingRepository.findByUser(user).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<HotelBookingDTO> getAllBookings() {
        return hotelBookingRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public HotelBookingDTO cancelBooking(Long bookingId, String userEmail) {
        HotelBooking booking = hotelBookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        // Check if user owns the booking or is admin
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!booking.getUser().getId().equals(user.getId()) && !user.getRole().name().equals("ADMIN")) {
            throw new RuntimeException("You can only cancel your own bookings");
        }

        if (booking.getStatus() == BookingStatus.CANCELLED) {
            throw new RuntimeException("Booking is already cancelled");
        }

        if (booking.getCheckInDate().isBefore(LocalDate.now())) {
            throw new RuntimeException("Cannot cancel booking for past dates");
        }

        booking.setStatus(BookingStatus.CANCELLED);
        HotelBooking updatedBooking = hotelBookingRepository.save(booking);
        return convertToDTO(updatedBooking);
    }

    @Transactional(readOnly = true)
    public boolean isRoomAvailable(Hotel hotel, LocalDate checkIn, LocalDate checkOut, int roomsRequested) {
        Long overlappingBookings = hotelBookingRepository.countOverlappingBookings(hotel, checkIn, checkOut);
        int availableRooms = hotel.getTotalRooms() - overlappingBookings.intValue();
        return availableRooms >= roomsRequested;
    }

    @Transactional(readOnly = true)
    public int getAvailableRooms(Hotel hotel, LocalDate checkIn, LocalDate checkOut) {
        Long overlappingBookings = hotelBookingRepository.countOverlappingBookings(hotel, checkIn, checkOut);
        return hotel.getTotalRooms() - overlappingBookings.intValue();
    }

    private HotelBookingDTO convertToDTO(HotelBooking booking) {
        return new HotelBookingDTO(
                booking.getId(),
                booking.getHotel().getId(),
                booking.getCheckInDate(),
                booking.getCheckOutDate(),
                booking.getRoomsBooked(),
                booking.getTotalPrice(),
                booking.getStatus(),
                booking.getHotel().getName(),
                booking.getHotel().getCity()
        );
    }
}
