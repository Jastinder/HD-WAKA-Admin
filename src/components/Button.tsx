import type { ButtonHTMLAttributes, ElementType, ReactNode } from "react";
import { Icon } from "@iconify/react";
import { Slot } from "radix-ui";

type ButtonVariant = "primary" | "secondary" | "outline" | "outlineDark" | "ghost" | "default";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    children?: ReactNode;
    loading?: boolean;
    icon?: string | null;
    iconPosition?: "left" | "right";
    variant?: ButtonVariant | null;
    size?: string;
    asChild?: boolean;
};

export default function Button({
    children,
    type = "button",
    onClick,
    disabled = false,
    loading = false,
    icon = null,
    iconPosition = "right",
    className = "",
    variant = "primary",
    asChild = false,
    ...props
}: ButtonProps) {
    const baseClasses = "h-50 inline-flex items-center justify-center rounded-4 px-6 py-2 text-14 font-semibold transition duration-200 focus:outline-none";
    const Comp: ElementType = asChild ? Slot.Root : "button";
    
    const variants = {
        primary: "bg-primary text-white hover:bg-white hover:text-primary border hover:border hover:border-primary",
        secondary: "bg-black text-white hover:bg-white hover:text-black border hover:border hover:border-black",
        outline: "border border-primary text-primary hover:bg-primary hover:text-white",
        outlineDark: "border border-black/10 text-black/60 hover:bg-black hover:text-white",
        ghost: "text-slate-700 hover:bg-slate-100",
        default: "bg-primary text-white hover:bg-white hover:text-primary border hover:border hover:border-primary"
    };

    const disabledClasses = "opacity-50 cursor-not-allowed pointer-events-none";
    
    const buttonClasses = `${baseClasses} ${variant ? variants[variant] ?? "" : ""} ${disabled ? disabledClasses : ""} ${className}`;

    const renderIcon = () => {
        if (!icon) return null;
        return (
            <Icon 
                icon={icon} 
                width={20} 
                height={20} 
                className={iconPosition === "right" ? "ml-2" : "mr-2"} 
            />
        );
    };

    return (
        <Comp
            type={type}
            onClick={onClick}
            disabled={disabled || loading}
            className={buttonClasses}
            {...props}
        >
            {loading && (
                <Icon 
                    icon="tabler:loader-2" 
                    width={20} 
                    height={20} 
                    className="animate-spin mr-2" 
                />
            )}
            {iconPosition === "left" && renderIcon()}
            {children}
            {iconPosition === "right" && renderIcon()}
        </Comp>
    );
}
