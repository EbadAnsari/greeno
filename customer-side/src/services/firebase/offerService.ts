import { firestoreBase } from "./firestoreBase";

export interface Offer {
  id: string;
  title: string;
  code: string;
  discountPercent: number;
  bannerImage?: string;
  expiryDate?: string;
  isActive: boolean;
}

/**
 * Offers & Banner Promotions Firestore Service Layer
 */
export const offerService = {
  /**
   * List active promotional offers from Firestore `offers` collection
   */
  async getOffers(): Promise<Offer[]> {
    return await firestoreBase.listDocuments<Offer>("offers");
  },

  /**
   * Fetch single offer by ID
   */
  async getOfferById(offerId: string): Promise<Offer | null> {
    return await firestoreBase.getDocument<Offer>("offers", offerId);
  },
};
