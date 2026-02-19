import { cn } from "@/lib/cn";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "default" | "outline" | "ghost";
    size?: "default" | "sm" | "lg";
    asChild?: boolean;
}

export function Button({
    children,
    variant = "default",
    size = "default",
    className,
    ...props
}: ButtonProps) {
    return (
        <button
            className={cn(
                "inline-flex items-center justify-center rounded-full font-medium transition-all duration-300 cursor-pointer",
                // Variants
                variant === "default" &&
                "bg-zinc-900 text-white hover:bg-zinc-800 hover:scale-[1.02] active:scale-[0.98]",
                variant === "outline" &&
                "border border-zinc-300 text-zinc-900 hover:bg-zinc-100 hover:scale-[1.02] active:scale-[0.98]",
                variant === "ghost" &&
                "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100",
                // Sizes
                size === "default" && "px-6 py-2.5 text-sm",
                size === "sm" && "px-4 py-2 text-xs",
                size === "lg" && "px-8 py-3.5 text-base",
                className
            )}
            {...props}
        >
            {children}
        </button>
    );
}

interface LinkButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
    variant?: "default" | "outline" | "ghost";
    size?: "default" | "sm" | "lg";
    isExternal?: boolean;
}

export function LinkButton({
    children,
    variant = "default",
    size = "default",
    className,
    isExternal,
    ...props
}: LinkButtonProps) {
    return (
        <a
            className={cn(
                "inline-flex items-center justify-center rounded-full font-medium transition-all duration-300 cursor-pointer no-underline",
                variant === "default" &&
                "bg-zinc-900 text-white hover:bg-zinc-800 hover:scale-[1.02] active:scale-[0.98]",
                variant === "outline" &&
                "border border-zinc-300 text-zinc-900 hover:bg-zinc-100 hover:scale-[1.02] active:scale-[0.98]",
                variant === "ghost" &&
                "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100",
                size === "default" && "px-6 py-2.5 text-sm",
                size === "sm" && "px-4 py-2 text-xs",
                size === "lg" && "px-8 py-3.5 text-base",
                className
            )}
            {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            {...props}
        >
            {children}
        </a>
    );
}
