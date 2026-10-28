import { useModal } from "@/src/stores/index.store";
import { useEffect } from "react";

export default function Modal() {
	const { status, type, map } = useModal();

	useEffect(() => {
		if (status && type) document.body.style.overflow = "hidden";
		else document.body.style.overflow = "unset";
	}, []);

	if (!status || !type || !map[type]) return null;

	const Component = map[type];

	return (
		<div className="z-50 fixed inset-0 flex justify-center items-center bg-black/60 backdrop-blur-xs p-4 w-screen h-screen animate-fade-in">
			{<Component />}
		</div>
	);
}
