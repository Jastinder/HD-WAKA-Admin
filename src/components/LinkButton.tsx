import React from "react";
import { Link } from "react-router-dom";

type LinkButtonVariant = "primary" | "secondary" | "muted";

type LinkButtonProps = Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
    children?: React.ReactNode;
    to: string;
    variant?: LinkButtonVariant;
    external?: boolean;
};

export default function LinkButton({
    children,
    to,
    onClick,
    className = "",
    variant = "primary",
    external = false,
    ...props
}: LinkButtonProps) {
    const baseClasses = "text-sm font-semibold transition duration-200 focus:outline-none";
    
    const variants = {
        primary: "text-primary hover:opacity-80",
        secondary: "text-slate-600 hover:text-slate-900",
        muted: "text-slate-500 hover:text-slate-700"
    };

    const linkClasses = `${baseClasses} ${variants[variant]} ${className}`;

    const LinkComponent: React.ElementType = external ? "a" : Link;
    const linkProps = external ? { href: to, target: "_blank", rel: "noopener noreferrer" } : { to };

    return (
        <LinkComponent
            {...linkProps}
            onClick={onClick}
            className={linkClasses}
            {...(props as any)}
        >
            {children}
        </LinkComponent>
    );
}
