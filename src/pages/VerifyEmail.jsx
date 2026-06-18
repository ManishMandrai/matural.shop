import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const VerifyEmail = () => {
  const [status, setStatus] = useState("verifying");
  const navigate = useNavigate();

  useEffect(() => {
    const verify = async () => {
      try {
        const params = new URLSearchParams(window.location.search);
        const token = params.get("token");

        if (!token) {
          setStatus("invalid");
          return;
        }

        const backendUrl = import.meta.env.VITE_BACKEND_URL;

        const res = await axios.get(
          `${backendUrl}/api/user/verify-email`,
          {
            params: { token },
          }
        );

        if (res.status === 200) {
          setStatus("success");

          // auto redirect after 3 sec
          setTimeout(() => navigate("/login"), 3000);
        } else {
          setStatus("failed");
        }
      } catch (err) {
        console.error(err);
        setStatus("failed");
      }
    };

    verify();
  }, [navigate]);

  const renderMessage = () => {
    if (status === "verifying") return "Verifying your email...";
    if (status === "success")
      return "Email Verified Successfully ✅ Redirecting to login...";
    if (status === "invalid") return "Invalid verification link ❌";
    return "Email verification failed ❌";
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="bg-white shadow-xl rounded-2xl p-8 text-center max-w-md w-full">
        <h2 className="text-2xl font-semibold mb-3">
          Email Verification
        </h2>

        <p className="text-gray-700">{renderMessage()}</p>
      </div>
    </div>
  );
};

export default VerifyEmail;