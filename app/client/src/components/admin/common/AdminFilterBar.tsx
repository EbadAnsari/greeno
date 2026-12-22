import { Input } from "@components/ui/Input.ui";
import React from "react";

export interface AdminFilterBarProps {
	searchPlaceholder?: string;
	searchValue?: string | null;
	onSearchChange: (value: string) => void;
	categoryFilter?: string;
	onCategoryChange?: (category: string) => void;
	categories?: { label: string; value: string }[];
	statusFilter?: string;
	onStatusChange?: (status: string) => void;
	statuses?: { label: string; value: string }[];
	actionButton?: React.ReactNode;
}

export function AdminFilterBar({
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
}: AdminFilterBarProps) {
	return (
		<div className="flex sm:flex-row flex-col justify-between items-stretch sm:items-center gap-3 bg-white shadow-[0_1px_3px_0_rgba(0,0,0,0.03),0_1px_2px_-1px_rgba(0,0,0,0.02)] p-2.5 sm:p-3 rounded-2xl ring-1 ring-slate-100">
			<div className="flex flex-wrap sm:flex-nowrap flex-1 items-center gap-2">
				{/* Search Box */}
				<Input
					type="search"
					placeholder={searchPlaceholder}
					value={searchValue ?? ""}
					prefix="search"
					className="w-full"
					onChange={(e) => onSearchChange(e.target.value)}
				/>

				{categories && (
					<Input
						type="select"
						className="w-fit"
						value={categoryFilter ?? ""}
						onChange={(e) => onCategoryChange?.(e.target.value)}
						options={categories}
					/>
				)}

				{statuses && (
					<Input
						type="select"
						value={statusFilter ?? ""}
						className="w-fit"
						onChange={(e) => onStatusChange?.(e.target.value)}
						options={statuses}
					/>
				)}
			</div>

			{actionButton && <div className="shrink-0">{actionButton}</div>}
		</div>
	);
}
