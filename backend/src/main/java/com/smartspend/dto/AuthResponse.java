package com.smartspend.dto;

public class AuthResponse {

    private String accessToken;
    private String tokenType;
    private Long userId;
    private String name;
    private String email;

    public AuthResponse(String accessToken, Long userId,
                        String name, String email) {
        this.accessToken = accessToken;
        this.tokenType = "Bearer";
        this.userId = userId;
        this.name = name;
        this.email = email;
    }

    public String getAccessToken() {
        return accessToken;
    }

    public String getTokenType() {
        return tokenType;
    }

    public Long getUserId() {
        return userId;
    }

    public String getName() {
        return name;
    }

    public String getEmail() {
        return email;
    }
}