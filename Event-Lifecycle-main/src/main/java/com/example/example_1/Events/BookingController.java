package com.example.example_1.Events;

import com.example.example_1.Dto.BookingRequest;
import com.example.example_1.Model.booking;
import com.example.example_1.service.BookingService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/bookings")
public class BookingController {

    private final BookingService bookingService;

    public BookingController(BookingService bookingService) {
        this.bookingService = bookingService;
    }

    @PostMapping
    public booking bookEvent(@RequestBody BookingRequest request) {
        return bookingService.bookTicket(request);
    }

    @DeleteMapping("/{id}")
    public void cancelBooking(@PathVariable Long id) {
        bookingService.cancel(id);
    }
    
}
