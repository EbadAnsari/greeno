import { Navigate, useNavigate, useParams } from "react-router-dom";
import { OrderConfirmationPage as OrderConfirmationComponent } from "../components/checkout/OrderConfirmationPage";
import { useOrder } from "../stores/index.store";

interface RoutedOrderConfirmationPageProps {
	onOpenOrderHistory: () => void;
}

export function RoutedOrderConfirmationPage({
	onOpenOrderHistory,
}: RoutedOrderConfirmationPageProps) {
	const { orderId } = useParams<{ orderId: string }>();
	const navigate = useNavigate();

	const { getOrderByID } = useOrder();

	if (!orderId) return <Navigate to="/404" />;
	const order = getOrderByID(orderId);
	if (!order) return <Navigate to="/404" />;

	if (!order) {
		return (
			<div className="flex flex-col justify-center items-center p-6 min-h-[60vh] text-center">
				<h2 className="mb-2 font-black text-gray-900 text-xl">
					Order Not Found
				</h2>
				<p className="mb-4 text-gray-500 text-xs">
					We couldn't retrieve the details for this order.
				</p>
				<button
					onClick={() => navigate("/shop")}
					className="bg-[#2e7d32] px-6 py-2.5 rounded-full font-bold text-white text-xs"
				>
					Return to Shop
				</button>
			</div>
		);
	}

	return (
		<OrderConfirmationComponent
			order={order}
			onTrackOrder={() => onOpenOrderHistory()}
			onContinueShopping={() => {
				navigate("/shop");
				window.scrollTo({ top: 0, behavior: "smooth" });
			}}
		/>
	);
}
