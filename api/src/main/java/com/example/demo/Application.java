package com.example.demo;

import com.example.demo.dao.*;
import com.example.demo.entity.Categories;
import com.example.demo.entity.Products;
import com.example.demo.entity.Reviews;
import com.example.demo.entity.User;
import com.example.demo.product.ProductService;
import com.example.demo.security.AuthService;
import com.example.demo.test.AddData;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.ApplicationRunner;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Profile;

import java.math.BigDecimal;
import java.time.LocalDate;

@SpringBootApplication
@RequiredArgsConstructor
public class Application
{
    private final AuthService authService;
    private final AddData addData;
    private final UserDao userDao;
    private final ReviewDao reviewDao;
    private final ProductService productService;
    private final OrderDao orderDao;

    @Bean // @Profile("Dev")
    public ApplicationRunner runner()
    {
        return r ->
        {
            //System.out.println(productService.getUserHelp());
            authService.SampleInitData();
            addData.seedData();
            for(int i= 0; i <= 5 ;i++)
            {
                addData.addReview();
            }


        };
    }



    public static void main(String[] args)
    {
        SpringApplication.run(Application.class, args);
    }

}
