import React, { useState } from "react";
import { Icon } from "@iconify/react";

type PasswordInputProps = React.InputHTMLAttributes<HTMLInputElement> & {
    label?: string;
};

export default function PasswordInput({
    label,
    className = "",
    ...props
}: PasswordInputProps) {
    const [passwordVisible, setPasswordVisible] = useState(false);

    return (
        <div>
            {label && (
                <label className="mb-2 block text-14 font-medium text-black">
                    {label}
                </label>
            )}
            <div className="relative">
                <button
                    type="button"
                    onClick={() => setPasswordVisible(!passwordVisible)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-700"
                >
                    {passwordVisible ? (
                        <Icon icon="tabler:eye-off" width={20} height={20} />
                    ) : (
                        <Icon icon="tabler:eye" width={20} height={20} />
                    )}
                </button>
                <input
                    type={passwordVisible ? "text" : "password"}
                    className={`h-50 w-full rounded-4 border-1 border-input bg-white px-4 py-3 text-14! text-black placeholder:text-para transition-all focus:border-primary focus:outline-none ${className}`}
                    {...props}
                />
            </div>
        </div>
    );
}
