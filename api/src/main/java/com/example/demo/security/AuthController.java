package com.example.demo.security;

import com.example.demo.dto.LoginRequest;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController
{
    private final AuthService authService;

    public record RefreshRequest(
            @NotEmpty(message = "Refresh token is required")
            @NotBlank(message = "Refresh token cannot be blank")
            String refreshToken){}

    @PostMapping("/login")
    public Map<String,String> login(@RequestBody @Valid LoginRequest loginRequest){
        return authService.login(loginRequest.usernameEmail(),
                loginRequest.password());
    }

    @PostMapping("/refresh")
    public Map<String,String> refreshToken(@RequestBody @Valid RefreshRequest request)
    {
        return authService.refreshToken(request.refreshToken);
    }
}
