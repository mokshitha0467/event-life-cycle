package com.example.example_1.service;

import com.example.example_1.Model.booking;
import com.example.example_1.Dto.BookingRequest;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class BookingService {

    private final List<booking> bookings = new ArrayList<>();

    public booking bookTicket(BookingRequest request) {
        booking booking = new booking();
        booking.setId(request.getId());
        booking.setUserId(request.getUserId());
        booking.setEventId(request.getEventId());
        booking.setTickets(request.getTickets());
        bookings.add(booking);
        return booking;
    }

    public void cancel(Long id) {
        bookings.removeIf(b -> b.getId().equals(id));
    }
}
