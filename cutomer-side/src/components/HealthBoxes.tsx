import { Product } from "@shared/types";
import { useCart } from "../stores/useCart.store";

interface HealthBoxesProps {
	boxes: Product[];
}

export function HealthBoxes({ boxes }: HealthBoxesProps) {
	const { addToCart, getItemQuantity } = useCart();

	return (
		<section className="px-6 pb-14">
			<div className="mb-8">
				<h2 className="mb-2 font-heading font-extrabold text-gray-900 text-3xl tracking-tight">
					Curated Health Boxes
				</h2>
				<p className="font-medium text-gray-500 text-base">
					Science-backed nutrition for your specific goals
				</p>
			</div>

			<div className="gap-12 grid grid-cols-1">
				{boxes.map((box) => {
					const qty = getItemQuantity(box.pid);
					// const isPrimaryTag = box.tagColor === "primary";

					return (
						<div key={box.pid} className="group">
							<div
								onClick={() => box}
								className="relative premium-shadow mb-6 border border-gray-100 rounded-[2.2rem] aspect-16/10 sm:aspect-video overflow-hidden cursor-pointer card-interaction"
							>
								<img
									src={box.media.image}
									alt={box.name}
									className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
								/>
								<div className="top-5 left-5 absolute shadow-xs px-4 py-1.5 border border-white/60 rounded-full font-extrabold text-[11px] uppercase tracking-widest glass">
									<span
										className={
											/* isPrimaryTag */ true
												? "text-[#2e7d32]"
												: "text-[#ff9800]"
										}
									>
										{box.tag}
									</span>
								</div>

								<div className="right-4 bottom-4 absolute flex items-center gap-1 px-3 py-1 rounded-full font-bold text-[12px] text-gray-800 glass">
									<span className="text-[16px] text-green-600 material-symbols-outlined">
										verified
									</span>
									<span>Score {box.freshness.score}/100</span>
								</div>
							</div>

							<div className="px-1">
								<div className="flex justify-between items-start mb-1.5">
									<h3
										onClick={() => box}
										className="font-heading font-extrabold text-gray-900 hover:text-[#2e7d32] text-2xl tracking-tight transition-colors cursor-pointer"
									>
										{box.name}
									</h3>
									<div className="text-right">
										<span className="block font-extrabold text-[10px] text-gray-400 uppercase tracking-wider">
											FROM
										</span>
										<p className="font-extrabold text-[#2e7d32] text-xl">
											₹{box.pricing.price}
											{box.pricing.originalPrice && (
												<span className="ml-1.5 font-medium text-gray-400 text-xs line-through">
													₹{box.pricing.originalPrice}
												</span>
											)}
										</p>
									</div>
								</div>

								<p
									className={`text-sm font-bold mb-3 ${
										/* isPrimaryTag */ true
											? "text-[#2e7d32]"
											: "text-[#ff9800]"
									}`}
								>
									{/* {box.subtitle} */}
									{box.name}
								</p>

								<p className="mb-5 font-medium text-gray-500 text-sm leading-relaxed">
									{box.description}
								</p>

								<div className="flex items-center gap-3">
									<button
										onClick={() =>
											addToCart("product", box)
										}
										className="flex flex-1 justify-center items-center gap-2.5 bg-gray-100 hover:bg-gray-200 py-4 border border-gray-200/80 rounded-full font-bold text-gray-800 text-sm transition-colors card-interaction"
									>
										<span className="text-[#2e7d32] text-[20px] material-symbols-outlined">
											add_shopping_cart
										</span>
										<span>
											{qty > 0
												? `In Cart (${qty}) - Add More`
												: "Add to Cart"}
										</span>
									</button>

									<button
										onClick={() => box}
										className="flex justify-center items-center bg-white hover:bg-gray-50 px-5 py-4 border border-gray-200 rounded-full font-bold text-gray-700 text-sm card-interaction"
										title="View Box Details"
									>
										<span className="text-[20px] material-symbols-outlined">
											visibility
										</span>
									</button>
								</div>
							</div>
						</div>
					);
				})}
			</div>
		</section>
	);
}
