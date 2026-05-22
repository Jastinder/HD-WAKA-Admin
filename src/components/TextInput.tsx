import React from "react";

type TextInputProps = React.InputHTMLAttributes<HTMLInputElement> & {
    label?: string;
};

export default function TextInput({
    label,
    type = "text",
    className = "",
    ...props
}: TextInputProps) {
    return (
        <div>
            {label && (
                <label className="mb-2 block text-14 font-medium text-black">
                    {label}
                </label>
            )}
            <input
                type={type}
                className={`h-50 w-full rounded-4 border-1 border-input bg-white px-4 py-3 text-14! text-black placeholder:text-para transition-all focus:border-primary focus:outline-none ${className}`}
                {...props}
            />
        </div>
    );
}
