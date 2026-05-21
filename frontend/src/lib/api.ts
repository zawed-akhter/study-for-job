const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/v1";

async function handleResponse(res: Response) {
  const data = await res.json().catch(() => ({ success: false, message: "Invalid server response" }));
  if (!res.ok) {
    return { success: false, message: data?.message || res.statusText };
  }
  return data;
}

export async function registerUser(name: string, email: string, password: string) {
  const res = await fetch(`${BASE_URL}/users/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password }),
  });
  return handleResponse(res);
}

export async function verifyOTP(email: string, otp: string) {
  const res = await fetch(`${BASE_URL}/users/verify-otp`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, otp }),
  });
  return handleResponse(res);
}

export async function loginUser(email: string, password: string) {
  const res = await fetch(`${BASE_URL}/users/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ email, password }),
  });
  return handleResponse(res);
}

export async function googleLoginUser(token: string) {
  const res = await fetch(`${BASE_URL}/users/google-login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ token }),
  });
  return handleResponse(res);
}

export async function refreshAccessToken() {
  const res = await fetch(`${BASE_URL}/users/refresh-token`, {
    method: "POST",
    credentials: "include",
  });
  return handleResponse(res);
}

export async function logoutUser(userId: string) {
  const res = await fetch(`${BASE_URL}/users/logout`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ userId }),
  });
  return handleResponse(res);
}

export async function forgotPassword(email: string) {
  const res = await fetch(`${BASE_URL}/users/forgot-password`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });
  return handleResponse(res);
}

export async function verifyForgotPasswordOtp(email: string, otp: string) {
  const res = await fetch(`${BASE_URL}/users/verify-forgot-otp`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, otp }),
  });
  return handleResponse(res);
}

export async function resetPassword(email: string, otp: string, newPassword: string) {
  const res = await fetch(`${BASE_URL}/users/reset-password`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, otp, newPassword }),
  });
  return handleResponse(res);
}

export async function createAdmin(name: string, email: string, password: string) {
  const res = await fetch(`${BASE_URL}/users/create-admin`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ name, email, password }),
  });
  return handleResponse(res);
}

export async function createTeacher(name: string, email: string, password: string) {
  const res = await fetch(`${BASE_URL}/users/create-teacher`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ name, email, password }),
  });
  return handleResponse(res);
}
