import { Button } from "@components/ui/Button";
import { Input } from "@components/ui/Input.ui";
import { zodResolver } from "@hookform/resolvers/zod";
import { useModal } from "@modal";
import { Product, ProductSchema } from "@shared/types";
import { useAdminProduct } from "@stores/admin";
import {
	getProductCategoryIconOptions,
	getProductFormDefaultValues,
	getProductFormInputConfig,
	PRODUCT_FORM_CHECKBOX_CONFIG,
	ProductFormInput,
	ProductFormOutput,
} from "@utils/product.utils";
import { X } from "lucide-react";
import { useEffect } from "react";
import { get, useForm } from "react-hook-form";

export function ProductEntryFormModal() {
	const { event } = useModal();
	const product: Product | null = event.state?.product || null;
	const isEdit = Boolean(product?.pid);

	const { createProduct, updateProduct } = useAdminProduct();

	const {
		register,
		handleSubmit,
		reset,
		setValue,
		setError,
		formState: { errors, isSubmitting },
	} = useForm<ProductFormInput, unknown, ProductFormOutput>({
		resolver: zodResolver(
			isEdit ? ProductSchema.Update : ProductSchema.Create,
		),
		defaultValues: getProductFormDefaultValues(product),
	});

	useEffect(() => {
		reset(getProductFormDefaultValues(product));
	}, [product, reset]);

	const iconOptions = getProductCategoryIconOptions(product?.category?.icon);
	const formInputConfig = getProductFormInputConfig({
		setValue,
		iconOptions,
	});

	async function onSubmit(data: ProductFormOutput) {
		try {
			if (isEdit && product) {
				await updateProduct(
					product.pid,
					data as ProductSchema.Types.Update,
				);
			} else {
				await createProduct(data as ProductSchema.Types.Create);
			}

			event.onClose();
		} catch (err: any) {
			setError("root", {
				message:
					err?.message || "Failed to save product. Please try again.",
			});
		}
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
						{isEdit && product
							? `Updating product ID: ${product.pid}`
							: "Add fresh inventory directly to the catalog"}
					</p>
				</div>
				<button
					type="button"
					onClick={() => event.onClose()}
					disabled={isSubmitting}
					className="flex justify-center items-center hover:bg-gray-100 rounded-full w-8 h-8 text-gray-400 hover:text-gray-700 transition-colors cursor-pointer"
				>
					<X className="w-5 h-5" />
				</button>
			</div>

			{/* Form Body */}
			<form
				noValidate
				onSubmit={handleSubmit(onSubmit)}
				className="flex flex-col flex-1 gap-4 pt-4 overflow-y-auto"
			>
				<div className="gap-4 grid grid-cols-1 sm:grid-cols-2">
					{formInputConfig.map(
						(
							{ span, required, registerOptions, ...inputProps },
							index,
						) => (
							<Input
								key={index}
								{...inputProps}
								className={
									span === "large" ? "sm:col-span-2" : ""
								}
								required={required}
								error={get(errors, inputProps.name)?.message}
								{...register(inputProps.name, registerOptions)}
							/>
						),
					)}

					{/* Toggles */}
					<div className="flex flex-wrap items-center gap-4 sm:col-span-2 pt-2">
						{PRODUCT_FORM_CHECKBOX_CONFIG.map(
							(checkBoxProps, index) => (
								<Input
									key={index}
									{...checkBoxProps}
									error={
										get(errors, checkBoxProps.name)?.message
									}
									{...register(checkBoxProps.name)}
								/>
							),
						)}
					</div>
				</div>

				{errors.root && (
					<p className="text-rose-600 text-xs">
						{errors.root.message}
					</p>
				)}

				{/* Footer Actions */}
				<div className="flex justify-end items-center gap-3 pt-4 border-gray-100 border-t shrink-0">
					<Button
						type="button"
						onClick={() => event.onClose()}
						disabled={isSubmitting}
						className="bg-slate-50 hover:bg-slate-100 px-4 py-2 rounded-xl ring-1 ring-slate-200/60 font-medium text-slate-600 hover:text-slate-900 text-sm transition-all cursor-pointer"
					>
						Cancel
					</Button>
					<Button
						type="submit"
						loading={isSubmitting}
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
