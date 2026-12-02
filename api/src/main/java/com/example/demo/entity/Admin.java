package com.example.demo.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Getter
@Setter
@NoArgsConstructor
@DiscriminatorValue("ADMIN")
public class Admin extends User
{
    @Enumerated(EnumType.STRING)
    private AdminLevel adminLevel;

    public Admin(String username,String email,String password,String phoneNumber,String address,AdminLevel adminLevel)
    {
        super(username,email,password,phoneNumber,address);
        this.adminLevel=adminLevel;
    }

    public enum AdminLevel
    {
        ADMIN,
        SUPER_ADMIN
    }
}
