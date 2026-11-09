import { Package } from "lucide-react";

interface ThumbnailProps {
	title: string;
	description: string;
	imageUrl: string;
}

export default function Thumbnail({
	title,
	description,
	imageUrl,
}: ThumbnailProps) {
	return (
		<div className="flex items-center gap-3">
			<div className="bg-slate-100 rounded-xl ring-1 ring-slate-200/50 w-12 h-12 overflow-hidden shrink-0">
				{imageUrl ? (
					<img
						src={imageUrl}
						alt={title}
						className="w-full h-full object-cover"
					/>
				) : (
					<div className="flex justify-center items-center w-full h-full text-slate-400">
						<Package className="w-5 h-5" />
					</div>
				)}
			</div>
			<div className="min-w-0">
				<div className="max-w-50 sm:max-w-70 font-bold text-slate-900 truncate">
					{title}
				</div>
				<div className="max-w-45 text-slate-500 text-xs truncate">
					{description}
				</div>
			</div>
		</div>
	);
}
