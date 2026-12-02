type Unsubscribe = (() => void) | undefined;

export function debounce<
	T extends (...args: any[]) => Promise<Unsubscribe> | Unsubscribe,
>(callback: T, delay = 500) {
	let timer: ReturnType<typeof setTimeout>;
	let unsubscribe: Unsubscribe | undefined;

	const debounced = (...args: Parameters<T>) => {
		clearTimeout(timer);

		unsubscribe?.();
		unsubscribe = undefined;

		timer = setTimeout(async () => {
			unsubscribe = (await callback(...args)) ?? undefined;
		}, delay);
		return () => {
			clearTimeout(timer);
			unsubscribe?.();
			unsubscribe = undefined;
		};
	};

	return debounced;
}
