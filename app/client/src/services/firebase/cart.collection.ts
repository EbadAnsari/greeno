import { SubCollections } from "@shared/types";
import { FirestoreWrapper } from "./firestore.utils";

export const cartCollection = new FirestoreWrapper(SubCollections.Cart, [""]);
