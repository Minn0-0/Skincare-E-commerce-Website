package com.example.demo.security;

import com.example.demo.dao.AdminDao;
import com.example.demo.dao.RoleDao;
import com.example.demo.dao.StaffDao;
import com.example.demo.dao.UserDao;
import com.example.demo.entity.Admin;
import com.example.demo.entity.Role;
import com.example.demo.entity.Staff;
import com.example.demo.entity.User;
import com.example.demo.jwt.TokenService;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.stereotype.Service;

import java.util.Map;
import java.util.Objects;

@Service
@RequiredArgsConstructor
public class AuthService
{
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final RoleDao roleDao;
    private final UserDao userDao;
    private final AdminDao adminDao;
    private final StaffDao staffDao;
    private final TokenService tokenService;
    private final UserDetailsService userDetailsService;

    public Map<String,String> login(String userNameEmail, String password){
        var auth=new UsernamePasswordAuthenticationToken(userNameEmail,password);
        Authentication authentication=authenticationManager.authenticate(auth);
        SecurityContextHolder.getContext().setAuthentication(authentication);

        String accessToken =tokenService.generateAccessToken(authentication);
        String refreshToken =tokenService.generateRefreshToken(authentication);

        return Map.of(
                "accessToken",accessToken,
                "refreshToken",refreshToken
        );

    }

    public Map<String,String> refreshToken(String refreshToken)
    {
        Jwt jwt=tokenService.decodeToken(refreshToken);
        String type =jwt.getClaimAsString("type");
        if(!"REFRESH".equals(type)){
            throw new IllegalArgumentException("Invalid token type");
        }
        String username= jwt.getSubject();
        UserDetails userDetails=userDetailsService.loadUserByUsername(username);
        Authentication auth=new UsernamePasswordAuthenticationToken(
                userDetails,null,userDetails.getAuthorities()
        );
        String newAccessToken =tokenService.generateAccessToken(auth);
        return Map.of(
                "accessToken",newAccessToken,
                "refreshToken",refreshToken
        );
    }

    @Transactional
    public void addNewStaff(String username,
                            String email,
                            String password,
                            String phoneNumber,
                            String address,
                            String department)
    {
        var staff = new Staff(username,
                email,
                passwordEncoder.encode(password),
                phoneNumber,
                address,
                department);
        staff.setRole(roleDao.findByRoleName("ROLE_STAFF")
                .orElseThrow(() -> new RuntimeException("Role not found")));
        staffDao.save(staff);

    }

    @Transactional
    public void SampleInitData()
    {
        Role userRole = new Role();
        userRole.setRoleName("ROLE_USER");

        Role adminRole = new Role();
        adminRole.setRoleName("ROLE_ADMIN");

        Role staffRole = new Role();
        staffRole.setRoleName("ROLE_STAFF");

        // Normal User
        User user = new User(
                "john",
                "john@gmail.com",
                passwordEncoder.encode("123456"),
                "09123456789",
                "Yangon"
        );
        user.setRole(userRole);

        // Admin
        Admin admin = new Admin(
                "admin",
                "admin@gmail.com",
                passwordEncoder.encode("123456"),
                "09987654321",
                "Yangon",
                Admin.AdminLevel.SUPER_ADMIN
        );
        admin.setRole(adminRole);

        // Staff
        Staff staff = new Staff(
                "staff",
                "staff@gmail.com",
                passwordEncoder.encode("123456"),
                "09876543210",
                "Yangon",
                "Sale"
        );

        staff.setRole(staffRole);
        // Save
        roleDao.save(userRole);
        roleDao.save(adminRole);
        roleDao.save(staffRole);
        userDao.save(user);
        adminDao.save(admin);
        staffDao.save(staff);

    }
}
