import { ReactNode } from "react";
import Image from "next/image";

interface TechBadgeProps {
    icon: ReactNode;
    label: string;
}

export function TechBadge({ icon, label }: TechBadgeProps) {
    return (
        <div className="flex items-center gap-2 rounded-full bg-[#292C34] px-4 py-2
  text-sm font-semibold md:text-base text-[#C0C4CE] hover:bg-zinc-800 transition">
            {typeof icon === "string" ? (
                <Image src={icon} alt={label} width={24} height={24} />
            ) : (
                <span className="text-2xl">{icon}</span>
            )}
            <span>{label}</span>
        </div>
    );
}
