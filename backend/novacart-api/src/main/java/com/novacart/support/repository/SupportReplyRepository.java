package com.novacart.support.repository;

import com.novacart.support.entity.SupportReply;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface SupportReplyRepository
        extends JpaRepository<SupportReply, Long> {

    List<SupportReply> findBySupportMessageIdOrderByCreatedAtAsc(
            Long supportMessageId
    );
}