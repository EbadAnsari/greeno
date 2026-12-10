import { DynamicIcon } from "@components/icons/DynamicIcon";

export function GenericLoading() {
	return null;
	return (
		<div className="top-0 left-0 z-50 fixed flex flex-col justify-center items-center bg-white min-w-screen min-h-screen text-center animate-fade-in">
			{/* Animated Spinner with pulse backdrop */}
			<div className="flex justify-center items-center mb-4">
				<div className="absolute bg-emerald-50 opacity-60 rounded-full w-14 h-14 animate-ping" />
				<div className="border-3 border-emerald-100 border-t-emerald-600 rounded-full w-12 h-12 animate-spin" />
				<DynamicIcon
					name="leaf"
					className="absolute stroke-emerald-600"
					size={20}
				/>
			</div>

			{/* Label */}
			<p className="mb-1 font-heading font-bold text-gray-800 text-sm tracking-tight">
				Loading Fresh Experience...
			</p>
			<p className="font-medium text-gray-400 text-xs">
				Harvesting the best quality produce for you
			</p>
		</div>
	);
}
