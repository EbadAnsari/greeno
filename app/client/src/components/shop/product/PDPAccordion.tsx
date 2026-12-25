import { Accordion } from "@components/ui/Accordion.ui";
import { Product } from "@shared/types";
import { Info, Leaf, Sparkles } from "lucide-react";

interface PDPAccordioProps {
	product: Product;
	selectedQty: number;
}

export function PDPAccordion({
	product,
	selectedQty,
}: Readonly<PDPAccordioProps>) {
	const shelfLifeText =
		"count" in product.freshness.shelfLife
			? `${product.freshness.shelfLife.count} ${product.freshness.shelfLife.unit}${product.freshness.shelfLife.count === 1 ? "" : "s"}`
			: `${product.freshness.shelfLife.min} – ${product.freshness.shelfLife.max} ${product.freshness.shelfLife.unit}s`;

	return (
		<Accordion.Group
			key={product.pid}
			variant="bordered"
			className="space-y-2.5"
		>
			<Accordion
				className="shadow-[0_2px_4px_rgba(0,0,0,0.04)] border-[#dce4d8] rounded-xl"
				contentClassName="bg-[#f3f8ee] border-t border-[#dce4d8]/70"
			>
				<Accordion.Title className="flex items-center gap-2.5 font-bold text-[#174c16] sm:text-[15px] text-sm">
					<Info
						className="w-4.5 h-4.5 text-[#185b12] shrink-0"
						strokeWidth={1.9}
					/>
					<span>Product Details</span>
				</Accordion.Title>
				<Accordion.Content>
					<div className="flex sm:flex-row flex-col items-start sm:items-center gap-3.5 text-[#18231b] text-[13px] leading-relaxed">
						<img
							src={product.media.image}
							alt={product.name}
							className="bg-white p-1.5 border border-[#dce4d8] rounded-xl w-20 sm:w-24 h-20 sm:h-24 object-contain shrink-0"
						/>
						<ul className="space-y-1 pl-4 marker:text-[#39851e] list-disc">
							<li>{product.description}</li>
							<li>
								<b>Product:</b> {product.name}
							</li>
							<li>
								<b>Selected quantity:</b> {selectedQty} ×{" "}
								{product.pricing.unit}
							</li>
							<li>
								<b>Origin:</b>{" "}
								{product.source?.farm || "Local Partner Farms"}
							</li>
							<li>
								<b>Quality:</b>{" "}
								{product.freshness?.score
									? `Grade A Harvest (${product.freshness.score}% Fresh)`
									: "Grade A Harvest"}
							</li>
							<li>
								<b>Best before:</b> {shelfLifeText} from
								delivery
							</li>
						</ul>
					</div>
				</Accordion.Content>
			</Accordion>

			<Accordion
				className="shadow-[0_2px_4px_rgba(0,0,0,0.04)] border-[#dce4d8] rounded-xl"
				contentClassName="bg-[#f3f8ee] border-t border-[#dce4d8]/70"
			>
				<Accordion.Title className="flex items-center gap-2.5 font-bold text-[#174c16] sm:text-[15px] text-sm">
					<Leaf
						className="w-4.5 h-4.5 text-[#185b12] shrink-0"
						strokeWidth={1.9}
					/>
					<span>Storage &amp; Care</span>
				</Accordion.Title>
				<Accordion.Content>
					<ul className="space-y-1.5 pl-4 text-[#18231b] text-[13px] marker:text-[#39851e] leading-relaxed list-disc">
						{product.nutrition?.storageInstructions && (
							<li>{product.nutrition.storageInstructions}</li>
						)}
						<li>
							Consume within {shelfLifeText} of delivery for peak
							freshness.
						</li>
						<li>
							Wash thoroughly under running water before
							consumption.
						</li>
						<li>
							Do not wash before storage to retain natural shelf
							life.
						</li>
						<li>
							Keep away from strong-smelling foods and check
							freshness before use.
						</li>
					</ul>
				</Accordion.Content>
			</Accordion>

			<Accordion
				className="shadow-[0_2px_4px_rgba(0,0,0,0.04)] border-[#dce4d8] rounded-xl"
				contentClassName="bg-[#f3f8ee] border-t border-[#dce4d8]/70"
			>
				<Accordion.Title className="flex items-center gap-2.5 font-bold text-[#174c16] sm:text-[15px] text-sm">
					<Sparkles
						className="w-4.5 h-4.5 text-[#185b12] shrink-0"
						strokeWidth={1.9}
					/>
					<span>Nutrition &amp; Health</span>
				</Accordion.Title>
				<Accordion.Content>
					<div className="space-y-2.5 text-[#18231b] text-[13px] leading-relaxed">
						{product.nutrition?.highlights &&
						product.nutrition.highlights.length > 0 ? (
							<ul className="space-y-1 pl-4 marker:text-[#39851e] list-disc">
								{product.nutrition.highlights.map((h, i) => (
									<li key={i}>{h}</li>
								))}
							</ul>
						) : (
							<p className="m-0">
								Natural, fresh farm produce loaded with
								essential minerals and vitamins.
							</p>
						)}
						{product.category?.healthTags &&
							product.category.healthTags.length > 0 && (
								<div className="flex flex-wrap gap-1.5 pt-1">
									{product.category.healthTags.map(
										(tag, i) => (
											<span
												key={i}
												className="bg-white px-2.5 py-0.5 border border-[#cde4be] rounded-full font-bold text-[#174c16] text-[11px]"
											>
												#{tag}
											</span>
										),
									)}
								</div>
							)}
					</div>
				</Accordion.Content>
			</Accordion>
		</Accordion.Group>
	);
}
