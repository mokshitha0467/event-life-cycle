package com.example.example_1.Repository;

import com.example.example_1.Model.booking;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BookingRepository extends JpaRepository<booking, Long> {
}
