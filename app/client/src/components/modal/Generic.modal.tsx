import { useModal } from "@modal";
import { AlertModal } from "./Alert.modal";
import PromptModal from "./Prompt.modal";

export default function GenericModal() {
	const { config } = useModal();

	if (config.type === "alert") return <AlertModal />;
	else if (config.type === "prompt") return <PromptModal />;
	return null;
}
