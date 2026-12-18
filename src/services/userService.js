import api from "./api";

export const registerUser = async (data) => {
  const response = await api.post("/users/register", data);
  return response.data;
};

export const verifyOtp = async (data) => {
  return api.post("/users/verify-otp", data);
};

export const resendOtp = async (userId) => {
  return api.post("/users/resend-otp", {
    userId,
  });
};

export const getCurrentUser = async () => {
  const response = await api.get("/users/me");
  return response.data;
};

export const getProfile = () => {
  return api.get("/profile");
};

export const updateProfile = (formData) => {
  return api.put("/profile", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const getUserProfile = (id) => {
  return api.get(`/profile/${id}`);
};

export const followUser = (id) => {
  return api.post(`/users/${id}/follow`);
};

export const unfollowUser = (id) => {
  return api.delete(`/users/${id}/follow`);
};

export const getSuggestions = () => {
  return api.get("/users/suggestions");
};

export const getFollowers = () => {
  return api.get("/users/followers");
};

export const getFollowing = () => {
  return api.get("/users/following");
};

export const searchUsers = (username) => {
  return api.get("/users/search", {
    params: { username },
  });
};
