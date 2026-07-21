package com.susmita.complaintapp;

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
import org.springframework.lang.NonNull;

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
            public void addCorsMappings(@NonNull CorsRegistry registry) {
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

enum Role {
    USER, ADMIN
}

enum Category {
    TECHNICAL, BILLING, DELIVERY, OTHERS
}

enum Priority {
    LOW, MEDIUM, HIGH, CRITICAL
}

enum Status {
    PENDING, IN_PROGRESS, RESOLVED, CLOSED
}

// ==========================================
// MODELS
// ==========================================

class User {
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

class Complaint {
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

class Comment {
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

class RegisterRequest {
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

    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public Role getRole() { return role; }
    public void setRole(Role role) { this.role = role; }
}

class LoginRequest {
    @NotBlank(message = "Username is required")
    private String username;

    @NotBlank(message = "Password is required")
    private String password;

    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
}

class ComplaintRequest {
    @NotBlank(message = "Title cannot be blank")
    @Size(max = 100, message = "Title cannot exceed 100 characters")
    private String title;

    @NotBlank(message = "Description cannot be blank")
    private String description;

    @NotNull(message = "Category is required")
    private Category category;

    @NotNull(message = "Priority is required")
    private Priority priority;

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public Category getCategory() { return category; }
    public void setCategory(Category category) { this.category = category; }
    public Priority getPriority() { return priority; }
    public void setPriority(Priority priority) { this.priority = priority; }
}

class CommentRequest {
    @NotBlank(message = "Comment text cannot be blank")
    private String commentText;

    public String getCommentText() { return commentText; }
    public void setCommentText(String commentText) { this.commentText = commentText; }
}

class AssignRequest {
    @NotNull(message = "Admin ID is required")
    private Long adminId;

    public Long getAdminId() { return adminId; }
    public void setAdminId(Long adminId) { this.adminId = adminId; }
}

class StatusUpdateRequest {
    @NotNull(message = "Status is required")
    private Status status;

    public Status getStatus() { return status; }
    public void setStatus(Status status) { this.status = status; }
}

class ApiResponse<T> {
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

    public boolean isSuccess() { return success; }
    public void setSuccess(boolean success) { this.success = success; }
    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }
    public T getData() { return data; }
    public void setData(T data) { this.data = data; }
    public String getTimestamp() { return timestamp; }
    public void setTimestamp(String timestamp) { this.timestamp = timestamp; }
}

// ==========================================
// EXCEPTIONS
// ==========================================

class ResourceNotFoundException extends RuntimeException {
    public ResourceNotFoundException(String message) { super(message); }
}

class UnauthorizedException extends RuntimeException {
    public UnauthorizedException(String message) { super(message); }
}

class ForbiddenException extends RuntimeException {
    public ForbiddenException(String message) { super(message); }
}

@RestControllerAdvice
class GlobalExceptionHandler {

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

class DateTimeUtil {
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
class MemoryDatabase {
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
// SECURITY / TOKENS
// ==========================================

@Component
class TokenManager {
    public String generateToken() {
        return UUID.randomUUID().toString();
    }
}

@Component
class AuthFilter extends OncePerRequestFilter {
    private final MemoryDatabase database;

    public AuthFilter(MemoryDatabase database) {
        this.database = database;
    }

    @Override
    protected void doFilterInternal(@NonNull HttpServletRequest request,
                                    @NonNull HttpServletResponse response,
                                    @NonNull FilterChain filterChain)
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
class AuthService {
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
class ComplaintService {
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
