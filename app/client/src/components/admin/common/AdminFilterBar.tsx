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
		<div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-card/60 p-3 rounded-2xl border border-border/60 shadow-sm backdrop-blur-md">
			<div className="flex flex-1 items-center gap-2 flex-wrap sm:flex-nowrap">
				{/* Search Box */}
				<div className="relative flex-1 min-w-[200px]">
					<Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
					<input
						type="text"
						value={searchValue}
						onChange={(e) => onSearchChange(e.target.value)}
						placeholder={searchPlaceholder}
						className="w-full bg-background/80 border border-border/80 focus:border-primary focus:ring-1 focus:ring-primary rounded-xl pl-9 pr-8 py-2 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-all"
					/>
					{searchValue && (
						<button
							onClick={() => onSearchChange("")}
							className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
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
						className="bg-background/80 border border-border/80 text-foreground text-sm rounded-xl px-3 py-2 outline-none focus:border-primary transition-all cursor-pointer"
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
						className="bg-background/80 border border-border/80 text-foreground text-sm rounded-xl px-3 py-2 outline-none focus:border-primary transition-all cursor-pointer"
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
