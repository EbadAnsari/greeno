import { useModal } from "@modal";
import { useEffect } from "react";
import GenericModal from "./Generic.modal";

export function ModalComponent() {
	const { config, map } = useModal();

	useEffect(() => {
		if (config.type === "none") document.body.style.overflow = "unset";
		else document.body.style.overflow = "hidden";
	}, []);

	if (config.type === "none") return null;

	const Component =
		config.type === "modal" ? map.get(config.name) : () => <GenericModal />;

	if (Component === undefined)
		throw new Error(
			`Possible value to open modal ${Array.from(map.keys())}`,
		);

	return (
		<div className="z-40 fixed inset-0 flex justify-center items-center bg-black/60 backdrop-blur-xs p-4 w-screen h-screen animate-fade-in">
			{<Component />}
		</div>
	);
}
