package com.example.demo.product;

import com.example.demo.dao.*;
import com.example.demo.dto.*;
import com.example.demo.entity.*;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ProductService
{
    private final ProductDao productDao;
    private final CategoryDao categoryDao;
    private final RoleDao roleDao;
    private final ReviewDao reviewDao;
    private final UserDao userDao;
    private final UserHelpDao userHelpDao;
    private final CartDao cartDao;
    private final CartItemsDao cartItemsDao;
    private final OrderItemsDao orderItemsDao;
    private final OrderDao orderDao;
    private final PasswordEncoder passwordEncoder;
    private final BrandDao brandDao;
    private final StaffDao staffDao;

    public List<RoleDto> getAllRoles()
    {
        return roleDao.findAll()
                .stream()
                .map(role ->new RoleDto(
                        role.getId(),
                        role.getRoleName()
                )).toList();
    }

    public List<ProductDto> getAllProducts()
    {
        return productDao.findAll()
                .stream()
                .map(product -> new ProductDto(
                        product.getId(),
                        product.getName(),
                        product.getDescription(),
                        product.getPrice(),
                        product.getStockQuantity(),
                        product.getExpiredDate(),
                        product.getSkinType(),
                        product.getStockStatus(),
                        product.getProductImage(),
                        new CategoryDto(
                                product.getCategory().getId(),
                                product.getCategory().getName(),
                                product.getCategory().getSlug()
                        ),
                        product.getBrand() == null
                                ? null
                                : new BrandDto(
                                product.getBrand().getId(),
                                product.getBrand().getName(),
                                product.getBrand().getLogoUrl()
                        )
                )).toList();
    }

    public List<CategoryDto> getAllCategories()
    {
        return categoryDao
                .findAll()
                .stream()
                .map(category -> new CategoryDto(
                        category.getId(),
                        category.getName(),
                        category.getSlug()
                )).toList();

    }

    public List<ReviewDto> getAllReviews()
    {
        return reviewDao
                .findAll()
                .stream()
                .map(review -> new ReviewDto(
                        review.getId(),
                        review.getRating(),
                        review.getComment(),
                        review.getCreatedAt(),
                        review.getUser().getUsername()
                )).toList();
    }

    public ReviewDto saveReview(CreateReviewDto reviewDto, User user)
    {
        Reviews review = new Reviews(
                reviewDto.rating(),
                reviewDto.comment(),
                user
        );

        Reviews savedReview = reviewDao.save(review);

        return new ReviewDto(
                savedReview.getId(),
                savedReview.getRating(),
                savedReview.getComment(),
                savedReview.getCreatedAt(),
                savedReview.getUser().getUsername()
        );
    }

    public UserHelpDto saveUserHelp(UserHelpDto userHelpDto)
    {
        UserHelp userHelp = new UserHelp(
                userHelpDto.name(),
                userHelpDto.email(),
                userHelpDto.subject(),
                userHelpDto.message()
        );
        userHelpDao.save(userHelp);

        return new UserHelpDto(
                userHelp.getName(),
                userHelp.getEmail(),
                userHelp.getSubject(),
                userHelp.getMessage()
        );
    }


    public List<UserHelpDto> getUserHelp()
    {
        return userHelpDao.findAll()
                .stream()
                .map(userhelp -> new UserHelpDto(
                        userhelp.getName(),
                        userhelp.getEmail(),
                        userhelp.getSubject(),
                        userhelp.getMessage()
        )).toList();

    }

    @Transactional
    public void addToCart(UUID productId, Authentication authentication)
    {
        User user = userDao.findByUsernameOrEmail(authentication.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));
        Products product = productDao.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));
        Cart cart = cartDao.findByUserId(user.getId())
                .orElseGet(() ->
                {
                    Cart newCart = new Cart();
                    newCart.setUser(user);
                    return cartDao.save(newCart);
                });
        CartItems cartItem = cartItemsDao
                .findByCartIdAndProductId(cart.getId(), productId)
                .orElse(null);
        if (cartItem == null)
        {
            cartItem = new CartItems();
            cartItem.setCart(cart);
            cartItem.setProduct(product);
            cartItem.setQuantity(1);
        }
        else
        {
            cartItem.setQuantity(cartItem.getQuantity() + 1);
        }
        cartItemsDao.save(cartItem);
    }

    @Transactional(readOnly = true)
    public long getCartItemCount(Authentication authentication)
    {
        User user = userDao.findByUsernameOrEmail(authentication.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));
        Cart cart = cartDao.findByUserId(user.getId())
                .orElse(null);
        if (cart == null)
            return 0;
        return cart.getCartItems()
                .stream()
                .mapToLong(CartItems::getQuantity)
                .sum();
    }

    @Transactional
    public List<CartItemDto> getCartItems(Authentication authentication)
    {
        User user = userDao.findByUsernameOrEmail(authentication.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));
        Cart cart = cartDao.findByUserId(user.getId()).orElse(null);
        if (cart == null)
            return List.of();
        return cartItemsDao.findByCartId(cart.getId())
                .stream()
                .map(item -> new CartItemDto(
                        item.getId(),
                        item.getProduct().getId(),
                        item.getProduct().getName(),
                        item.getProduct().getProductImage(),
                        item.getProduct().getPrice(),
                        item.getQuantity()
                ))
                .toList();
    }

    @Transactional
    public void updateCartItem(UUID cartItemId, int quantity, Authentication authentication)
    {
        User user = userDao.findByUsernameOrEmail(authentication.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Cart cart = cartDao.findByUserId(user.getId())
                .orElseThrow(() -> new RuntimeException("Cart not found"));

        CartItems cartItem = cartItemsDao.findById(cartItemId)
                .orElseThrow(() -> new RuntimeException("Cart item not found"));

        if (!cartItem.getCart().getId().equals(cart.getId()))
            throw new RuntimeException("Unauthorized cart item");
        if (quantity <= 0)
        {
            cartItemsDao.delete(cartItem);
            return;
        }
        cartItem.setQuantity(quantity);
        cartItemsDao.save(cartItem);
    }

    @Transactional
    public OrderDto createOrder(
            CreateOrderDto dto,
            Authentication authentication)
    {
        User user = userDao.findByUsernameOrEmail(authentication.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Cart cart = cartDao.findByUserId(user.getId())
                .orElseThrow(() -> new RuntimeException("Cart not found"));

        List<CartItems> cartItems = cartItemsDao.findByCartId(cart.getId());

        if (cartItems.isEmpty())
            throw new RuntimeException("Cart is empty");

        StringBuilder stockError = new StringBuilder();

        for (CartItems cartItem : cartItems)
        {
            Products product = productDao.findByIdForUpdate(
                    cartItem.getProduct().getId()
            ).orElseThrow(() -> new RuntimeException("Product not found"));

            int quantity = cartItem.getQuantity();

            if (product.getStockQuantity() < quantity)
            {
                stockError.append("• ")
                        .append(product.getName())
                        .append(": You ordered ")
                        .append(quantity)
                        .append(", but only ")
                        .append(product.getStockQuantity())
                        .append(" are available.\n");
            }
        }

        if (!stockError.isEmpty())
        {
            throw new RuntimeException(
                    "Not enough stock:\n" + stockError
            );
        }

        BigDecimal totalAmount = BigDecimal.ZERO;

        Orders order = new Orders();
        order.setUser(user);
        order.setAddress(dto.address());
        order.setPhoneNumber(dto.phoneNumber());
        order.setPaymentMethod(dto.paymentMethod());
        order.setTransactionId(dto.transactionId());
        order.setImage(dto.image());
        order.setOrderStatus(Orders.OrderStatus.PENDING);
        order.setPaymentStatus(Orders.PaymentStatus.PENDING);

        order = orderDao.save(order);

        for (CartItems cartItem : cartItems)
        {
            Products product = productDao.findByIdForUpdate(
                    cartItem.getProduct().getId()
            ).orElseThrow(() -> new RuntimeException("Product not found"));

            int quantity = cartItem.getQuantity();

            product.setStockQuantity(
                    product.getStockQuantity() - quantity
            );

            productDao.save(product);

            BigDecimal itemTotal = product.getPrice()
                    .multiply(BigDecimal.valueOf(quantity));

            totalAmount = totalAmount.add(itemTotal);

            OrderItems orderItem = new OrderItems(
                    quantity,
                    product.getPrice()
            );

            orderItem.setOrder(order);
            orderItem.setProduct(product);

            orderItemsDao.save(orderItem);
            order.getOrderItems().add(orderItem);
        }

        order.setTotalAmount(totalAmount);
        order = orderDao.save(order);

        cartItemsDao.deleteAll(cartItems);

        return toDto(order);
    }

    @PreAuthorize("hasAnyRole('STAFF', 'ADMIN')")
    @Transactional
    public void cancelOrder(UUID orderId)
    {
        Orders order = orderDao.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        if (order.getOrderStatus() != Orders.OrderStatus.PENDING)
            throw new RuntimeException("Order cannot be cancelled");

        for (OrderItems item : order.getOrderItems())
        {
            Products product = productDao.findByIdForUpdate(
                    item.getProduct().getId()
            ).orElseThrow(() -> new RuntimeException("Product not found"));

            product.setStockQuantity(
                    product.getStockQuantity() + item.getQuantity()
            );

            productDao.save(product);
        }

        order.setOrderStatus(Orders.OrderStatus.CANCELLED);
        order.setPaymentStatus(Orders.PaymentStatus.FAILED);

        orderDao.save(order);
    }

    @Transactional(readOnly = true)
    public List<OrderDto> getMyOrders(Authentication authentication)
    {
        User user = userDao.findByUsernameOrEmail(authentication.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));
        return orderDao.findByUserId(user.getId())
                .stream()
                .map(this::toDto)
                .toList();
    }

    private OrderDto toDto(Orders order)
    {
        List<OrderItemDto> orderItems = order.getOrderItems()
                .stream()
                .map(item -> new OrderItemDto(
                        item.getId(),
                        item.getQuantity(),
                        item.getPrice(),
                        new OrderItemDto.ProductInfo(
                                item.getProduct().getId(),
                                item.getProduct().getName(),
                                item.getProduct().getProductImage()
                        )
                ))
                .toList();

        return new OrderDto(
                order.getId(),
                order.getTotalAmount(),
                order.getAddress(),
                order.getTransactionId(),
                order.getImage(),
                order.getPaymentMethod(),
                order.getOrderStatus(),
                order.getPaymentStatus(),
                orderItems
        );
    }

    @Transactional
    public void clearCart(Authentication authentication)
    {
        User user = userDao.findByUsernameOrEmail(authentication.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Cart cart = cartDao.findByUserId(user.getId())
                .orElse(null);
        if (cart == null)
            return;
        cartItemsDao.deleteAll(cartItemsDao.findByCartId(cart.getId()));
    }

    public UserProfileDto getProfile(String username)
    {
        User user = userDao.findByUsernameOrEmail(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return new UserProfileDto(
                user.getId().toString(),
                user.getUsername(),
                user.getEmail(),
                user.getPhoneNumber(),
                user.getAddress()
        );
    }
    public UserProfileDto updateProfile(String username, UpdateProfileDto dto)
    {
        User user = userDao.findByUsernameOrEmail(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.setUsername(dto.username());
        user.setEmail(dto.email());
        user.setPhoneNumber(dto.phoneNumber());
        user.setAddress(dto.address());
        if (dto.password() != null && !dto.password().isBlank())
        {
            user.setPassword(passwordEncoder.encode(dto.password()));
        }
        User savedUser = userDao.save(user);
        return new UserProfileDto(
                savedUser.getId().toString(),
                savedUser.getUsername(),
                savedUser.getEmail(),
                savedUser.getPhoneNumber(),
                savedUser.getAddress()
        );
    }

    public List<UserOrderDto> getOrdersByUsername(String username)
    {
        return orderDao.findByUserUsername(username)
                .stream()
                .map(this::toOrderDto)
                .toList();
    }

    private UserOrderDto toOrderDto(Orders order)
    {
        return new UserOrderDto(
                order.getId(),
                order.getAddress(),
                order.getImage(),
                order.getOrderStatus(),
                order.getPaymentMethod(),
                order.getPaymentStatus(),
                order.getPhoneNumber(),
                order.getTotalAmount(),
                order.getTransactionId(),
                order.getOrderAt()
        );
    }

    @Transactional(readOnly = true)
    public List<StaffOrderDto> getOrders(
            Orders.PaymentStatus paymentStatus,
            Orders.PaymentMethod paymentMethod,
            Orders.OrderStatus orderStatus
            )
    {
        List<Orders> orders = orderDao.findOrdersWithFilters(orderStatus, paymentStatus, paymentMethod);

        return orders.stream()
                .map(order -> new StaffOrderDto(
                        order.getId(),
                        order.getUser().getUsername(),
                        order.getUser().getPhoneNumber(),
                        order.getPhoneNumber(),
                        order.getUser().getEmail(),
                        order.getAddress(),
                        order.getPaymentMethod(),
                        order.getTransactionId(),
                        order.getImage(),
                        order.getTotalAmount(),
                        order.getOrderStatus(),
                        order.getPaymentStatus(),
                        order.getOrderAt(),
                        order.getOrderItems().stream()
                                .map(item -> new StaffOrderItemDto(
                                        item.getId(),
                                        item.getProduct().getName(),
                                        item.getProduct().getProductImage(),
                                        item.getQuantity(),
                                        item.getPrice(),
                                        item.getProduct().getCategory() != null
                                                ? item.getProduct().getCategory().getName()
                                                : null,
                                        item.getProduct().getBrand() != null
                                                ? item.getProduct().getBrand().getName()
                                                : null
                                ))
                                .toList()
                ))
                .toList();
    }

    @Transactional
    public Orders updateOrderStatus(UUID orderId, Orders.OrderStatus status)
    {
        Orders order = orderDao.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        order.setOrderStatus(status);

        if (status == Orders.OrderStatus.CONFIRMED)
        {
            if (order.getPaymentMethod() != Orders.PaymentMethod.CASH_ON_DELIVERY)
            {
                order.setPaymentStatus(Orders.PaymentStatus.PAID);
            }
        }
        else if (status == Orders.OrderStatus.PROCESSING)
        {
            // PROCESSING ရောက်သွားတဲ့အခါ ငွေပေးချေမှု အခြေအနေကို PENDING လို့ ပြန်မပြောင်းတော့ပါ
            // Digital Pay ဆိုရင် PAID အတိုင်း ဆက်ရှိနေပါမယ်၊ COD ဆိုရင် PENDING အတိုင်း ဆက်ရှိနေပါမယ်
        }
        else if (status == Orders.OrderStatus.DELIVERED)
        {
            if (order.getPaymentMethod() == Orders.PaymentMethod.CASH_ON_DELIVERY)
            {
                order.setPaymentStatus(Orders.PaymentStatus.PAID);
            }
            // Digital Pay က PROCESSING အဆင့်မှာ PAID ဖြစ်ပြီးသားမို့ DELIVERED ရောက်ရင်လည်း PAID အတိုင်း ဆက်ရှိနေပါမယ်
        }
        else if (status == Orders.OrderStatus.CANCELLED)
        {
            if (order.getPaymentStatus() == Orders.PaymentStatus.PAID)
            {
                order.setPaymentStatus(Orders.PaymentStatus.REFUNDED);
            }
            else
            {
                order.setPaymentStatus(Orders.PaymentStatus.FAILED);
            }
        }
        return orderDao.save(order);
    }
    public ProductDto getProductById(UUID id)
    {
        Products product = productDao.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        return toDto(product);
    }

    public ProductDto createProduct(ProductRequestDto dto)
    {
        Categories category = categoryDao.findById(dto.categoryId())
                .orElseThrow(() -> new RuntimeException("Category not found"));

        Brand brand = brandDao.findById(dto.brandId())
                .orElseThrow(() -> new RuntimeException("Brand not found"));

        Products product = new Products(
                dto.name(),
                dto.description(),
                dto.price(),
                dto.stock_quantity(),
                dto.skinType(),
                dto.stockStatus(),
                dto.expiredDate(),
                dto.productImage()
        );

        product.setCategory(category);
        product.setBrand(brand);

        Products savedProduct = productDao.save(product);

        return toDto(savedProduct);
    }

    public ProductDto updateProduct(UUID id, ProductRequestDto dto)
    {
        Products product = productDao.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        Categories category = categoryDao.findById(dto.categoryId())
                .orElseThrow(() -> new RuntimeException("Category not found"));

        Brand brand = brandDao.findById(dto.brandId())
                .orElseThrow(() -> new RuntimeException("Brand not found"));

        product.setName(dto.name());
        product.setDescription(dto.description());
        product.setPrice(dto.price());
        product.setStockQuantity(dto.stock_quantity());
        product.setExpiredDate(dto.expiredDate());
        product.setSkinType(dto.skinType());
        product.setStockStatus(dto.stockStatus());
        product.setProductImage(dto.productImage());
        product.setCategory(category);
        product.setBrand(brand);

        Products updatedProduct = productDao.save(product);

        return toDto(updatedProduct);
    }

    private ProductDto toDto(Products product)
    {
        return new ProductDto(
                product.getId(),
                product.getName(),
                product.getDescription(),
                product.getPrice(),
                product.getStockQuantity(),
                product.getExpiredDate(),
                product.getSkinType(),
                product.getStockStatus(),
                product.getProductImage(),
                new CategoryDto(
                        product.getCategory().getId(),
                        product.getCategory().getName(),
                        product.getCategory().getSlug()
                ),
                new BrandDto(
                        product.getBrand().getId(),
                        product.getBrand().getName(),
                        product.getBrand().getLogoUrl()
                )
        );
    }

    public List<BrandDto> getAllBrands()
    {
        return brandDao
                .findAll()
                .stream()
                .map(brand -> new BrandDto(
                    brand.getId(),
                    brand.getName(), brand.getLogoUrl())
                ).toList();
    }

    @Transactional
    public void createStaff(CreateStaffDto staffDto) {
        Role staffRole = roleDao.findByRoleName("ROLE_STAFF")
                .orElseThrow(() -> new RuntimeException("Staff role not found"));

        Staff staff = new Staff(
                staffDto.username(),
                staffDto.email(),
                passwordEncoder.encode(staffDto.password()),
                staffDto.phoneNumber(),
                staffDto.address(),
                staffDto.department()
        );
        staff.setRole(staffRole);
        staffDao.save(staff);
    }

    @Transactional
    public void deleteStaff(UUID id) {
        Staff staff = staffDao.findById(id)
                .orElseThrow(() -> new RuntimeException("Staff not found"));
        staffDao.delete(staff);

    }

    public List<UserDto> getAllCustomers() {
        return userDao.findAll().stream()
                .filter(user -> user.getRole() != null
                        && user.getRole().getRoleName().equals("ROLE_USER"))
                .map(user -> new UserDto(
                        user.getId(),
                        user.getUsername(),
                        user.getEmail(),
                        user.getPhoneNumber(),
                        user.getAddress()
                ))
                .toList();
    }

    @Transactional
    public void deleteCustomer(UUID id) {
        User user = userDao.findById(id)
                .orElseThrow(() -> new RuntimeException("Customer not found"));

        if (user.getRole() == null
                || !user.getRole().getRoleName().equals("ROLE_USER")) {
            throw new RuntimeException("The specified account is not a customer");
        }

        userDao.delete(user);
    }

    @Transactional
    public void createUser(CreateUserDto userDto) {
        Role userRole = roleDao.findByRoleName("ROLE_USER")
                .orElseThrow(() -> new RuntimeException("User role not found"));

        User user = new User(
                userDto.username(),
                userDto.email(),
                passwordEncoder.encode(userDto.password()),
                userDto.phoneNumber(),
                userDto.address()
        );
        user.setRole(userRole);
        userDao.save(user);
    }


}



