import { motion } from "framer-motion";
import type { FC } from "react";

interface AppCTAProps {
	onOpenAppStoreModal?: (platform: "android" | "ios") => void;
}

interface SocialPost {
	id: string;
	type: "reel" | "post" | "story";
	tag: string;
	image: string;
	title: string;
	likes: string;
	handle: string;
	views?: string;
}

export const AppCTA: FC<AppCTAProps> = () => {
	const socialPosts: SocialPost[] = [
		{
			id: "1",
			type: "reel",
			tag: "#FarmToKitchen",
			image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=600&q=80",
			title: "Morning 5 AM harvesting session in Nagpur farms 🥬✨",
			likes: "2.4k",
			views: "18.2k",
			handle: "@upgrademandi",
		},
		{
			id: "2",
			type: "post",
			tag: "#QualityCheck",
			image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80",
			title: "Live Brix sweetness test on Shimla royal apples 🍎",
			likes: "1.8k",
			handle: "@upgrademandi",
		},
		{
			id: "3",
			type: "reel",
			tag: "#CustomerLove",
			image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80",
			title: "Chef Ananya unboxing the crisp morning green crate 🥗",
			likes: "3.1k",
			views: "24.5k",
			handle: "@upgrademandi",
		},
		{
			id: "4",
			type: "post",
			tag: "#CleanLiving",
			image: "https://images.unsplash.com/photo-1597362925123-77861d3fbac7?auto=format&fit=crop&w=600&q=80",
			title: "Zero wax, zero chemical washes. Just pure soil nutrients 🥕",
			likes: "1.2k",
			handle: "@upgrademandi",
		},
	];

	return (
		<section className="px-5 sm:px-8 pb-16">
			<div className="relative bg-linear-to-br from-[#0c2810] via-[#1b431e] to-[#08180c] shadow-2xl p-6 sm:p-10 border border-emerald-800/40 rounded-[2.5rem] overflow-hidden">
				{/* Ambient Glowing Orbs */}
				<div className="-top-24 -left-24 absolute bg-emerald-500/20 blur-3xl rounded-full w-72 h-72 pointer-events-none" />
				<div className="-right-24 -bottom-24 absolute bg-amber-500/15 blur-3xl rounded-full w-72 h-72 pointer-events-none" />

				{/* Header Block */}
				<div className="z-10 relative flex md:flex-row flex-col justify-between md:items-end gap-6 mb-8">
					<div className="max-w-md">
						<motion.h2
							initial={{ opacity: 0, y: 16 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ margin: "1000px 0px 0px 0px" }}
							transition={{ delay: 0.05 }}
							className="font-heading font-extrabold text-white text-2xl sm:text-3xl tracking-tight"
						>
							Follow Our Daily Harvest Story
						</motion.h2>
						<motion.p
							initial={{ opacity: 0, y: 16 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ margin: "1000px 0px 0px 0px" }}
							transition={{ delay: 0.1 }}
							className="mt-2 text-emerald-100/75 text-sm sm:text-base leading-relaxed"
						>
							Behind-the-scenes at sunrise harvests, live brix
							tests, and wholesome farm recipes curated by our
							chefs.
						</motion.p>
					</div>

					{/* Social Stats & Handle CTA */}
					<motion.div
						initial={{ opacity: 0, scale: 0.95 }}
						whileInView={{ opacity: 1, scale: 1 }}
						viewport={{ margin: "1000px 0px 0px 0px" }}
						transition={{ delay: 0.15 }}
						className="flex items-center gap-4 bg-white/10 backdrop-blur-md p-2.5 sm:p-3 border border-white/15 rounded-2xl"
					>
						<div className="px-3 border-white/15 border-r text-left">
							<span className="block font-heading font-extrabold text-white text-base sm:text-lg">
								24.5K+
							</span>
							<span className="font-medium text-[11px] text-emerald-200/70 uppercase tracking-wider">
								Followers
							</span>
						</div>
						<a
							href="https://instagram.com"
							target="_blank"
							rel="noopener noreferrer"
							className="group flex items-center gap-2.5 bg-linear-to-r from-[#f09433] via-[#e6683c] to-[#bc1888] shadow-md hover:shadow-pink-500/30 px-4 py-2.5 rounded-xl font-bold text-white text-xs sm:text-sm hover:scale-[1.03] transition-all duration-300"
						>
							<svg
								className="fill-current w-4 h-4 group-hover:rotate-6 transition-transform"
								viewBox="0 0 24 24"
							>
								<path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.13-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
							</svg>
							<span>Follow @upgrademandi</span>
						</a>
					</motion.div>
				</div>

				{/* Social Feed Grid / Wall */}
				<div className="z-10 relative gap-3 sm:gap-4 grid grid-cols-2 md:grid-cols-4">
					{socialPosts.map((post, idx) => (
						<motion.a
							key={post.id}
							href="https://instagram.com"
							target="_blank"
							rel="noopener noreferrer"
							initial={{ opacity: 0, y: 22 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ margin: "1000px 0px 0px 0px" }}
							whileHover={{ y: -5 }}
							transition={{
								duration: 0.45,
								delay: idx * 0.08,
								ease: [0.22, 1, 0.36, 1],
							}}
							className="group block relative bg-gray-900 shadow-lg border border-white/10 rounded-2xl aspect-4/5 overflow-hidden"
						>
							{/* Media Image */}
							<img
								src={post.image}
								alt={post.title}
								className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
								loading="lazy"
							/>

							{/* Gradient Dark Overlay */}
							<div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/25 to-transparent transition-opacity duration-300" />

							{/* Top Tag & Reel Icon */}
							<div className="top-2.5 right-2.5 left-2.5 z-10 absolute flex justify-between items-center">
								<span className="bg-black/50 backdrop-blur-md px-2 py-0.5 border border-white/10 rounded-full font-semibold text-[10px] text-white/90">
									{post.tag}
								</span>
							</div>

							{/* Content Caption & Metrics */}
							<div className="right-2.5 bottom-2.5 left-2.5 z-10 absolute text-left">
								<p className="drop-shadow-sm mb-2 font-medium text-white group-hover:text-emerald-300 text-xs line-clamp-2 leading-snug transition-colors">
									{post.title}
								</p>
							</div>
						</motion.a>
					))}
				</div>

				{/* Footer Banner Mention */}
				<motion.div
					initial={{ opacity: 0 }}
					whileInView={{ opacity: 1 }}
					viewport={{ margin: "1000px 0px 0px 0px" }}
					transition={{ delay: 0.3 }}
					className="z-10 relative flex flex-wrap justify-between items-center gap-3 mt-6 pt-5 border-white/10 border-t text-emerald-200/70 text-xs"
				>
					<div className="flex items-center gap-2">
						<span className="text-[16px] text-amber-400 material-symbols-outlined">
							campaign
						</span>
						<span>
							Tag{" "}
							<strong className="text-white">
								#UpgradeMandi
							</strong>{" "}
							in your stories to get featured on our wall!
						</span>
					</div>

					<div className="flex items-center gap-3 font-semibold text-white/80">
						<a
							href="https://instagram.com"
							target="_blank"
							rel="noopener noreferrer"
							className="hover:text-emerald-300 transition-colors"
						>
							Instagram
						</a>
					</div>
				</motion.div>
			</div>
		</section>
	);
};
