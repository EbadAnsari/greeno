import { AddressForm } from "@components/modal/client/address-modal/AddressForm.component";
import { DocID } from "@shared/types";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";

export function EditAddressView() {
	const navigate = useNavigate();
	const { aid } = useParams<{ aid?: DocID }>();
	const [searchParams] = useSearchParams();

	const addressId =
		aid ?? searchParams.get("aid") ?? searchParams.get("id") ?? null;
	console.log(addressId);

	function handleBack() {
		navigate(-1);
	}

	return (
		<div className="space-y-6">
			<AddressForm
				key={addressId ?? "new"}
				addressId={addressId}
				onCancel={handleBack}
				onSubmit={handleBack}
			/>
		</div>
	);
}
