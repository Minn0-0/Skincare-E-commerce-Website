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
public class Categories
{
    @Id
    @GeneratedValue
    private UUID id;
    private String name;
    private String slug;

    public Categories(String name, String slug)
    {
        this.name = name;
        this.slug = slug;
    }

    @OneToMany(mappedBy = "category")
    private List<Products> products = new ArrayList<>();
}
