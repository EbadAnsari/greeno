import { Product } from "@shared/types";
import { useCart } from "../stores/index.store";

interface BoxDetailModalProps {
	box: Product | null;
	onClose: () => void;
}

export function BoxDetailModal({ box, onClose }: BoxDetailModalProps) {
	if (!box) return null;

	const { addToCart, getItemQuantity } = useCart();

	return (
		<div className="z-50 fixed inset-0 flex justify-center items-center bg-black/70 backdrop-blur-xs p-4 animate-fade-in">
			<div className="relative flex flex-col bg-white shadow-2xl border border-gray-100 rounded-[2.5rem] w-full max-w-lg max-h-[90vh] overflow-y-auto animate-scale-up">
				{/* Header Image */}
				<div className="relative bg-gray-100 w-full aspect-16/10 overflow-hidden shrink-0">
					<img
						src={box.media.image}
						alt={box.name}
						className="w-full h-full object-cover"
					/>
					<button
						onClick={onClose}
						className="top-4 right-4 absolute flex justify-center items-center hover:bg-white shadow-md rounded-full w-10 h-10 text-gray-800 transition-colors glass"
					>
						<span className="text-[20px] material-symbols-outlined">
							close
						</span>
					</button>
					<div className="bottom-4 left-4 absolute px-4 py-1.5 border border-white/60 rounded-full font-extrabold text-[#2e7d32] text-xs glass">
						Freshness Score: {box.freshness.score}/100
					</div>
				</div>

				{/* Details Body */}
				<div className="flex-1 space-y-6 p-6 sm:p-8">
					<div>
						<div className="flex justify-between items-start mb-1">
							<h3 className="font-heading font-extrabold text-gray-900 text-2xl sm:text-3xl">
								{box.name}
							</h3>
							<p className="font-extrabold text-[#2e7d32] text-2xl">
								₹{box.pricing.price}
								{box.pricing.originalPrice && (
									<span className="ml-2 font-normal text-gray-400 text-sm line-through">
										₹{box.pricing.originalPrice}
									</span>
								)}
							</p>
						</div>
						<p className="mb-3 font-bold text-[#ff9800] text-sm">
							{/* {box.subtitle} */}
							{box.name}
						</p>
						<p className="font-medium text-gray-600 text-sm leading-relaxed">
							{box.description}
						</p>
					</div>

					{/* Goal & Life Info Cards */}
					<div className="gap-3 grid grid-cols-2">
						<div className="bg-green-50/80 p-4 border border-green-100 rounded-2xl">
							<span className="block mb-1 font-extrabold text-[10px] text-gray-400 uppercase">
								Health Goal
							</span>
							<p className="font-extrabold text-[#2e7d32] text-xs">
								{/* TODO */}
								{/* {box.goal} */}
							</p>
						</div>
						<div className="bg-orange-50/80 p-4 border border-orange-100 rounded-2xl">
							<span className="block mb-1 font-extrabold text-[10px] text-gray-400 uppercase">
								Expected Life
							</span>
							<p className="font-extrabold text-[#ff9800] text-xs">
								{box.freshness.shelfLife.unit}
							</p>
						</div>
					</div>

					{/* Included Produce List */}
					<div>
						<h4 className="mb-3 font-extrabold text-gray-400 text-xs uppercase tracking-widest">
							Included Harvest Items
						</h4>
						<div className="space-y-2">
							{/* TODO */}
							{/* {box.itemsIncluded.map((item, idx) => (
								<div
									key={idx}
									className="flex items-center gap-3 bg-gray-50 p-3 border border-gray-100 rounded-xl font-bold text-gray-800 text-xs"
								>
									<span className="text-[#2e7d32] text-lg material-symbols-outlined">
										check_circle
									</span>
									<span>{item}</span>
								</div>
							))} */}
						</div>
					</div>

					{/* Quality Assurance Note */}
					<div className="flex items-center gap-3 bg-gray-900 p-4 rounded-2xl text-white">
						<span className="text-[#ff9800] text-2xl material-symbols-outlined">
							verified_user
						</span>
						<p className="opacity-90 font-medium text-xs leading-relaxed">
							<strong>The Upgrade Guarantee:</strong>{" "}
							Double-inspected for ripeness, sweetness index, and
							zero pesticides before night packing.
						</p>
					</div>
				</div>

				{/* Modal Footer */}
				<div className="bg-white p-6 border-gray-100 border-t shrink-0">
					<button
						onClick={() => {
							addToCart(box, 1);
							onClose();
						}}
						className="flex justify-center items-center gap-2 bg-[#2e7d32] hover:bg-[#256628] shadow-lg py-4 rounded-full w-full font-bold text-white text-base card-interaction"
					>
						<span className="text-xl material-symbols-outlined">
							add_shopping_cart
						</span>
						<span>
							{getItemQuantity(box.pid) > 0
								? `Add Another to Cart (${getItemQuantity(box.pid)} in Basket)`
								: `Add ${box.name} to Cart • ₹${box.pricing.price}`}
						</span>
					</button>
				</div>
			</div>
		</div>
	);
}
