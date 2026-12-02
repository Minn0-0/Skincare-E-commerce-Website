package com.example.demo.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.*;

@Entity
@Getter
@Setter
@NoArgsConstructor
public class Role
{
    @Id
    @GeneratedValue
    private UUID id;
    private String roleName;

    public Role(String roleName)
    {
        this.roleName = roleName;
    }

    @OneToMany(mappedBy = "role")
    private List<User> users = new ArrayList<>();

    public  void addUser(User user)
    {
        users.add(user);
        user.setRole(this);
    }
}
