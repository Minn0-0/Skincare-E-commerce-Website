package com.example.demo.dao;

import com.example.demo.entity.CartItems;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface CartItemsDao extends JpaRepository<CartItems, UUID>
{
    Optional<CartItems> findByCartIdAndProductId(UUID cartId, UUID productId);

    long countByCartId(UUID cartId);

    List<CartItems> findByCartId(UUID cartId);
}
