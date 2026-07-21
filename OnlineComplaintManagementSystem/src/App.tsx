// @ts-nocheck
import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  User as UserIcon, 
  FileText, 
  MessageSquare, 
  PlusCircle, 
  CheckCircle, 
  Search, 
  ArrowRight, 
  Copy, 
  Code2, 
  FolderTree, 
  Settings, 
  Database, 
  AlertCircle, 
  LogOut, 
  LogIn, 
  UserPlus, 
  Clock, 
  Filter, 
  Send, 
  RefreshCw,
  Eye
} from 'lucide-react';
import { Role, Category, Priority, Status, User, Complaint, Comment, ApiLog } from './types';

// Source code string to display in code explorer
const javaCode = `package com.srijita.complaintapp;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Component;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.filter.OncePerRequestFilter;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.io.IOException;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;
import java.util.stream.Collectors;

@SpringBootApplication
public class ComplaintAppApplication {
    public static void main(String[] args) {
        SpringApplication.run(ComplaintAppApplication.class, args);
    }

    @Bean
    public WebMvcConfigurer corsConfigurer() {
        return new WebMvcConfigurer() {
            @Override
            public void addCorsMappings(CorsRegistry registry) {
                registry.addMapping("/**")
                        .allowedOrigins("*")
                        .allowedMethods("*")
                        .allowedHeaders("*");
            }
        };
    }
}

// ==========================================
// ENUMS
// ==========================================

public enum Role {
    USER, ADMIN
}

public enum Category {
    TECHNICAL, BILLING, DELIVERY, OTHERS
}

public enum Priority {
    LOW, MEDIUM, HIGH, CRITICAL
}

public enum Status {
    PENDING, IN_PROGRESS, RESOLVED, CLOSED
}

// ==========================================
// MODELS
// ==========================================

public class User {
    private Long id;
    private String username;
    private String password;
    private String email;
    private Role role;
    private String token;

    public User() {}

    public User(Long id, String username, String password, String email, Role role) {
        this.id = id;
        this.username = username;
        this.password = password;
        this.email = email;
        this.role = role;
    }

    // Getters and Setters...
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public Role getRole() { return role; }
    public void setRole(Role role) { this.role = role; }
    public String getToken() { return token; }
    public void setToken(String token) { this.token = token; }
}

public class Complaint {
    private Long id;
    private String title;
    private String description;
    private Category category;
    private Priority priority;
    private Status status;
    private Long userId;
    private String createdBy;
    private Long assignedAdminId;
    private String assignedAdminName;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private List<Comment> comments = new ArrayList<>();

    public Complaint() {}

    // Getters and Setters...
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public Category getCategory() { return category; }
    public void setCategory(Category category) { this.category = category; }
    public Priority getPriority() { return priority; }
    public void setPriority(Priority priority) { this.priority = priority; }
    public Status getStatus() { return status; }
    public void setStatus(Status status) { this.status = status; }
    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }
    public String getCreatedBy() { return createdBy; }
    public void setCreatedBy(String createdBy) { this.createdBy = createdBy; }
    public Long getAssignedAdminId() { return assignedAdminId; }
    public void setAssignedAdminId(Long assignedAdminId) { this.assignedAdminId = assignedAdminId; }
    public String getAssignedAdminName() { return assignedAdminName; }
    public void setAssignedAdminName(String assignedAdminName) { this.assignedAdminName = assignedAdminName; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
    public List<Comment> getComments() { return comments; }
    public void setComments(List<Comment> comments) { this.comments = comments; }
}

public class Comment {
    private Long id;
    private Long complaintId;
    private String commentText;
    private String authorName;
    private Role authorRole;
    private LocalDateTime createdAt;

    public Comment() {}

    public Comment(Long id, Long complaintId, String commentText, String authorName, Role authorRole, LocalDateTime createdAt) {
        this.id = id;
        this.complaintId = complaintId;
        this.commentText = commentText;
        this.authorName = authorName;
        this.authorRole = authorRole;
        this.createdAt = createdAt;
    }

    // Getters and Setters...
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Long getComplaintId() { return complaintId; }
    public void setComplaintId(Long complaintId) { this.complaintId = complaintId; }
    public String getCommentText() { return commentText; }
    public void setCommentText(String commentText) { this.commentText = commentText; }
    public String getAuthorName() { return authorName; }
    public void setAuthorName(String authorName) { this.authorName = authorName; }
    public Role getAuthorRole() { return authorRole; }
    public void setAuthorRole(Role authorRole) { this.authorRole = authorRole; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}

// ==========================================
// DTOs
// ==========================================

public class RegisterRequest {
    @NotBlank(message = "Username cannot be blank")
    @Size(min = 3, max = 20, message = "Username must be between 3 and 20 characters")
    private String username;

    @NotBlank(message = "Password cannot be blank")
    @Size(min = 6, message = "Password must be at least 6 characters")
    private String password;

    @NotBlank(message = "Email cannot be blank")
    @Email(message = "Invalid email format")
    private String email;

    @NotNull(message = "Role is required")
    private Role role;

    // Getters and Setters...
}

public class LoginRequest {
    @NotBlank(message = "Username is required")
    private String username;

    @NotBlank(message = "Password is required")
    private String password;

    // Getters and Setters...
}

public class ComplaintRequest {
    @NotBlank(message = "Title cannot be blank")
    @Size(max = 100, message = "Title cannot exceed 100 characters")
    private String title;

    @NotBlank(message = "Description cannot be blank")
    private String description;

    @NotNull(message = "Category is required")
    private Category category;

    @NotNull(message = "Priority is required")
    private Priority priority;

    // Getters and Setters...
}

public class CommentRequest {
    @NotBlank(message = "Comment text cannot be blank")
    private String commentText;

    // Getters and Setters...
}

public class AssignRequest {
    @NotNull(message = "Admin ID is required")
    private Long adminId;

    // Getters and Setters...
}

public class StatusUpdateRequest {
    @NotNull(message = "Status is required")
    private Status status;

    // Getters and Setters...
}

public class ApiResponse<T> {
    private boolean success;
    private String message;
    private T data;
    private String timestamp;

    public ApiResponse(boolean success, String message, T data) {
        this.success = success;
        this.message = message;
        this.data = data;
        this.timestamp = DateTimeUtil.format(LocalDateTime.now());
    }

    // Getters and Setters...
}

// ==========================================
// EXCEPTIONS & GLOBAL HANDLER
// ==========================================

@ResponseStatus(HttpStatus.NOT_FOUND)
public class ResourceNotFoundException extends RuntimeException {
    public ResourceNotFoundException(String message) { super(message); }
}

@ResponseStatus(HttpStatus.UNAUTHORIZED)
public class UnauthorizedException extends RuntimeException {
    public UnauthorizedException(String message) { super(message); }
}

@ResponseStatus(HttpStatus.FORBIDDEN)
public class ForbiddenException extends RuntimeException {
    public ForbiddenException(String message) { super(message); }
}

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<ApiResponse<Void>> handleNotFound(ResourceNotFoundException ex) {
        ApiResponse<Void> response = new ApiResponse<>(false, ex.getMessage(), null);
        return new ResponseEntity<>(response, HttpStatus.NOT_FOUND);
    }

    @ExceptionHandler(UnauthorizedException.class)
    public ResponseEntity<ApiResponse<Void>> handleUnauthorized(UnauthorizedException ex) {
        ApiResponse<Void> response = new ApiResponse<>(false, ex.getMessage(), null);
        return new ResponseEntity<>(response, HttpStatus.UNAUTHORIZED);
    }

    @ExceptionHandler(ForbiddenException.class)
    public ResponseEntity<ApiResponse<Void>> handleForbidden(ForbiddenException ex) {
        ApiResponse<Void> response = new ApiResponse<>(false, ex.getMessage(), null);
        return new ResponseEntity<>(response, HttpStatus.FORBIDDEN);
    }

    @ExceptionHandler(org.springframework.web.bind.MethodArgumentNotValidException.class)
    public ResponseEntity<ApiResponse<Map<String, String>>> handleValidationExceptions(
            org.springframework.web.bind.MethodArgumentNotValidException ex) {
        Map<String, String> errors = new HashMap<>();
        ex.getBindingResult().getFieldErrors().forEach(error -> 
            errors.put(error.getField(), error.getDefaultMessage())
        );
        ApiResponse<Map<String, String>> response = new ApiResponse<>(false, "Validation failed", errors);
        return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ApiResponse<Void>> handleGeneralException(Exception ex) {
        ApiResponse<Void> response = new ApiResponse<>(false, "An error occurred: " + ex.getMessage(), null);
        return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
    }
}

// ==========================================
// UTILITY
// ==========================================

public class DateTimeUtil {
    private static final DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");

    public static String format(LocalDateTime dateTime) {
        if (dateTime == null) return null;
        return dateTime.format(formatter);
    }
}

// ==========================================
// DATABASE (IN MEMORY REPOSITORY)
// ==========================================

@Component
public class MemoryDatabase {
    private final Map<Long, User> users = new ConcurrentHashMap<>();
    private final Map<String, User> usersByToken = new ConcurrentHashMap<>();
    private final Map<Long, Complaint> complaints = new ConcurrentHashMap<>();
    
    private final AtomicLong userCounter = new AtomicLong(1);
    private final AtomicLong complaintCounter = new AtomicLong(1);
    private final AtomicLong commentCounter = new AtomicLong(1);

    public MemoryDatabase() {
        // Seed default Admin
        User admin = new User(userCounter.getAndIncrement(), "admin", "admin123", "admin@complaintapp.com", Role.ADMIN);
        users.put(admin.getId(), admin);
        
        // Seed default User
        User user = new User(userCounter.getAndIncrement(), "srijita", "user123", "srijita@complaintapp.com", Role.USER);
        users.put(user.getId(), user);
    }

    public Optional<User> findUserByUsername(String username) {
        return users.values().stream()
                .filter(u -> u.getUsername().equalsIgnoreCase(username))
                .findFirst();
    }

    public Optional<User> findUserById(Long id) {
        return Optional.ofNullable(users.get(id));
    }

    public User saveUser(User user) {
        if (user.getId() == null) {
            user.setId(userCounter.getAndIncrement());
        }
        users.put(user.getId(), user);
        return user;
    }

    public void saveUserToken(User user, String token) {
        user.setToken(token);
        usersByToken.put(token, user);
    }

    public Optional<User> findUserByToken(String token) {
        if (token == null || token.isEmpty()) return Optional.empty();
        return Optional.ofNullable(usersByToken.get(token));
    }

    public void removeUserToken(String token) {
        if (token != null) {
            User user = usersByToken.remove(token);
            if (user != null) {
                user.setToken(null);
            }
        }
    }

    public Complaint saveComplaint(Complaint complaint) {
        if (complaint.getId() == null) {
            complaint.setId(complaintCounter.getAndIncrement());
            complaint.setCreatedAt(LocalDateTime.now());
        }
        complaint.setUpdatedAt(LocalDateTime.now());
        complaints.put(complaint.getId(), complaint);
        return complaint;
    }

    public Optional<Complaint> findComplaintById(Long id) {
        return Optional.ofNullable(complaints.get(id));
    }

    public List<Complaint> findAllComplaints() {
        return new ArrayList<>(complaints.values());
    }

    public List<Complaint> findComplaintsByUserId(Long userId) {
        return complaints.values().stream()
                .filter(c -> c.getUserId().equals(userId))
                .collect(Collectors.toList());
    }

    public Long getNextCommentId() {
        return commentCounter.getAndIncrement();
    }
}

// ==========================================
// SECURITY / FILTER
// ==========================================

@Component
public class TokenManager {
    public String generateToken() {
        return UUID.randomUUID().toString();
    }
}

@Component
public class AuthFilter extends OncePerRequestFilter {
    private final MemoryDatabase database;

    public AuthFilter(MemoryDatabase database) {
        this.database = database;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
            throws ServletException, IOException {
        
        String xAuthToken = request.getHeader("X-Auth");
        if (xAuthToken != null && !xAuthToken.isEmpty()) {
            Optional<User> userOpt = database.findUserByToken(xAuthToken);
            if (userOpt.isPresent()) {
                request.setAttribute("currentUser", userOpt.get());
            }
        }
        filterChain.doFilter(request, response);
    }
}

// ==========================================
// SERVICES
// ==========================================

@Service
public class AuthService {
    private final MemoryDatabase database;
    private final TokenManager tokenManager;

    public AuthService(MemoryDatabase database, TokenManager tokenManager) {
        this.database = database;
        this.tokenManager = tokenManager;
    }

    public User register(RegisterRequest request) {
        if (database.findUserByUsername(request.getUsername()).isPresent()) {
            throw new IllegalArgumentException("Username is already taken");
        }
        User user = new User();
        user.setUsername(request.getUsername());
        user.setPassword(request.getPassword());
        user.setEmail(request.getEmail());
        user.setRole(request.getRole());
        return database.saveUser(user);
    }

    public String login(LoginRequest request) {
        User user = database.findUserByUsername(request.getUsername())
                .orElseThrow(() -> new UnauthorizedException("Invalid username or password"));
        
        if (!user.getPassword().equals(request.getPassword())) {
            throw new UnauthorizedException("Invalid username or password");
        }

        String token = tokenManager.generateToken();
        database.saveUserToken(user, token);
        return token;
    }

    public void logout(String token) {
        database.removeUserToken(token);
    }
}

@Service
public class ComplaintService {
    private final MemoryDatabase database;

    public ComplaintService(MemoryDatabase database) {
        this.database = database;
    }

    public Complaint createComplaint(ComplaintRequest request, User user) {
        Complaint complaint = new Complaint();
        complaint.setTitle(request.getTitle());
        complaint.setDescription(request.getDescription());
        complaint.setCategory(request.getCategory());
        complaint.setPriority(request.getPriority());
        complaint.setStatus(Status.PENDING);
        complaint.setUserId(user.getId());
        complaint.setCreatedBy(user.getUsername());
        return database.saveComplaint(complaint);
    }

    public List<Complaint> getComplaintsForUser(User user) {
        return database.findComplaintsByUserId(user.getId());
    }

    public Complaint getComplaintById(Long id, User user) {
        Complaint complaint = database.findComplaintById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Complaint with ID " + id + " not found"));
        
        if (user.getRole() != Role.ADMIN && !complaint.getUserId().equals(user.getId())) {
            throw new ForbiddenException("You do not have permission to view this complaint");
        }
        return complaint;
    }

    public Comment addComment(Long complaintId, CommentRequest request, User user) {
        Complaint complaint = database.findComplaintById(complaintId)
                .orElseThrow(() -> new ResourceNotFoundException("Complaint with ID " + complaintId + " not found"));
        
        if (user.getRole() != Role.ADMIN && !complaint.getUserId().equals(user.getId())) {
            throw new ForbiddenException("You do not have permission to comment on this complaint");
        }

        Comment comment = new Comment(
                database.getNextCommentId(),
                complaintId,
                request.getCommentText(),
                user.getUsername(),
                user.getRole(),
                LocalDateTime.now()
        );

        complaint.getComments().add(comment);
        complaint.setUpdatedAt(LocalDateTime.now());
        database.saveComplaint(complaint);
        return comment;
    }

    public List<Complaint> searchAndFilterComplaints(String query, Status status, Category category, Priority priority) {
        return database.findAllComplaints().stream()
                .filter(c -> {
                    if (query == null || query.trim().isEmpty()) return true;
                    String q = query.toLowerCase();
                    return c.getTitle().toLowerCase().contains(q) || 
                           c.getDescription().toLowerCase().contains(q) ||
                           c.getCreatedBy().toLowerCase().contains(q);
                })
                .filter(c -> status == null || c.getStatus() == status)
                .filter(c -> category == null || c.getCategory() == category)
                .filter(c -> priority == null || c.getPriority() == priority)
                .collect(Collectors.toList());
    }

    public Complaint assignAdmin(Long complaintId, Long adminId) {
        Complaint complaint = database.findComplaintById(complaintId)
                .orElseThrow(() -> new ResourceNotFoundException("Complaint with ID " + complaintId + " not found"));
        
        User admin = database.findUserById(adminId)
                .orElseThrow(() -> new ResourceNotFoundException("Admin with ID " + adminId + " not found"));
        
        if (admin.getRole() != Role.ADMIN) {
            throw new IllegalArgumentException("User with ID " + adminId + " is not an Admin");
        }

        complaint.setAssignedAdminId(admin.getId());
        complaint.setAssignedAdminName(admin.getUsername());
        complaint.setUpdatedAt(LocalDateTime.now());
        return database.saveComplaint(complaint);
    }

    public Complaint updateStatus(Long complaintId, Status status) {
        Complaint complaint = database.findComplaintById(complaintId)
                .orElseThrow(() -> new ResourceNotFoundException("Complaint with ID " + complaintId + " not found"));
        
        complaint.setStatus(status);
        complaint.setUpdatedAt(LocalDateTime.now());
        return database.saveComplaint(complaint);
    }
}

// ==========================================
// CONTROLLERS
// ==========================================

@RestController
@RequestMapping("/api/auth")
class AuthController {
    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    public ResponseEntity<ApiResponse<User>> register(@Valid @RequestBody RegisterRequest request) {
        User user = authService.register(request);
        user.setPassword("****");
        ApiResponse<User> response = new ApiResponse<>(true, "Registration successful", user);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<Map<String, String>>> login(@Valid @RequestBody LoginRequest request) {
        String token = authService.login(request);
        Map<String, String> data = new HashMap<>();
        data.put("token", token);
        ApiResponse<Map<String, String>> response = new ApiResponse<>(true, "Login successful", data);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/logout")
    public ResponseEntity<ApiResponse<Void>> logout(@RequestHeader(value = "X-Auth", required = false) String token) {
        if (token != null) {
            authService.logout(token);
        }
        ApiResponse<Void> response = new ApiResponse<>(true, "Logout successful", null);
        return ResponseEntity.ok(response);
    }
}

@RestController
@RequestMapping("/api/complaints")
class ComplaintController {
    private final ComplaintService complaintService;

    public ComplaintController(ComplaintService complaintService) {
        this.complaintService = complaintService;
    }

    private User getAuthenticatedUser(HttpServletRequest request) {
        User user = (User) request.getAttribute("currentUser");
        if (user == null) {
            throw new UnauthorizedException("Authentication token is missing or invalid");
        }
        return user;
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Complaint>> createComplaint(
            @Valid @RequestBody ComplaintRequest request,
            HttpServletRequest servletRequest) {
        User user = getAuthenticatedUser(servletRequest);
        Complaint complaint = complaintService.createComplaint(request, user);
        ApiResponse<Complaint> response = new ApiResponse<>(true, "Complaint registered successfully", complaint);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<Complaint>>> getMyComplaints(HttpServletRequest servletRequest) {
        User user = getAuthenticatedUser(servletRequest);
        List<Complaint> complaints = complaintService.getComplaintsForUser(user);
        ApiResponse<List<Complaint>> response = new ApiResponse<>(true, "Complaints retrieved successfully", complaints);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Complaint>> getComplaintById(
            @PathVariable Long id,
            HttpServletRequest servletRequest) {
        User user = getAuthenticatedUser(servletRequest);
        Complaint complaint = complaintService.getComplaintById(id, user);
        ApiResponse<Complaint> response = new ApiResponse<>(true, "Complaint details retrieved successfully", complaint);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/{id}/comments")
    public ResponseEntity<ApiResponse<Comment>> addComment(
            @PathVariable Long id,
            @Valid @RequestBody CommentRequest request,
            HttpServletRequest servletRequest) {
        User user = getAuthenticatedUser(servletRequest);
        Comment comment = complaintService.addComment(id, request, user);
        ApiResponse<Comment> response = new ApiResponse<>(true, "Comment added successfully", comment);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }
}

@RestController
@RequestMapping("/api/admin/complaints")
class AdminController {
    private final ComplaintService complaintService;

    public AdminController(ComplaintService complaintService) {
        this.complaintService = complaintService;
    }

    private void verifyAdmin(HttpServletRequest request) {
        User user = (User) request.getAttribute("currentUser");
        if (user == null) {
            throw new UnauthorizedException("Authentication token is missing or invalid");
        }
        if (user.getRole() != Role.ADMIN) {
            throw new ForbiddenException("Access denied. Admin role required.");
        }
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<Complaint>>> searchComplaints(
            @RequestParam(required = false) String query,
            @RequestParam(required = false) Status status,
            @RequestParam(required = false) Category category,
            @RequestParam(required = false) Priority priority,
            HttpServletRequest servletRequest) {
        verifyAdmin(servletRequest);
        List<Complaint> complaints = complaintService.searchAndFilterComplaints(query, status, category, priority);
        ApiResponse<List<Complaint>> response = new ApiResponse<>(true, "Complaints filtered successfully", complaints);
        return ResponseEntity.ok(response);
    }

    @PutMapping("/{id}/assign")
    public ResponseEntity<ApiResponse<Complaint>> assignAdmin(
            @PathVariable Long id,
            @Valid @RequestBody AssignRequest request,
            HttpServletRequest servletRequest) {
        verifyAdmin(servletRequest);
        Complaint complaint = complaintService.assignAdmin(id, request.getAdminId());
        ApiResponse<Complaint> response = new ApiResponse<>(true, "Complaint successfully assigned", complaint);
        return ResponseEntity.ok(response);
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<ApiResponse<Complaint>> updateStatus(
            @PathVariable Long id,
            @Valid @RequestBody StatusUpdateRequest request,
            HttpServletRequest servletRequest) {
        verifyAdmin(servletRequest);
        Complaint complaint = complaintService.updateStatus(id, request.getStatus());
        ApiResponse<Complaint> response = new ApiResponse<>(true, "Complaint status successfully updated", complaint);
        return ResponseEntity.ok(response);
    }
}
`;

const pomXmlCode = `<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>
    <parent>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-parent</artifactId>
        <version>3.2.5</version>
        <relativePath/> <!-- lookup parent from repository -->
    </parent>
    <groupId>com.srijita</groupId>
    <artifactId>complaintapp</artifactId>
    <version>0.0.1-SNAPSHOT</version>
    <name>ComplaintApp</name>
    <description>Online Complaint Management System</description>
    <properties>
        <java.version>17</java.version>
    </properties>
    <dependencies>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-web</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-validation</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-devtools</artifactId>
            <scope>runtime</scope>
            <optional>true</optional>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-test</artifactId>
            <scope>test</scope>
        </dependency>
    </dependencies>

    <build>
        <plugins>
            <plugin>
                <groupId>org.springframework.boot</groupId>
                <artifactId>spring-boot-maven-plugin</artifactId>
            </plugin>
        </plugins>
    </build>
</project>
`;

const propertiesCode = `# Application Settings
spring.application.name=ComplaintApp
server.port=8080

# Logging settings
logging.level.org.springframework.web=INFO
logging.level.com.srijita.complaintapp=DEBUG

# Enable validation error details in response
server.error.include-binding-errors=always
server.error.include-message=always
`;

export default function App() {
  // Simulating in-memory DB
  const [users, setUsers] = useState<User[]>([
    { id: 1, username: 'admin', email: 'admin@complaintapp.com', role: 'ADMIN', password: 'admin123', token: 'admin-token-123' },
    { id: 2, username: 'srijita', email: 'srijita@complaintapp.com', role: 'USER', password: 'user123', token: 'user-token-456' }
  ]);

  const [complaints, setComplaints] = useState<Complaint[]>([
    {
      id: 1,
      title: 'Billing issue - Double charge',
      description: 'I was billed twice for my subscription invoice #INV-4029. Please reverse the duplicate payment.',
      category: 'BILLING',
      priority: 'HIGH',
      status: 'PENDING',
      userId: 2,
      createdBy: 'srijita',
      createdAt: '2026-07-20 09:12:00',
      updatedAt: '2026-07-20 09:12:00',
      comments: [
        {
          id: 1,
          complaintId: 1,
          commentText: 'Welcome srijita. Our billing support team is looking into this.',
          authorName: 'admin',
          authorRole: 'ADMIN',
          createdAt: '2026-07-20 09:15:20'
        }
      ]
    },
    {
      id: 2,
      title: 'App crash on dashboard loading',
      description: 'The mobile application freezes and crashes immediately upon clicking the summary dashboard widget.',
      category: 'TECHNICAL',
      priority: 'CRITICAL',
      status: 'IN_PROGRESS',
      userId: 2,
      createdBy: 'srijita',
      assignedAdminId: 1,
      assignedAdminName: 'admin',
      createdAt: '2026-07-20 10:05:00',
      updatedAt: '2026-07-20 10:30:00',
      comments: []
    }
  ]);

  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [authToken, setAuthToken] = useState<string>('');

  // Form states
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [loginForm, setLoginForm] = useState({ username: 'srijita', password: 'user123' });
  const [registerForm, setRegisterForm] = useState({ username: '', password: '', email: '', role: 'USER' as Role });

  const [newComplaint, setNewComplaint] = useState({
    title: '',
    description: '',
    category: 'TECHNICAL' as Category,
    priority: 'MEDIUM' as Priority
  });

  const [newComment, setNewComment] = useState('');
  const [selectedComplaintId, setSelectedComplaintId] = useState<number>(1);
  const [adminAssignId, setAdminAssignId] = useState<string>('1');
  const [adminStatus, setAdminStatus] = useState<Status>('IN_PROGRESS');

  // Filters for Admin Search
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('ALL');
  const [filterPriority, setFilterPriority] = useState<string>('ALL');
  const [filterStatus, setFilterStatus] = useState<string>('ALL');

  // Interactive logs tracker
  const [apiLogs, setApiLogs] = useState<ApiLog[]>([]);
  const [activeTab, setActiveTab] = useState<'simulator' | 'code'>('simulator');
  const [codeTab, setCodeTab] = useState<'application' | 'pom' | 'properties' | 'tree'>('application');
  const [copiedIndex, setCopiedIndex] = useState(false);

  // Auto scroll logs
  useEffect(() => {
    const el = document.getElementById('logs-container');
    if (el) el.scrollTop = el.scrollHeight;
  }, [apiLogs]);

  const addLog = (method: 'GET' | 'POST' | 'PUT' | 'DELETE', url: string, headers: Record<string, string>, reqBody: any, status: number, respBody: any) => {
    const newLog: ApiLog = {
      id: Math.random().toString(36).substr(2, 9),
      method,
      url,
      headers,
      requestBody: reqBody,
      status,
      responseBody: respBody,
      timestamp: new Date().toLocaleTimeString()
    };
    setApiLogs((prev: ApiLog[]) => [...prev, newLog]);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const headers = { 'Content-Type': 'application/json' };
    const reqBody = loginForm;

    const user = users.find((u: User) => u.username.toLowerCase() === loginForm.username.toLowerCase());
    
    if (!user || user.password !== loginForm.password) {
      const errorResp = {
        success: false,
        message: 'Invalid username or password',
        data: null,
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19)
      };
      addLog('POST', '/api/auth/login', headers, reqBody, 401, errorResp);
      alert('Error: Invalid username or password (status code 401)');
      return;
    }

    const token = user.token || 'simulated-token-' + Math.floor(Math.random() * 1000000);
    const updatedUser = { ...user, token };
    setCurrentUser(updatedUser);
    setAuthToken(token);

    const successResp = {
      success: true,
      message: 'Login successful',
      data: { token },
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19)
    };
    addLog('POST', '/api/auth/login', headers, reqBody, 200, successResp);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    const headers = { 'Content-Type': 'application/json' };
    const reqBody = registerForm;

    // Validation
    if (registerForm.username.length < 3) {
      alert('Username must be at least 3 characters');
      return;
    }
    if (registerForm.password.length < 6) {
      alert('Password must be at least 6 characters');
      return;
    }

    const exists = users.find((u: User) => u.username.toLowerCase() === registerForm.username.toLowerCase());
    if (exists) {
      const errorResp = {
        success: false,
        message: 'Username is already taken',
        data: null,
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19)
      };
      addLog('POST', '/api/auth/register', headers, reqBody, 400, errorResp);
      alert('Error: Username is already taken');
      return;
    }

    const newUser: User = {
      id: users.length + 1,
      username: registerForm.username,
      email: registerForm.email,
      role: registerForm.role,
      password: registerForm.password,
      token: 'simulated-token-' + Math.floor(Math.random() * 1000000)
    };

    setUsers((prev: User[]) => [...prev, newUser]);

    const successResp = {
      success: true,
      message: 'Registration successful',
      data: {
        id: newUser.id,
        username: newUser.username,
        email: newUser.email,
        role: newUser.role,
        token: '****'
      },
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19)
    };

    addLog('POST', '/api/auth/register', headers, reqBody, 210, successResp);
    alert('User registered successfully! You can now log in.');
    setAuthMode('login');
    setLoginForm({ username: registerForm.username, password: registerForm.password });
  };

  const handleLogout = () => {
    const headers = { 'X-Auth': authToken };
    setCurrentUser(null);
    setAuthToken('');
    addLog('POST', '/api/auth/logout', headers, null, 200, {
      success: true,
      message: 'Logout successful',
      data: null,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19)
    });
  };

  const handleCreateComplaint = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    const headers = { 
      'Content-Type': 'application/json',
      'X-Auth': authToken
    };
    
    const reqBody = newComplaint;

    if (!newComplaint.title.trim() || !newComplaint.description.trim()) {
      alert('Title and description cannot be blank');
      return;
    }

    const timestamp = new Date().toISOString().replace('T', ' ').substring(0, 19);
    const created: Complaint = {
      id: complaints.length + 1,
      title: newComplaint.title,
      description: newComplaint.description,
      category: newComplaint.category,
      priority: newComplaint.priority,
      status: 'PENDING',
      userId: currentUser.id,
      createdBy: currentUser.username,
      createdAt: timestamp,
      updatedAt: timestamp,
      comments: []
    };

    setComplaints((prev: Complaint[]) => [created, ...prev]);
    setSelectedComplaintId(created.id);
    setNewComplaint({
      title: '',
      description: '',
      category: 'TECHNICAL',
      priority: 'MEDIUM'
    });

    const successResp = {
      success: true,
      message: 'Complaint registered successfully',
      data: created,
      timestamp
    };

    addLog('POST', '/api/complaints', headers, reqBody, 201, successResp);
    alert('Complaint registered successfully in-memory!');
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;
    if (!newComment.trim()) return;

    const headers = {
      'Content-Type': 'application/json',
      'X-Auth': authToken
    };
    const reqBody = { commentText: newComment };

    const compIndex = complaints.findIndex((c: Complaint) => c.id === selectedComplaintId);
    if (compIndex === -1) return;

    const complaint = complaints[compIndex];

    // Authorization Check
    if (currentUser.role !== 'ADMIN' && complaint.userId !== currentUser.id) {
      const errorResp = {
        success: false,
        message: 'You do not have permission to comment on this complaint',
        data: null,
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19)
      };
      addLog('POST', `/api/complaints/${selectedComplaintId}/comments`, headers, reqBody, 403, errorResp);
      alert('Forbidden (403): You do not have permission to comment on this complaint.');
      return;
    }

    const timestamp = new Date().toISOString().replace('T', ' ').substring(0, 19);
    const addedComment: Comment = {
      id: Math.floor(Math.random() * 10000),
      complaintId: selectedComplaintId,
      commentText: newComment,
      authorName: currentUser.username,
      authorRole: currentUser.role,
      createdAt: timestamp
    };

    const updatedComplaints = [...complaints];
    updatedComplaints[compIndex] = {
      ...complaint,
      updatedAt: timestamp,
      comments: [...complaint.comments, addedComment]
    };

    setComplaints(updatedComplaints);
    setNewComment('');

    const successResp = {
      success: true,
      message: 'Comment added successfully',
      data: addedComment,
      timestamp
    };

    addLog('POST', `/api/complaints/${selectedComplaintId}/comments`, headers, reqBody, 201, successResp);
  };

  // Admin Actions
  const handleAssignAdmin = (complaintId: number) => {
    if (!currentUser || currentUser.role !== 'ADMIN') return;

    const headers = {
      'Content-Type': 'application/json',
      'X-Auth': authToken
    };
    const reqBody = { adminId: Number(adminAssignId) };

    const targetAdmin = users.find((u: User) => u.id === Number(adminAssignId));
    if (!targetAdmin || targetAdmin.role !== 'ADMIN') {
      alert('User is not an Admin');
      return;
    }

    const compIndex = complaints.findIndex((c: Complaint) => c.id === complaintId);
    if (compIndex === -1) return;

    const timestamp = new Date().toISOString().replace('T', ' ').substring(0, 19);
    const updatedComplaints = [...complaints];
    updatedComplaints[compIndex] = {
      ...complaints[compIndex],
      assignedAdminId: targetAdmin.id,
      assignedAdminName: targetAdmin.username,
      updatedAt: timestamp
    };

    setComplaints(updatedComplaints);

    const successResp = {
      success: true,
      message: 'Complaint successfully assigned',
      data: updatedComplaints[compIndex],
      timestamp
    };

    addLog('PUT', `/api/admin/complaints/${complaintId}/assign`, headers, reqBody, 200, successResp);
    alert(`Assigned successfully to admin "${targetAdmin.username}"!`);
  };

  const handleUpdateStatus = (complaintId: number) => {
    if (!currentUser || currentUser.role !== 'ADMIN') return;

    const headers = {
      'Content-Type': 'application/json',
      'X-Auth': authToken
    };
    const reqBody = { status: adminStatus };

    const compIndex = complaints.findIndex((c: Complaint) => c.id === complaintId);
    if (compIndex === -1) return;

    const timestamp = new Date().toISOString().replace('T', ' ').substring(0, 19);
    const updatedComplaints = [...complaints];
    updatedComplaints[compIndex] = {
      ...complaints[compIndex],
      status: adminStatus,
      updatedAt: timestamp
    };

    setComplaints(updatedComplaints);

    const successResp = {
      success: true,
      message: 'Complaint status successfully updated',
      data: updatedComplaints[compIndex],
      timestamp
    };

    addLog('PUT', `/api/admin/complaints/${complaintId}/status`, headers, reqBody, 200, successResp);
    alert(`Status updated successfully to "${adminStatus}"!`);
  };

  // Helper lists
  const myComplaints = currentUser 
    ? complaints.filter((c: any) => c.userId === currentUser.id)
    : [];

  const adminFilteredComplaints = complaints.filter((c: any) => {
    const matchesSearch = searchQuery === '' || 
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      c.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.createdBy.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = filterCategory === 'ALL' || c.category === filterCategory;
    const matchesPriority = filterPriority === 'ALL' || c.priority === filterPriority;
    const matchesStatus = filterStatus === 'ALL' || c.status === filterStatus;

    return matchesSearch && matchesCategory && matchesPriority && matchesStatus;
  });

  const selectedComplaint = complaints.find((c: any) => c.id === selectedComplaintId);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(true);
    setTimeout(() => setCopiedIndex(false), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans">
      {/* Header Banner */}
      <header className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-emerald-500/10 text-emerald-400 p-2 rounded-xl border border-emerald-500/20">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold font-display tracking-tight text-white flex items-center gap-2">
              ComplaintApp <span className="text-xs font-mono px-2 py-0.5 bg-emerald-500/20 text-emerald-400 rounded">REST API Core</span>
            </h1>
            <p className="text-xs text-slate-400">Spring Boot 3.x + Memory Storage Demo & Live Endpoint Simulator</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            id="tab-btn-sim"
            onClick={() => setActiveTab('simulator')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
              activeTab === 'simulator' 
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/30' 
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Settings className="w-4 h-4" /> Endpoint Simulator
          </button>
          <button
            id="tab-btn-code"
            onClick={() => {
              setActiveTab('code');
              // Record log for code viewing
              addLog('GET', '/api/docs/codebase', {}, null, 200, { message: 'Loaded codebase source explorer' });
            }}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
              activeTab === 'code' 
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/30' 
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Code2 className="w-4 h-4" /> Source Explorer
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 grid grid-cols-1 xl:grid-cols-12 overflow-hidden">
        {/* LEFT COLUMN: ACTIVE INTERACTIVE PORTAL (Varying on activeTab) */}
        <div className="xl:col-span-8 p-6 overflow-y-auto space-y-6 flex flex-col justify-start">
          
          {activeTab === 'simulator' ? (
            <>
              {/* AUTHENTICATION STATE CONTROL */}
              {!currentUser ? (
                <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 shadow-xl max-w-xl mx-auto w-full my-auto">
                  <div className="text-center mb-6">
                    <div className="inline-flex bg-amber-500/10 text-amber-400 p-3 rounded-full mb-3 border border-amber-500/20">
                      <LockIcon className="w-6 h-6" />
                    </div>
                    <h2 className="text-xl font-bold font-display text-white">X-Auth REST Authentication</h2>
                    <p className="text-sm text-slate-400 mt-1">
                      Sign in with the seeded accounts or create a new user profile. Authenticated requests include an <code className="text-emerald-400">X-Auth</code> header token.
                    </p>
                  </div>

                  {/* Auth mode selector */}
                  <div className="flex border-b border-slate-800 mb-6 bg-slate-900/50 p-1 rounded-lg">
                    <button
                      id="auth-mode-login"
                      onClick={() => setAuthMode('login')}
                      className={`flex-1 py-2 text-center text-sm font-medium rounded-md transition-all ${
                        authMode === 'login' ? 'bg-slate-800 text-white shadow' : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      Sign In (Default Seeded)
                    </button>
                    <button
                      id="auth-mode-register"
                      onClick={() => setAuthMode('register')}
                      className={`flex-1 py-2 text-center text-sm font-medium rounded-md transition-all ${
                        authMode === 'register' ? 'bg-slate-800 text-white shadow' : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      Register New Account
                    </button>
                  </div>

                  {authMode === 'login' ? (
                    <form onSubmit={handleLogin} className="space-y-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Username</label>
                        <input
                          id="input-login-username"
                          type="text"
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                          value={loginForm.username}
                          onChange={e => setLoginForm(prev => ({ ...prev, username: e.target.value }))}
                          placeholder="e.g. srijita or admin"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Password</label>
                        <input
                          id="input-login-password"
                          type="password"
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                          value={loginForm.password}
                          onChange={e => setLoginForm(prev => ({ ...prev, password: e.target.value }))}
                          placeholder="e.g. user123 or admin123"
                          required
                        />
                      </div>

                      <button
                        id="btn-login"
                        type="submit"
                        className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-medium py-3 rounded-xl transition-all shadow-lg shadow-emerald-900/20 flex items-center justify-center gap-2 mt-2"
                      >
                        <LogIn className="w-4 h-4" /> Authenticate & Get X-Auth Token
                      </button>

                      <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 text-xs space-y-1.5 mt-4">
                        <span className="font-semibold text-slate-300 block">Seeded Accounts:</span>
                        <div className="flex justify-between text-slate-400">
                          <span>User Access: <code className="text-slate-300">srijita</code> / <code className="text-slate-300">user123</code></span>
                          <span>Admin Access: <code className="text-slate-300">admin</code> / <code className="text-slate-300">admin123</code></span>
                        </div>
                      </div>
                    </form>
                  ) : (
                    <form onSubmit={handleRegister} className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Username</label>
                          <input
                            id="input-reg-username"
                            type="text"
                            className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                            value={registerForm.username}
                            onChange={e => setRegisterForm(prev => ({ ...prev, username: e.target.value }))}
                            placeholder="Min 3 chars"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Password</label>
                          <input
                            id="input-reg-password"
                            type="password"
                            className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                            value={registerForm.password}
                            onChange={e => setRegisterForm(prev => ({ ...prev, password: e.target.value }))}
                            placeholder="Min 6 chars"
                            required
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Email Address</label>
                        <input
                          id="input-reg-email"
                          type="email"
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                          value={registerForm.email}
                          onChange={e => setRegisterForm(prev => ({ ...prev, email: e.target.value }))}
                          placeholder="e.g. test@complaintapp.com"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">User System Role</label>
                        <select
                          id="select-reg-role"
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-100 focus:outline-none focus:border-emerald-500"
                          value={registerForm.role}
                          onChange={e => setRegisterForm(prev => ({ ...prev, role: e.target.value as Role }))}
                        >
                          <option value="USER">USER (Regular Client)</option>
                          <option value="ADMIN">ADMIN (System Staff)</option>
                        </select>
                      </div>

                      <button
                        id="btn-register"
                        type="submit"
                        className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-medium py-3 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 mt-2"
                      >
                        <UserPlus className="w-4 h-4" /> Create User (Registers In-Memory)
                      </button>
                    </form>
                  )}
                </div>
              ) : (
                /* AUTHENTICATED USER PORTALS */
                <div className="space-y-6">
                  {/* Current Account Card */}
                  <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-2.5 rounded-xl border ${
                        currentUser.role === 'ADMIN' 
                          ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' 
                          : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                      }`}>
                        {currentUser.role === 'ADMIN' ? <Shield className="w-6 h-6" /> : <UserIcon className="w-6 h-6" />}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-white text-base">Authenticated as <span className="text-emerald-400">@{currentUser.username}</span></h3>
                          <span className={`text-xs px-2 py-0.5 rounded-full font-semibold border ${
                            currentUser.role === 'ADMIN' 
                              ? 'bg-rose-500/15 text-rose-400 border-rose-500/25' 
                              : 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25'
                          }`}>
                            {currentUser.role}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 mt-0.5">X-Auth header token: <code className="text-slate-300 font-mono text-[11px] bg-slate-900 px-1.5 py-0.5 rounded">{authToken}</code></p>
                      </div>
                    </div>

                    <button
                      id="btn-logout"
                      onClick={handleLogout}
                      className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-2 rounded-lg transition-all border border-slate-700 flex items-center gap-1.5 self-stretch md:self-auto justify-center"
                    >
                      <LogOut className="w-3.5 h-3.5" /> Terminate Session
                    </button>
                  </div>

                  {/* USER INTERFACE PANEL */}
                  {currentUser.role === 'USER' ? (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                      
                      {/* Left: Create Complaint Form */}
                      <div className="lg:col-span-5 bg-slate-950 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
                        <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
                          <PlusCircle className="w-5 h-5 text-emerald-400" />
                          <h3 className="font-bold text-white text-md">Register New Complaint</h3>
                        </div>

                        <form onSubmit={handleCreateComplaint} className="space-y-4">
                          <div>
                            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Complaint Title</label>
                            <input
                              id="comp-title"
                              type="text"
                              className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                              value={newComplaint.title}
                              onChange={e => setNewComplaint(prev => ({ ...prev, title: e.target.value }))}
                              placeholder="Brief title summarizing issue"
                              required
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Issue Description</label>
                            <textarea
                              id="comp-desc"
                              rows={4}
                              className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 resize-none"
                              value={newComplaint.description}
                              onChange={e => setNewComplaint(prev => ({ ...prev, description: e.target.value }))}
                              placeholder="Please describe your complaint in details..."
                              required
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Category</label>
                              <select
                                id="comp-category"
                                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
                                value={newComplaint.category}
                                onChange={e => setNewComplaint(prev => ({ ...prev, category: e.target.value as Category }))}
                              >
                                <option value="TECHNICAL">TECHNICAL</option>
                                <option value="BILLING">BILLING</option>
                                <option value="DELIVERY">DELIVERY</option>
                                <option value="OTHERS">OTHERS</option>
                              </select>
                            </div>
                            <div>
                              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Priority</label>
                              <select
                                id="comp-priority"
                                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
                                value={newComplaint.priority}
                                onChange={e => setNewComplaint(prev => ({ ...prev, priority: e.target.value as Priority }))}
                              >
                                <option value="LOW">LOW</option>
                                <option value="MEDIUM">MEDIUM</option>
                                <option value="HIGH">HIGH</option>
                                <option value="CRITICAL">CRITICAL</option>
                              </select>
                            </div>
                          </div>

                          <button
                            id="btn-submit-complaint"
                            type="submit"
                            className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-medium py-2.5 rounded-lg text-sm transition-all flex items-center justify-center gap-1.5"
                          >
                            <Send className="w-4 h-4" /> Submit to Support (POST)
                          </button>
                        </form>
                      </div>

                      {/* Right: My Complaint List & Details */}
                      <div className="lg:col-span-7 flex flex-col gap-6">
                        {/* List */}
                        <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 shadow-xl flex-1">
                          <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
                            <div className="flex items-center gap-2">
                              <FileText className="w-5 h-5 text-emerald-400" />
                              <h3 className="font-bold text-white text-md">My Registered Complaints</h3>
                            </div>
                            <span className="text-xs bg-slate-800 text-slate-300 px-2 py-0.5 rounded font-mono">
                              Count: {myComplaints.length}
                            </span>
                          </div>

                          {myComplaints.length === 0 ? (
                            <div className="text-center py-8 text-slate-500">
                              <AlertCircle className="w-8 h-8 mx-auto text-slate-600 mb-2" />
                              <p className="text-sm">You haven't registered any complaints yet.</p>
                            </div>
                          ) : (
                            <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
                              {myComplaints.map(comp => (
                                <div
                                  key={comp.id}
                                  onClick={() => {
                                    setSelectedComplaintId(comp.id);
                                    // Trigger realistic log
                                    addLog('GET', `/api/complaints/${comp.id}`, { 'X-Auth': authToken }, null, 200, comp);
                                  }}
                                  className={`p-3.5 rounded-xl border transition-all cursor-pointer text-left ${
                                    selectedComplaintId === comp.id
                                      ? 'bg-slate-900 border-emerald-500 shadow-md shadow-emerald-500/5'
                                      : 'bg-slate-900/40 border-slate-800/80 hover:border-slate-700'
                                  }`}
                                >
                                  <div className="flex items-start justify-between gap-2">
                                    <h4 className="font-semibold text-sm text-white line-clamp-1">{comp.title}</h4>
                                    <span className={`text-[10px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded-full ${
                                      comp.status === 'PENDING' ? 'bg-amber-500/15 text-amber-400 border border-amber-500/20' :
                                      comp.status === 'IN_PROGRESS' ? 'bg-sky-500/15 text-sky-400 border border-sky-500/20' :
                                      comp.status === 'RESOLVED' ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20' :
                                      'bg-slate-500/15 text-slate-400 border border-slate-500/20'
                                    }`}>
                                      {comp.status}
                                    </span>
                                  </div>
                                  <p className="text-xs text-slate-400 line-clamp-2 mt-1">{comp.description}</p>
                                  
                                  <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-slate-800/60 text-[11px] text-slate-500">
                                    <div className="flex gap-2">
                                      <span className="bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded">ID: #{comp.id}</span>
                                      <span className="bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded">{comp.category}</span>
                                    </div>
                                    <div className="flex items-center gap-1 text-slate-400 font-mono">
                                      <Clock className="w-3 h-3 text-slate-500" /> {comp.createdAt}
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* ADMIN INTERFACE PANEL */
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                      
                      {/* Left Side: Filter and Master List */}
                      <div className="lg:col-span-7 bg-slate-950 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col">
                        <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
                          <div className="flex items-center gap-2">
                            <Shield className="w-5 h-5 text-rose-400" />
                            <h3 className="font-bold text-white text-md">Admin Complaint Console</h3>
                          </div>
                          <span className="text-xs bg-slate-800 text-rose-300 px-2 py-0.5 rounded font-mono">
                            Showing: {adminFilteredComplaints.length} of {complaints.length}
                          </span>
                        </div>

                        {/* Search & Filters */}
                        <div className="space-y-3 mb-4">
                          <div className="relative">
                            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                            <input
                              id="admin-search-input"
                              type="text"
                              className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-9 pr-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                              value={searchQuery}
                              onChange={e => {
                                setSearchQuery(e.target.value);
                                addLog('GET', `/api/admin/complaints?query=${e.target.value}`, { 'X-Auth': authToken }, null, 200, { filtered_count: adminFilteredComplaints.length });
                              }}
                              placeholder="Search by title, description or author..."
                            />
                          </div>

                          <div className="grid grid-cols-3 gap-2 text-xs">
                            <div>
                              <label className="block text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-1">Status</label>
                              <select
                                id="admin-filter-status"
                                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2 py-1.5 text-slate-300 focus:outline-none"
                                value={filterStatus}
                                onChange={e => setFilterStatus(e.target.value)}
                              >
                                <option value="ALL">ALL STATUSES</option>
                                <option value="PENDING">PENDING</option>
                                <option value="IN_PROGRESS">IN_PROGRESS</option>
                                <option value="RESOLVED">RESOLVED</option>
                                <option value="CLOSED">CLOSED</option>
                              </select>
                            </div>
                            <div>
                              <label className="block text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-1">Category</label>
                              <select
                                id="admin-filter-category"
                                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2 py-1.5 text-slate-300 focus:outline-none"
                                value={filterCategory}
                                onChange={e => setFilterCategory(e.target.value)}
                              >
                                <option value="ALL">ALL CATEGORIES</option>
                                <option value="TECHNICAL">TECHNICAL</option>
                                <option value="BILLING">BILLING</option>
                                <option value="DELIVERY">DELIVERY</option>
                                <option value="OTHERS">OTHERS</option>
                              </select>
                            </div>
                            <div>
                              <label className="block text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-1">Priority</label>
                              <select
                                id="admin-filter-priority"
                                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2 py-1.5 text-slate-300 focus:outline-none"
                                value={filterPriority}
                                onChange={e => setFilterPriority(e.target.value)}
                              >
                                <option value="ALL">ALL PRIORITIES</option>
                                <option value="LOW">LOW</option>
                                <option value="MEDIUM">MEDIUM</option>
                                <option value="HIGH">HIGH</option>
                                <option value="CRITICAL">CRITICAL</option>
                              </select>
                            </div>
                          </div>
                        </div>

                        {/* Master list of complaints */}
                        <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
                          {adminFilteredComplaints.length === 0 ? (
                            <div className="text-center py-12 text-slate-500">
                              <AlertCircle className="w-8 h-8 mx-auto text-slate-600 mb-2" />
                              <p className="text-sm">No complaints found matching filter.</p>
                            </div>
                          ) : (
                            adminFilteredComplaints.map(comp => (
                              <div
                                key={comp.id}
                                onClick={() => {
                                  setSelectedComplaintId(comp.id);
                                  addLog('GET', `/api/complaints/${comp.id}`, { 'X-Auth': authToken }, null, 200, comp);
                                }}
                                className={`p-3.5 rounded-xl border transition-all cursor-pointer text-left ${
                                  selectedComplaintId === comp.id
                                    ? 'bg-slate-900 border-emerald-500 shadow-md shadow-emerald-500/5'
                                    : 'bg-slate-900/40 border-slate-800/80 hover:border-slate-700'
                                }`}
                              >
                                <div className="flex items-start justify-between gap-2">
                                  <div className="space-y-0.5">
                                    <div className="flex items-center gap-2">
                                      <span className="text-[10px] bg-slate-800 text-slate-400 font-mono px-1 rounded">#{comp.id}</span>
                                      <span className="text-xs font-semibold text-slate-400">by @{comp.createdBy}</span>
                                    </div>
                                    <h4 className="font-semibold text-sm text-white line-clamp-1">{comp.title}</h4>
                                  </div>
                                  <span className={`text-[10px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded-full ${
                                    comp.status === 'PENDING' ? 'bg-amber-500/15 text-amber-400 border border-amber-500/20' :
                                    comp.status === 'IN_PROGRESS' ? 'bg-sky-500/15 text-sky-400 border border-sky-500/20' :
                                    comp.status === 'RESOLVED' ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20' :
                                    'bg-slate-500/15 text-slate-400 border border-slate-500/20'
                                  }`}>
                                    {comp.status}
                                  </span>
                                </div>

                                <div className="flex items-center justify-between mt-3 pt-2 text-[10px] text-slate-500 border-t border-slate-850">
                                  <div className="flex gap-2">
                                    <span className="bg-slate-800/60 text-slate-300 px-1 rounded">{comp.category}</span>
                                    <span className={`px-1.5 py-0.2 rounded font-bold ${
                                      comp.priority === 'CRITICAL' ? 'bg-red-500/10 text-red-400' :
                                      comp.priority === 'HIGH' ? 'bg-orange-500/10 text-orange-400' :
                                      'bg-slate-800 text-slate-300'
                                    }`}>{comp.priority}</span>
                                  </div>
                                  <span>Admin: <span className="text-sky-400">{comp.assignedAdminName || 'Unassigned'}</span></span>
                                </div>
                              </div>
                            ))
                          )}
                        </div>
                      </div>

                      {/* Right Side: Admin Actions for Selected Complaint */}
                      <div className="lg:col-span-5 space-y-6">
                        {selectedComplaint && (
                          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4 text-left">
                            <h3 className="font-bold text-white text-md border-b border-slate-800 pb-2.5">
                              Modify State (Admin PUT)
                            </h3>

                            {/* ASSIGN ADMIN ENDPOINT SIMULATOR */}
                            <div className="space-y-2">
                              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">
                                Assign Complaint Admin
                              </label>
                              <div className="flex gap-2">
                                <select
                                  id="select-admin-assignee"
                                  className="flex-1 bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-100 focus:outline-none"
                                  value={adminAssignId}
                                  onChange={e => setAdminAssignId(e.target.value)}
                                >
                                  {users.filter(u => u.role === 'ADMIN').map(adm => (
                                    <option key={adm.id} value={adm.id}>
                                      {adm.username} (ID: {adm.id})
                                    </option>
                                  ))}
                                </select>
                                <button
                                  id="btn-assign-admin"
                                  onClick={() => handleAssignAdmin(selectedComplaint.id)}
                                  className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-all"
                                >
                                  Assign
                                </button>
                              </div>
                            </div>

                            {/* UPDATE STATUS ENDPOINT SIMULATOR */}
                            <div className="space-y-2 pt-2.5 border-t border-slate-850">
                              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">
                                Update Status Value
                              </label>
                              <div className="flex gap-2">
                                <select
                                  id="select-status-update"
                                  className="flex-1 bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-100 focus:outline-none"
                                  value={adminStatus}
                                  onChange={e => setAdminStatus(e.target.value as Status)}
                                >
                                  <option value="PENDING">PENDING</option>
                                  <option value="IN_PROGRESS">IN_PROGRESS</option>
                                  <option value="RESOLVED">RESOLVED</option>
                                  <option value="CLOSED">CLOSED</option>
                                </select>
                                <button
                                  id="btn-update-status"
                                  onClick={() => handleUpdateStatus(selectedComplaint.id)}
                                  className="bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-all"
                                >
                                  Update Status
                                </button>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* ACTIVE DETAILED VIEW (SHARED BY CLIENT & ADMIN FOR COHERENCE) */}
                  {selectedComplaint && (
                    <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 shadow-xl text-left grid grid-cols-1 md:grid-cols-12 gap-6">
                      
                      {/* Complaint Core Info (8 columns) */}
                      <div className="md:col-span-7 space-y-4">
                        <div className="flex items-center gap-2">
                          <span className="bg-emerald-500/10 text-emerald-400 text-xs px-2 py-0.5 rounded-md font-mono font-bold">
                            COMPLAINT DETAILS ID #{selectedComplaint.id}
                          </span>
                          <span className="text-xs text-slate-500 font-mono">{selectedComplaint.category}</span>
                        </div>

                        <h2 className="text-xl font-bold font-display text-white">{selectedComplaint.title}</h2>
                        <p className="text-sm text-slate-300 leading-relaxed bg-slate-900 p-4 rounded-xl border border-slate-800">
                          {selectedComplaint.description}
                        </p>

                        {/* Meta tags */}
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs pt-2">
                          <div className="bg-slate-900/50 p-2.5 rounded-xl border border-slate-850">
                            <span className="block text-[10px] text-slate-500 font-semibold uppercase tracking-wider mb-0.5">Reported By</span>
                            <span className="font-semibold text-slate-300">@{selectedComplaint.createdBy}</span>
                          </div>
                          <div className="bg-slate-900/50 p-2.5 rounded-xl border border-slate-850">
                            <span className="block text-[10px] text-slate-500 font-semibold uppercase tracking-wider mb-0.5">Priority Rank</span>
                            <span className={`font-bold ${
                              selectedComplaint.priority === 'CRITICAL' ? 'text-red-400' :
                              selectedComplaint.priority === 'HIGH' ? 'text-orange-400' :
                              'text-slate-300'
                            }`}>{selectedComplaint.priority}</span>
                          </div>
                          <div className="bg-slate-900/50 p-2.5 rounded-xl border border-slate-850 col-span-2 sm:col-span-1">
                            <span className="block text-[10px] text-slate-500 font-semibold uppercase tracking-wider mb-0.5">Assigned Admin</span>
                            <span className="font-semibold text-sky-400">{selectedComplaint.assignedAdminName || 'None Assigned'}</span>
                          </div>
                        </div>

                        {/* Comment section */}
                        <div className="space-y-4 pt-4 border-t border-slate-800">
                          <h3 className="font-bold text-white text-sm flex items-center gap-1.5">
                            <MessageSquare className="w-4 h-4 text-emerald-400" />
                            Official Comments History ({selectedComplaint.comments.length})
                          </h3>

                          {selectedComplaint.comments.length === 0 ? (
                            <p className="text-xs text-slate-500 italic py-2">No response comments posted yet.</p>
                          ) : (
                            <div className="space-y-2.5 max-h-[220px] overflow-y-auto pr-1">
                              {selectedComplaint.comments.map(comm => (
                                <div key={comm.id} className="bg-slate-900/80 border border-slate-850 rounded-xl p-3 text-xs">
                                  <div className="flex items-center justify-between gap-2 text-[10px] text-slate-500 mb-1.5">
                                    <div className="flex items-center gap-1.5">
                                      <span className="font-bold text-slate-300">@{comm.authorName}</span>
                                      <span className={`px-1 rounded-sm text-[8px] font-extrabold ${
                                        comm.authorRole === 'ADMIN' ? 'bg-rose-500/10 text-rose-400' : 'bg-emerald-500/10 text-emerald-400'
                                      }`}>{comm.authorRole}</span>
                                    </div>
                                    <span className="font-mono">{comm.createdAt}</span>
                                  </div>
                                  <p className="text-slate-300 leading-normal">{comm.commentText}</p>
                                </div>
                              ))}
                            </div>
                          )}

                          {/* Post Comment Input */}
                          <form onSubmit={handleAddComment} className="flex gap-2">
                            <input
                              id="input-new-comment"
                              type="text"
                              className="flex-1 bg-slate-900 border border-slate-850 rounded-lg px-3 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                              value={newComment}
                              onChange={e => setNewComment(e.target.value)}
                              placeholder="Write a comment / update request (POST)..."
                              required
                            />
                            <button
                              id="btn-post-comment"
                              type="submit"
                              className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all"
                            >
                              <Send className="w-3 h-3" /> Post
                            </button>
                          </form>
                        </div>
                      </div>

                      {/* Diagnostic JSON schema (5 columns) */}
                      <div className="md:col-span-5 bg-slate-900 border border-slate-850 rounded-xl p-4 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between pb-2 border-b border-slate-800 mb-3">
                            <h4 className="text-xs font-bold text-slate-400 flex items-center gap-1">
                              <Database className="w-3.5 h-3.5 text-blue-400" /> Active Model Schema
                            </h4>
                            <span className="text-[10px] bg-blue-500/10 text-blue-400 px-1.5 rounded font-mono">JSON</span>
                          </div>
                          <p className="text-[11px] text-slate-400 mb-3">
                            Representation of the <code className="text-slate-300">Complaint.java</code> database structure inside Spring Boot:
                          </p>
                          <pre className="text-[11px] font-mono text-emerald-400 bg-slate-950 p-3 rounded-lg overflow-x-auto max-h-[220px]">
                            {JSON.stringify({
                              id: selectedComplaint.id,
                              title: selectedComplaint.title,
                              description: selectedComplaint.description,
                              category: selectedComplaint.category,
                              priority: selectedComplaint.priority,
                              status: selectedComplaint.status,
                              userId: selectedComplaint.userId,
                              createdBy: selectedComplaint.createdBy,
                              assignedAdminId: selectedComplaint.assignedAdminId || null,
                              assignedAdminName: selectedComplaint.assignedAdminName || null,
                              createdAt: selectedComplaint.createdAt,
                              updatedAt: selectedComplaint.updatedAt,
                              commentsCount: selectedComplaint.comments.length
                            }, null, 2)}
                          </pre>
                        </div>

                        <div className="mt-4 pt-3 border-t border-slate-800 text-[10px] text-slate-500">
                          <span>Updated in memory at: </span>
                          <span className="font-mono text-slate-400">{selectedComplaint.updatedAt}</span>
                        </div>
                      </div>

                    </div>
                  )}

                </div>
              )}
            </>
          ) : (
            /* SOURCE CODE CODEBASE EXPLORER */
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col h-[750px]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-4">
                <div>
                  <h2 className="text-lg font-bold font-display text-white">Spring Boot Codebase Explorer</h2>
                  <p className="text-xs text-slate-400">Complete, compile-ready Online Complaint Management System</p>
                </div>

                <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-lg border border-slate-800 self-start">
                  <button
                    id="code-tab-application"
                    onClick={() => setCodeTab('application')}
                    className={`px-3 py-1.5 rounded text-xs font-medium transition-all ${
                      codeTab === 'application' ? 'bg-slate-800 text-white shadow' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    ComplaintAppApplication.java
                  </button>
                  <button
                    id="code-tab-pom"
                    onClick={() => setCodeTab('pom')}
                    className={`px-3 py-1.5 rounded text-xs font-medium transition-all ${
                      codeTab === 'pom' ? 'bg-slate-800 text-white shadow' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    pom.xml
                  </button>
                  <button
                    id="code-tab-properties"
                    onClick={() => setCodeTab('properties')}
                    className={`px-3 py-1.5 rounded text-xs font-medium transition-all ${
                      codeTab === 'properties' ? 'bg-slate-800 text-white shadow' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    application.properties
                  </button>
                  <button
                    id="code-tab-tree"
                    onClick={() => setCodeTab('tree')}
                    className={`px-3 py-1.5 rounded text-xs font-medium transition-all ${
                      codeTab === 'tree' ? 'bg-slate-800 text-white shadow' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Architecture Tree
                  </button>
                </div>
              </div>

              {/* Code viewer space */}
              <div className="flex-1 min-h-0 flex flex-col">
                {codeTab === 'tree' ? (
                  <div className="bg-slate-900 border border-slate-850 rounded-xl p-6 overflow-y-auto flex-1 font-mono text-sm text-left">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 border-b border-slate-800 pb-2">
                      Project Directory Layout
                    </h4>
                    <pre className="text-emerald-400">
{`ComplaintApp/
│
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/
│   │   │       └── srijita/
│   │   │           └── complaintapp/
│   │   │
│   │   │               ├── ComplaintAppApplication.java  (Models, Enums, DTOs, Security, Services, Controllers)
│   │   │
│   │   └── resources/
│   │          application.properties                     (Port & logging config)
│   │
│   └── test/
│          └── java/                                      (Unit/Integration tests place)
│
├── pom.xml                                               (Maven dependencies metadata)
├── README.md                                             (Documentation)
`}
                    </pre>

                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs text-slate-400 mt-6 space-y-2">
                      <span className="font-semibold text-slate-200 block">Architecture Highlights:</span>
                      <p>
                        • <strong className="text-white">Single-File Compilation</strong>: We packed the models, controllers, services, repositories and configuration in a single class-level structure. This makes it instantly plug-and-play in any workspace without class loader or dependency resolution issues.
                      </p>
                      <p>
                        • <strong className="text-white">MemoryDatabase</strong>: Uses thread-safe concurrent maps and atomic counters for state transactions, simulating full ACID-like capabilities without an external setup.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="relative flex-1 flex flex-col min-h-0">
                    <div className="absolute right-3 top-3 z-10">
                      <button
                        id="btn-copy-code"
                        onClick={() => copyToClipboard(
                          codeTab === 'application' ? javaCode : 
                          codeTab === 'pom' ? pomXmlCode : propertiesCode
                        )}
                        className="bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white px-3 py-1.5 rounded-md border border-slate-700 text-xs flex items-center gap-1 transition-all"
                      >
                        {copiedIndex ? (
                          <>
                            <CheckCircle className="w-3.5 h-3.5 text-emerald-400" /> Copied!
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" /> Copy Code
                          </>
                        )}
                      </button>
                    </div>

                    <pre className="flex-1 bg-slate-900 border border-slate-850 rounded-xl p-4 overflow-auto font-mono text-xs text-emerald-300 text-left leading-relaxed">
                      <code>
                        {codeTab === 'application' ? javaCode : 
                         codeTab === 'pom' ? pomXmlCode : propertiesCode}
                      </code>
                    </pre>
                  </div>
                )}
              </div>
            </div>
          )}

        </div>

        {/* RIGHT COLUMN: REAL-TIME API CONSOLE LOGS (4 columns) */}
        <div className="xl:col-span-4 border-t xl:border-t-0 xl:border-l border-slate-800 bg-slate-950/80 p-6 flex flex-col h-[400px] xl:h-auto overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <h3 className="font-bold text-white text-sm font-display tracking-wide">Spring Boot Live API Logs</h3>
            </div>
            <button
              id="btn-clear-logs"
              onClick={() => setApiLogs([])}
              className="text-[10px] text-slate-500 hover:text-slate-300 bg-slate-900 px-2 py-1 rounded border border-slate-800 transition-all"
            >
              Clear Terminal
            </button>
          </div>

          <p className="text-xs text-slate-400 mb-4 text-left leading-normal">
            Every interactive action above triggers a simulated call to the Spring Boot Controllers. See the headers, payloads, enums, and JSON outputs in real-time below:
          </p>

          {/* Logs container */}
          <div 
            id="logs-container"
            className="flex-1 overflow-y-auto space-y-4 font-mono text-xs pr-1"
          >
            {apiLogs.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-600 py-12">
                <Database className="w-8 h-8 mb-2 text-slate-700" />
                <p className="text-center italic">Logs are quiet. Use the Portal on the left to invoke endpoints like /register, /login, or /complaints</p>
              </div>
            ) : (
              apiLogs.map((log) => (
                <div key={log.id} className="bg-slate-900 border border-slate-850 rounded-lg overflow-hidden text-left shadow">
                  {/* Title Bar */}
                  <div className="bg-slate-950/80 px-3 py-1.5 flex items-center justify-between border-b border-slate-850 text-[10px]">
                    <div className="flex items-center gap-1.5">
                      <span className={`px-1.5 py-0.5 rounded font-bold text-[9px] ${
                        log.method === 'GET' ? 'bg-sky-500/15 text-sky-400' :
                        log.method === 'POST' ? 'bg-emerald-500/15 text-emerald-400' :
                        log.method === 'PUT' ? 'bg-purple-500/15 text-purple-400' :
                        'bg-red-500/15 text-red-400'
                      }`}>
                        {log.method}
                      </span>
                      <span className="text-slate-300 font-bold">{log.url}</span>
                    </div>
                    <span className="text-slate-500 text-[9px]">{log.timestamp}</span>
                  </div>

                  {/* Body Details */}
                  <div className="p-3 space-y-2 text-[11px]">
                    {/* Headers */}
                    <div>
                      <span className="text-[10px] text-slate-500 font-semibold block uppercase">Request Headers:</span>
                      <div className="bg-slate-950 px-2 py-1 rounded text-slate-400 mt-1 space-y-0.5">
                        <div>Accept: <code className="text-slate-300">application/json</code></div>
                        {Object.entries(log.headers).map(([k, v]) => (
                          <div key={k}>{k}: <code className="text-emerald-400">{v}</code></div>
                        ))}
                      </div>
                    </div>

                    {/* Request Body */}
                    {log.requestBody && (
                      <div>
                        <span className="text-[10px] text-slate-500 font-semibold block uppercase">Request Body (JSON):</span>
                        <pre className="bg-slate-950 p-2 rounded text-amber-300 overflow-x-auto mt-1 max-h-[120px]">
                          {JSON.stringify(log.requestBody, null, 2)}
                        </pre>
                      </div>
                    )}

                    {/* Response Metadata */}
                    <div className="pt-1.5 border-t border-slate-850 flex items-center justify-between">
                      <span className="text-[10px] text-slate-500 font-semibold uppercase">Response:</span>
                      <span className={`font-bold font-mono px-1.5 py-0.2 rounded ${
                        log.status >= 200 && log.status < 300 
                          ? 'bg-emerald-500/10 text-emerald-400' 
                          : 'bg-red-500/10 text-red-400'
                      }`}>
                        HTTP {log.status} {log.status === 201 || log.status === 210 ? 'Created' : log.status === 200 ? 'OK' : log.status === 401 ? 'Unauthorized' : log.status === 403 ? 'Forbidden' : 'Bad Request'}
                      </span>
                    </div>

                    {/* Response Body */}
                    <div>
                      <pre className="bg-slate-950 p-2 rounded text-emerald-400 overflow-x-auto mt-1 max-h-[150px]">
                        {JSON.stringify(log.responseBody, null, 2)}
                      </pre>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

function LockIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}
