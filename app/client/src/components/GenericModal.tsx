import { GenericModalType, useModal } from "@modal";

export function GenericModal({ title, content }: GenericModalType) {
	const { close } = useModal();
	return (
		<div className="relative bg-white shadow-2xl p-6 sm:p-8 border border-gray-100 rounded-[2.5rem] w-full max-w-md animate-scale-up">
			<div className="flex justify-between items-center mb-5">
				<h3 className="font-heading font-extrabold text-gray-900 text-xl">
					{title}
				</h3>
				<button
					onClick={() => {
						close();
					}}
					className="flex justify-center items-center bg-gray-100 hover:bg-gray-200 rounded-full w-9 h-9 text-gray-500 transition-colors"
				>
					<span className="text-[20px] material-symbols-outlined">
						close
					</span>
				</button>
			</div>

			<div className="mb-6 max-h-72 overflow-y-auto font-medium text-gray-600 text-sm leading-relaxed whitespace-pre-line">
				{content}
			</div>

			<button
				onClick={() => {
					close();
				}}
				className="bg-[#2e7d32] py-3.5 rounded-full w-full font-bold text-white text-sm card-interaction"
			>
				Got It
			</button>
		</div>
	);
}
