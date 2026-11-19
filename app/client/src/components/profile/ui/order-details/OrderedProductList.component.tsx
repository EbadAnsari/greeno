import { AppRoutes } from "@routes";
import { Order } from "@shared/types";
import { ExternalLink, Leaf, Package } from "lucide-react";
import { Link } from "react-router-dom";

interface OrderedProductListProps {
	order: Order;
}

export function OrderedProductList({
	order,
}: Readonly<OrderedProductListProps>) {
	return (
		<div className="space-y-2.5">
			{order.items.map((item, iIdx) => {
				const prod = item.product;
				const pricePerUnit = prod?.pricing?.price ?? 0;
				const unitStr = prod?.pricing?.unit || "unit";
				const lineTotal = pricePerUnit * (item.quantity || 1);
				const originalPrice = prod?.pricing?.originalPrice;

				return (
					<div
						key={item.pid || iIdx}
						className="flex sm:flex-row flex-col justify-between sm:items-center gap-3 bg-white shadow-2xs p-3.5 sm:p-4 border border-gray-200/80 hover:border-emerald-200 rounded-2xl transition-colors"
					>
						{/* Left: Product Media & Info */}
						<div className="flex items-center gap-3.5 min-w-0">
							<div className="relative bg-gray-100 border border-gray-200/70 rounded-xl w-14 sm:w-16 h-14 sm:h-16 overflow-hidden shrink-0">
								{prod?.media?.image ? (
									<img
										src={prod.media.image}
										alt={prod.name || "Produce"}
										className="w-full h-full object-cover"
									/>
								) : (
									<div className="flex justify-center items-center w-full h-full text-gray-400">
										<Package className="w-6 h-6" />
									</div>
								)}
							</div>

							<div className="flex-1 min-w-0">
								<div className="flex flex-wrap items-center gap-1.5 mb-1">
									{prod?.tag && (
										<span className="bg-emerald-50 px-2 py-0.5 rounded-md font-extrabold text-[#2e7d32] text-[10px] uppercase tracking-wider">
											{prod.tag}
										</span>
									)}
									{prod?.category?.name && (
										<span className="bg-gray-100 px-2 py-0.5 rounded-md font-bold text-[10px] text-gray-600 uppercase tracking-wider">
											{prod.category.name}
										</span>
									)}
									{prod?.freshness?.score && (
										<span className="inline-flex items-center gap-0.5 font-extrabold text-[#2e7d32] text-[10px]">
											<Leaf className="w-3 h-3 text-[#2e7d32]" />
											<span>
												{prod.freshness.score}% Fresh
											</span>
										</span>
									)}
								</div>

								<Link
									to={AppRoutes.app.product.pdp(item.pid)}
									className="group inline-flex items-center gap-1 font-extrabold text-gray-900 hover:text-[#2e7d32] text-sm line-clamp-1 transition-colors"
								>
									<span>{prod?.name || item.pid}</span>
									<ExternalLink className="opacity-0 group-hover:opacity-100 w-3 h-3 transition-opacity" />
								</Link>

								<div className="flex items-center gap-2 mt-0.5 font-medium text-gray-500 text-xs">
									<span>
										Qty:{" "}
										<strong className="text-gray-900">
											{item.quantity}
										</strong>{" "}
										× ({unitStr})
									</span>
									<span>•</span>
									<span>
										₹{pricePerUnit}/{unitStr}
									</span>
									{originalPrice &&
										originalPrice > pricePerUnit && (
											<span className="text-[11px] text-gray-400 line-through">
												₹{originalPrice}
											</span>
										)}
								</div>
							</div>
						</div>

						{/* Right: Line Total & Buy Again Button */}
						<div className="flex justify-between sm:justify-end items-center gap-3 pt-2 sm:pt-0 border-gray-100 border-t sm:border-t-0">
							<div className="sm:text-right">
								<span className="block font-black text-gray-900 text-base">
									₹{lineTotal}
								</span>
								<span className="font-bold text-[10px] text-gray-400 uppercase">
									Line Total
								</span>
							</div>
						</div>
					</div>
				);
			})}
		</div>
	);
}
