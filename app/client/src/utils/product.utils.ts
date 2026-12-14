import { IconName } from "@components/icons/DynamicIcon";
import { InputComponentProps, SelectOption } from "@components/ui/Input.ui";
import { Product, ProductSchema, ProductsType, Vomit } from "@shared/types";
import {
	DefaultValues,
	FieldPath,
	RegisterOptions,
	UseFormSetValue,
} from "react-hook-form";
import { z } from "zod";

export type ProductFormInput =
	| z.input<typeof ProductSchema.Create>
	| z.input<typeof ProductSchema.Update>;

export type ProductFormOutput =
	| ProductSchema.Types.Create
	| ProductSchema.Types.Update;

export type ProductCategoryType = ProductsType.Category["type"];

export type ProductFormInputConfig = {
	span: "small" | "large";
	required?: boolean;
	name: FieldPath<ProductFormInput>;
	registerOptions?: RegisterOptions<ProductFormInput>;
} & Vomit<InputComponentProps, "ref" | "name">;

export type ProductFormCheckBoxConfig = {
	name: FieldPath<ProductFormInput>;
} & Vomit<InputComponentProps, "ref" | "name">;

export const CATEGORY_PRESETS: Record<
	ProductCategoryType,
	{ label: string; icon: IconName }
> = {
	vegetables: { label: "Vegetables", icon: "carrot" },
	fruits: { label: "Fruits", icon: "apple" },
	flowers: { label: "Flowers", icon: "flower-2" },
	"cut-veg": { label: "Cut Veg", icon: "utensils" },
};

const LEGACY_CATEGORY_MAP: Record<string, ProductCategoryType> = {
	vegetable: "vegetables",
	fruit: "fruits",
	bouquet: "flowers",
	ready: "cut-veg",
};

export const CATEGORY_OPTIONS: SelectOption[] = (
	Object.keys(CATEGORY_PRESETS) as ProductCategoryType[]
).map((type) => ({
	label: CATEGORY_PRESETS[type].label,
	value: type,
}));

export const CATEGORY_ICON_OPTIONS: { label: string; value: IconName }[] = [
	{ label: "Carrot", value: "carrot" },
	{ label: "Apple", value: "apple" },
	{ label: "Flower", value: "flower-2" },
	{ label: "Utensils", value: "utensils" },
	{ label: "Leaf", value: "leaf" },
	{ label: "Salad", value: "salad" },
	{ label: "Sprout", value: "sprout" },
	{ label: "Cherry", value: "cherry" },
	{ label: "Citrus", value: "citrus" },
];

export const SHELF_LIFE_UNIT_OPTIONS: SelectOption[] = [
	{ label: "Days", value: "day" },
	{ label: "Months", value: "month" },
];

export const PRODUCT_FORM_CHECKBOX_CONFIG: ProductFormCheckBoxConfig[] = [
	{
		type: "checkbox",
		label: "In Stock",
		name: "availability.inStock",
	},
	{
		type: "checkbox",
		label: "Popular",
		name: "availability.popular",
	},
	{
		type: "checkbox",
		label: "Recommended",
		name: "availability.recommended",
	},
	{
		type: "checkbox",
		label: "Deactivated",
		name: "availability.isDeactivated",
	},
];

/**
 * Resolves a product's category into the canonical `ProductSchema.Category` shape,
 * mapping any legacy category types and falling back to sensible presets.
 */
export function resolveCategoryDefaults(
	category?: Partial<ProductsType.Category> & { name?: string },
): ProductsType.Category {
	const rawType = category?.type as string | undefined;
	const mappedType =
		rawType && rawType in CATEGORY_PRESETS
			? (rawType as ProductCategoryType)
			: rawType && rawType in LEGACY_CATEGORY_MAP
				? LEGACY_CATEGORY_MAP[rawType]
				: "vegetables";
	const preset = CATEGORY_PRESETS[mappedType];

	return {
		type: mappedType,
		label: category?.label?.trim() || category?.name?.trim() || preset.label,
		icon: category?.icon?.trim() || preset.icon,
		...(category?.colorClass ? { colorClass: category.colorClass } : {}),
		...(category?.healthTags ? { healthTags: category.healthTags } : {}),
	};
}

/**
 * Returns icon select options, preserving a custom icon value when editing an existing product.
 */
export function getProductCategoryIconOptions(
	currentIcon?: string,
): SelectOption[] {
	const trimmed = currentIcon?.trim();
	if (
		trimmed &&
		!CATEGORY_ICON_OPTIONS.some((option) => option.value === trimmed)
	) {
		return [{ label: trimmed, value: trimmed }, ...CATEGORY_ICON_OPTIONS];
	}
	return CATEGORY_ICON_OPTIONS;
}

/**
 * Builds React Hook Form default values matching `ProductSchema.Create` or `ProductSchema.Update`.
 */
export function getProductFormDefaultValues(
	product: Product | null,
): DefaultValues<ProductFormInput> {
	if (!product) {
		return {
			name: "",
			description: "",
			tag: "",
			pricing: {
				originalPrice: 0,
				unit: "kg",
			},
			media: {
				image: "",
			},
			freshness: {
				score: 95,
				shelfLife: {
					unit: "day",
					min: 3,
					max: 5,
				},
			},
			category: {
				type: "vegetables",
				label: CATEGORY_PRESETS.vegetables.label,
				icon: CATEGORY_PRESETS.vegetables.icon,
			},
			availability: {
				inStock: true,
				popular: false,
				recommended: false,
				isDeactivated: false,
			},
			source: {
				farm: "",
			},
		};
	}

	const shelfLife = product.freshness?.shelfLife;
	const normalizedShelfLife =
		shelfLife && "min" in shelfLife
			? {
					unit: shelfLife.unit ?? "day",
					min: shelfLife.min,
					max: shelfLife.max,
				}
			: shelfLife && "count" in shelfLife
				? {
						unit: shelfLife.unit ?? "day",
						min: shelfLife.count,
						max: shelfLife.count,
					}
				: {
						unit: "day" as const,
						min: 3,
						max: 5,
					};

	return {
		pid: product.pid,
		name: product.name ?? "",
		description: product.description ?? "",
		tag: product.tag ?? "",
		pricing: {
			price: product.pricing?.price,
			originalPrice: product.pricing?.originalPrice ?? 0,
			unit: product.pricing?.unit ?? "kg",
		},
		media: {
			image: product.media?.image ?? "",
			...(product.media?.images ? { images: product.media.images } : {}),
		},
		freshness: {
			score: product.freshness?.score ?? 95,
			shelfLife: normalizedShelfLife,
		},
		category: resolveCategoryDefaults(product.category),
		availability: {
			inStock: product.availability?.inStock ?? true,
			popular: product.availability?.popular ?? false,
			recommended: product.availability?.recommended ?? false,
			isDeactivated: product.availability?.isDeactivated ?? false,
		},
		source: {
			farm: product.source?.farm ?? "",
		},
		...(product.nutrition ? { nutrition: product.nutrition } : {}),
	};
}

/**
 * Builds the field configuration array for `ProductEntryFormModal`.
 */
export function getProductFormInputConfig({
	setValue,
	iconOptions,
}: {
	setValue: UseFormSetValue<ProductFormInput>;
	iconOptions: SelectOption[];
}): ProductFormInputConfig[] {
	return [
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
			name: "pricing.price",
			required: true,
			registerOptions: {
				setValueAs: (value) =>
					value === "" || value === null || value === undefined
						? 0
						: Number(value),
			},
		},
		{
			type: "number",
			prefix: "indian-rupee",
			span: "small",
			label: "Original / MRP (₹)",
			min: 0,
			step: "0.01",
			placeholder: "0.00",
			name: "pricing.originalPrice",
		},
		{
			type: "text",
			label: "Unit",
			span: "small",
			prefix: "weight",
			placeholder: "e.g. 500g, 1kg, 1 bunch, piece",
			name: "pricing.unit",
			required: true,
		},
		{
			type: "select",
			prefix: "component",
			label: "Category Type",
			span: "small",
			options: CATEGORY_OPTIONS,
			name: "category.type",
			required: true,
			registerOptions: {
				onChange: (e) => {
					const selectedType = e.target.value as ProductCategoryType;
					const preset = CATEGORY_PRESETS[selectedType];
					if (preset) {
						setValue("category.label", preset.label, {
							shouldValidate: true,
						});
						setValue("category.icon", preset.icon, {
							shouldValidate: true,
						});
					}
				},
			},
		},
		{
			type: "text",
			prefix: "tag",
			label: "Category Label",
			span: "small",
			placeholder: "e.g. Vegetables",
			name: "category.label",
			required: true,
		},
		{
			type: "select",
			prefix: "sparkles",
			label: "Category Icon",
			span: "small",
			options: iconOptions,
			name: "category.icon",
			required: true,
		},
		{
			type: "text",
			label: "Image URL",
			prefix: "image",
			span: "large",
			placeholder: "https://images.unsplash.com/...",
			name: "media.image",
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
			name: "freshness.score",
		},
		{
			type: "text",
			label: "Farm Source",
			span: "small",
			placeholder: "e.g. Mandi Certified Partner Farms",
			name: "source.farm",
		},
		{
			type: "number",
			label: "Shelf Life Min",
			span: "small",
			prefix: "minus",
			min: 1,
			placeholder: "3",
			name: "freshness.shelfLife.min",
		},
		{
			type: "number",
			label: "Shelf Life Max",
			span: "small",
			prefix: "plus",
			min: 1,
			placeholder: "5",
			name: "freshness.shelfLife.max",
		},
		{
			type: "select",
			label: "Shelf Life Unit",
			span: "small",
			prefix: "calendar-clock",
			options: SHELF_LIFE_UNIT_OPTIONS,
			name: "freshness.shelfLife.unit",
		},
	];
}
