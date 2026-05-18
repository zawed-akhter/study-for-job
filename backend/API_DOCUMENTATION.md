# SkillGrow Backend API Documentation

Base URL

```txt
http://localhost:5000/api/v1
```

---

# Authentication

Protected APIs require:

```txt
Authorization: Bearer ACCESS_TOKEN
```

---

# Response Structure

## Success Response

```json
{
  "success": true,
  "message": "Success message",
  "data": {}
}
```

---

## Error Response

```json
{
  "success": false,
  "message": "Error message"
}
```

---

# ROLE HIERARCHY

```txt
SUPER_ADMIN
    ↓
ADMIN
    ↓
TEACHER
    ↓
STUDENT
```

---

# AUTH APIs

---

# Register User

## Endpoint

```http
POST http://localhost:5000/api/v1/users/register
```

## Access

Public

## Request Body

```json
{
  "name": "Sartaj",
  "email": "sartaj@gmail.com",
  "password": "123456"
}
```

## Success Response

```json
{
  "success": true,
  "message": "OTP sent successfully"
}
```

---

# Verify Email OTP

## Endpoint

```http
POST http://localhost:5000/api/v1/users/verify-otp
```

## Access

Public

## Request Body

```json
{
  "email": "sartaj@gmail.com",
  "otp": "123456"
}
```

## Success Response

```json
{
  "success": true,
  "message": "Email verified successfully"
}
```

---

# Login

## Endpoint

```http
POST http://localhost:5000/api/v1/users/login
```

## Access

Public

## Request Body

```json
{
  "email": "sartaj@gmail.com",
  "password": "123456"
}
```

## Success Response

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "accessToken": "JWT_ACCESS_TOKEN",
    "user": {
      "_id": "user_id",
      "name": "Sartaj",
      "email": "sartaj@gmail.com",
      "role": "STUDENT"
    }
  }
}
```

## Notes

- Refresh token is stored in HTTP-only cookies
- Access token should be used in Authorization header

---

# Refresh Access Token

## Endpoint

```http
POST http://localhost:5000/api/v1/users/refresh-token
```

## Access

Public

## Success Response

```json
{
  "success": true,
  "message": "Access token refreshed",
  "data": {
    "accessToken": "NEW_ACCESS_TOKEN"
  }
}
```

---

# Logout

## Endpoint

```http
POST http://localhost:5000/api/v1/users/logout
```

## Access

Authenticated Users

## Headers

```txt
Authorization: Bearer ACCESS_TOKEN
```

## Success Response

```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

---

# Forgot Password

## Endpoint

```http
POST http://localhost:5000/api/v1/users/forgot-password
```

## Access

Public

## Request Body

```json
{
  "email": "sartaj@gmail.com"
}
```

## Success Response

```json
{
  "success": true,
  "message": "Forgot password OTP sent successfully"
}
```

---

# Verify Forgot Password OTP

## Endpoint

```http
POST http://localhost:5000/api/v1/users/verify-forgot-otp
```

## Access

Public

## Request Body

```json
{
  "email": "sartaj@gmail.com",
  "otp": "123456"
}
```

## Success Response

```json
{
  "success": true,
  "message": "OTP verified successfully"
}
```

---

# Reset Password

## Endpoint

```http
POST http://localhost:5000/api/v1/users/reset-password
```

## Access

Public

## Request Body

```json
{
  "email": "sartaj@gmail.com",
  "otp": "123456",
  "newPassword": "newpassword123"
}
```

## Success Response

```json
{
  "success": true,
  "message": "Password reset successfully"
}
```

---

# ADMIN APIs

---

# Create Admin

## Endpoint

```http
POST http://localhost:5000/api/v1/users/create-admin
```

## Access

SUPER_ADMIN only

## Headers

```txt
Authorization: Bearer ACCESS_TOKEN
```

## Request Body

```json
{
  "name": "Admin One",
  "email": "admin@gmail.com",
  "password": "123456"
}
```

## Success Response

```json
{
  "success": true,
  "message": "Admin created successfully",
  "data": {
    "_id": "admin_id",
    "name": "Admin One",
    "email": "admin@gmail.com",
    "role": "ADMIN"
  }
}
```

---

# Create Teacher

## Endpoint

```http
POST http://localhost:5000/api/v1/users/create-teacher
```

## Access

SUPER_ADMIN, ADMIN

## Headers

```txt
Authorization: Bearer ACCESS_TOKEN
```

## Request Body

```json
{
  "name": "Teacher One",
  "email": "teacher@gmail.com",
  "password": "123456"
}
```

## Success Response

```json
{
  "success": true,
  "message": "Teacher created successfully",
  "data": {
    "_id": "teacher_id",
    "name": "Teacher One",
    "email": "teacher@gmail.com",
    "role": "TEACHER"
  }
}
```

---

# SECURITY FEATURES

- JWT Authentication
- Refresh Tokens
- HTTP-only Cookies
- Role-Based Access Control
- Helmet Security
- Mongo Sanitization
- HPP Protection
- Rate Limiting

---

# AUTHOR

Sartaj Alam