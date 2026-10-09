import { where, orderBy } from "firebase/firestore";
import { firestoreBase } from "./firestoreBase";

export interface ProductReview {
  id?: string;
  productId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

/**
 * Product Reviews Firestore Service Layer
 */
export const reviewService = {
  /**
   * Fetch reviews for a product from Firestore `reviews` collection
   */
  async getProductReviews(productId: string): Promise<ProductReview[]> {
    return await firestoreBase.queryDocuments<ProductReview>(
      "reviews",
      where("productId", "==", productId),
      orderBy("createdAt", "desc")
    );
  },

  /**
   * Add a review to Firestore `reviews` collection
   */
  async addReview(review: ProductReview): Promise<void> {
    const reviewId = review.id || `rev-${Date.now()}`;
    await firestoreBase.createDocument<ProductReview>("reviews", reviewId, {
      ...review,
      createdAt: review.createdAt || new Date().toISOString(),
    });
  },
};
