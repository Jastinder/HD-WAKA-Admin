import React from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/img/logo.svg";
import PasswordInput from "../components/PasswordInput";
import Button from "../components/Button";
import LinkButton from "../components/LinkButton";

export default function ResetPassword() {
    const navigate = useNavigate();
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        navigate('/');
    };
    return (
        <section className="flex items-center justify-content-center min-h-screen bg-slate-50 px-4 py-10">
            <div className="mx-auto max-w-lg">
                <div className="w-full rounded-[2rem] bg-white p-8 shadow-[0_35px_90px_rgba(15,23,42,0.08)] ring-1 ring-slate-200/80">
                    <div className="mb-8 text-center">
                        <img src={logo} alt="Logo" className="mx-auto h-20 w-auto mb-6" />
                        <h2 className="text-28 font-semibold text-black mb-3">Reset Password</h2>
                        <p className="text-14 text-para">Please enter the details below to reset your password.</p>
                    </div>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <PasswordInput
                            label="New Password"
                            placeholder="New Password"
                            defaultValue="9872080436"
                        />
                        <PasswordInput
                            label="Confirm Password"
                            placeholder="Confirm Password"
                            defaultValue="9872080436"
                        />
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                            <LinkButton to="/">
                                Back To Login
                            </LinkButton>
                            <Button type="submit" icon="tabler:arrow-up-right">
                                Confirm
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
}
