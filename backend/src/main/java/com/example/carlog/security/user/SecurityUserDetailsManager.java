package com.example.carlog.security.user;

import com.example.carlog.model.User;
import com.example.carlog.repository.UserRepository;
import lombok.AllArgsConstructor;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
@AllArgsConstructor
public class SecurityUserDetailsManager implements UserDetailsService {

    private UserRepository repository;

    protected User findUserByUsername(String username) {
        return repository.findByUsername(username)
                .orElse(new User());
    }

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        return new SecurityUser(findUserByUsername(username));
    }
}
