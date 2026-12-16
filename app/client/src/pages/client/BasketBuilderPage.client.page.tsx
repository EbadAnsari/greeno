import { BuildYourBasketBanner } from "@components/home/BuildYourBasketBanner";
import { CATEGORIES_LIST } from "@components/home/CategoryBanner";
import { SearchBar } from "@components/home/SearchBar";
import { ProductComponent } from "@components/shop/product";
import {
	PriceRangeOption,
	ShopFilterModal,
} from "@components/shop/ShopFilterModal";
import { useToast } from "@components/toast/Toast.toast";
import { Button } from "@components/ui/Button";
import { Input } from "@components/ui/Input.ui";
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
	BASKET_BUDGET_PRESETS,
	BasketMode,
	BasketSort,
	buildSmartBasket,
	filterAndSortBasketProducts,
	getBasketMetrics,
	getSelectedBasketEntries,
	loadSavedBasketState,
	removeBasketItem,
	saveBasketState,
	updateBasketQuantity,
} from "@utils/basket.utils";
import {
	ArrowRight,
	Check,
	RefreshCw,
	ShoppingBasket,
	Sparkles,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

// TODO reduce the code
export default function BasketBuilderPage() {
	const { productsByCategory, getAllProducts, loading } = useProduct();
	const products = useMemo(
		() => getAllProducts(),
		[productsByCategory, getAllProducts],
	);
	const { addToCart } = useCart();
	const { modal } = useModal();
	const toast = useToast();
	const navigate = useNavigate();

	const searchInputRef = useRef<HTMLInputElement>(null);
	const initialState = useMemo(() => loadSavedBasketState(), []);

	// Persisted & builder basket state
	const [basketState, setBasketState] = useState<{
		basketType: (typeof CATEGORIES_LIST)[number]["category"];
		budget: number | null;
		basket: Record<string, number>;
		mode: BasketMode;
		smartSeed: number;
	}>(() => ({
		basketType: initialState.basketType,
		budget: initialState.budget,
		basket: initialState.basket,
		mode: "custom",
		smartSeed: 0,
	}));

	const { basketType, budget, basket, mode, smartSeed } = basketState;

	// Search, Sort & Filters
	const [searchQuery, setSearchQuery] = useState("");
	const [sortBy, setSortBy] = useState<BasketSort>("default");
	const [filterCategory, setFilterCategory] = useState<string>(
		() =>
			CATEGORIES_LIST.find((c) => c.category === initialState.basketType)
				?.label ?? "All",
	);
	const [selectedOnly, setSelectedOnly] = useState(false);

	// ShopFilterModal state
	const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
	const [priceRange, setPriceRange] = useState<PriceRangeOption>("all");
	const [minFreshness, setMinFreshness] = useState(0);
	const [selectedHealthGoal, setSelectedHealthGoal] = useState("all");
	const [inStockOnly, setInStockOnly] = useState(false);

	useEffect(() => {
		saveBasketState({ basketType, budget, basket });
	}, [basketType, budget, basket]);

	const activeFilterCount = useMemo(() => {
		let count = 0;
		if (priceRange !== "all") count++;
		if (minFreshness > 0) count++;
		if (selectedHealthGoal !== "all") count++;
		if (inStockOnly) count++;
		return count;
	}, [priceRange, minFreshness, selectedHealthGoal, inStockOnly]);

	const selectedEntries = useMemo(
		() => getSelectedBasketEntries(products, basket),
		[products, basket],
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

	const filteredProducts = useMemo(
		() =>
			filterAndSortBasketProducts(products, {
				filterCategory,
				selectedOnly,
				basket,
				inStockOnly,
				priceRange,
				minFreshness,
				selectedHealthGoal,
				searchQuery,
				sortBy,
			}),
		[
			products,
			filterCategory,
			selectedOnly,
			basket,
			inStockOnly,
			priceRange,
			minFreshness,
			selectedHealthGoal,
			searchQuery,
			sortBy,
		],
	);

	function handleSelectBasketType(option: (typeof CATEGORIES_LIST)[number]) {
		setBasketState((prev) => ({ ...prev, basketType: option.category }));
		setFilterCategory(option.label);
	}

	function handleBasketQuantityChange(product: Product, delta: number) {
		setBasketState((prev) => ({
			...prev,
			basket: updateBasketQuantity(prev.basket, product.pid, delta),
		}));
	}

	function handleRemoveItem(pid: string) {
		setBasketState((prev) => ({
			...prev,
			basket: removeBasketItem(prev.basket, pid),
		}));
	}

	function handleGenerateSmartBasket() {
		const nextSeed = mode === "smart" ? smartSeed + 1 : 0;
		const nextBasket = buildSmartBasket(
			products,
			basketType,
			budget,
			nextSeed,
		);
		const count = Object.keys(nextBasket).length;
		if (count === 0) {
			toast.warn("No in-stock products available for this basket type");
			return;
		}
		setBasketState((prev) => ({
			...prev,
			basket: nextBasket,
			mode: "smart",
			smartSeed: nextSeed,
		}));
		const smartTotal = products.reduce(
			(sum, p) => sum + (nextBasket[p.pid] ?? 0) * p.pricing.price,
			0,
		);
		toast.success(
			`Smart ${basketType} basket ready · ${count} products (₹${smartTotal})`,
		);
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
		setSelectedOnly(false);
		toast.success(
			`Added ${items.length} products (${packsAdded} packs) to your cart`,
		);
		navigate(AppRoutes.app.cart.index);
	}

	function handleOpenReviewModal() {
		if (selectedEntries.length === 0) return;
		const activeTypeLabel =
			CATEGORIES_LIST.find((c) => c.category === basketType)?.label ??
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

	function handleResetAllFilters() {
		setSearchQuery("");
		setSortBy("default");
		setFilterCategory("All");
		setSelectedOnly(false);
		setPriceRange("all");
		setMinFreshness(0);
		setSelectedHealthGoal("all");
		setInStockOnly(false);
	}

	if (loading) {
		return <Skeleton.Client.ProductListing />;
	}

	return (
		<div className="space-y-5 mx-auto pb-24 max-w-6xl">
			{/* Hero Banner (Predefined BuildYourBasketBanner) */}
			<BuildYourBasketBanner
				showAction={false}
				subtitle="Choose products, set your budget and build your own basket."
			/>

			{/* 5 Basket Type Cards */}
			<section aria-label="Choose Basket Type">
				<div className="gap-2 sm:gap-3 grid grid-cols-5">
					{CATEGORIES_LIST.map((option) => {
						const isActive = basketType === option.category;
						return (
							<button
								key={option.category}
								type="button"
								onClick={() => handleSelectBasketType(option)}
								aria-pressed={isActive}
								className={`flex flex-col items-center justify-center gap-1.5 rounded-2xl p-2 sm:p-3 border text-center font-bold text-[11px] sm:text-xs transition-all active:scale-95 cursor-pointer ${
									isActive
										? "bg-linear-to-b from-[#59a800] to-[#185d08] text-white border-transparent shadow-sm"
										: "bg-white border-[#e6ebe2] text-[#17520e] hover:border-[#4a951f]/50 shadow-[0_2px_5px_#233b1710]"
								}`}
							>
								<div className="flex justify-center items-center rounded-xl w-full h-9 sm:h-11 overflow-hidden">
									{option.category !== "all" ? (
										<img
											src={option.image}
											alt={option.label}
											className="w-full h-full object-contain mix-blend-multiply"
											loading="lazy"
										/>
									) : (
										<ShoppingBasket
											className={`w-6 h-6 sm:w-7 sm:h-7 ${
												isActive
													? "text-white"
													: "text-[#17520e]"
											}`}
										/>
									)}
								</div>
								<span className="w-full truncate">
									{option.label}
								</span>
							</button>
						);
					})}
				</div>
			</section>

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

			{/* Basket Mode Cards */}
			<section className="gap-3 grid grid-cols-1 sm:grid-cols-2">
				<button
					type="button"
					onClick={handleGenerateSmartBasket}
					aria-pressed={mode === "smart"}
					className={`relative flex items-start gap-3 p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
						mode === "smart"
							? "bg-[#eff9e5] border-2 border-[#4a951f] shadow-xs"
							: "bg-white border-[#e6ebe2] hover:border-[#4a951f]/50 shadow-[0_2px_5px_#233b1710]"
					}`}
				>
					{mode === "smart" && (
						<span className="top-2.5 right-2.5 absolute flex justify-center items-center bg-[#39851e] rounded-full w-5 h-5 text-white">
							<Check className="w-3 h-3" strokeWidth={3} />
						</span>
					)}
					<div className="flex justify-center items-center bg-[#edf8e5] rounded-xl w-10 h-10 text-[#185b12] shrink-0">
						{mode === "smart" ? (
							<RefreshCw className="w-5 h-5" />
						) : (
							<Sparkles className="w-5 h-5" />
						)}
					</div>
					<div className="pr-5 min-w-0">
						<div className="font-bold text-[#17520e] text-sm sm:text-base">
							{mode === "smart"
								? "Regenerate Smart Basket"
								: "Smart Basket"}
						</div>
						<p className="mt-0.5 text-[#52604f] text-xs">
							Get a suggested basket within your budget.
						</p>
					</div>
				</button>

				<button
					type="button"
					onClick={() => {
						setBasketState((prev) => ({ ...prev, mode: "custom" }));
						searchInputRef.current?.focus();
					}}
					aria-pressed={mode === "custom"}
					className={`relative flex items-start gap-3 p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
						mode === "custom"
							? "bg-[#eff9e5] border-2 border-[#4a951f] shadow-xs"
							: "bg-white border-[#e6ebe2] hover:border-[#4a951f]/50 shadow-[0_2px_5px_#233b1710]"
					}`}
				>
					{mode === "custom" && (
						<span className="top-2.5 right-2.5 absolute flex justify-center items-center bg-[#39851e] rounded-full w-5 h-5 text-white">
							<Check className="w-3 h-3" strokeWidth={3} />
						</span>
					)}
					<div className="flex justify-center items-center bg-[#edf8e5] rounded-xl w-10 h-10 text-[#185b12] shrink-0">
						<ShoppingBasket className="w-5 h-5" />
					</div>
					<div className="pr-5 min-w-0">
						<div className="font-bold text-[#17520e] text-sm sm:text-base">
							Build It Yourself
						</div>
						<p className="mt-0.5 text-[#52604f] text-xs">
							Add products, set quantity and customize freely.
						</p>
					</div>
				</button>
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

				<div className="flex flex-wrap justify-between items-center gap-2 mt-1 text-xs sm:text-sm">
					<span className="text-[#52604f]">
						{distinctProducts}{" "}
						{distinctProducts === 1 ? "product" : "products"} ·{" "}
						{totalPacks} {totalPacks === 1 ? "pack" : "packs"}
					</span>

					<div className="flex items-center gap-3">
						{distinctProducts > 0 && (
							<button
								type="button"
								onClick={() => {
									setBasketState((prev) => ({
										...prev,
										basket: {},
									}));
									setSelectedOnly(false);
								}}
								className="font-semibold text-rose-600 hover:underline cursor-pointer"
							>
								Clear basket
							</button>
						)}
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
				</div>
			</section>

			{/* Search, Sort & Filter Toolbar (Predefined SearchBar, Input, Button) */}
			<div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5">
				<SearchBar
					query={searchQuery}
					onQueryChange={setSearchQuery}
					inputRef={searchInputRef}
					placeholder="Search products (e.g., tomato, apple, onion...)"
					className="flex-1 my-0 sm:my-0 mb-0 sm:mb-0 min-w-56"
				/>

				<div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
					<Input
						type="select"
						value={sortBy}
						onChange={(e) =>
							setSortBy(e.target.value as BasketSort)
						}
						prefix="arrow-up-down"
						aria-label="Sort products"
						className="sm:flex-initial flex-1 w-auto"
						containerClassName="bg-white border-[#dce5d7] rounded-full shadow-[0_2px_5px_rgba(0,0,0,0.06)] px-3"
						inputClassName="py-2 text-xs sm:text-sm font-bold text-[#17520e] cursor-pointer"
						prefixClassName="stroke-[#17520e]"
						options={[
							{ label: "Sort", value: "default" },
							{ label: "Price ↑", value: "price-low" },
							{ label: "Price ↓", value: "price-high" },
							{ label: "Freshest", value: "freshest" },
						]}
					/>

					<Button
						type="button"
						variant={activeFilterCount > 0 ? "primary" : "outline"}
						tone={activeFilterCount > 0 ? "solid" : "subtle"}
						size="sm"
						prefix="sliders-horizontal"
						onClick={() => setIsFilterModalOpen(true)}
						className="rounded-full h-10"
					>
						<span>Filter</span>
						{activeFilterCount > 0 && (
							<span className="flex justify-center items-center bg-white rounded-full w-4 h-4 font-black text-[10px] text-primary">
								{activeFilterCount}
							</span>
						)}
					</Button>

					{distinctProducts > 0 && (
						<Pill
							variant="success"
							size="lg"
							isActive={selectedOnly}
							onClick={() => setSelectedOnly((v) => !v)}
							className={`h-10 font-bold ring-0 border ${
								selectedOnly
									? "bg-linear-to-b from-[#59a800] to-[#185d08] text-white border-transparent"
									: "bg-white text-[#17520e] border-[#dce5d7] hover:bg-[#eff9e5]"
							}`}
						>
							Selected ({distinctProducts})
						</Pill>
					)}
				</div>
			</div>

			{/* Category Filter Chips (Predefined Categories) */}
			{/* <Categories
				selectedCategory={filterCategory}
				onSelectCategory={setFilterCategory}
			/> */}

			{/* Catalogue Grid (Predefined ProductGrid + ProductCard variant="basket") */}
			<ProductComponent.Grid
				products={filteredProducts}
				variant="basket"
				getQuantity={(p) => basket[p.pid] ?? 0}
				onQuantityChange={handleBasketQuantityChange}
				onResetFilters={handleResetAllFilters}
			/>

			{/* Predefined ShopFilterModal */}
			<ShopFilterModal
				isOpen={isFilterModalOpen}
				onClose={() => setIsFilterModalOpen(false)}
				priceRange={priceRange}
				onPriceRangeChange={setPriceRange}
				minFreshness={minFreshness}
				onMinFreshnessChange={setMinFreshness}
				selectedHealthGoal={selectedHealthGoal}
				onSelectHealthGoal={setSelectedHealthGoal}
				inStockOnly={inStockOnly}
				onInStockChange={setInStockOnly}
				onResetFilters={handleResetAllFilters}
				totalResults={filteredProducts.length}
			/>

			{/* Sticky Bottom Review Basket Bar */}
			<div className="right-0 bottom-0 left-0 z-30 fixed pb-[max(12px,env(safe-area-inset-bottom))] bg-[#f8fbf5]/95 shadow-[0_-4px_18px_rgba(0,0,0,0.08)] backdrop-blur-md px-4 py-3 border-[#e6ebe2] border-t">
				<div className="flex justify-between items-center gap-3 mx-auto max-w-6xl">
					<div className="flex items-center gap-2.5 min-w-0">
						<div className="hidden sm:flex justify-center items-center bg-[#edf8e5] rounded-full w-10 h-10 text-[#17520e] shrink-0">
							<ShoppingBasket className="w-5 h-5" />
						</div>
						<div className="min-w-0">
							<div className="font-extrabold text-[#17520e] text-sm sm:text-base truncate">
								{totalPacks}{" "}
								{totalPacks === 1 ? "pack" : "packs"} · ₹
								{totalAmount}
							</div>
							<div className="text-[#52604f] text-xs truncate">
								{budget !== null
									? isOverBudget
										? `₹${totalAmount - budget} over ₹${budget} budget`
										: `₹${budget - totalAmount} remaining of ₹${budget}`
									: `${distinctProducts} products selected`}
							</div>
						</div>
					</div>

					<Button
						type="button"
						variant="primary"
						tone="solid"
						size="lg"
						disabled={distinctProducts === 0}
						onClick={handleOpenReviewModal}
						className="bg-linear-to-b from-[#59a800] hover:from-[#509800] to-[#185d08] hover:to-[#134c06] shadow-md px-5 sm:px-7 border-0 rounded-full shrink-0"
					>
						<span>Review Basket</span>
						<ArrowRight className="w-4 h-4" />
					</Button>
				</div>
			</div>
		</div>
	);
}
