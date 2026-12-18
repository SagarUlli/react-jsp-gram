import { lazy, Suspense } from "react";
import { Routes, Route, Outlet } from "react-router-dom";

import Navbar from "../components/layout/Navbar";


import ProtectedRoute from "../components/auth/ProtectedRoute";
import Loader from "../components/common/Loader";

// Each page is downloaded only when first visited
const Login = lazy(() => import("../pages/Login/Login"));
const Register = lazy(() => import("../pages/Register/Register"));
const Otp = lazy(() => import("../pages/Otp/Otp"));
const Home = lazy(() => import("../pages/Home/Home"));
const Profile = lazy(() => import("../pages/Profile/Profile"));
const EditProfile = lazy(() => import("../pages/EditProfile/EditProfile"));
const CreatePost = lazy(() => import("../pages/AddPost/CreatePost"));
const EditPost = lazy(() => import("../pages/EditPost/EditPost"));
const UserProfile = lazy(() => import("../pages/UserProfile/UserProfile"));
const Suggestions = lazy(() => import("../pages/Suggestions/Suggestions"));
const Followers = lazy(() => import("../pages/Followers/Followers"));
const Following = lazy(() => import("../pages/Following/Following"));
const Prime = lazy(() => import("../pages/Payment/Prime"));
const SearchUsers = lazy(() => import("../pages/SearchUsers/SearchUsers"));
const NotFound = lazy(() => import("../pages/NotFound/NotFound"));
const Notifications = lazy(() => import("../pages/Notifications/Notifications"));
const Bookmarks = lazy(() => import("../pages/Bookmarks/Bookmarks"));
const PostDetail = lazy(() => import("../pages/PostDetail/PostDetail"));
const Logout = lazy(() => import("../pages/Logout/Logout"));

function ProtectedLayout() {
  return (
    <ProtectedRoute>
      <Navbar />
      <Suspense fallback={<Loader />}>
        <Outlet />
      </Suspense>
    </ProtectedRoute>
  );
}

function AppRoutes() {
  return (
    <Suspense fallback={<Loader />}>
    <Routes>
      {/* ================= PUBLIC ROUTES ================= */}

      <Route path="/" element={<Login />} />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      <Route path="/verify-otp/:userId" element={<Otp />} />

      {/* ================= PROTECTED ROUTES ================= */}

      <Route element={<ProtectedLayout />}>
        <Route path="/home" element={<Home />} />

        <Route path="/profile" element={<Profile />} />

        <Route path="/edit-profile" element={<EditProfile />} />

        <Route path="/create-post" element={<CreatePost />} />

        <Route path="/posts/:id" element={<PostDetail />} />

        <Route path="/logout" element={<Logout />} />

        <Route path="/posts/edit/:id" element={<EditPost />} />

        <Route path="/users/:id" element={<UserProfile />} />

        <Route path="/suggestions" element={<Suggestions />} />

        <Route path="/followers" element={<Followers />} />

        <Route path="/following" element={<Following />} />

        <Route path="/prime" element={<Prime />} />

        <Route path="/search" element={<SearchUsers />} />

        <Route path="/notifications" element={<Notifications />} />

        <Route path="/bookmarks" element={<Bookmarks />} />
      </Route>

      {/* ================= 404 ================= */}

      <Route path="*" element={<NotFound />} />
    </Routes>
    </Suspense>
  );
}

export default AppRoutes;
