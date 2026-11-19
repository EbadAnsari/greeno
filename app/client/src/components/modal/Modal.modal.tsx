import { ModalType, useModal } from "@modal";
import { useEffect } from "react";
import GenericModal from "./Generic.modal";

export function ModalComponent() {
	const { config } = useModal();

	useEffect(() => {
		if (config.type === ModalType.None)
			document.body.style.overflow = "unset";
		else document.body.style.overflow = "hidden";
	}, []);

	if (config.type === ModalType.None) return null;

	const Component =
		config.type === ModalType.Modal ? config.name : <GenericModal />;

	return (
		<div className="z-40 fixed inset-0 flex justify-center items-center bg-black/60 backdrop-blur-xs p-4 w-screen h-screen animate-fade-in">
			{Component}
		</div>
	);
}
