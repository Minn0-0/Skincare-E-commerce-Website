package com.example.demo.product;

import com.example.demo.dao.*;
import com.example.demo.dto.*;
import com.example.demo.entity.Orders;
import com.example.demo.entity.User;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Base64;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/product")
@RequiredArgsConstructor
public class ProductController
{
    private final ProductService productService;
    private final ProductDao productDao;
    private final CategoryDao categoryDao;
    private final UserDao userDao;
    private final UserHelpDao userHelpDao;
    private final OrderDao orderDao;
    private final StaffDao staffDao;

    @GetMapping("/roles")
    public List<RoleDto>  getAllRoles()
    {
        return productService.getAllRoles();
    }

    @GetMapping("/all")
    public List<ProductDto> getAllProducts()
    {
        return productService.getAllProducts();
    }

    @GetMapping("/categories")
    public List<CategoryDto> getAllCategories()
    {
        return productService.getAllCategories();
    }

    @GetMapping("/reviews")
    public List<ReviewDto> getAllReviews()
    {
        return productService.getAllReviews();
    }

    @PostMapping("/save-review")
    public ResponseEntity<ReviewDto> createReview(
            @RequestBody CreateReviewDto reviewDto,
            Authentication authentication
    )
    {
        User user = userDao.findByUsernameOrEmail(authentication.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));

        return ResponseEntity.ok(productService.saveReview(reviewDto, user));
    }

    @PostMapping("/save-user-help")
    public ResponseEntity<UserHelpDto> saveUserHelp(
            @RequestBody UserHelpDto userHelpDto
    )
    {
        return ResponseEntity.ok(productService.saveUserHelp(userHelpDto));
    }

    @GetMapping("/user-help")
    public List<UserHelpDto> getUserHelp()
    {
        return productService.getUserHelp();
    }

    @PostMapping("/add/{productId}")
    public ResponseEntity<Void> addToCart(
            @PathVariable UUID productId,
            Authentication authentication)
    {
        if (authentication == null)
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();

        productService.addToCart(productId, authentication);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/count")
    public ResponseEntity<Long> getCartCount(Authentication authentication)
    {
        if (authentication == null)
            return ResponseEntity.ok(0L);

        return ResponseEntity.ok(
                productService.getCartItemCount(authentication)
        );
    }

    @GetMapping("/cart")
    public List<CartItemDto> getCartItems(Authentication authentication)
    {
        return productService.getCartItems(authentication);
    }

    @PutMapping("/cart/{cartItemId}")
    public ResponseEntity<Void> updateCartItem(
            @PathVariable UUID cartItemId,
            @RequestParam int quantity,
            Authentication authentication)
    {
        productService.updateCartItem(cartItemId, quantity, authentication);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/create")
    public ResponseEntity<?> createOrder(
            @RequestBody CreateOrderDto dto,
            Authentication authentication)
    {
        try
        {
            return ResponseEntity.ok(
                    productService.createOrder(dto, authentication)
            );
        }
        catch (RuntimeException e)
        {
            return ResponseEntity
                    .status(HttpStatus.CONFLICT)
                    .body(e.getMessage());
        }
    }

    @GetMapping("/my-orders")
    public ResponseEntity<List<OrderDto>> getMyOrders(
            Authentication authentication)
    {
        return ResponseEntity.ok(
                productService.getMyOrders(authentication)
        );
    }

    @DeleteMapping("/cart/clear")
    public ResponseEntity<Void> clearCart(Authentication authentication)
    {
        if (authentication == null)
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();

        productService.clearCart(authentication);
        return ResponseEntity.ok().build();

    }

    @GetMapping("/profile")
    public ResponseEntity<UserProfileDto> getProfile(Authentication authentication)
    {
        if (authentication == null)
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();

        return ResponseEntity.ok(
                productService.getProfile(authentication.getName())
        );
    }

    @PutMapping("/profile")
    @PreAuthorize("hasAnyRole('STAFF', 'ADMIN','USER')")
    public UserProfileDto updateProfile(
            Authentication authentication,
            @RequestBody UpdateProfileDto dto)
    {
        return productService.updateProfile(
                authentication.getName(),
                dto
        );
    }

    @GetMapping("/orders")
    public ResponseEntity<List<UserOrderDto>> getOrdersByUsername(Authentication authentication)
    {
        if (authentication == null)
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();

        return ResponseEntity.ok(
                productService.getOrdersByUsername(authentication.getName())
        );
    }

    @PostMapping("/cancel/{orderId}")
    public ResponseEntity<Void> cancelOrder(
            @PathVariable UUID orderId)
    {
        productService.cancelOrder(orderId);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/user-orders")
    @PreAuthorize("hasAnyRole('STAFF', 'ADMIN')")
    public ResponseEntity<List<StaffOrderDto>> getOrders(
            @RequestParam(required = false) Orders.OrderStatus orderStatus,
            @RequestParam(required = false) Orders.PaymentStatus paymentStatus,
            @RequestParam(required = false) Orders.PaymentMethod paymentMethod
    )
    {
        return ResponseEntity.ok(productService.getOrders(paymentStatus,paymentMethod, orderStatus));
    }

    @PutMapping("/orders/{orderId}/status")
    public ResponseEntity<Void> updateOrderStatus(
            @PathVariable UUID orderId,
            @RequestParam Orders.OrderStatus status)
    {
        productService.updateOrderStatus(orderId, status);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{id}")
    public ResponseEntity<ProductDto> getProductById(@PathVariable UUID id)
    {
        return ResponseEntity.ok(productService.getProductById(id));
    }

    @PostMapping
    public ResponseEntity<ProductDto> createProduct(@RequestBody ProductRequestDto dto)
    {
        return new ResponseEntity<>(productService.createProduct(dto), HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ProductDto> updateProduct(@PathVariable UUID id, @RequestBody ProductRequestDto dto)
    {
        return ResponseEntity.ok(productService.updateProduct(id, dto));
    }

    @GetMapping("/brands")
    public List<BrandDto> getAllBrands()
    {
        return productService.getAllBrands();
    }

    @PostMapping("/create-staff")
    public ResponseEntity<Void> createStaff(@RequestBody CreateStaffDto dto)
    {
        productService.createStaff(dto);
        return ResponseEntity.status(HttpStatus.CREATED).build();
    }

    @GetMapping("/all-staff")
    public ResponseEntity<List<StaffDto>> getAllStaff()
    {
        List<StaffDto> staffList = staffDao
                .findAll()
                .stream()
                .map(staff -> new StaffDto(
                        staff.getId(),
                        staff.getUsername(),
                        staff.getEmail(),
                        staff.getPassword(),
                        staff.getPhoneNumber(),
                        staff.getAddress(),
                        staff.getDepartment()
                ))
                .toList();

        return ResponseEntity.ok(staffList);
    }

    @DeleteMapping("/staff/{id}")
    public ResponseEntity<Void> deleteStaff(@PathVariable UUID id) {
        productService.deleteStaff(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/all-users")
    public ResponseEntity<List<UserDto>> getAllCustomers() {
        return ResponseEntity.ok(productService.getAllCustomers());
    }

    @DeleteMapping("/users/{id}")
    public ResponseEntity<Void> deleteCustomer(@PathVariable UUID id) {
        productService.deleteCustomer(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/create-user")
    public ResponseEntity<Void> createUser(@RequestBody CreateUserDto userDto) {
        productService.createUser(userDto);
        return ResponseEntity.status(HttpStatus.CREATED).build();
    }


}
