import { Order, OrderType, Product } from "@shared/types";
import { ServerError } from "@utils/error/error.utils";
import { productCollection } from "@utils/firestore.utils";
import { discountCalculator } from "@utils/math.utils";
import { FieldValue } from "firebase-admin/firestore";

export async function sanitizeOrder(order: Order, uid: string): Promise<Order> {
	// 1. Validate payload existence
	if (!order || typeof order !== "object")
		throw ServerError.invalidArgument("Order payload is missing.");

	// 2. Ensure the order uid matches the authenticated user
	if (order.uid && order.uid !== uid)
		throw ServerError.permissionDenied(
			"Cannot place an order for another user.",
		);

	// 3. Validate items
	if (!Array.isArray(order.items) || order.items.length === 0)
		throw ServerError.invalidArgument(
			"Order must contain at least one item.",
		);

	// 4. Validate Delivery Details
	const { deliveryDetails } = order;
	if (
		!deliveryDetails ||
		!deliveryDetails.address ||
		!deliveryDetails.deliverySlot
	)
		throw ServerError.invalidArgument(
			"Incomplete delivery details: address and delivery slot are required.",
		);

	const { address } = order.deliveryDetails;
	if (
		!address.aid ||
		!address.details?.fullName ||
		!address.details?.mobileNumber ||
		!address.location?.houseBuilding ||
		!address.location?.streetArea ||
		!address.location?.city ||
		!address.location?.pincode
	)
		throw ServerError.invalidArgument(
			"Invalid or incomplete delivery address.",
		);

	// 5. Validate Payment Method
	const { price } = order;
	if (
		!price ||
		!Object.values(OrderType.PaymentMethod).includes(price.paymentMethod)
	)
		throw ServerError.invalidArgument("Valid payment method is required.");

	// 6. Fetch products from Firestore and verify inventory/prices
	const productRefs = order.items.map(({ pid }) =>
		productCollection.doc(pid),
	);
	const productSnapshots = await productCollection.getAll(...productRefs);
	if (productSnapshots.length === 0)
		throw ServerError.invalidArgument("Order contains invalid items.");

	const productMap = new Map<string, Product>();

	productSnapshots.forEach((snap) => {
		if (!snap.exists)
			throw ServerError.notFound(
				`Product with ID ${snap.id} was not found.`,
			);

		const productData = snap.data();
		if (!productData) {
			throw ServerError.notFound(
				`Product details missing for product ID ${snap.id}.`,
			);
		}
		productMap.set(snap.id, productData);
	});

	// 7. Verify availability, compute trusted subtotal, and sanitize items
	let computedSubTotal = 0;
	const sanitizedItems = order.items.map((item, index) => {
		if (
			!item.pid ||
			typeof item.quantity !== "number" ||
			item.quantity <= 0
		)
			throw ServerError.invalidArgument(
				`Invalid item quantity at item #${index + 1}.`,
			);

		const dbProduct = productMap.get(item.pid);
		if (!dbProduct)
			throw ServerError.notFound(
				`Product not found for item ${item.pid}.`,
			);

		if (dbProduct.availability && dbProduct.availability.inStock === false)
			throw ServerError.failedPrecondition(
				`Product "${dbProduct.name}" is currently out of stock.`,
			);

		computedSubTotal += dbProduct.pricing.price * item.quantity;

		return {
			pid: item.pid,
			product: dbProduct,
			quantity: item.quantity,
		};
	});

	// 8. Validate Pricing calculation
	const deliveryFee =
		typeof price.deliveryFee === "number" && price.deliveryFee >= 0
			? price.deliveryFee
			: 0;
	const discount =
		typeof price.discount === "number" && price.discount >= 0
			? discountCalculator(price.discount, computedSubTotal)
			: 0;

	const expectedTotal = Math.max(
		0,
		computedSubTotal - discount + deliveryFee,
	);

	if (price.couponCode)
		throw ServerError.invalidArgument("Coupon is not given to anyone.");

	// 9. Discrepancy check: Allow at most a tiny floating-point rounding difference (e.g. 0.01)
	if (
		Math.abs(price.subTotal - computedSubTotal) > 0.05 ||
		Math.abs(price.totalAmount - expectedTotal) > 0.05
	)
		throw ServerError.invalidArgument(
			`Pricing mismatch: calculated subtotal  total ₹${expectedTotal}; received total ₹${price.totalAmount}.`,
		);

	return {
		oid: "",

		deliveryDetails,
		items: sanitizedItems,

		price,
		status: OrderType.Status.PLACED,

		uid,

		createdAt: FieldValue.serverTimestamp(),
	};
}
