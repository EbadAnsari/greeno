// zod-extensions.ts
import * as z from "zod";
import { nonempty } from "./extensions/object.nonempty";
import { nonnullable } from "./extensions/object.nonnullable";



// 1. Attach to runtime prototype
z.ZodObject.prototype.nonempty = nonempty;
z.ZodObject.prototype.nonnullable = nonnullable;

// 2. Augment both "zod" and "zod/v4" without re-declaring generic parameters
declare module "zod" {
	interface ZodObject {
		nonempty: typeof nonempty;
		nonnullable: typeof nonnullable;
	}
}
