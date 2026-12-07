import { ChevronLeft, ChevronRight } from "lucide-react";
import { ComponentType, memo, ReactNode } from "react";

export interface PaginationConfig {
	currentPage: number;
	totalPages: number;
	onPageChange: (page: number) => void;
	canPreviousPage?: boolean;
	canNextPage?: boolean;
	onPreviousPage?: () => void;
	onNextPage?: () => void;
	pageSize?: number;
	totalItems?: number;
	pageSizeOptions?: number[];
	onPageSizeChange?: (pageSize: number) => void;
}

interface TableProps<T> {
	heading: (string | ReactNode)[];
	items: T[];
	rowStructure: ComponentType<{ item: T }>[];
	pagination?: PaginationConfig;
}

function getVisiblePages(
	currentPage: number,
	totalPages: number,
): (number | string)[] {
	if (totalPages <= 7) {
		return Array.from({ length: totalPages }, (_, i) => i + 1);
	}

	if (currentPage <= 4) {
		return [1, 2, 3, 4, 5, "...", totalPages];
	}

	if (currentPage >= totalPages - 3) {
		return [
			1,
			"...",
			totalPages - 4,
			totalPages - 3,
			totalPages - 2,
			totalPages - 1,
			totalPages,
		];
	}

	return [
		1,
		"...",
		currentPage - 1,
		currentPage,
		currentPage + 1,
		"...",
		totalPages,
	];
}

function TableComponent<T>({
	heading,
	items,
	rowStructure,
	pagination,
}: TableProps<T>) {
	const showPagination = Boolean(pagination && pagination.totalPages > 0);

	return (
		<div className="bg-white shadow-sm rounded-2xl ring-1 ring-slate-100 overflow-hidden">
			<div className="overflow-x-auto">
				<table className="w-full text-left border-collapse">
					<thead>
						<tr className="bg-slate-50/80 border-slate-100 border-b font-semibold text-slate-500 text-xs uppercase tracking-wider">
							{heading.map((title, index) => (
								<th key={index} className="px-4 py-3.5">
									{title}
								</th>
							))}
						</tr>
					</thead>
					<tbody className="divide-y divide-slate-100 text-sm">
						{items.map((item, index) => (
							<tr
								key={index}
								className="hover:bg-slate-50/50 transition-colors"
							>
								{rowStructure.map((Element, cellIndex) => (
									<td
										key={cellIndex}
										className="px-4 py-3.5 whitespace-nowrap"
									>
										<Element item={item} />
									</td>
								))}
							</tr>
						))}
					</tbody>
				</table>
			</div>

			{showPagination && pagination && (
				<div className="flex sm:flex-row flex-col justify-between items-center gap-4 bg-white px-4 py-3 border-slate-100 border-t text-slate-600 text-sm">
					<div className="flex items-center gap-4 text-slate-500 text-xs">
						{pagination.totalItems !== undefined && (
							<span>
								Showing{" "}
								<span className="font-semibold text-slate-700">
									{pagination.totalItems === 0
										? 0
										: (pagination.currentPage - 1) *
												(pagination.pageSize ||
													items.length) +
											1}
								</span>{" "}
								to{" "}
								<span className="font-semibold text-slate-700">
									{Math.min(
										pagination.currentPage *
											(pagination.pageSize ||
												items.length),
										pagination.totalItems,
									)}
								</span>{" "}
								of{" "}
								<span className="font-semibold text-slate-700">
									{pagination.totalItems}
								</span>{" "}
								results
							</span>
						)}

						{pagination.pageSizeOptions &&
							pagination.onPageSizeChange && (
								<div className="flex items-center gap-1.5">
									<span>Rows:</span>
									<select
										value={pagination.pageSize}
										onChange={(e) =>
											pagination.onPageSizeChange?.(
												Number(e.target.value),
											)
										}
										className="bg-slate-50 px-2 py-1 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-500 text-slate-700 text-xs"
									>
										{pagination.pageSizeOptions.map(
											(opt) => (
												<option key={opt} value={opt}>
													{opt}
												</option>
											),
										)}
									</select>
								</div>
							)}
					</div>

					<div className="flex items-center gap-1">
						{/* Previous button */}
						<button
							type="button"
							onClick={() => {
								if (pagination.onPreviousPage) {
									pagination.onPreviousPage();
								} else {
									pagination.onPageChange(
										pagination.currentPage - 1,
									);
								}
							}}
							disabled={
								pagination.canPreviousPage !== undefined
									? !pagination.canPreviousPage
									: pagination.currentPage <= 1
							}
							className="inline-flex items-center gap-1 hover:bg-slate-100 disabled:opacity-40 px-2.5 py-1.5 rounded-lg font-medium text-slate-600 hover:text-slate-900 text-xs transition-colors disabled:cursor-not-allowed"
							aria-label="Previous page"
						>
							<ChevronLeft className="w-4 h-4" />
							<span className="hidden sm:inline">Prev</span>
						</button>

						{/* Page numbers bar */}
						<div className="flex items-center gap-1 px-1">
							{getVisiblePages(
								pagination.currentPage,
								pagination.totalPages,
							).map((page, idx) => {
								if (typeof page === "string") {
									return (
										<span
											key={`ellipsis-${idx}`}
											className="px-2 py-1 text-slate-400 text-xs select-none"
										>
											...
										</span>
									);
								}

								const isActive =
									page === pagination.currentPage;
								return (
									<button
										key={page}
										type="button"
										onClick={() =>
											pagination.onPageChange(page)
										}
										aria-current={
											isActive ? "page" : undefined
										}
										className={`min-w-8 h-8 flex items-center justify-center rounded-lg text-xs font-medium transition-colors ${
											isActive
												? "bg-emerald-600 text-white shadow-xs font-semibold"
												: "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
										}`}
									>
										{page}
									</button>
								);
							})}
						</div>

						{/* Next button */}
						<button
							type="button"
							onClick={() => {
								if (pagination.onNextPage) {
									pagination.onNextPage();
								} else {
									pagination.onPageChange(
										pagination.currentPage + 1,
									);
								}
							}}
							disabled={
								pagination.canNextPage !== undefined
									? !pagination.canNextPage
									: pagination.currentPage >=
										pagination.totalPages
							}
							className="inline-flex items-center gap-1 hover:bg-slate-100 disabled:opacity-40 px-2.5 py-1.5 rounded-lg font-medium text-slate-600 hover:text-slate-900 text-xs transition-colors disabled:cursor-not-allowed"
							aria-label="Next page"
						>
							<span className="hidden sm:inline">Next</span>
							<ChevronRight className="w-4 h-4" />
						</button>
					</div>
				</div>
			)}
		</div>
	);
}

export const Table = memo(TableComponent) as typeof TableComponent;
