import React, { useEffect, useRef, useState } from "react";
import { askAiNutritionist } from "../services/aiService";
import { useCart, useProduct } from "../stores";
import { AiNutritionistResponse } from "../types";

interface AiNutritionistModalProps {
	isOpen: boolean;
	onClose: () => void;
	initialPrompt?: string;
	userProfile?: Record<string, any>;
}

interface ChatMessage {
	sender: "user" | "ai";
	text: string;
	data?: AiNutritionistResponse;
}

export const AiNutritionistModal: React.FC<AiNutritionistModalProps> = ({
	isOpen,
	onClose,
	initialPrompt,
	userProfile,
}) => {
	const { products } = useProduct();

	const { addToCart } = useCart();

	const [messages, setMessages] = useState<ChatMessage[]>([
		{
			sender: "ai",
			text: "Hello! I am your Upgrade Mandi AI Nutritionist. Tell me about your health goals, dietary needs, or medical conditions (e.g., diabetes, weight loss, low hemoglobin) and I will recommend personalized fresh produce & health boxes!",
		},
	]);
	const [inputQuery, setInputQuery] = useState("");
	const [isLoading, setIsLoading] = useState(false);
	const chatContainerRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (initialPrompt && isOpen) {
			handleSendQuery(initialPrompt);
		}
	}, [initialPrompt, isOpen]);

	useEffect(() => {
		if (chatContainerRef.current) {
			chatContainerRef.current.scrollTo({
				top: chatContainerRef.current.scrollHeight,
				behavior: "smooth",
			});
		}
	}, [messages, isLoading]);

	if (!isOpen) return null;

	const handleSendQuery = async (queryText: string) => {
		const trimmed = queryText.trim();
		if (!trimmed || isLoading) return;

		const userMsg: ChatMessage = { sender: "user", text: trimmed };
		setMessages((prev) => [...prev, userMsg]);
		setInputQuery("");
		setIsLoading(true);

		try {
			const data = await askAiNutritionist(
				trimmed,
				{ products },
				userProfile,
			);

			const aiMsg: ChatMessage = {
				sender: "ai",
				text:
					data.reply ||
					"Based on your needs, here is my recommended nutrition plan:",
				data,
			};
			setMessages((prev) => [...prev, aiMsg]);
		} catch (err) {
			if (import.meta.env.DEV) {
				console.error(
					"❌ [Nutrition AI Audit] Gemini request failed:",
					err,
				);
			}
			setMessages((prev) => [
				...prev,
				{
					sender: "ai",
					text: "I'm having trouble connecting to the nutrition assistant right now. Please try again in a moment.",
				},
			]);
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<div className="z-50 fixed inset-0 flex justify-center items-center bg-black/70 backdrop-blur-xs p-4 animate-fade-in">
			<div className="relative flex flex-col bg-[#1c1c1e] shadow-2xl border border-white/10 rounded-[2.5rem] w-full max-w-lg h-[85vh] overflow-hidden text-white">
				{/* Header */}
				<div className="flex justify-between items-center bg-white/5 p-5 sm:p-6 border-white/10 border-b">
					<div className="flex items-center gap-3">
						<div className="flex justify-center items-center bg-[#ff9800] shadow-md rounded-full w-12 h-12 shrink-0">
							<span className="text-white text-2xl material-symbols-outlined">
								smart_toy
							</span>
						</div>
						<div>
							<h3 className="font-heading font-extrabold text-white text-lg">
								AI Nutritionist Expert
							</h3>
							<p className="font-medium text-gray-400 text-xs">
								Science-backed advice for Upgrade Mandi
							</p>
						</div>
					</div>
					<button
						onClick={onClose}
						className="flex justify-center items-center bg-white/10 hover:bg-white/20 rounded-full w-9 h-9 text-gray-300 transition-colors"
					>
						<span className="text-[20px] material-symbols-outlined">
							close
						</span>
					</button>
				</div>

				{/* Quick Prompts */}
				<div className="flex gap-2 bg-black/30 p-3 border-white/5 border-b overflow-x-auto no-scrollbar shrink-0">
					{[
						"I have diabetes",
						"I want weight loss",
						"Boost iron & energy",
						"Glowing skin",
						"High protein veg",
					].map((prompt) => (
						<button
							key={prompt}
							disabled={isLoading}
							onClick={() => handleSendQuery(prompt)}
							className="bg-white/10 hover:bg-white/20 disabled:opacity-50 px-3.5 py-1.5 border border-white/10 rounded-full font-bold text-gray-200 text-xs transition-colors cursor-pointer shrink-0"
						>
							"{prompt}"
						</button>
					))}
				</div>

				{/* Messages Stream */}
				<div
					ref={chatContainerRef}
					className="flex-1 space-y-5 p-5 sm:p-6 overflow-y-auto"
				>
					{messages.map((msg, idx) => {
						const isUser = msg.sender === "user";
						return (
							<div
								key={idx}
								className={`flex flex-col ${
									isUser ? "items-end" : "items-start"
								}`}
							>
								<div
									className={`max-w-[88%] p-4 rounded-2xl text-sm leading-relaxed ${
										isUser
											? "bg-[#2e7d32] text-white rounded-br-none"
											: "bg-white/10 text-gray-100 rounded-bl-none border border-white/10"
									}`}
								>
									<p>{msg.text}</p>

									{/* AI Structured Data Cards */}
									{msg.data && (
										<div className="space-y-3 mt-4 pt-3 border-white/10 border-t">
											{msg.data.recommendedBoxes &&
												msg.data.recommendedBoxes
													.length > 0 && (
													<div>
														<p className="mb-2 font-extrabold text-[#ff9800] text-[11px] uppercase tracking-wider">
															Recommended Health
															Boxes:
														</p>
														<div className="space-y-2">
															{msg.data.recommendedBoxes.map(
																(boxName) => {
																	const matched =
																		products.find(
																			(
																				b,
																			) =>
																				b.name
																					.toLowerCase()
																					.includes(
																						boxName.toLowerCase(),
																					) ||
																				boxName
																					.toLowerCase()
																					.includes(
																						b.name.toLowerCase(),
																					),
																		);
																	return (
																		<div
																			key={
																				boxName
																			}
																			className="flex justify-between items-center gap-2 bg-white/10 p-3 border border-white/10 rounded-xl"
																		>
																			<div>
																				<p className="font-extrabold text-white text-xs">
																					{matched
																						? matched.name
																						: boxName}
																				</p>
																				{matched && (
																					<p className="font-bold text-[#2e7d32] text-[11px]">
																						₹
																						{
																							matched
																								.pricing
																								.price
																						}
																					</p>
																				)}
																			</div>
																			{matched && (
																				<button
																					onClick={() =>
																						addToCart(
																							"product",
																							matched,
																							1,
																						)
																					}
																					className="bg-[#2e7d32] hover:bg-[#256628] px-3 py-1.5 rounded-full font-bold text-white text-xs cursor-pointer card-interaction shrink-0"
																				>
																					+
																					Add
																					Box
																				</button>
																			)}
																		</div>
																	);
																},
															)}
														</div>
													</div>
												)}

											{msg.data.recommendedItems &&
												msg.data.recommendedItems
													.length > 0 && (
													<div>
														<p className="mb-1 font-extrabold text-[11px] text-gray-300 uppercase tracking-wider">
															Key Fresh Produce:
														</p>
														<div className="flex flex-wrap gap-1.5">
															{msg.data.recommendedItems.map(
																(item) => (
																	<span
																		key={
																			item
																		}
																		className="bg-white/15 px-2.5 py-1 rounded-lg font-semibold text-gray-200 text-xs"
																	>
																		🍏{" "}
																		{item}
																	</span>
																),
															)}
														</div>
													</div>
												)}

											{msg.data.quickTip && (
												<div className="bg-[#ff9800]/15 p-2.5 border border-[#ff9800]/30 rounded-xl text-amber-200 text-xs">
													<strong>
														💡 Nutritionist Tip:
													</strong>{" "}
													{msg.data.quickTip}
												</div>
											)}
										</div>
									)}
								</div>
							</div>
						);
					})}

					{isLoading && (
						<div className="flex items-center gap-2 bg-white/5 p-3 rounded-2xl w-fit text-gray-400 text-xs animate-pulse">
							<span className="text-[#ff9800] text-sm animate-spin material-symbols-outlined">
								auto_awesome
							</span>
							<span>Consulting AI Nutritionist database...</span>
						</div>
					)}
				</div>

				{/* Input Bar */}
				<div className="bg-black/40 p-4 border-white/10 border-t">
					<form
						onSubmit={(e) => {
							e.preventDefault();
							handleSendQuery(inputQuery);
						}}
						className="flex items-center gap-2 bg-white/10 p-2 border border-white/10 focus-within:border-[#2e7d32] rounded-full"
					>
						<input
							type="text"
							value={inputQuery}
							onChange={(e) => setInputQuery(e.target.value)}
							onKeyDown={(e) => {
								if (e.key === "Enter" && !e.shiftKey) {
									e.preventDefault();
									handleSendQuery(inputQuery);
								}
							}}
							placeholder="Type your health goal or query..."
							className="bg-transparent px-4 py-2 border-none outline-none w-full text-white placeholder:text-gray-400 text-sm"
						/>
						<button
							type="submit"
							disabled={!inputQuery.trim() || isLoading}
							className="flex justify-center items-center bg-[#2e7d32] hover:bg-[#256628] disabled:opacity-50 rounded-full w-10 h-10 text-white cursor-pointer card-interaction shrink-0"
						>
							<span className="text-xl material-symbols-outlined">
								send
							</span>
						</button>
					</form>
				</div>
			</div>
		</div>
	);
};
