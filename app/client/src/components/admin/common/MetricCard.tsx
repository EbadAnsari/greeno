import React from "react";

export interface MetricCardProps {
	title: string;
	value: string | number;
	subtitle?: string;
	icon: React.ReactNode;
	trend?: {
		value: number | string;
		isPositive: boolean;
	};
	badge?: string;
	colorScheme?: "emerald" | "amber" | "indigo" | "rose" | "blue";
}

const colorMap = {
	emerald: {
		bg: "bg-emerald-500/10",
		border: "border-emerald-500/20",
		text: "text-emerald-500",
		badgeBg: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
	},
	amber: {
		bg: "bg-amber-500/10",
		border: "border-amber-500/20",
		text: "text-amber-500",
		badgeBg: "bg-amber-500/10 text-amber-400 border-amber-500/20",
	},
	indigo: {
		bg: "bg-indigo-500/10",
		border: "border-indigo-500/20",
		text: "text-indigo-500",
		badgeBg: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
	},
	rose: {
		bg: "bg-rose-500/10",
		border: "border-rose-500/20",
		text: "text-rose-500",
		badgeBg: "bg-rose-500/10 text-rose-400 border-rose-500/20",
	},
	blue: {
		bg: "bg-blue-500/10",
		border: "border-blue-500/20",
		text: "text-blue-500",
		badgeBg: "bg-blue-500/10 text-blue-400 border-blue-500/20",
	},
};

export function MetricCard({
	title,
	value,
	subtitle,
	icon,
	trend,
	badge,
	colorScheme = "emerald",
}: MetricCardProps) {
	const theme = colorMap[colorScheme];

	return (
		<div className="group relative flex flex-col justify-between bg-card/70 shadow-sm backdrop-blur-md p-5 border rounded-2xl overflow-hidden transition-all duration-300">
			<div className="-top-10 -right-10 absolute bg-primary/5 blur-2xl rounded-full w-24 h-24 group-hover:scale-125 transition-transform" />

			<div className="flex justify-between items-start">
				<div className="space-y-1 pr-1">
					<span className="font-medium text-muted-foreground text-xs uppercase tracking-wider">
						{title}
					</span>
					<div className="font-bold text-foreground text-2xl tracking-tight">
						{value}
					</div>
				</div>

				<div
					className={`p-3 rounded-xl border ${theme.bg} ${theme.border} ${theme.text} transition-transform group-hover:scale-105`}
				>
					{icon}
				</div>
			</div>

			<div className="flex justify-between items-center mt-4 pt-3 border-border/40 border-t text-muted-foreground text-xs">
				{subtitle && <span>{subtitle}</span>}
				{badge && (
					<span
						className={`px-2 py-0.5 rounded-full text-[11px] font-medium border ${theme.badgeBg}`}
					>
						{badge}
					</span>
				)}
				{trend && (
					<span
						className={`inline-flex items-center gap-1 font-semibold ${
							trend.isPositive
								? "text-emerald-500"
								: "text-rose-500"
						}`}
					>
						{trend.isPositive ? "+" : "-"}
						{trend.value}
					</span>
				)}
			</div>
		</div>
	);
}
