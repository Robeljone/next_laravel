import api from "@/lib/axios";

export interface LoginPayload {
  email: string;
  password: string;
}

export const loginUser = async (data: LoginPayload) => {
  const res = await api.post("/login", data);

  // Laravel returns token: res.data.token
  localStorage.setItem("token", res.data.token);

  return res.data;
};

export const logoutUser = async () => {
  const res = await api.post("/logout");

  // Laravel returns token: res.data.token
  localStorage.setItem("token", res.data.token);

  return res.data;
};
