import { Order } from "@shared/types";
import React from "react";
import { useNavigate } from "react-router-dom";
import { CheckoutPage as CheckoutComponent } from "../components/checkout/CheckoutPage";
import { DeliveryAddress } from "../types";

interface RoutedCheckoutPageProps {
	savedAddresses: DeliveryAddress[];
	selectedAddress: DeliveryAddress | null;
	onSelectAddress: (addr: DeliveryAddress) => void;
	onSaveAddress: (addr: DeliveryAddress) => void;
	onRequestArea: (areaName: string) => void;
	onPlaceOrderSuccess: (order: Order) => void;
	currentArea: string;
	appliedCoupon?: string | null;
	discountPercent?: number;
	onApplyCoupon?: (code: string, discount: number) => void;
	onRemoveCoupon?: () => void;
}

export const RoutedCheckoutPage: React.FC<RoutedCheckoutPageProps> = ({
	savedAddresses,
	selectedAddress,
	onSelectAddress,
	onSaveAddress,
	onRequestArea,
	onPlaceOrderSuccess,
	currentArea,
	appliedCoupon,
	discountPercent,
	onApplyCoupon,
	onRemoveCoupon,
}) => {
	const navigate = useNavigate();

	return (
		<CheckoutComponent
			savedAddresses={savedAddresses}
			selectedAddress={selectedAddress}
			onSelectAddress={onSelectAddress}
			onSaveAddress={onSaveAddress}
			onRequestArea={onRequestArea}
			onBackToCart={() => navigate(-1)}
			onPlaceOrderSuccess={(order) => {
				onPlaceOrderSuccess(order);
				navigate(`/order-confirmed/${order.oid}`);
			}}
			currentArea={currentArea}
			appliedCoupon={appliedCoupon}
			discountPercent={discountPercent}
			onApplyCoupon={onApplyCoupon}
			onRemoveCoupon={onRemoveCoupon}
		/>
	);
};
