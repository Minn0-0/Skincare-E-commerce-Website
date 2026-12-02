package com.example.demo.entity;

import jakarta.persistence.DiscriminatorValue;
import jakarta.persistence.Entity;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;

@Entity
@Getter
@Setter
@NoArgsConstructor
@DiscriminatorValue("STAFF")
public class Staff extends User
{
    private String department;
    private LocalDate hiredDate =  LocalDate.now();

    public Staff(String username,String email,String password,String phoneNumber,String address,String department)
    {
        super(username,email,password,phoneNumber,address);
        this.department = department;
    }
}
