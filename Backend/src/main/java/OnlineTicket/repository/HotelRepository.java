package OnlineTicket.repository;

import OnlineTicket.model.entity.Hotel;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface HotelRepository extends JpaRepository<Hotel, Long> {

    List<Hotel> findByCity(String city);

    @Query("SELECT h FROM Hotel h WHERE h.pricePerNight BETWEEN :minPrice AND :maxPrice")
    List<Hotel> findByPriceRange(@Param("minPrice") Double minPrice, @Param("maxPrice") Double maxPrice);

    @Query("SELECT h FROM Hotel h WHERE :amenity MEMBER OF h.amenities")
    List<Hotel> findByAmenity(@Param("amenity") String amenity);

    @Query("SELECT h FROM Hotel h WHERE h.city = :city AND h.pricePerNight BETWEEN :minPrice AND :maxPrice")
    List<Hotel> findByCityAndPriceRange(@Param("city") String city,
                                       @Param("minPrice") Double minPrice,
                                       @Param("maxPrice") Double maxPrice);
}
