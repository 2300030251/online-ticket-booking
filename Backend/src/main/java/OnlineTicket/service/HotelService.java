package OnlineTicket.service;

import OnlineTicket.dto.hotel.HotelDTO;
import OnlineTicket.model.entity.Hotel;
import OnlineTicket.repository.HotelRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@Transactional
public class HotelService {

    @Autowired
    private HotelRepository hotelRepository;

    // Admin operations
    public HotelDTO createHotel(HotelDTO hotelDTO) {
        Hotel hotel = convertToEntity(hotelDTO);
        Hotel savedHotel = hotelRepository.save(hotel);
        return convertToDTO(savedHotel);
    }

    public HotelDTO updateHotel(Long id, HotelDTO hotelDTO) {
        Optional<Hotel> existingHotelOpt = hotelRepository.findById(id);
        if (existingHotelOpt.isEmpty()) {
            throw new RuntimeException("Hotel not found with id: " + id);
        }

        Hotel existingHotel = existingHotelOpt.get();
        existingHotel.setName(hotelDTO.getName());
        existingHotel.setAddress(hotelDTO.getAddress());
        existingHotel.setCity(hotelDTO.getCity());
        existingHotel.setDescription(hotelDTO.getDescription());
        existingHotel.setAmenities(hotelDTO.getAmenities());
        existingHotel.setPricePerNight(hotelDTO.getPricePerNight());
        existingHotel.setTotalRooms(hotelDTO.getTotalRooms());
        existingHotel.setImageUrl(hotelDTO.getImageUrl());

        Hotel updatedHotel = hotelRepository.save(existingHotel);
        return convertToDTO(updatedHotel);
    }

    public void deleteHotel(Long id) {
        if (!hotelRepository.existsById(id)) {
            throw new RuntimeException("Hotel not found with id: " + id);
        }
        hotelRepository.deleteById(id);
    }

    // User operations
    @Transactional(readOnly = true)
    public List<HotelDTO> getAllHotels() {
        return hotelRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public Page<HotelDTO> getAllHotels(Pageable pageable) {
        return hotelRepository.findAll(pageable)
                .map(this::convertToDTO);
    }

    @Transactional(readOnly = true)
    public HotelDTO getHotelById(Long id) {
        Hotel hotel = hotelRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Hotel not found with id: " + id));
        return convertToDTO(hotel);
    }

    @Transactional(readOnly = true)
    public List<HotelDTO> getHotelsByCity(String city) {
        return hotelRepository.findByCity(city).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<HotelDTO> getHotelsByPriceRange(Double minPrice, Double maxPrice) {
        return hotelRepository.findByPriceRange(minPrice, maxPrice).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<HotelDTO> getHotelsByAmenity(String amenity) {
        return hotelRepository.findByAmenity(amenity).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<HotelDTO> getHotelsByCityAndPriceRange(String city, Double minPrice, Double maxPrice) {
        return hotelRepository.findByCityAndPriceRange(city, minPrice, maxPrice).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    // Utility methods
    private HotelDTO convertToDTO(Hotel hotel) {
        return new HotelDTO(
                hotel.getId(),
                hotel.getName(),
                hotel.getAddress(),
                hotel.getCity(),
                hotel.getDescription(),
                hotel.getAmenities(),
                hotel.getPricePerNight(),
                hotel.getTotalRooms(),
                hotel.getImageUrl()
        );
    }

    private Hotel convertToEntity(HotelDTO hotelDTO) {
        Hotel hotel = new Hotel();
        hotel.setName(hotelDTO.getName());
        hotel.setAddress(hotelDTO.getAddress());
        hotel.setCity(hotelDTO.getCity());
        hotel.setDescription(hotelDTO.getDescription());
        hotel.setAmenities(hotelDTO.getAmenities());
        hotel.setPricePerNight(hotelDTO.getPricePerNight());
        hotel.setTotalRooms(hotelDTO.getTotalRooms());
        hotel.setImageUrl(hotelDTO.getImageUrl());
        return hotel;
    }
}
