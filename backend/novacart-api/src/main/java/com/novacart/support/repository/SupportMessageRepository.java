package com.novacart.support.repository;

import com.novacart.support.entity.SupportMessage;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface SupportMessageRepository
        extends JpaRepository<SupportMessage, Long> {

    List<SupportMessage> findByEmailIgnoreCaseOrderByCreatedAtDesc(
            String email
    );
}