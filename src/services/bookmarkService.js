import api from "./api";

export const bookmarkPost = (postId) => {
  return api.post(`/users/bookmarks/${postId}`);
};

export const unbookmarkPost = (postId) => {
  return api.delete(`/users/bookmarks/${postId}`);
};

export const getBookmarks = () => {
  return api.get("/users/bookmarks");
};
