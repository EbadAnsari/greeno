import { ProductsType } from "@shared/types";

/**
 *
 * @param life Life object from ProductType
 * @returns Formated string based on the life.
 */
export function lifeToString(life: ProductsType.Life) {
	const { unit } = life;

	if ("count" in life)
		return `${life.count} ${unit}${life.count > 1 ? "s" : ""}`;

	const diff = Math.abs(life.max - life.min);
	return `${life.min}-${life.max} ${unit}${diff > 1 ? "s" : ""}`;
}
