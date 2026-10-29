import { LOGO_URL } from "@/src/data/mockData";
import { AppRoutes } from "@/src/pages/router/index.router";
import { useCart, useProfile } from "@stores/client";
import { Link, useNavigate } from "react-router-dom";

export function Header() {
	const navigate = useNavigate();
	const { profile } = useProfile();
	const cartQuantity = useCart((state) => state.getCartQuantity());

	return (
		<header className="top-0 z-40 fixed inset-x-0 bg-white/95 shadow-xs backdrop-blur-xl border-gray-100 border-b transition-all">
			{/* Signature Detail: Subtle Emerald Accent Line */}
			<div className="bottom-0 absolute inset-x-0 bg-linear-to-r from-transparent via-[#2e7d32]/50 to-transparent h-0.5 pointer-events-none" />

			<div className="flex justify-between items-center gap-3 mx-auto px-4 sm:px-6 md:px-8 lg:px-12 w-full max-w-7xl h-18 sm:h-20">
				{/* Left: Brand Area & Location Selector */}
				<div className="flex items-center gap-3 sm:gap-4 shrink-0">
					{/* Upgrade Mandi Preserved Logo */}
					<div className="flex items-center gap-2">
						<img
							src={LOGO_URL}
							alt="Upgrade Mandi Logo"
							className="w-auto h-8 sm:h-9 object-contain hover:scale-[1.02] active:scale-95 transition-transform cursor-pointer"
							onClick={() => {
								navigate("/");
								window.scrollTo({ top: 0, behavior: "smooth" });
							}}
						/>
						{/* Subtle Brand Micro-Tag */}
						<span className="hidden sm:inline-flex items-center gap-1 bg-[#2e7d32]/10 px-2 py-0.5 border border-[#2e7d32]/20 rounded-full font-black text-[#2e7d32] text-[9px] uppercase tracking-widest">
							<span className="bg-[#2e7d32] rounded-full w-1 h-1" />
							FRESH
						</span>
					</div>

					<div className="bg-gray-200/80 w-px h-5" />

					{/* Navigation Links for Desktop */}
					<nav className="hidden md:flex items-center gap-1 pl-2">
						<Link
							to={AppRoutes.about}
							className="hover:bg-[#2e7d32]/5 px-3 py-1.5 rounded-full font-bold text-gray-600 hover:text-[#2e7d32] text-xs transition-colors"
						>
							About Us
						</Link>
						<Link
							to={AppRoutes.help}
							className="hover:bg-[#2e7d32]/5 px-3 py-1.5 rounded-full font-bold text-gray-600 hover:text-[#2e7d32] text-xs transition-colors"
						>
							Help & FAQ
						</Link>
					</nav>
				</div>

				{/* Right: Cart & Account Controls */}
				<div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
					{/* Cart Button */}
					<Link
						to={AppRoutes.app.cart.index}
						className="relative flex justify-center items-center bg-gray-50/90 hover:bg-[#2e7d32]/10 shadow-2xs border border-gray-200/60 hover:border-[#2e7d32]/30 rounded-full w-9 sm:w-10 h-9 sm:h-10 text-gray-700 hover:text-[#2e7d32] transition-all cursor-pointer card-interaction"
						aria-label="Shopping Cart"
					>
						<span className="text-[19px] sm:text-[20px] material-symbols-outlined">
							shopping_basket
						</span>
						{cartQuantity > 0 && (
							<span className="-top-0.5 -right-0.5 absolute flex justify-center items-center bg-[#2e7d32] px-1 border-2 border-white rounded-full min-w-4.5 h-4.5 font-black text-[10px] text-white">
								{cartQuantity}
							</span>
						)}
					</Link>

					<Link
						to={
							profile
								? AppRoutes.app.profile.index
								: AppRoutes.auth.login
						}
						className="flex justify-center items-center bg-gray-50/90 hover:bg-[#2e7d32]/10 shadow-2xs border border-gray-200/60 hover:border-[#2e7d32]/30 rounded-full w-9 sm:w-10 h-9 sm:h-10 text-gray-700 hover:text-[#2e7d32] transition-all cursor-pointer card-interaction"
						aria-label="User Profile"
					>
						<span className="text-[19px] sm:text-[20px] material-symbols-outlined">
							person
						</span>
					</Link>
				</div>
			</div>
		</header>
	);
}
