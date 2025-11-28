package OnlineTicket.repository;

import OnlineTicket.model.entity.Hotel;
import OnlineTicket.model.entity.HotelBooking;
import OnlineTicket.model.entity.User;
import OnlineTicket.model.enums.BookingStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface HotelBookingRepository extends JpaRepository<HotelBooking, Long> {

    List<HotelBooking> findByUser(User user);

    List<HotelBooking> findByHotel(Hotel hotel);

    List<HotelBooking> findByUserAndStatus(User user, BookingStatus status);

    @Query("SELECT COUNT(hb) FROM HotelBooking hb WHERE hb.hotel = :hotel " +
           "AND hb.status != 'CANCELLED' " +
           "AND ((hb.checkInDate <= :checkOut AND hb.checkOutDate >= :checkIn))")
    Long countOverlappingBookings(@Param("hotel") Hotel hotel,
                                 @Param("checkIn") LocalDate checkIn,
                                 @Param("checkOut") LocalDate checkOut);

    @Query("SELECT hb FROM HotelBooking hb WHERE hb.hotel = :hotel " +
           "AND hb.status != 'CANCELLED' " +
           "AND ((hb.checkInDate <= :checkOut AND hb.checkOutDate >= :checkIn))")
    List<HotelBooking> findOverlappingBookings(@Param("hotel") Hotel hotel,
                                              @Param("checkIn") LocalDate checkIn,
                                              @Param("checkOut") LocalDate checkOut);
}
