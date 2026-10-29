import AuthWrapper from "@components/auth/AuthWrapper";
import Modal from "@components/modal/Modal.component";
import Toast from "@components/toast/Toast.component";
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
