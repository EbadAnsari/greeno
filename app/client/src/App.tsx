import AuthWrapper from "@components/auth/AuthWrapper";
import Toast from "@components/toast/Toast.toast";
import { ModalComponent } from "@modal";
import { Routing } from "@routes";
import { BrowserRouter } from "react-router-dom";
import MediaQuery from "./MediaQuery";

export default function App() {
	return (
		<BrowserRouter>
			<MediaQuery />
			<AuthWrapper>
				<ModalComponent />
				<Toast />
				<Routing />
			</AuthWrapper>
		</BrowserRouter>
	);
}
