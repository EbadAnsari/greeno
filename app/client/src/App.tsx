import AuthWrapper from "@components/auth/AuthWrapper";
import Modal from "@components/modal/Modal.modal";
import Toast from "@components/toast/Toast.toast";
import { Routing } from "@routes";
import { BrowserRouter } from "react-router-dom";
import MediaQuery from "./MediaQuery";

export default function App() {
	return (
		<BrowserRouter>
			<MediaQuery />
			<AuthWrapper>
				<Modal />
				<Toast />
				<Routing />
			</AuthWrapper>
		</BrowserRouter>
	);
}
