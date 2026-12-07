import { Order, OrderSchema, Product } from "@shared/types";
import { ServerError } from "@utils/error/error.utils";
import { productCollection } from "@utils/firestore.utils";
import { FieldValue } from "firebase-admin/firestore";

export async function sanitizePlaceOrder(
	order: OrderSchema.Types.PlaceOrder,
): Promise<OrderSchema.Types.PlaceOrder & Pick<Order, "price" | "createdAt">> {
	// 1. Validate payload
	const result = OrderSchema.PlaceOrder.safeParse(order);

	if (!result.success)
		throw ServerError.invalidArgument("Invalid order payload.");

	const { items, delivery, paymentDetails } = result.data;

	// 2. Validate coupon
	if (paymentDetails.couponCode)
		throw ServerError.invalidArgument("Coupon is not available.");

	// 3. Fetch products
	const productRefs = items.map(({ product }) =>
		productCollection.doc(product.pid),
	);
	const productSnapshots = await productCollection.getAll(...productRefs);
	const productMap = new Map<string, Product>();
	productSnapshots.forEach((snap) => {
		if (!snap.exists)
			throw ServerError.notFound(
				`Product with ID ${snap.id} was not found.`,
			);
		const productData = snap.data();
		if (!productData)
			throw ServerError.notFound(
				`Product details missing for ${snap.id}.`,
			);
		productMap.set(snap.id, productData);
	});

	// 4. Validate availability and calculate subtotal
	let computedSubTotal = 0;
	const sanitizedItems = items.map(({ product, quantity }) => {
		const { pid } = product;
		const dbProduct = productMap.get(pid);
		if (!dbProduct)
			throw ServerError.notFound(`Product not found: ${pid}.`);
		else if (dbProduct.availability?.inStock === false)
			throw ServerError.failedPrecondition(
				`Product "${dbProduct.name}" is currently out of stock.`,
			);
		computedSubTotal += dbProduct.pricing.price * quantity;
		return {
			pid: dbProduct.pid,
			product: dbProduct,
			quantity,
		};
	});

	// 5. Calculate trusted pricing
	const expectedTotal = Math.max(0, computedSubTotal);

	// 6. Construct trusted order
	return {
		items: sanitizedItems,

		paymentDetails,

		price: {
			subTotal: computedSubTotal,
			totalAmount: expectedTotal,
		},

		delivery: {
			address: delivery.address,
			deliverySlot: delivery.deliverySlot,
		},

		createdAt: FieldValue.serverTimestamp(),
	};
}
