package com.example.demo.test;

import com.example.demo.dao.CategoryDao;
import com.example.demo.dao.ProductDao;
import com.example.demo.dao.ReviewDao;
import com.example.demo.dao.UserDao;
import com.example.demo.entity.Categories;
import com.example.demo.entity.Products;
import com.example.demo.entity.Reviews;
import com.example.demo.entity.User;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDate;

@Component
@RequiredArgsConstructor
public class AddData
{
    private final CategoryDao categoriesRepository;
    private final ProductDao productsRepository;
    private final UserDao userRepository;
    private final ReviewDao reviewsRepository;

    public void seedData()
    {
            if (categoriesRepository.count() > 0)
            {
                return;
            }
            Categories cleanser = new Categories("Cleanser", "cleanser");
            Categories toner = new Categories("Toner", "toner");
            Categories serum = new Categories("Serum", "serum");
            Categories moisturizer = new Categories("Moisturizer", "moisturizer");
            Categories sunscreen = new Categories("Sunscreen", "sunscreen");
            Categories mask = new Categories("Mask", "mask");
            Categories eyeCare = new Categories("Eye Care", "eye-care");
            Categories lipCare = new Categories("Lip Care", "lip-care");

            categoriesRepository.save(cleanser);
            categoriesRepository.save(toner);
            categoriesRepository.save(serum);
            categoriesRepository.save(moisturizer);
            categoriesRepository.save(sunscreen);
            categoriesRepository.save(mask);
            categoriesRepository.save(eyeCare);
            categoriesRepository.save(lipCare);

            Products product1 = new Products(
                    "Gentle Hydrating Cleanser",
                    "A gentle daily cleanser that removes dirt and excess oil without stripping the skin.",
                    new BigDecimal("18.00"),
                    50,
                    Products.SkinType.NORMAL,
                    Products.StockStatus.INSTOCK,
                    LocalDate.of(2028,6,30),
                    "https://images.unsplash.com/photo-1556228720-195a672e8a03"
            );
            product1.setCategory(cleanser);

            Products product2 = new Products(
                    "Deep Cleansing Foam",
                    "A refreshing foaming cleanser designed to remove impurities and excess sebum.",
                    new BigDecimal("16.50"),
                    35,
                    Products.SkinType.OILY,
                    Products.StockStatus.INSTOCK,
                    LocalDate.of(2028,8,15),
                    "https://images.unsplash.com/photo-1556228578-8c89e6adf883"
            );
            product2.setCategory(cleanser);
            Products product3 = new Products(
                    "Calming Facial Toner",
                    "A lightweight toner that helps soothe sensitive skin and maintain skin hydration.",
                    new BigDecimal("22.00"),
                    40,
                    Products.SkinType.SENSITIVE,
                    Products.StockStatus.INSTOCK,
                    LocalDate.of(2028,5,20),
                    "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc"
            );
            product3.setCategory(toner);
            Products product4 = new Products(
                    "Vitamin C Brightening Serum",
                    "A brightening serum formulated to improve dull-looking skin and promote a radiant complexion.",
                    new BigDecimal("32.00"),
                    25,
                    Products.SkinType.ALL,
                    Products.StockStatus.INSTOCK,
                    LocalDate.of(2028,4,25),
                    "https://images.unsplash.com/photo-1620916566398-39f1143ab7be"
            );
            product4.setCategory(serum);

            Products product5 = new Products(
                    "Niacinamide Balance Serum",
                    "A lightweight serum that helps control excess oil and improve the appearance of pores.",
                    new BigDecimal("28.00"),
                    0,
                    Products.SkinType.OILY,
                    Products.StockStatus.OUT_OF_STOCK,
                    LocalDate.of(2028,9,1),
                    "https://images.unsplash.com/photo-1620916566398-39f1143ab7be"
            );
            product5.setCategory(serum);

            Products product6 = new Products(
                    "Daily Barrier Moisturizer",
                    "A lightweight moisturizer designed to support the skin barrier and provide lasting hydration.",
                    new BigDecimal("26.00"),
                    45,
                    Products.SkinType.NORMAL,
                    Products.StockStatus.INSTOCK,
                    LocalDate.of(2028,10,5),
                    "https://images.unsplash.com/photo-1556229010-6c3f2c9e6b1a"

            );
            product6.setCategory(moisturizer);

            Products product7 = new Products(
                    "Daily UV Protection SPF 50",
                    "A lightweight broad-spectrum sunscreen suitable for everyday use.",
                    new BigDecimal("29.00"),
                    60,
                    Products.SkinType.ALL,
                    Products.StockStatus.INSTOCK,
                    LocalDate.of(2028,12,1),
                    "https://images.unsplash.com/photo-1556228578-0d85b1a4d571"
            );
            product7.setCategory(sunscreen);

            Products product8 = new Products(
                    "Soothing Clay Mask",
                    "A gentle clay mask that helps absorb excess oil while leaving the skin feeling refreshed.",
                    new BigDecimal("21.00"),
                    22,
                    Products.SkinType.OILY,
                    Products.StockStatus.INSTOCK,
                    LocalDate.of(2028,5,5),
                    "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881"
            );

            product8.setCategory(mask);

            Products product9 = new Products(
                    "Brightening Eye Cream",
                    "A lightweight eye cream formulated to hydrate the delicate skin around the eyes.",
                    new BigDecimal("35.00"),
                    12,
                    Products.SkinType.ALL,
                    Products.StockStatus.INSTOCK,
                    LocalDate.of(2028,9,20),
                    "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19"
            );
            product9.setCategory(eyeCare);

            Products product10 = new Products(
                    "Nourishing Lip Balm",
                    "A nourishing lip balm that helps keep dry lips soft and moisturized.",
                    new BigDecimal("12.00"),
                    50,
                    Products.SkinType.ALL,
                    Products.StockStatus.INSTOCK,
                    LocalDate.of(2028,2,28),
                    "https://images.unsplash.com/photo-1586495777744-4413f21062fa"
            );

            product10.setCategory(lipCare);
            productsRepository.save(product1);
            productsRepository.save(product2);
            productsRepository.save(product3);
            productsRepository.save(product4);
            productsRepository.save(product5);
            productsRepository.save(product6);
            productsRepository.save(product7);
            productsRepository.save(product8);
            productsRepository.save(product9);
            productsRepository.save(product10);
        };

    public void addReview()
    {
            User john = userRepository.findByUsernameOrEmail("john")
                    .orElseThrow(() -> new RuntimeException("John not found"));
            Reviews review = new Reviews(
                    5,
                    "I really love the products. The quality is amazing!"
            );
            review.setUser(john);
            reviewsRepository.save(review);
    }
}
