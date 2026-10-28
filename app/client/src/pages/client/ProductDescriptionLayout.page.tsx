import { Outlet, useParams } from "react-router-dom";
import { ProductSection } from "../../components/shop/ProductSection";
import { useProduct } from "../../stores/index.store";

export function ProductDescriptionPageLayout() {
	const { pid } = useParams<{ pid: string }>();

	const { products } = useProduct();
	const product =
		products.find((p) => p.pid === pid || p.pid === pid) || null;

	if (!product) return "Not Found";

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

	return (
		<div className="bg-[#fcfcfc] min-h-screen animate-fade-in">
			<Outlet />
			{/* Freshness & Produce Quality Standards Section */}
			<div className="mt-14 pt-8 border-gray-100 border-t">
				<div className="max-w-4xl">
					<h3 className="flex items-center gap-2 mb-4 font-extrabold text-emerald-800 text-sm uppercase tracking-widest">
						<span className="text-emerald-600 text-lg material-symbols-outlined">
							verified
						</span>
						Freshness & Farm Standards
					</h3>

					{/* Clean 4-card grid for quality assurance */}
					<div className="gap-3 grid grid-cols-2 sm:grid-cols-4 mb-6 text-xs">
						<div className="flex items-center gap-2.5 bg-white shadow-xs p-3.5 border border-gray-100 rounded-2xl">
							<span className="text-emerald-600 text-xl material-symbols-outlined">
								verified
							</span>
							<div>
								<div className="font-bold text-gray-900">
									100% Inspected
								</div>
								<div className="text-[10px] text-gray-400">
									Quality checked
								</div>
							</div>
						</div>
						<div className="flex items-center gap-2.5 bg-white shadow-xs p-3.5 border border-gray-100 rounded-2xl">
							<span className="text-emerald-600 text-xl material-symbols-outlined">
								eco
							</span>
							<div>
								<div className="font-bold text-gray-900">
									Zero Residue
								</div>
								<div className="text-[10px] text-gray-400">
									Pesticide tested
								</div>
							</div>
						</div>
						<div className="flex items-center gap-2.5 bg-white shadow-xs p-3.5 border border-gray-100 rounded-2xl">
							<span className="text-emerald-600 text-xl material-symbols-outlined">
								local_shipping
							</span>
							<div>
								<div className="font-bold text-gray-900">
									&lt;15h Delivery
								</div>
								<div className="text-[10px] text-gray-400">
									Farm to doorstep
								</div>
							</div>
						</div>
						<div className="flex items-center gap-2.5 bg-white shadow-xs p-3.5 border border-gray-100 rounded-2xl">
							<span className="text-emerald-600 text-xl material-symbols-outlined">
								thermostat
							</span>
							<div>
								<div className="font-bold text-gray-900">
									Cold Handled
								</div>
								<div className="text-[10px] text-gray-400">
									Maintains crunch
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
			<div className="">
				<ProductSection
					title="You May Also Like"
					subtitle={`Pairs perfectly with ${product.name}`}
					products={related}
				/>
				{/* <RelatedProducts currentProduct={product} /> */}
			</div>
		</div>
	);
}
