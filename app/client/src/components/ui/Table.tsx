import { ComponentType, memo } from "react";

interface TableProps<T> {
	heading: string[];
	items: T[];
	rowStructure: ComponentType<{ item: T }>[];
}

function TableCompoent<T>({ heading, items, rowStructure }: TableProps<T>) {
	return (
		<div className="bg-white shadow-[0_1px_3px_0_rgba(0,0,0,0.03),0_1px_2px_-1px_rgba(0,0,0,0.02)] rounded-2xl ring-1 ring-slate-100 overflow-hidden">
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
							<tr key={index}>
								{rowStructure.map((Element, index) => (
									<td
										key={index}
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
		</div>
	);
}

export const Table = memo(TableCompoent) as typeof TableCompoent;
