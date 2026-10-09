import { firestoreBase } from "./firestoreBase";
import { Category } from "../../types";

/**
 * Category Firestore Service Layer
 */
export const categoryService = {
  /**
   * List all categories from Firestore `categories` collection
   */
  async getCategories(): Promise<Category[]> {
    return await firestoreBase.listDocuments<Category>("categories");
  },

  /**
   * Fetch single category by ID
   */
  async getCategoryById(categoryId: string): Promise<Category | null> {
    return await firestoreBase.getDocument<Category>("categories", categoryId);
  },
};
