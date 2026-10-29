import { Search, X } from "lucide-react";
import React from "react";

export interface AdminFilterBarProps {
	searchPlaceholder?: string;
	searchValue: string;
	onSearchChange: (value: string) => void;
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
		<div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white p-2.5 sm:p-3 rounded-2xl shadow-[0_1px_3px_0_rgba(0,0,0,0.03),0_1px_2px_-1px_rgba(0,0,0,0.02)] ring-1 ring-slate-100">
			<div className="flex flex-1 items-center gap-2 flex-wrap sm:flex-nowrap">
				{/* Search Box */}
				<div className="relative flex-1 min-w-[200px]">
					<Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
					<input
						type="text"
						value={searchValue}
						onChange={(e) => onSearchChange(e.target.value)}
						placeholder={searchPlaceholder}
						className="w-full bg-slate-50/70 hover:bg-slate-50 focus:bg-white ring-1 ring-slate-200/60 focus:ring-2 focus:ring-emerald-500/20 rounded-xl pl-9 pr-8 py-2 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all"
					/>
					{searchValue && (
						<button
							onClick={() => onSearchChange("")}
							className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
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
						className="bg-slate-50/70 hover:bg-slate-50 focus:bg-white ring-1 ring-slate-200/60 text-slate-700 text-sm rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all cursor-pointer"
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
						className="bg-slate-50/70 hover:bg-slate-50 focus:bg-white ring-1 ring-slate-200/60 text-slate-700 text-sm rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all cursor-pointer"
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

			{actionButton && <div className="flex-shrink-0">{actionButton}</div>}
		</div>
	);
};
