const BASE_URL = "http://localhost:5000/api/v1";

export async function registerUser(name: string, email: string, password: string) {
  const res = await fetch(`${BASE_URL}/users/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password }),
  });
  return res.json();
}

export async function verifyOTP(email: string, otp: string) {
  const res = await fetch(`${BASE_URL}/users/verify-otp`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, otp }),
  });
  return res.json();
}

export async function loginUser(email: string, password: string) {
  const res = await fetch(`${BASE_URL}/users/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ email, password }),
  });
  return res.json();
}

// Isko aapne jo pehle code diya tha, usme sabse neeche add karein
export async function googleLoginUser(token: string) {
  const res = await fetch(`${BASE_URL}/users/google-login`, { // 👈 Apne backend route ke mutabik check karlein (jaise /users/google ya /users/google-login)
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ token }),
  });
  return res.json();
}