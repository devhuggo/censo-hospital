package com.censo.hospital.security;

import org.springframework.security.authentication.AbstractAuthenticationToken;
import org.springframework.security.core.GrantedAuthority;

import java.util.Collection;

public class FirebaseUserAuthentication extends AbstractAuthenticationToken {

    private final String uid;
    private final String email;

    public FirebaseUserAuthentication(String uid, String email, Collection<? extends GrantedAuthority> authorities) {
        super(authorities);
        this.uid = uid;
        this.email = email;
        setAuthenticated(true);
    }

    @Override
    public Object getCredentials() {
        return "";
    }

    @Override
    public Object getPrincipal() {
        return uid;
    }

    public String getEmail() {
        return email;
    }
}

