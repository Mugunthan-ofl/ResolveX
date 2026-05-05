package com.resolvex.server.dto;

import lombok.Data;

@Data
public class LoginResponse {
    private String id;
    private String _id;
    private String name;
    private String email;
    private String role;
    private String department;
    private String token;
}
