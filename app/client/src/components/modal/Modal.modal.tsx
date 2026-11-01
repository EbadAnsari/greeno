import { GenericModal } from "@components/GenericModal";
import { useModal } from "@modal";
import { useEffect } from "react";

export function ModalComponent() {
	const { type, map } = useModal();

	useEffect(() => {
		if (type) document.body.style.overflow = "hidden";
		else document.body.style.overflow = "unset";
	}, []);

	if (!type) return null;

	const Component =
		typeof type === "string"
			? map.get(type)
			: () => <GenericModal {...type} />;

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
