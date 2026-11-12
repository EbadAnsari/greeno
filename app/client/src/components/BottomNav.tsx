import { useCart } from "@stores/client";
import { Bot, Home, Package, ShoppingBasket, User } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

interface BottomNavProps {
	onOpenAiExpert?: () => void;
	onOpenProfile?: () => void;
}

export function BottomNav({ onOpenAiExpert, onOpenProfile }: BottomNavProps) {
	const location = useLocation();
	const navigate = useNavigate();
	const { getCartQuantity } = useCart();

	const totalCartQuantity = getCartQuantity();
	const currentPath = location.pathname;
	const isHome = currentPath === "/";
	const isShop = currentPath === "/shop";
	const isBoxes = currentPath === "/boxes";

	return (
		<nav className="bottom-5 z-30 fixed inset-x-0 mx-auto px-6 max-w-md pointer-events-none">
			<div className="flex justify-around items-center bg-white/90 premium-shadow px-4 border-white/60 rounded-full h-20 pointer-events-auto glass">
				{/* Home */}
				<button
					onClick={() => {
						navigate("/");
						window.scrollTo({ top: 0, behavior: "smooth" });
					}}
					className={`flex items-center justify-center w-13 h-13 rounded-full transition-all card-interaction ${
						isHome
							? "bg-[#2e7d32] text-white scale-110 shadow-lg shadow-[#2e7d32]/30"
							: "text-gray-400 hover:text-gray-600"
					}`}
					aria-label="Home"
				>
					<Home className="w-5.5 h-5.5" />
				</button>

				{/* Shop / Basket */}
				<button
					onClick={() => {
						navigate("/shop");
						window.scrollTo({ top: 0, behavior: "smooth" });
					}}
					className={`relative flex items-center justify-center w-13 h-13 rounded-full transition-all card-interaction ${
						isShop
							? "bg-[#2e7d32] text-white scale-110 shadow-lg shadow-[#2e7d32]/30"
							: "text-gray-400 hover:text-gray-600"
					}`}
					aria-label="Shopping Basket"
				>
					<ShoppingBasket className="w-5.5 h-5.5" />
					{totalCartQuantity > 0 && !isShop && (
						<span className="top-2 right-2 absolute flex justify-center items-center bg-[#2e7d32] rounded-full w-4 h-4 font-bold text-[10px] text-white">
							{totalCartQuantity}
						</span>
					)}
				</button>

				{/* Boxes */}
				<button
					onClick={() => {
						navigate("/boxes");
						window.scrollTo({ top: 0, behavior: "smooth" });
					}}
					className={`flex items-center justify-center w-13 h-13 rounded-full transition-all card-interaction ${
						isBoxes
							? "bg-[#2e7d32] text-white scale-110 shadow-lg shadow-[#2e7d32]/30"
							: "text-gray-400 hover:text-gray-600"
					}`}
					aria-label="Health Boxes"
				>
					<Package className="w-5.5 h-5.5" />
				</button>

				{/* AI Expert */}
				<button
					onClick={() => {
						if (onOpenAiExpert) {
							onOpenAiExpert();
						}
					}}
					className="flex justify-center items-center hover:opacity-80 rounded-full w-13 h-13 text-[#ff9800] active:scale-95 transition-all card-interaction"
					aria-label="AI Nutritionist Expert"
				>
					<Bot className="w-5.5 h-5.5" />
				</button>

				{/* Profile */}
				<button
					onClick={() => {
						if (onOpenProfile) {
							onOpenProfile();
						}
					}}
					className="flex justify-center items-center rounded-full w-13 h-13 text-gray-400 hover:text-gray-600 active:scale-95 transition-all card-interaction"
					aria-label="User Profile"
				>
					<User className="w-5.5 h-5.5" />
				</button>
			</div>
		</nav>
	);
}
