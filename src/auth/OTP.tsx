import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import OtpInput from "react-otp-input";
import logo from "../assets/img/logo.svg";
import Button from "../components/Button";
import LinkButton from "../components/LinkButton";

export default function OTP() {
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    navigate("/resetpassword");
  };

  const otpInputStyle: React.CSSProperties = {
    width: "3.5rem",
    height: "3.5rem",
    borderRadius: "1rem",
    border: "1px solid #D9D9D9",
    background: "transparent",
    color: "#0f172a",
    fontSize: "1.25rem",
    textAlign: "center",
    outline: "none",
  };

  return (
    <section className="flex items-center justify-content-center min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-lg">
        <div className="w-full rounded-[2rem] bg-white p-8 shadow-[0_35px_90px_rgba(15,23,42,0.08)] ring-1 ring-slate-200/80">
          <div className="mb-8 text-center">
            <img src={logo} alt="Logo" className="mx-auto h-20 w-auto mb-6" />
            <h2 className="text-28 font-semibold text-black mb-3">
              OTP Verification
            </h2>
            <p className="text-14 text-para">
              Please enter your 4 digit verification code sent to your
              registered email address: <b>SamSmith99@gmail.com</b>.
            </p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="otp-input">
              <OtpInput
                containerStyle={{
                  justifyContent: "space-around",
                  maxWidth: 330,
                  gap: 10,
                  margin: "0 auto",
                }}
                value={otp}
                onChange={setOtp}
                numInputs={4}
                renderInput={(props) => <input {...props} />}
                inputStyle={otpInputStyle}
              />
            </div>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <LinkButton to="javascript:void(0);">Resend OTP</LinkButton>
              <Button type="submit" icon="tabler:arrow-up-right">
                Verify
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
