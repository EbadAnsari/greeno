import { Button } from "@components/ui/Button";
import { Input, InputComponentProps } from "@components/ui/Input.ui";
import { zodResolver } from "@hookform/resolvers/zod";
import { useModal } from "@modal";
import { Product, Vomit } from "@shared/types";
import { useAdminProduct } from "@stores/admin";
import { X } from "lucide-react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

// TODO remove this productFormSchema
export const productFormSchema = z.object({
	name: z.string().trim().min(1, "Product name is required"),
	description: z.string().trim().min(1, "Description is required"),
	tag: z.string().trim().optional().default(""),
	price: z.coerce.number().min(0.01, "Selling price must be greater than 0"),
	originalPrice: z.coerce
		.number()
		.min(0, "Original price cannot be negative")
		.optional()
		.default(0),
	unit: z.string().trim().min(1, "Unit is required"),
	image: z.string().trim().min(1, "Image URL is required"),
	categoryName: z.string().optional().default("Vegetables"),
	categoryType: z.enum([
		"vegetable",
		"fruit",
		"ready",
		"premium",
		"bouquet",
		"immunity",
	]),
	freshnessScore: z.coerce
		.number()
		.min(0, "Score must be between 0 and 100")
		.max(100, "Score must be between 0 and 100")
		.default(95),
	shelfLifeMin: z.coerce
		.number()
		.min(1, "Shelf life min must be at least 1")
		.default(3),
	shelfLifeMax: z.coerce
		.number()
		.min(1, "Shelf life max must be at least 1")
		.default(5),
	shelfLifeUnit: z.enum(["day", "month"]).default("day"),
	inStock: z.boolean().default(true),
	popular: z.boolean().default(false),
	recommended: z.boolean().default(false),
	isDeactivated: z.boolean().default(false),
	farmSource: z.string().trim().optional().default(""),
});

export type ProductFormData = z.infer<typeof productFormSchema>;

const CATEGORY_OPTIONS = [
	{ label: "Vegetable", value: "vegetable" },
	{ label: "Fruit", value: "fruit" },
	{ label: "Ready to Cook", value: "ready" },
	{ label: "Premium Exotic", value: "premium" },
	{ label: "Bouquet", value: "bouquet" },
	{ label: "Immunity", value: "immunity" },
];

const SHELF_LIFE_UNIT_OPTIONS = [
	{ label: "Days", value: "day" },
	{ label: "Months", value: "month" },
];

export function ProductEntryFormModal() {
	const { event } = useModal();
	const product: Product | null = event.state?.product || null;
	const isEdit = !!product;

	const DEFAULT_VALUES: ProductFormData = {
		name: product?.name ?? "",
		description: product?.description ?? "",
		tag: product?.tag ?? "",
		price: product?.pricing?.price ?? 0,
		originalPrice: product?.pricing?.originalPrice ?? 0,
		unit: product?.pricing?.unit ?? "kg",
		image: product?.media?.image ?? "",
		categoryName: product?.category?.name ?? "Vegetables",
		categoryType: (product?.category?.type as any) ?? "vegetable",
		freshnessScore: product?.freshness?.score ?? 95,
		shelfLifeMin:
			"min" in (product?.freshness?.shelfLife ?? {})
				? (product?.freshness.shelfLife as any).min
				: 3,
		shelfLifeMax:
			"max" in (product?.freshness?.shelfLife ?? {})
				? (product?.freshness.shelfLife as any).max
				: 5,
		shelfLifeUnit: product?.freshness?.shelfLife?.unit ?? "day",
		inStock: product?.availability?.inStock ?? true,
		popular: product?.availability?.popular ?? false,
		recommended: product?.availability?.recommended ?? false,
		isDeactivated: product?.availability?.isDeactivated ?? false,
		farmSource: product?.source?.farm ?? "",
	};

	const {
		loading: actionLoading,
		createProduct,
		updateProduct,
	} = useAdminProduct();

	const {
		register,
		handleSubmit,
		reset,
		formState: { errors },
	} = useForm({
		resolver: zodResolver(productFormSchema),
		defaultValues: DEFAULT_VALUES,
	});

	const formInputConfig: ({
		span: "small" | "large";
		required?: boolean;
		name: keyof ProductFormData;
	} & Vomit<InputComponentProps, "ref" | "name">)[] = [
		{
			type: "text",
			prefix: "type",
			span: "large",
			autoComplete: "on",
			label: "Product Name",
			placeholder: "e.g. Farm Fresh Hydroponic Spinach",
			name: "name",
			required: true,
		},
		{
			type: "text",
			prefix: "tag",
			label: "Badge / Tag",
			span: "large",
			placeholder: "e.g. Chemical-Free, 100% Organic",
			name: "tag",
		},
		{
			type: "number",
			prefix: "indian-rupee",
			span: "small",
			label: "Selling Price (₹)",
			min: 0,
			step: "0.01",
			placeholder: "0.00",
			name: "price",
			required: true,
		},
		{
			type: "number",
			prefix: "indian-rupee",
			span: "small",
			label: "Original / MRP (₹)",
			min: 0,
			step: "0.01",
			placeholder: "0.00",
			name: "originalPrice",
		},
		{
			type: "text",
			label: "Unit",
			span: "small",
			prefix: "weight",
			placeholder: "e.g. 500g, 1kg, 1 bunch, piece",
			name: "unit",
			required: true,
		},
		{
			type: "select",
			prefix: "component",
			label: "Category Type",
			span: "small",
			options: CATEGORY_OPTIONS,
			name: "categoryType",
		},
		{
			type: "text",
			label: "Image URL",
			prefix: "image",
			span: "large",
			placeholder: "https://images.unsplash.com/...",
			name: "image",
			required: true,
		},
		{
			type: "textarea",
			prefix: "text",
			label: "Description",
			span: "large",
			placeholder: "Nutritional highlights, freshness guarantees...",
			name: "description",
			required: true,
		},
		{
			type: "number",
			label: "Freshness Score (0-100)",
			span: "small",
			prefix: "apple",
			min: 0,
			max: 100,
			placeholder: "95",
			name: "freshnessScore",
		},
		{
			type: "text",
			label: "Farm Source",
			span: "small",
			placeholder: "e.g. Mandi Certified Partner Farms",
			name: "farmSource",
		},
		{
			type: "number",
			label: "Shelf Life Min",
			span: "small",
			prefix: "minus",
			min: 1,
			placeholder: "3",
			name: "shelfLifeMin",
		},
		{
			type: "number",
			label: "Shelf Life Max",
			span: "small",
			prefix: "plus",
			min: 1,
			placeholder: "5",
			name: "shelfLifeMax",
		},
		{
			type: "select",
			label: "Shelf Life Unit",
			span: "small",
			prefix: "calendar-clock",
			options: SHELF_LIFE_UNIT_OPTIONS,
			name: "shelfLifeUnit",
		},
	];

	const formCheckBoxConfig: ({ name: keyof ProductFormData } & Vomit<
		InputComponentProps,
		"ref" | "name"
	>)[] = [
		{
			type: "checkbox",
			label: "In Stock",
			name: "inStock",
		},
		{
			type: "checkbox",
			label: "Popular",
			name: "popular",
		},
		{
			type: "checkbox",
			label: "Recommended",
			name: "recommended",
		},
		{
			type: "checkbox",
			label: "Deactivated",
			name: "isDeactivated",
		},
	];

	useEffect(() => {
		reset(DEFAULT_VALUES);
	}, [product, reset]);

	async function onSubmit(data: ProductFormData) {
		const payload = {
			name: data.name,
			description: data.description,
			tag: data.tag,
			pricing: {
				price: Number(data.price),
				unit: data.unit,
				originalPrice: Number(data.originalPrice),
			},
			media: {
				image: data.image,
			},
			freshness: {
				score: Number(data.freshnessScore),
				shelfLife: {
					unit: data.shelfLifeUnit,
					min: Number(data.shelfLifeMin),
					max: Number(data.shelfLifeMax),
				},
			},
			category: {
				name: data.categoryName || data.categoryType,
				type: data.categoryType,
			},
			availability: {
				inStock: Boolean(data.inStock),
				popular: Boolean(data.popular),
				recommended: Boolean(data.recommended),
				isDeactivated: Boolean(data.isDeactivated),
			},
			source: data.farmSource ? { farm: data.farmSource } : undefined,
		};

		if (isEdit && product) await updateProduct(product.pid, payload);
		else await createProduct(payload);

		event.onClose();
	}

	return (
		<div className="relative flex flex-col bg-white shadow-2xl p-6 sm:p-7 border border-gray-100 rounded-3xl w-full max-w-2xl max-h-[90vh] animate-scale-up">
			{/* Header */}
			<div className="flex justify-between items-center pb-4 border-gray-100 border-b shrink-0">
				<div>
					<h3 className="font-extrabold text-gray-900 text-lg">
						{isEdit ? "Edit Product" : "New Farm-Fresh Product"}
					</h3>
					<p className="font-medium text-gray-500 text-xs">
						{isEdit
							? `Updating product ID: ${product.pid}`
							: "Add fresh inventory directly to the catalog"}
					</p>
				</div>
				<button
					type="button"
					onClick={() => event.onClose()}
					className="flex justify-center items-center hover:bg-gray-100 rounded-full w-8 h-8 text-gray-400 hover:text-gray-700 transition-colors cursor-pointer"
				>
					<X className="w-5 h-5" />
				</button>
			</div>

			{/* Form Body */}
			<form
				onSubmit={handleSubmit(onSubmit)}
				className="flex flex-col flex-1 gap-4 pt-4 overflow-y-auto"
			>
				<div className="gap-4 grid grid-cols-1 sm:grid-cols-2">
					{formInputConfig.map(
						({ span, required, ...inputProps }, index) => (
							<Input
								key={index}
								{...inputProps}
								className={
									span === "large" ? "sm:col-span-2" : ""
								}
								required={required}
								error={errors[inputProps.name]?.message}
								{...register(inputProps.name)}
							/>
						),
					)}

					{/* Toggles */}
					<div className="flex flex-wrap items-center gap-4 sm:col-span-2 pt-2">
						{formCheckBoxConfig.map((checkBoxProps, index) => (
							<Input
								key={index}
								{...checkBoxProps}
								error={errors[checkBoxProps.name]?.message}
								{...register(checkBoxProps.name)}
							/>
						))}
					</div>
				</div>

				{/* Footer Actions */}
				<div className="flex justify-end items-center gap-3 pt-4 border-gray-100 border-t shrink-0">
					<Button
						type="button"
						onClick={() => event.onClose()}
						disabled={actionLoading}
						className="bg-slate-50 hover:bg-slate-100 px-4 py-2 rounded-xl ring-1 ring-slate-200/60 font-medium text-slate-600 hover:text-slate-900 text-sm transition-all cursor-pointer"
					>
						Cancel
					</Button>
					<Button
						type="submit"
						loading={actionLoading}
						className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 shadow-sm hover:shadow px-5 py-2 rounded-xl font-semibold text-white text-sm transition-all cursor-pointer"
					>
						<span>
							{isEdit ? "Update Product" : "Save Product"}
						</span>
					</Button>
				</div>
			</form>
		</div>
	);
}
