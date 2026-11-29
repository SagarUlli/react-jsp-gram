import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { toast } from "react-toastify";

import {
  getUserProfile,
  getCurrentUser,
  followUser,
  unfollowUser,
} from "../../services/userService";

import PostCard from "../../components/post/PostCard";
import Loader from "../../components/common/Loader";

import "../../styles/Profile.css";

function UserProfile() {
  const { id } = useParams();

  const [user, setUser] = useState(null);
  const [currentUserId, setCurrentUserId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [followLoading, setFollowLoading] = useState(false);

  const loadProfile = useCallback(async () => {
    setLoading(true);

    try {
      const [profileResponse, currentUserResponse] = await Promise.all([
        getUserProfile(id),
        getCurrentUser(),
      ]);

      const profileData = profileResponse.data?.data;
      const currentUser = currentUserResponse.data;

      if (!profileData) {
        throw new Error("Profile not found");
      }

      setUser(profileData);
      setCurrentUserId(currentUser?.id ?? null);
    } catch (error) {
      console.error("Failed to load profile:", error);
      toast.error("Unable to load user profile.");
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  const handleFollow = async () => {
    if (!user || followLoading) return;

    setFollowLoading(true);

    const wasFollowing = Boolean(user.following);

    try {
      if (wasFollowing) {
        await unfollowUser(id);
      } else {
        await followUser(id);
      }

      setUser((prev) => ({
        ...prev,
        following: !wasFollowing,
        followersCount: Math.max(
          0,
          (prev.followersCount ?? 0) + (wasFollowing ? -1 : 1)
        ),
      }));

      toast.success(
        wasFollowing ? "Unfollowed successfully" : "Following successfully"
      );
    } catch (error) {
      console.error("Follow action failed:", error);
      toast.error("Unable to update follow status.");
    } finally {
      setFollowLoading(false);
    }
  };

  const handleShareProfile = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Profile link copied!");
    } catch (error) {
      console.error(error);
      toast.error("Unable to copy profile link.");
    }
  };

  if (loading) {
    return <Loader />;
  }

  if (!user) {
    return (
      <div className="container py-5 text-center">
        <h3>Profile Not Found</h3>
        <Link to="/home" className="btn btn-primary mt-3">
          Back to Home
        </Link>
      </div>
    );
  }

  const isOwnProfile = Number(currentUserId) === Number(user.id);

  const posts = Array.isArray(user.posts) ? user.posts : [];

  const followersCount = user.followersCount ?? 0;
  const followingCount = user.followingCount ?? 0;

  return (
    <div className="profile-page">
      <div className="container py-5">

        {/* PROFILE HEADER */}
        <div className="profile-card">

          <div className="profile-cover"></div>

          <div className="profile-body text-center">

            <img
              src={
                user.imageUrl ||
                "https://placehold.co/180x180?text=User"
              }
              alt={`${user.username}'s profile`}
              className="profile-avatar"
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src =
                  "https://placehold.co/180x180?text=User";
              }}
            />

            <div className="profile-title">
              <h2>{user.username}</h2>

              {user.prime && (
                <span className="prime-badge">
                  👑 PRIME
                </span>
              )}
            </div>

            <p className="text-muted">
              @{user.username}
            </p>

            <p className="profile-bio">
              {user.bio || "No bio added yet."}
            </p>

            <hr />

            {/* PROFILE STATISTICS */}
            <div className="profile-stats">

              <div>
                <h3>{posts.length}</h3>
                <span>Posts</span>
              </div>

              <Link
                to={`/followers?userId=${user.id}`}
                className="profile-stat-link"
              >
                <h3>{followersCount}</h3>
                <span>Followers</span>
              </Link>

              <Link
                to={`/following?userId=${user.id}`}
                className="profile-stat-link"
              >
                <h3>{followingCount}</h3>
                <span>Following</span>
              </Link>

            </div>

            {/* PROFILE ACTIONS */}
            <div className="profile-actions">

              {isOwnProfile ? (
                <Link
                  to="/edit-profile"
                  className="profile-action primary"
                >
                  ✏️ Edit Profile
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={handleFollow}
                  disabled={followLoading}
                  className={`profile-action ${user.following ? "secondary" : "primary"
                    }`}
                >
                  {followLoading
                    ? "Please wait..."
                    : user.following
                      ? "Following"
                      : "Follow"}
                </button>
              )}

              <button
                type="button"
                className="profile-action secondary"
                onClick={handleShareProfile}
              >
                🔗 Share Profile
              </button>

            </div>

          </div>
        </div>

        {/* USER POSTS */}
        <div className="posts-section">

          <div className="posts-header">
            <h3>{isOwnProfile ? "My Posts" : "Posts"}</h3>
            <span>{posts.length} Posts</span>
          </div>

          {posts.length > 0 ? (
            <div className="row g-4">

              {posts.map((post) => (
                <div
                  key={post.id}
                  className="col-xl-4 col-lg-4 col-md-6 col-12"
                >
                  <PostCard
                    post={post}
                    refreshFeed={loadProfile}
                  />
                </div>
              ))}

            </div>
          ) : (
            <div className="empty-post-card">
              <div className="empty-icon">📷</div>

              <h3>No Posts Yet</h3>

              <p>This user hasn't shared any posts.</p>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}

export default UserProfile;