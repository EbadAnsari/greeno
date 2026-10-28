import { Product } from "@shared/types";
import React from "react";

interface ProductBenefitsProps {
	product: Product;
}

export const ProductBenefits: React.FC<ProductBenefitsProps> = ({
	product,
}) => {
	return (
		<div className="flex flex-col gap-5 pt-2">
			{/* About this product */}
			<div className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-100 shadow-sm">
				<h3 className="text-sm font-black text-gray-900 uppercase tracking-wider mb-2 flex items-center gap-2">
					<span className="material-symbols-outlined text-emerald-600 text-lg">
						info
					</span>
					About This Fresh Pick
				</h3>
				<p className="text-sm text-gray-600 leading-relaxed font-medium">
					{product.description}
				</p>
			</div>

			{/* Nutrition / Health Highlights */}
			{(product.nutrition.highlights &&
				product.nutrition.highlights.length > 0) ||
			(product.category.healthTags &&
				product.category.healthTags.length > 0) ? (
				<div className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-100 shadow-sm">
					<h3 className="text-sm font-black text-gray-900 uppercase tracking-wider mb-3 flex items-center gap-2">
						<span className="material-symbols-outlined text-[#ff9800] text-lg">
							nutrition
						</span>
						Nutrition & Health Benefits
					</h3>

					{product.nutrition.highlights &&
						product.nutrition.highlights.length > 0 && (
							<div className="flex flex-wrap gap-2 mb-3">
								{product.nutrition.highlights.map(
									(highlight, idx) => (
										<span
											key={idx}
											className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-800 text-xs font-bold px-3 py-1.5 rounded-xl border border-emerald-100"
										>
											<span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
											{highlight}
										</span>
									),
								)}
							</div>
						)}

					{product.category.healthTags &&
						product.category.healthTags.length > 0 && (
							<div className="flex flex-wrap gap-1.5">
								{product.category.healthTags.map((tag, idx) => (
									<span
										key={idx}
										className="bg-gray-100 text-gray-700 text-[11px] font-semibold px-2.5 py-1 rounded-lg uppercase tracking-wider"
									>
										{tag}
									</span>
								))}
							</div>
						)}
				</div>
			) : null}

			{/* Freshness & Storage Care */}
			<div className="bg-gradient-to-br from-emerald-900 to-gray-900 text-white rounded-2xl p-4 sm:p-5 shadow-sm">
				<div className="flex items-center justify-between mb-4 pb-3 border-b border-white/10">
					<div>
						<div className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider">
							Freshness Guarantee
						</div>
						<div className="text-lg font-black flex items-center gap-2">
							<span>
								{product.freshness.score || 95}/100 Grade
							</span>
							<span className="text-xs font-semibold bg-emerald-500/30 text-emerald-300 px-2 py-0.5 rounded-full">
								Verified Fresh
							</span>
						</div>
					</div>
					<div className="text-right">
						<div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
							Expected Life
						</div>
						<div className="text-base font-bold text-white">
							{product.freshness.shelfLife &&
							"min" in product.freshness.shelfLife
								? `${product.freshness.shelfLife.min}-${product.freshness.shelfLife.max} ${product.freshness.shelfLife.unit}s`
								: "3-5 days"}
						</div>
					</div>
				</div>

				{product.nutrition.storageInstructions && (
					<div className="flex items-start gap-2.5 text-xs text-emerald-100/90 bg-white/5 p-3 rounded-xl border border-white/10">
						<span className="material-symbols-outlined text-emerald-400 text-base flex-shrink-0 mt-0.5">
							ac_unit
						</span>
						<div>
							<span className="font-bold text-white block mb-0.5">
								Storage & Care:
							</span>
							<span>{product.nutrition.storageInstructions}</span>
						</div>
					</div>
				)}
			</div>

			{/* The Upgrade Standard Cards */}
			<div className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-100 shadow-sm">
				<h3 className="text-xs font-extrabold text-emerald-800 uppercase tracking-widest mb-3">
					THE UPGRADE STANDARD
				</h3>
				<div className="grid grid-cols-2 gap-2.5 text-xs">
					<div className="bg-gray-50 p-3 rounded-xl flex items-center gap-2 border border-gray-100">
						<span className="material-symbols-outlined text-emerald-600 text-lg">
							verified
						</span>
						<span className="font-bold text-gray-800">
							100% Quality Checked
						</span>
					</div>
					<div className="bg-gray-50 p-3 rounded-xl flex items-center gap-2 border border-gray-100">
						<span className="material-symbols-outlined text-emerald-600 text-lg">
							eco
						</span>
						<span className="font-bold text-gray-800">
							Zero Pesticide Tested
						</span>
					</div>
					<div className="bg-gray-50 p-3 rounded-xl flex items-center gap-2 border border-gray-100">
						<span className="material-symbols-outlined text-emerald-600 text-lg">
							local_shipping
						</span>
						<span className="font-bold text-gray-800">
							&lt;15 Hr Farm to Door
						</span>
					</div>
					<div className="bg-gray-50 p-3 rounded-xl flex items-center gap-2 border border-gray-100">
						<span className="material-symbols-outlined text-emerald-600 text-lg">
							thermostat
						</span>
						<span className="font-bold text-gray-800">
							Cold Chain Handled
						</span>
					</div>
				</div>
			</div>
		</div>
	);
};
