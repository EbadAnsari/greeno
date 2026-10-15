import { useRef } from "react";

export default function MediaQuery() {
	const element = useRef<HTMLDivElement>(null);

	window.addEventListener("mousemove", (event) => {
		if (!element.current) return;

		(element.current.firstChild as HTMLParagraphElement).innerText =
			"CLK X : " + event.clientX;

		(element.current.lastChild as HTMLParagraphElement).innerText =
			"CLK Y : " + event.clientY;
	});

	if (import.meta.env.DEV)
		return (
			<div className="top-0 left-0 z-9999 fixed p-1.5 text-white select-none test">
				<div
					data-xsm="xsm"
					data-xm="xm"
					data-sm="sm"
					data-md="md"
					data-lg="lg"
					data-xl="xl"
					data-2xl="2xl"
					className="bg-slate-900 bg-opacity-10 font-bold text-2xl xs:before:content-[attr(data-xm)] sm:before:content-[attr(data-sm)] md:before:content-[attr(data-md)] lg:before:content-[attr(data-lg)] 2xl:before:content-[attr(data-2xl)] xl:before:content-[attr(data-xl)] before:content-[attr(data-xsm)]"
				></div>
				<div
					ref={element}
					className="flex flex-col w-full font-bold text-lg"
				>
					<p className="x">CLK X</p>
					<p className="y">CLK Y</p>
				</div>
			</div>
		);

	return null;
}
