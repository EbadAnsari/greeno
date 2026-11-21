import { Search, X } from "lucide-react";
import React from "react";

export interface AdminFilterBarProps {
	searchPlaceholder?: string;
	searchValue: string | null;
	onSearchChange: (value: string | null) => void;
	categoryFilter?: string;
	onCategoryChange?: (category: string) => void;
	categories?: { label: string; value: string }[];
	statusFilter?: string;
	onStatusChange?: (status: string) => void;
	statuses?: { label: string; value: string }[];
	actionButton?: React.ReactNode;
}

export const AdminFilterBar: React.FC<AdminFilterBarProps> = ({
	searchPlaceholder = "Search...",
	searchValue,
	onSearchChange,
	categoryFilter,
	onCategoryChange,
	categories,
	statusFilter,
	onStatusChange,
	statuses,
	actionButton,
}) => {
	return (
		<div className="flex sm:flex-row flex-col justify-between items-stretch sm:items-center gap-3 bg-white shadow-[0_1px_3px_0_rgba(0,0,0,0.03),0_1px_2px_-1px_rgba(0,0,0,0.02)] p-2.5 sm:p-3 rounded-2xl ring-1 ring-slate-100">
			<div className="flex flex-wrap sm:flex-nowrap flex-1 items-center gap-2">
				{/* Search Box */}
				<div className="relative flex-1 min-w-50">
					<Search className="top-1/2 left-3 absolute w-4 h-4 text-slate-400 -translate-y-1/2 pointer-events-none" />
					<input
						type="text"
						value={searchValue ?? ""}
						onChange={(e) => onSearchChange(e.target.value || null)}
						placeholder={searchPlaceholder}
						className="bg-slate-50/70 hover:bg-slate-50 focus:bg-white py-2 pr-8 pl-9 rounded-xl outline-none ring-1 ring-slate-200/60 focus:ring-2 focus:ring-emerald-500/20 w-full text-slate-800 placeholder:text-slate-400 text-sm transition-all"
					/>
					{searchValue && (
						<button
							onClick={() => onSearchChange(null)}
							className="top-1/2 right-2.5 absolute text-slate-400 hover:text-slate-700 -translate-y-1/2"
						>
							<X className="w-3.5 h-3.5" />
						</button>
					)}
				</div>

				{/* Category dropdown if provided */}
				{categories && onCategoryChange && (
					<select
						value={categoryFilter || ""}
						onChange={(e) => onCategoryChange(e.target.value)}
						className="bg-slate-50/70 hover:bg-slate-50 focus:bg-white px-3 py-2 rounded-xl outline-none ring-1 ring-slate-200/60 focus:ring-2 focus:ring-emerald-500/20 text-slate-700 text-sm transition-all cursor-pointer"
					>
						<option value="">All Categories</option>
						{categories.map((c) => (
							<option key={c.value} value={c.value}>
								{c.label}
							</option>
						))}
					</select>
				)}

				{/* Status dropdown if provided */}
				{statuses && onStatusChange && (
					<select
						value={statusFilter || ""}
						onChange={(e) => onStatusChange(e.target.value)}
						className="bg-slate-50/70 hover:bg-slate-50 focus:bg-white px-3 py-2 rounded-xl outline-none ring-1 ring-slate-200/60 focus:ring-2 focus:ring-emerald-500/20 text-slate-700 text-sm transition-all cursor-pointer"
					>
						<option value="">All Statuses</option>
						{statuses.map((s) => (
							<option key={s.value} value={s.value}>
								{s.label}
							</option>
						))}
					</select>
				)}
			</div>

			{actionButton && <div className="shrink-0">{actionButton}</div>}
		</div>
	);
};
