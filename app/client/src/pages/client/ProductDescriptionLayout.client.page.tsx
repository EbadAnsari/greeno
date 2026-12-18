import { DynamicIcon, IconName } from "@components/icons/DynamicIcon";
import { ProductComponent } from "@components/shop/product";
import { useProduct } from "@stores/client";
import { Verified } from "lucide-react";
import { Outlet, useParams } from "react-router-dom";

export function ProductDescriptionPageLayout() {
	const { pid } = useParams<{ pid: string }>();

	const { getAllProducts, productsByCategory, getProductById } = useProduct();

	const products = getAllProducts();

	if (!pid) return "404";

	// FIXME the issue 404 page when you hit not found page in the application
	const product = getProductById(pid);

	if (!product) return "Product Not found.";

	const related = products
		.filter(
			(p) =>
				p.pid !== product.pid &&
				(p.category === product.category ||
					p.category.type === product.category.type ||
					p.category.healthTags?.some((tag) =>
						product.category.healthTags?.includes(tag),
					)),
		)
		.slice(0, 4);

	const freshnessStandards: {
		icon: IconName;
		title: string;
		caption: string;
	}[] = [
		{
			icon: "verified",
			title: "100% Inspected",
			caption: "Quality checked",
		},
		{
			icon: "leaf",
			title: "Zero Residue",
			caption: "Pesticide tested",
		},
		{
			icon: "truck",
			title: "&lt;15h Delivery",
			caption: "Farm to doorstep",
		},
		{
			icon: "thermometer-snowflake",
			title: "Cold Handled",
			caption: "Maintains crunch",
		},
	];

	return (
		<div className="bg-[#fcfcfc] min-h-screen animate-fade-in">
			<Outlet />
			{/* Freshness & Produce Quality Standards Section */}
			<div className="mt-14 pt-8 border-gray-100 border-t">
				<div className="max-w-4xl">
					<h3 className="flex items-center gap-2 mb-4 font-extrabold text-emerald-800 text-sm uppercase tracking-widest">
						<Verified className="stroke-emerald-600" />
						Freshness & Farm Standards
					</h3>

					{/* Clean 4-card grid for quality assurance */}
					<div className="gap-3 grid grid-cols-2 sm:grid-cols-4 mb-6 text-xs">
						{freshnessStandards.map(
							({ caption, icon, title }, index) => (
								<div
									key={index}
									className="flex items-center gap-2.5 bg-white shadow-xs p-3.5 border border-gray-100 rounded-2xl"
								>
									<DynamicIcon
										name={icon}
										className="stroke-emerald-600"
									/>
									<div>
										<div className="font-bold text-gray-900">
											{title}
										</div>
										<div className="text-[10px] text-gray-400">
											{caption}
										</div>
									</div>
								</div>
							),
						)}
					</div>
				</div>
			</div>
			<ProductComponent.Section
				title="You May Also Like"
				subtitle={`Pairs perfectly with ${product.name}`}
				products={related}
				productCardVariant="mini"
			/>
		</div>
	);
}
