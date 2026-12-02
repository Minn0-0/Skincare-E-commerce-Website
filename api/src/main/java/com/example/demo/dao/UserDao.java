package com.example.demo.dao;

import com.example.demo.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface UserDao extends JpaRepository<User, UUID>
{

    @Query("""
select u from User u where u.username=:usernameEmail or u.email=:usernameEmail
""")
    Optional<User> findByUsernameOrEmail(String usernameEmail);

    List<User> findByRole_RoleName(String roleName);
}
