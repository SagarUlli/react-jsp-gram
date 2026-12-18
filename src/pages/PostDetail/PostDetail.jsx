import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import Loader from "../../components/common/Loader";
import PostCard from "../../components/post/PostCard";
import { getPost } from "../../services/postService";

// Target of shared post links.
function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [result, setResult] = useState(null);

  useEffect(() => {
    let active = true;

    getPost(id)
      .then((response) => active && setResult({ id, post: response.data.data }))
      .catch(() => active && setResult({ id, post: null }));

    return () => {
      active = false;
    };
  }, [id]);

  // Used after a delete: the post no longer exists.
  const goHome = useCallback(() => navigate("/home"), [navigate]);

  if (result?.id !== id) return <Loader />;

  return (
    <div className="container py-4" style={{ maxWidth: 640 }}>
      {result.post ? (
        <PostCard key={id} post={result.post} refreshFeed={goHome} />
      ) : (
        <p className="text-center">Post not found.</p>
      )}
    </div>
  );
}

export default PostDetail;
