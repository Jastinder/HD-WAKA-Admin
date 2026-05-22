import { Icon } from "@iconify/react";

type StatsCardProps = {
    title?: string;
    value?: string;
    icon?: string;
    iconBgColor?: string;
    iconColor?: string;
    trend?: "up" | "down" | null;
    trendValue?: string | null;
    className?: string;
};

export default function StatsCard({
    title = "",
    value = "",
    icon = "",
    iconBgColor = "bg-primary/10",
    iconColor = "text-primary",
    trend = null,
    trendValue = null,
    className = ""
}: StatsCardProps) {
    return (
        <div className={`shadow-stats bg-white rounded-4 p-6 border border-black/5 ${className}`}>
            <div className="flex items-start justify-between">
                <div className="flex-1">
                    <p className="text-14 text-black/60 mb-1">{title}</p>
                    <h3 className="text-18 font-bold text-black">{value}</h3>
                    {trend && trendValue && (
                        <div className={`flex items-center gap-1 mt-2 text-sm ${
                            trend === 'up' ? 'text-green-600' : 'text-red-600'
                        }`}>
                            <Icon 
                                icon={trend === 'up' ? 'tabler:trending-up' : 'tabler:trending-down'} 
                                width={16} 
                                height={16} 
                            />
                            <span>{trendValue}</span>
                        </div>
                    )}
                </div>
                <div className={`w-12 h-12 rounded-2 ${iconBgColor} flex items-center justify-center`}>
                    <Icon icon={icon} width={24} height={24} className={iconColor} />
                </div>
            </div>
        </div>
    );
}
