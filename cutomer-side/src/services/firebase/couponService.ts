import { doc, getDoc } from "firebase/firestore";
import { firestore, isFirebaseConfigured } from "./config";

export interface FirestoreCoupon {
  code: string;
  discountPercent: number;
  maxDiscount?: number;
  minSubtotal?: number;
  isActive: boolean;
}

/**
 * Coupon Firestore Validation Service Layer
 */
export const couponService = {
  /**
   * Validate coupon code against Firestore `coupons` collection
   */
  async validateCoupon(
    code: string
  ): Promise<{ isValid: boolean; discountPercent: number; message?: string }> {
    const cleanCode = code.trim().toUpperCase();

    // Fallback validation when Firebase is not yet configured
    if (!isFirebaseConfigured() || !firestore) {
      if (cleanCode === "UPGRADE20" || cleanCode === "MANGO20") {
        return { isValid: true, discountPercent: 20 };
      }
      if (cleanCode === "HEALTH10") {
        return { isValid: true, discountPercent: 10 };
      }
      return { isValid: false, discountPercent: 0, message: "Invalid coupon code" };
    }

    try {
      const couponRef = doc(firestore, "coupons", cleanCode);
      const snapshot = await getDoc(couponRef);
      if (snapshot.exists()) {
        const data = snapshot.data() as FirestoreCoupon;
        if (data.isActive) {
          return { isValid: true, discountPercent: data.discountPercent };
        }
        return { isValid: false, discountPercent: 0, message: "Coupon expired" };
      }
      return { isValid: false, discountPercent: 0, message: "Invalid coupon code" };
    } catch (error) {
      console.warn("Firestore validateCoupon error:", error);
      return { isValid: false, discountPercent: 0, message: "Coupon check error" };
    }
  },
};
