package com.example.demo.dao;

import com.example.demo.entity.UserHelp;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface UserHelpDao extends JpaRepository<UserHelp, UUID>
{

}
