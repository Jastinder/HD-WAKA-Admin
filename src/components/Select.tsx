import React from "react";
import { Icon } from "@iconify/react";

type SelectOption = {
    value: string;
    label: string;
};

type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement> & {
    label?: string;
    options: SelectOption[];
    placeholder?: string;
};

export default function Select({
    label,
    options,
    value,
    onChange,
    className = "",
    placeholder = "Select option",
    ...props
}: SelectProps) {
    return (
        <div>
            {label && (
                <label className="mb-2 block text-14 font-medium text-black">
                    {label}
                </label>
            )}
        <div className="relative">
            <select
                value={value}
                onChange={onChange}
                className={`w-full h-50 bg-white rounded-4 border border-input px-4 py-2 text-14! text-black appearance-none cursor-pointer hover:border-primary/20 focus:outline-none focus:border-primary ${className}`}
                {...props}
            >
                {placeholder && (
                    <option value="" disabled>
                        {placeholder}
                    </option>
                )}
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                <Icon 
                    icon="tabler:chevron-down" 
                    width={16} 
                    height={16} 
                    className="text-black/60"
                />
            </div>
        </div>
        </div>
    );
}
