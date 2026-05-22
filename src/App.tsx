import { useState, useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import Layout from "./Layout";
import { Spinner } from "react-activity";
import "react-activity/dist/library.css";
import Login from "./auth/Login";
import ForgotPassword from "./auth/ForgotPassword";
import OTP from "./auth/OTP";
import ResetPassword from "./auth/ResetPassword";
import Dashboard from "./screens/Dashboard";

function App() {
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  }, []);

  return (
    <>
      {loading ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-white">
          <Spinner color="#E87C3E" size={40} speed={1} animating />
        </div>
      ) : (
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/otp" element={<OTP />} />
          <Route path="/resetpassword" element={<ResetPassword />} />
          <Route path="/dashboard" element={<Layout><Dashboard/></Layout>} />
        </Routes>
      )}
    </>
  );
}

export default App;
