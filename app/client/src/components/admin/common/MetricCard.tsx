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
		bg: "bg-emerald-50",
		text: "text-emerald-600",
		badgeBg: "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20",
	},
	amber: {
		bg: "bg-amber-50",
		text: "text-amber-600",
		badgeBg: "bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-600/20",
	},
	indigo: {
		bg: "bg-indigo-50",
		text: "text-indigo-600",
		badgeBg: "bg-indigo-50 text-indigo-700 ring-1 ring-inset ring-indigo-600/20",
	},
	rose: {
		bg: "bg-rose-50",
		text: "text-rose-600",
		badgeBg: "bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-600/20",
	},
	blue: {
		bg: "bg-blue-50",
		text: "text-blue-600",
		badgeBg: "bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-600/20",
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
		<div className="group relative flex flex-col justify-between bg-white rounded-2xl p-5 shadow-[0_1px_3px_0_rgba(0,0,0,0.03),0_1px_2px_-1px_rgba(0,0,0,0.02)] ring-1 ring-slate-100 hover:shadow-md hover:ring-slate-200/70 transition-all duration-200 overflow-hidden">
			<div className="-top-12 -right-12 absolute bg-slate-50 rounded-full w-28 h-28 group-hover:scale-125 transition-transform -z-0 pointer-events-none" />

			<div className="relative z-10 flex justify-between items-start gap-3">
				<div className="space-y-1.5 min-w-0">
					<span className="font-semibold text-slate-500 text-xs uppercase tracking-wider block">
						{title}
					</span>
					<div className="font-extrabold text-slate-900 text-2xl sm:text-3xl tracking-tight truncate">
						{value}
					</div>
				</div>

				<div
					className={`p-3 rounded-xl ${theme.bg} ${theme.text} transition-transform group-hover:scale-105 shrink-0`}
				>
					{icon}
				</div>
			</div>

			<div className="relative z-10 flex justify-between items-center mt-5 pt-3 border-t border-slate-100 text-slate-500 text-xs">
				{subtitle && <span className="truncate pr-2 font-medium">{subtitle}</span>}
				{badge && (
					<span
						className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold shrink-0 ${theme.badgeBg}`}
					>
						{badge}
					</span>
				)}
				{trend && (
					<span
						className={`inline-flex items-center gap-1 font-bold ${
							trend.isPositive
								? "text-emerald-600"
								: "text-rose-600"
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
