package com.example.demo.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Entity
@Getter
@Setter
@NoArgsConstructor
public class Brand
{
    @Id
    @GeneratedValue
    private UUID id;
    private String name;
    private String logoUrl;

    public Brand(String name, String logoUrl)
    {
        this.name = name;
        this.logoUrl = logoUrl;
    }

    @OneToMany(mappedBy = "brand")
    private List<Products> products = new ArrayList<>();
}
