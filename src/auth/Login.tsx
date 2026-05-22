import React from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/img/logo.svg";
import TextInput from "../components/TextInput";
import PasswordInput from "../components/PasswordInput";
import Button from "../components/Button";
import LinkButton from "../components/LinkButton";

export default function Login() {
    const navigate = useNavigate();
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        navigate('/dashboard');
    };
    return (
        <section className="flex items-center justify-content-center min-h-screen bg-slate-50 px-4 py-10">
            <div className="mx-auto max-w-lg">
                <div className="w-full rounded-[2rem] bg-white p-8 shadow-[0_35px_90px_rgba(15,23,42,0.08)] ring-1 ring-slate-200/80">
                    <div className="mb-8 text-center">
                        <img src={logo} alt="Logo" className="mx-auto h-20 w-auto mb-6" />
                        <h2 className="text-28 font-semibold text-black mb-3">Login To Your Account</h2>
                        <p className="text-14 text-para">Please enter your login details to access your account.</p>
                    </div>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-5">
                            <TextInput
                                label="Email Address"
                                type="email"
                                placeholder="Email Address"
                                defaultValue="SamSmith99@gmail.com"
                            />
                            <PasswordInput
                                label="Password"
                                placeholder="Password"
                                defaultValue="9872080436"
                            />
                        </div>
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                            <LinkButton to="/forgot-password">
                                Forgot Password?
                            </LinkButton>
                            <Button variant="primary" type="submit" icon="tabler:arrow-up-right">
                                Login
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
}
