import { useProductListing } from "@/src/hook";
import { BuildYourBasketBanner } from "@components/home/BuildYourBasketBanner";
import { PLPHeaderBar } from "@components/shop/PLPHeaderBar";
import { ProductComponent } from "@components/shop/product";
import {
	CATEGORIES_LIST,
	CategoryListing,
} from "@components/shop/product/CategoryListing";
import { useToast } from "@components/toast/Toast.toast";
import { Button } from "@components/ui/Button";
import Pill from "@components/ui/Pill.ui";
import {
	CustomBudgetModal,
	ModalType,
	ReviewBasketModal,
	useModal,
} from "@modal";
import { AppRoutes } from "@routes";
import { Product } from "@shared/types";
import { Skeleton } from "@skeleton";
import { useCart, useProduct } from "@stores/client";
import {
	Basket,
	BASKET_BUDGET_PRESETS,
	getBasketMetrics,
	getSelectedBasketEntries,
	loadSavedBasketState,
	removeBasketItem,
	saveBasketState,
	updateBasketQuantity,
} from "@utils/basket.utils";
import { ArrowRight, ShoppingBasket } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

// TODO reduce the code
export default function BasketBuilderPage() {
	const { loading } = useProduct();
	const { addToCart } = useCart();
	const { modal } = useModal();
	const toast = useToast();
	const navigate = useNavigate();

	const initialState = useMemo(() => loadSavedBasketState(), []);

	// Persisted & builder basket state
	const [basketState, setBasketState] = useState<Basket>(() => ({
		basketType: initialState.basketType,
		budget: initialState.budget,
		basket: initialState.basket,
	}));

	const { basketType, budget, basket } = basketState;

	console.log(basket);

	useEffect(() => {
		saveBasketState({ basketType, budget, basket });
	}, [basketType, budget, basket]);

	const selectedEntries = useMemo(
		() => getSelectedBasketEntries(basket),
		[basket],
	);

	const {
		distinctProducts,
		totalPacks,
		totalAmount,
		progressPercent,
		isOverBudget,
		isCustomBudget,
	} = useMemo(
		() => getBasketMetrics(selectedEntries, budget),
		[selectedEntries, budget],
	);

	function handleBasketQuantityChange(product: Product, delta: number) {
		setBasketState((prev) => ({
			...prev,
			basket: updateBasketQuantity(prev.basket, product, delta),
		}));
	}

	function handleRemoveItem(pid: string) {
		setBasketState((prev) => ({
			...prev,
			basket: removeBasketItem(prev.basket, pid),
		}));
	}

	function handleOpenCustomBudget() {
		modal({
			type: ModalType.Modal,
			name: (
				<CustomBudgetModal
					initialBudget={budget}
					onSave={(amount) => {
						setBasketState((prev) => ({ ...prev, budget: amount }));
						toast.success(`Budget set to ₹${amount}`);
					}}
				/>
			),
		});
	}

	async function handleCommitBasketToCart(
		items: { product: Product; quantity: number }[],
	) {
		await Promise.all(
			items.map(({ product, quantity }) => addToCart(product, quantity)),
		);
		const packsAdded = items.reduce((sum, i) => sum + i.quantity, 0);
		setBasketState((prev) => ({ ...prev, basket: {} }));
		toast.success(
			`Added ${items.length} products (${packsAdded} packs) to your cart`,
		);
		navigate(AppRoutes.app.cart.index);
	}

	function handleOpenReviewModal() {
		if (selectedEntries.length === 0) return;
		const activeTypeLabel =
			CATEGORIES_LIST.find((c) => c.type === basketType)?.label ??
			basketType;
		modal({
			type: ModalType.Modal,
			name: (
				<ReviewBasketModal
					basketType={activeTypeLabel}
					budget={budget}
					initialItems={selectedEntries}
					onQuantityChange={handleBasketQuantityChange}
					onRemoveItem={handleRemoveItem}
					onCommitToCart={handleCommitBasketToCart}
				/>
			),
		});
	}

	const [selectedCategory, setSelectedCategory] = useState<
		(typeof CATEGORIES_LIST)[number]
	>(CATEGORIES_LIST.find((cat) => cat.type === "all")!);

	const { filteredProducts, sortBy, setSortBy } = useProductListing(
		selectedCategory.type,
	);

	if (loading) return <Skeleton.Client.ProductListing />;

	function handleResetAllFilters(): void {
		throw new Error("Function not implemented.");
	}

	return (
		<div className="space-y-5 mx-auto">
			{/* Hero Banner (Predefined BuildYourBasketBanner) */}
			<BuildYourBasketBanner
				showAction={false}
				subtitle="Choose products, set your budget and build your own basket."
			/>

			{/* 1 Basket Type Cards */}
			<CategoryListing
				selectedCategory="all"
				size="sm"
				onCategorySelected={setSelectedCategory}
			/>

			{/* Set Your Budget (Optional) */}
			<section className="bg-white shadow-[0_2px_5px_#233b1710] p-3.5 sm:p-4 border border-[#e6ebe2] rounded-2xl">
				<div className="flex flex-wrap justify-between items-baseline gap-2 mb-3">
					<h2 className="flex items-center gap-2 font-bold text-[#184c14] text-base sm:text-lg">
						<span className="flex justify-center items-center bg-[#59a800] rounded-full w-6 h-6 font-extrabold text-white text-xs">
							₹
						</span>
						<span>
							Set Your Budget{" "}
							<small className="font-medium text-[#52604f] text-xs sm:text-sm">
								(Optional)
							</small>
						</span>
					</h2>
					<span className="text-[#52604f] text-xs">
						Choose a budget or shop without limit.
					</span>
				</div>

				<div className="flex flex-wrap items-center gap-2">
					{BASKET_BUDGET_PRESETS.map((amount) => {
						const isActive = budget === amount;
						return (
							<Pill
								key={amount}
								variant="success"
								size="lg"
								isActive={isActive}
								onClick={() =>
									setBasketState((prev) => ({
										...prev,
										budget: amount,
									}))
								}
								className={`flex-1 min-w-17 justify-center font-bold ring-0 border ${
									isActive
										? "bg-linear-to-b from-[#59a800] to-[#185d08] text-white border-transparent shadow-xs"
										: "bg-white text-[#17520e] border-[#dce5d7] hover:bg-[#eff9e5]"
								}`}
							>
								₹{amount.toLocaleString("en-IN")}
							</Pill>
						);
					})}

					<Pill
						variant="success"
						size="lg"
						prefix="pencil"
						isActive={isCustomBudget}
						onClick={handleOpenCustomBudget}
						className={`flex-1 min-w-22 justify-center font-bold ring-0 border ${
							isCustomBudget
								? "bg-linear-to-b from-[#59a800] to-[#185d08] text-white border-transparent shadow-xs"
								: "bg-white text-[#17520e] border-[#dce5d7] hover:bg-[#eff9e5]"
						}`}
					>
						{isCustomBudget
							? `₹${budget!.toLocaleString("en-IN")}`
							: "Custom"}
					</Pill>

					<Pill
						variant="success"
						size="lg"
						isActive={budget === null}
						onClick={() =>
							setBasketState((prev) => ({
								...prev,
								budget: null,
							}))
						}
						className={`flex-1 min-w-22 justify-center font-bold ring-0 border ${
							budget === null
								? "bg-linear-to-b from-[#59a800] to-[#185d08] text-white border-transparent shadow-xs"
								: "bg-white text-[#17520e] border-[#dce5d7] hover:bg-[#eff9e5]"
						}`}
					>
						No Limit
					</Pill>
				</div>
			</section>

			{/* Budget Overview Card */}
			<section className="bg-white shadow-[0_2px_5px_#233b1710] p-3.5 sm:p-4 border border-[#e6ebe2] rounded-2xl">
				<div className="flex justify-between items-center gap-2">
					<h2 className="flex items-center gap-2 font-bold text-[#184c14] text-base sm:text-lg">
						<ShoppingBasket className="w-5 h-5 text-[#216c08]" />
						<span>Budget Overview</span>
					</h2>
					<b className="font-extrabold text-[#172019] text-sm sm:text-base">
						₹{totalAmount}
						<span className="font-semibold text-[#52604f]">
							{budget !== null ? ` of ₹${budget}` : " · No limit"}
						</span>
					</b>
				</div>

				{budget !== null && (
					<div className="bg-[#dfe7da] my-2.5 rounded-full h-2.5 overflow-hidden">
						<div
							className={`h-full rounded-full transition-all duration-300 ${
								isOverBudget
									? "bg-linear-to-r from-amber-500 to-rose-600"
									: "bg-linear-to-r from-[#77b900] to-[#216c08]"
							}`}
							style={{ width: `${progressPercent}%` }}
						/>
					</div>
				)}

				<div className="flex flex-wrap justify-between items-center gap-3 mt-2.5 text-xs sm:text-sm">
					<div className="flex flex-wrap items-center gap-x-3 gap-y-1">
						<span className="text-[#52604f]">
							{distinctProducts}{" "}
							{distinctProducts === 1 ? "product" : "products"} ·{" "}
							{totalPacks} {totalPacks === 1 ? "pack" : "packs"}
						</span>
						<b
							className={
								isOverBudget
									? "text-amber-700"
									: "text-[#17520e]"
							}
						>
							{budget === null
								? "No budget limit"
								: isOverBudget
									? `₹${totalAmount - budget} over budget`
									: `₹${budget - totalAmount} remaining`}
						</b>
					</div>

					<div className="flex items-center gap-3 ml-auto">
						{distinctProducts > 0 && (
							<button
								type="button"
								onClick={() => {
									setBasketState((prev) => ({
										...prev,
										basket: {},
									}));
								}}
								className="font-semibold text-rose-600 hover:underline cursor-pointer"
							>
								Clear basket
							</button>
						)}

						<Button
							type="button"
							variant="primary"
							tone="solid"
							size="sm"
							fullWidth={false}
							disabled={distinctProducts === 0}
							onClick={handleOpenReviewModal}
							className="bg-linear-to-b from-[#59a800] hover:from-[#509800] to-[#185d08] hover:to-[#134c06] shadow-xs px-4 sm:px-5 border-0 rounded-full"
						>
							<span>Review Basket</span>
							<ArrowRight className="w-4 h-4" />
						</Button>
					</div>
				</div>
			</section>

			<PLPHeaderBar
				itemCount={filteredProducts.length}
				selectedCategory={selectedCategory.type}
				onSortClick={() =>
					setSortBy(
						sortBy === "price-low" ? "price-high" : "price-low",
					)
				}
			/>

			<ProductComponent.Grid
				variant="basket"
				products={filteredProducts}
				quantityInBasket={(product) => basket[product.pid]?.quantity}
				onAddToBasket={(p) => handleBasketQuantityChange(p, 1)}
				onRemoveFromBasket={(p) => handleBasketQuantityChange(p, -1)}
				onResetFilters={handleResetAllFilters}
			/>
		</div>
	);
}
