package com.example.example_1.service;

import com.example.example_1.Model.Event;
import java.util.List;

public interface EventService {
    List<Event> getAllEvents();
    Event saveEvent(Event event);
    void deleteEvent(Long id);
}
