import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import Loader from "../../components/common/Loader";
import { logout } from "../../services/authService";

function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    // JWTs are stateless: discarding the token is what logs the user out.
    logout()
      .catch((error) => console.error("Server logout failed:", error))
      .finally(() => {
        sessionStorage.clear();
        navigate("/login", { replace: true });
      });
  }, [navigate]);

  return <Loader />;
}

export default Logout;
