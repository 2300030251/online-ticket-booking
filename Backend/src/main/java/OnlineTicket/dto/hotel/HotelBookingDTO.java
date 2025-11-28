package OnlineTicket.dto.hotel;

import OnlineTicket.model.enums.BookingStatus;
import jakarta.validation.constraints.*;
import java.time.LocalDate;

public class HotelBookingDTO {

    private Long id;

    @NotNull(message = "Hotel ID is required")
    private Long hotelId;

    @NotNull(message = "Check-in date is required")
    @Future(message = "Check-in date must be in the future")
    private LocalDate checkInDate;

    @NotNull(message = "Check-out date is required")
    @Future(message = "Check-out date must be in the future")
    private LocalDate checkOutDate;

    @NotNull(message = "Number of rooms is required")
    @Min(value = 1, message = "At least 1 room must be booked")
    private Integer roomsBooked;

    private Double totalPrice;

    private BookingStatus status;

    private String hotelName;

    private String hotelCity;

    // Constructors
    public HotelBookingDTO() {}

    public HotelBookingDTO(Long id, Long hotelId, LocalDate checkInDate, LocalDate checkOutDate,
                          Integer roomsBooked, Double totalPrice, BookingStatus status,
                          String hotelName, String hotelCity) {
        this.id = id;
        this.hotelId = hotelId;
        this.checkInDate = checkInDate;
        this.checkOutDate = checkOutDate;
        this.roomsBooked = roomsBooked;
        this.totalPrice = totalPrice;
        this.status = status;
        this.hotelName = hotelName;
        this.hotelCity = hotelCity;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getHotelId() { return hotelId; }
    public void setHotelId(Long hotelId) { this.hotelId = hotelId; }

    public LocalDate getCheckInDate() { return checkInDate; }
    public void setCheckInDate(LocalDate checkInDate) { this.checkInDate = checkInDate; }

    public LocalDate getCheckOutDate() { return checkOutDate; }
    public void setCheckOutDate(LocalDate checkOutDate) { this.checkOutDate = checkOutDate; }

    public Integer getRoomsBooked() { return roomsBooked; }
    public void setRoomsBooked(Integer roomsBooked) { this.roomsBooked = roomsBooked; }

    public Double getTotalPrice() { return totalPrice; }
    public void setTotalPrice(Double totalPrice) { this.totalPrice = totalPrice; }

    public BookingStatus getStatus() { return status; }
    public void setStatus(BookingStatus status) { this.status = status; }

    public String getHotelName() { return hotelName; }
    public void setHotelName(String hotelName) { this.hotelName = hotelName; }

    public String getHotelCity() { return hotelCity; }
    public void setHotelCity(String hotelCity) { this.hotelCity = hotelCity; }
}
