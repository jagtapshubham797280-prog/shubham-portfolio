import { cn } from "@/lib/cn";

interface BadgeProps {
    label: string;
    color?: string;
    className?: string;
}

export function Badge({ label, color = "#3b82f6", className }: BadgeProps) {
    return (
        <span
            className={cn(
                "inline-flex items-center gap-2 text-sm font-medium text-zinc-700",
                className
            )}
        >
            <span
                className="inline-block h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: color }}
            />
            {label}
        </span>
    );
}
