import { ModalType, useModal } from "@modal";
import { AlertModal } from "./Alert.modal";
import PromptModal from "./Prompt.modal";

export default function GenericModal() {
	const { config } = useModal();

	if (config.type === ModalType.Alert) return <AlertModal />;
	else if (config.type === ModalType.Prompt) return <PromptModal />;
	return null;
}
