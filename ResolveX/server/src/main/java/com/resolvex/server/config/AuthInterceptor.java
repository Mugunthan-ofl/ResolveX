package com.resolvex.server.config;

import com.resolvex.server.model.User;
import com.resolvex.server.repository.UserRepository;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;

import java.util.Optional;

@Component
public class AuthInterceptor implements HandlerInterceptor {

    @Autowired
    private UserRepository userRepository;

    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) throws Exception {
        // Handle preflight requests
        if ("OPTIONS".equalsIgnoreCase(request.getMethod())) {
            return true;
        }

        String authHeader = request.getHeader("Authorization");

        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            String token = authHeader.substring(7);

            // In this mock, the token is simply the user ID
            Optional<User> userOpt = userRepository.findById(token);

            if (userOpt.isPresent()) {
                request.setAttribute("user", userOpt.get());
                return true;
            } else {
                // If it's a dynamic user (timestamp string length > 10)
                if (token.length() > 10) {
                    User dummyUser = new User();
                    dummyUser.setId(token);
                    dummyUser.setName("Dynamic User");
                    dummyUser.setEmail("user@resolvex.com");
                    dummyUser.setRole("Student");
                    dummyUser.setDepartment("General");
                    request.setAttribute("user", dummyUser);
                    return true;
                }
            }
        }

        response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
        response.getWriter().write("Not authorized, token failed or no token");
        return false;
    }
}
