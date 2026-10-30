import { DynamicIcon } from "@components/icons/DynamicIcon";

export function GenericLoading() {
	return (
		<div className="flex flex-col items-center justify-center min-h-[50vh] w-full p-8 text-center animate-fade-in">
			{/* Animated Spinner with pulse backdrop */}
			<div className="relative flex items-center justify-center mb-4">
				<div className="absolute w-14 h-14 bg-emerald-50 rounded-full animate-ping opacity-60" />
				<div className="w-12 h-12 rounded-full border-3 border-emerald-100 border-t-emerald-600 animate-spin" />
				<DynamicIcon
					name="leaf"
					className="absolute stroke-emerald-600"
					size={20}
				/>
			</div>

			{/* Label */}
			<p className="font-heading font-bold text-gray-800 text-sm tracking-tight mb-1">
				Loading Fresh Experience...
			</p>
			<p className="text-gray-400 text-xs font-medium">
				Harvesting the best quality produce for you
			</p>
		</div>
	);
}
