// ../../package/shared/src/types/collections/collection.utils.ts
var CollectionIDs = {
  ["products" /* Product */]: "pid",
  ["profiles" /* Profile */]: "uid",
  ["orders" /* Order */]: "oid",
  ["deliveryAssignments" /* DeliveryAssignment */]: "aid",
  ["profiles:cart" /* Cart */]: "pid",
  ["profiles:address" /* Address */]: "aid",
  ["profiles:wishlist" /* Wishlist */]: "pid"
};

// ../../package/shared/src/utils/firestore.utils.ts
function removeUndefined(data) {
  if (data === null || typeof data !== "object" || Array.isArray(data)) {
    return data;
  }
  return Object.fromEntries(
    Object.entries(data).filter(([, value]) => value !== void 0).map(([key, value]) => [
      key,
      value !== null && typeof value === "object" && value.constructor === Object ? removeUndefined(value) : value
    ])
  );
}

// ../../package/shared/src/utils/prepareForFirestore.ts
function profiles(profile) {
  return profile;
}
function orders(order) {
  return order;
}
function products(product) {
  return product;
}
function cart(cart2) {
  const { product, ...restCartItem } = cart2;
  return restCartItem;
}
function address(address2) {
  return address2;
}
function wishlist(wishlist2) {
  const { product, ...restWishlistItem } = wishlist2;
  return restWishlistItem;
}
function deliveryAssignments(assignment) {
  return assignment;
}
var prepareForFirestore = {
  profiles,
  products,
  orders,
  "profiles:address": address,
  "profiles:cart": cart,
  "profiles:wishlist": wishlist,
  deliveryAssignments
};

// ../../package/shared/src/convertor.ts
var Convertor;
((Convertor2) => {
  function toFirestoreDocument(collection, schema) {
    const { [CollectionIDs[collection]]: _, ...data } = prepareForFirestore[collection](schema);
    return removeUndefined(data);
  }
  function fromFirestoreDocument(collection, snapshot, options) {
    return {
      ...snapshot.data(options),
      [CollectionIDs[collection]]: snapshot.id
    };
  }
  function clientConverter(collection) {
    function toFirestore(schema) {
      return toFirestoreDocument(collection, schema);
    }
    function fromFirestore(snapshot, options) {
      return fromFirestoreDocument(collection, snapshot, options);
    }
    return {
      toFirestore,
      fromFirestore
    };
  }
  Convertor2.clientConverter = clientConverter;
  function serverConverter(collection) {
    function toFirestore(schema) {
      return toFirestoreDocument(collection, schema);
    }
    function fromFirestore(snapshot) {
      return fromFirestoreDocument(collection, snapshot);
    }
    return {
      toFirestore,
      fromFirestore
    };
  }
  Convertor2.serverConverter = serverConverter;
})(Convertor || (Convertor = {}));

// ../../package/shared/src/types/collections/delivery/DeliveryBoyProfile.type.ts
var DeliveryBoyType;
((DeliveryBoyType2) => {
  let Status;
  ((Status2) => {
    Status2["Online"] = "online";
    Status2["Offline"] = "offline";
    Status2["OnDelivery"] = "on-delivery";
    Status2["Busy"] = "busy";
  })(Status = DeliveryBoyType2.Status || (DeliveryBoyType2.Status = {}));
  let VehicleType;
  ((VehicleType2) => {
    VehicleType2["Bike"] = "bike";
    VehicleType2["Scooter"] = "scooter";
    VehicleType2["ElectricBike"] = "electric-bike";
    VehicleType2["Van"] = "van";
  })(VehicleType = DeliveryBoyType2.VehicleType || (DeliveryBoyType2.VehicleType = {}));
})(DeliveryBoyType || (DeliveryBoyType = {}));

// ../../package/shared/src/types/collections/client/Order.type.ts
var OrderType;
((OrderType2) => {
  let Status;
  ((Status2) => {
    Status2["PLACED"] = "PLACED";
    Status2["PREPARING"] = "PREPARING";
    Status2["SHIPPED"] = "SHIPPED";
    Status2["OUT_FOR_DELIVERY"] = "OUT_FOR_DELIVERY";
    Status2["DELIVERED"] = "DELIVERED";
    Status2["CANCELLED"] = "CANCELLED";
  })(Status = OrderType2.Status || (OrderType2.Status = {}));
  let PaymentMethod;
  ((PaymentMethod2) => {
    PaymentMethod2["UPI"] = "UPI";
    PaymentMethod2["Card"] = "Card";
    PaymentMethod2["COD"] = "COD";
  })(PaymentMethod = OrderType2.PaymentMethod || (OrderType2.PaymentMethod = {}));
})(OrderType || (OrderType = {}));

// ../../package/shared/src/types/collections/delivery/DeliveryAssignment.type.ts
var AssignmentType;
((AssignmentType2) => {
  let Status;
  ((Status2) => {
    Status2["Assigned"] = "assigned";
    Status2["Unassigned"] = "unassigned";
    Status2["Accepted"] = "accepted";
    Status2["Rejected"] = "rejected";
    Status2["PickedUp"] = "picked-up";
    Status2["OutForDelivery"] = "out-for-delivery";
    Status2["Delivered"] = "delivered";
    Status2["Failed"] = "failed";
  })(Status = AssignmentType2.Status || (AssignmentType2.Status = {}));
})(AssignmentType || (AssignmentType = {}));

// ../../package/shared/src/types/collections/Profile.type.ts
var Profile;
((Profile2) => {
  let Role;
  ((Role2) => {
    Role2["DeliveryBoy"] = "delivery-boy";
    Role2["User"] = "user";
    Role2["Admin"] = "admin";
  })(Role = Profile2.Role || (Profile2.Role = {}));
})(Profile || (Profile = {}));

// src/utils/config.ts
import { initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";
initializeApp();
var db = getFirestore();
var auth = getAuth();
var MAKE_ADMIN_SECRET = {
  value: () => "A1B2C3D4E5F6G7H8"
};
var serverConfig = {
  region: "asia-south1",
  cors: ["http://localhost:5173"]
  // secrets: [MAKE_ADMIN_SECRET],
};

// src/utils/error/error.utils.ts
import { HttpsError } from "firebase-functions/https";
var ServerError = class {
  static notFound(msg) {
    return new HttpsError("not-found", msg);
  }
  static alreadyExists(msg) {
    return new HttpsError("already-exists", msg);
  }
  static internal(msg) {
    return new HttpsError("internal", msg);
  }
  static invalidArgument(msg) {
    return new HttpsError("invalid-argument", msg);
  }
  static failedPrecondition(msg) {
    return new HttpsError("failed-precondition", msg);
  }
  static failedAuthentication(msg) {
    return new HttpsError("unauthenticated", msg);
  }
  static permissionDenied(msg) {
    return new HttpsError("permission-denied", msg);
  }
};
function documentFound(doc, text) {
  if (doc === void 0 || doc === null)
    throw ServerError.notFound(`${text} not found`);
}
function userAuthenticated(user) {
  if (user === void 0)
    throw ServerError.failedAuthentication(
      "You must be logged in to place an order."
    );
}

// src/utils/firestore.utils.ts
var CollectionFactory = class {
  collectionName;
  collectionRef;
  constructor(collection) {
    this.collectionName = collection;
    this.collectionRef = db.collection(collection).withConverter(Convertor.serverConverter(collection));
  }
  subCollection(...ids) {
    return db.collection(
      ids.reduce(
        (prev, curr) => prev.replace(":", "/" + curr + "/"),
        this.collectionName
      )
    ).withConverter(Convertor.serverConverter(this.collectionName));
  }
  async deleteCollection(collectionRef, batchSize = 10) {
    const snapshot = await collectionRef.limit(batchSize).get();
    if (snapshot.size === 0) return;
    const batch = db.batch();
    snapshot.docs.forEach((doc) => {
      batch.delete(doc.ref);
    });
    await batch.commit();
    process.nextTick(() => {
      this.deleteCollection(collectionRef, batchSize);
    });
  }
  doc(id) {
    if (id) return this.collectionRef.doc(id);
    return this.collectionRef.doc();
  }
  get(id) {
    return this.doc(id).get();
  }
  async add(data) {
    const docRef = this.doc();
    await docRef.set(data);
    return docRef;
  }
  set(id, data) {
    return this.doc(id).set(data);
  }
  update(id, data) {
    return this.doc(id).update({ ...data });
  }
  where(fieldPath, opStr, value) {
    return this.collectionRef.where(fieldPath, opStr, value);
  }
  getAll(...ref) {
    return db.getAll(...ref);
  }
};
var productCollection = new CollectionFactory("products" /* Product */);
var orderCollection = new CollectionFactory("orders" /* Order */);
var cartCollection = new CollectionFactory("profiles:cart" /* Cart */);
var profileCollection = new CollectionFactory("profiles" /* Profile */);

// src/utils/math.utils.ts
var discountCalculator = (discountPercentage, discountOn) => discountPercentage / 100 * discountOn;

// src/utils/sanitize/order.sanitize.ts
import { FieldValue } from "firebase-admin/firestore";
async function sanitizeOrder(order, uid) {
  if (!order || typeof order !== "object")
    throw ServerError.invalidArgument("Order payload is missing.");
  if (order.uid && order.uid !== uid)
    throw ServerError.permissionDenied(
      "Cannot place an order for another user."
    );
  if (!Array.isArray(order.items) || order.items.length === 0)
    throw ServerError.invalidArgument(
      "Order must contain at least one item."
    );
  const { delivery } = order;
  if (!delivery || !delivery.address || !delivery.deliverySlot)
    throw ServerError.invalidArgument(
      "Incomplete delivery details: address and delivery slot are required."
    );
  const { address: address2 } = order.delivery;
  if (!address2.aid || !address2.details?.fullName || !address2.details?.mobileNumber || !address2.location?.houseBuilding || !address2.location?.streetArea || !address2.location?.city || !address2.location?.pincode)
    throw ServerError.invalidArgument(
      "Invalid or incomplete delivery address."
    );
  const { price } = order;
  if (!price || !Object.values(OrderType.PaymentMethod).includes(price.paymentMethod))
    throw ServerError.invalidArgument("Valid payment method is required.");
  const productRefs = order.items.map(
    ({ pid }) => productCollection.doc(pid)
  );
  const productSnapshots = await productCollection.getAll(...productRefs);
  if (productSnapshots.length === 0)
    throw ServerError.invalidArgument("Order contains invalid items.");
  const productMap = /* @__PURE__ */ new Map();
  productSnapshots.forEach((snap) => {
    if (!snap.exists)
      throw ServerError.notFound(
        `Product with ID ${snap.id} was not found.`
      );
    const productData = snap.data();
    if (!productData) {
      throw ServerError.notFound(
        `Product details missing for product ID ${snap.id}.`
      );
    }
    productMap.set(snap.id, productData);
  });
  let computedSubTotal = 0;
  const sanitizedItems = order.items.map((item, index) => {
    if (!item.pid || typeof item.quantity !== "number" || item.quantity <= 0)
      throw ServerError.invalidArgument(
        `Invalid item quantity at item #${index + 1}.`
      );
    const dbProduct = productMap.get(item.pid);
    if (!dbProduct)
      throw ServerError.notFound(
        `Product not found for item ${item.pid}.`
      );
    if (dbProduct.availability && dbProduct.availability.inStock === false)
      throw ServerError.failedPrecondition(
        `Product "${dbProduct.name}" is currently out of stock.`
      );
    computedSubTotal += dbProduct.pricing.price * item.quantity;
    return {
      pid: item.pid,
      product: dbProduct,
      quantity: item.quantity
    };
  });
  const deliveryFee = typeof price.deliveryFee === "number" && price.deliveryFee >= 0 ? price.deliveryFee : 0;
  const discount = typeof price.discount === "number" && price.discount >= 0 ? discountCalculator(price.discount, computedSubTotal) : 0;
  const expectedTotal = Math.max(
    0,
    computedSubTotal - discount + deliveryFee
  );
  if (price.couponCode)
    throw ServerError.invalidArgument("Coupon is not given to anyone.");
  if (Math.abs(price.subTotal - computedSubTotal) > 0.05 || Math.abs(price.totalAmount - expectedTotal) > 0.05)
    throw ServerError.invalidArgument(
      `Pricing mismatch: calculated subtotal  total \u20B9${expectedTotal}; received total \u20B9${price.totalAmount}.`
    );
  return {
    oid: "",
    delivery,
    items: sanitizedItems,
    price,
    status: OrderType.Status.PLACED,
    uid,
    createdAt: FieldValue.serverTimestamp()
  };
}

// src/utils/sanitize/orderUpdate.sanitize.ts
function sanitizeOrderUpdate(payload) {
  if (!payload || typeof payload !== "object")
    throw ServerError.invalidArgument(
      "Order update payload must be an object."
    );
  const sanitized = {};
  if (payload.status !== void 0) {
    if (!Object.values(OrderType.Status).includes(payload.status))
      throw ServerError.invalidArgument("Invalid order status.");
    sanitized.status = payload.status;
  }
  if (payload.delivery !== void 0) {
    if (typeof payload.delivery !== "object" || !payload.delivery)
      throw ServerError.invalidArgument("Invalid delivery details.");
    sanitized.delivery = {
      ...payload.delivery,
      deliverySlot: String(payload.delivery.deliverySlot || "").trim(),
      estimatedDelivery: String(
        payload.delivery.estimatedDelivery || ""
      ).trim()
    };
  }
  if (payload.price !== void 0) {
    if (typeof payload.price !== "object" || !payload.price)
      throw ServerError.invalidArgument("Invalid price details.");
    sanitized.price = {
      ...payload.price,
      totalAmount: Number(payload.price.totalAmount || 0),
      discount: Number(payload.price.discount || 0),
      deliveryFee: Number(payload.price.deliveryFee || 0)
    };
  }
  if (payload.items !== void 0) {
    if (!Array.isArray(payload.items))
      throw ServerError.invalidArgument("Items must be an array.");
    sanitized.items = payload.items.map((item) => ({
      pid: String(item.pid),
      product: item.product,
      quantity: Number(item.quantity || 1)
    }));
  }
  return sanitized;
}

// src/utils/sanitize/product.sanitize.ts
var VALID_CATEGORY_TYPES = [
  "vegetable",
  "fruit",
  "ready",
  "premium",
  "bouquet",
  "immunity"
];
function sanitizeProduct(payload, isUpdate = false) {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    throw ServerError.invalidArgument("Product payload must be an object.");
  }
  const sanitized = {};
  if (!isUpdate || payload.name !== void 0) {
    if (typeof payload.name !== "string" || !payload.name.trim()) {
      throw ServerError.invalidArgument("Product 'name' is required.");
    }
    sanitized.name = payload.name.trim();
  }
  if (!isUpdate || payload.description !== void 0) {
    if (typeof payload.description !== "string" || !payload.description.trim()) {
      throw ServerError.invalidArgument(
        "Product 'description' is required."
      );
    }
    sanitized.description = payload.description.trim();
  }
  if (payload.tag !== void 0) {
    if (typeof payload.tag !== "string") {
      throw ServerError.invalidArgument(
        "Product 'tag' must be a string."
      );
    }
    sanitized.tag = payload.tag.trim();
  }
  if (!isUpdate || payload.pricing !== void 0) {
    if (!payload.pricing || typeof payload.pricing !== "object") {
      throw ServerError.invalidArgument(
        "Product 'pricing' object is required."
      );
    }
    const price = Number(payload.pricing.price);
    if (typeof payload.pricing.price !== "number" || isNaN(price) || price <= 0)
      throw ServerError.invalidArgument(
        "Product 'pricing.price' must be a positive number."
      );
    const unit = payload.pricing.unit;
    if (typeof payload.pricing.unit !== "string" || !unit.trim())
      throw ServerError.invalidArgument(
        "Product 'pricing.unit' string is required."
      );
    let originalPrice = payload.pricing.originalPrice;
    if (originalPrice !== void 0 && originalPrice !== null) {
      const parsedOriginalPrice = Number(payload.pricing.originalPrice);
      if (isNaN(parsedOriginalPrice) || parsedOriginalPrice < 0)
        throw ServerError.invalidArgument(
          "Product 'pricing.originalPrice' must be a valid non-negative number."
        );
      originalPrice = parsedOriginalPrice;
    }
    sanitized.pricing = {
      price,
      unit,
      originalPrice
    };
  }
  if (!isUpdate || payload.media !== void 0) {
    if (!payload.media || typeof payload.media !== "object") {
      throw ServerError.invalidArgument(
        "Product 'media' object is required."
      );
    }
    if (typeof payload.media.image !== "string" || !payload.media.image.trim()) {
      throw ServerError.invalidArgument(
        "Product 'media.image' URL string is required."
      );
    }
    let images = void 0;
    if (payload.media.images !== void 0) {
      if (!Array.isArray(payload.media.images)) {
        throw ServerError.invalidArgument(
          "Product 'media.images' must be an array of strings."
        );
      }
      images = payload.media.images.filter((img) => typeof img === "string" && img.trim()).map((img) => img.trim());
    }
    sanitized.media = {
      image: payload.media.image.trim(),
      ...images ? { images } : {}
    };
  }
  if (!isUpdate || payload.freshness !== void 0) {
    if (!payload.freshness || typeof payload.freshness !== "object")
      throw ServerError.invalidArgument(
        "Product 'freshness' object is required."
      );
    const score = Number(payload.freshness.score);
    if (payload.freshness.score !== void 0 && (typeof payload.freshness.score !== "number" || isNaN(score) || score < 0 || score > 100))
      throw ServerError.invalidArgument(
        "Product 'freshness.score' must be a number between 0 and 100."
      );
    if (!payload.freshness.shelfLife || typeof payload.freshness.shelfLife !== "object")
      throw ServerError.invalidArgument(
        "Product 'freshness.shelfLife' object is required."
      );
    const unit = payload.freshness.shelfLife.unit;
    if (unit !== "day" && unit !== "month")
      throw ServerError.invalidArgument(
        "Product 'freshness.shelfLife.unit' must be either 'day' or 'month'."
      );
    let shelfLife;
    if ("count" in payload.freshness.shelfLife) {
      const count = Number(payload.freshness.shelfLife.count);
      if (isNaN(count) || count < 1)
        throw ServerError.invalidArgument(
          "Product 'freshness.shelfLife.count' must be at least 1."
        );
      shelfLife = { unit, count };
    } else {
      const min = Number(payload.freshness.shelfLife.min);
      const max = Number(payload.freshness.shelfLife.max);
      if (isNaN(min) || isNaN(max) || min < 1 || max < min)
        throw ServerError.invalidArgument(
          "Product 'freshness.shelfLife' min and max must be valid numbers (min >= 1, max >= min)."
        );
      shelfLife = { unit, min, max };
    }
    sanitized.freshness = {
      score: isNaN(score) ? 95 : score,
      shelfLife
    };
  }
  if (!isUpdate || payload.category !== void 0) {
    if (!payload.category || typeof payload.category !== "object")
      throw ServerError.invalidArgument(
        "Product 'category' object is required."
      );
    if (typeof payload.category.name !== "string" || !payload.category.name.trim())
      throw ServerError.invalidArgument(
        "Valid category 'name' is required."
      );
    if (payload.category.type !== void 0 && !VALID_CATEGORY_TYPES.includes(payload.category.type))
      throw ServerError.invalidArgument(
        `Category 'type' must be one of: ${VALID_CATEGORY_TYPES.join(", ")}.`
      );
    let healthTags = void 0;
    if (payload.category.healthTags !== void 0) {
      if (!Array.isArray(payload.category.healthTags))
        throw ServerError.invalidArgument(
          "Category 'healthTags' must be an array of strings."
        );
      healthTags = payload.category.healthTags.filter((tag) => typeof tag === "string" && tag.trim()).map((tag) => tag.trim());
    }
    sanitized.category = {
      name: payload.category.name.trim(),
      ...payload.category.type ? { type: payload.category.type } : {},
      ...healthTags ? { healthTags } : {}
    };
  }
  if (!isUpdate || payload.availability !== void 0) {
    if (payload.availability !== void 0) {
      if (!payload.availability || typeof payload.availability !== "object" || Array.isArray(payload.availability))
        throw ServerError.invalidArgument(
          "Product 'availability' must be an object."
        );
      sanitized.availability = {
        inStock: payload.availability.inStock !== void 0 ? Boolean(payload.availability.inStock) : true,
        popular: Boolean(payload.availability.popular),
        recommended: Boolean(payload.availability.recommended),
        isDeactivated: Boolean(payload.availability.isDeactivated)
      };
    } else if (!isUpdate)
      sanitized.availability = {
        inStock: true,
        popular: false,
        recommended: false,
        isDeactivated: false
      };
  }
  if (payload.nutrition !== void 0) {
    if (!payload.nutrition || typeof payload.nutrition !== "object" || Array.isArray(payload.nutrition))
      throw ServerError.invalidArgument(
        "Product 'nutrition' must be an object."
      );
    let highlights = void 0;
    if (payload.nutrition.highlights !== void 0) {
      if (!Array.isArray(payload.nutrition.highlights))
        throw ServerError.invalidArgument(
          "Nutrition 'highlights' must be an array of strings."
        );
      highlights = payload.nutrition.highlights.filter((h) => typeof h === "string" && h.trim()).map((h) => h.trim());
    }
    let storageInstructions = void 0;
    if (payload.nutrition.storageInstructions !== void 0) {
      if (typeof payload.nutrition.storageInstructions !== "string")
        throw ServerError.invalidArgument(
          "Nutrition 'storageInstructions' must be a string."
        );
      storageInstructions = payload.nutrition.storageInstructions.trim();
    }
    sanitized.nutrition = {
      ...highlights ? { highlights } : {},
      ...storageInstructions !== void 0 ? { storageInstructions } : {}
    };
  }
  if (payload.source !== void 0) {
    if (!payload.source || typeof payload.source !== "object" || Array.isArray(payload.source))
      throw ServerError.invalidArgument(
        "Product 'source' must be an object."
      );
    let farm = void 0;
    if (payload.source.farm !== void 0) {
      if (typeof payload.source.farm !== "string")
        throw ServerError.invalidArgument(
          "Product source 'farm' must be a string."
        );
      farm = payload.source.farm.trim();
    }
    sanitized.source = {
      ...farm ? { farm } : {}
    };
  }
  return sanitized;
}

// src/utils/sanitize/profile.sanitize.ts
function sanitizeProfile(payload) {
  if (!payload || typeof payload !== "object")
    throw ServerError.invalidArgument("Profile payload must be an object.");
  else if (payload.role !== Profile.Role.Admin)
    throw ServerError.permissionDenied("Profile payload admin user.");
  if (payload["details.fullName"] !== void 0) {
    if (typeof payload["details.fullName"] !== "string" || !payload["details.fullName"].trim())
      throw ServerError.invalidArgument("Full name cannot be empty.");
    payload["details.fullName"] = payload["details.fullName"].trim();
  }
  if (payload["details.email"] !== void 0)
    payload["details.email"] = String(payload["details.email"]).trim();
  if (payload["details.mobileNumber"] !== void 0)
    payload["details.mobileNumber"] = String(
      payload["details.mobileNumber"]
    ).trim();
  return {
    createdAt: payload.createdAt,
    role: Profile.Role.Admin,
    uid: payload.uid,
    details: payload.details
  };
}

// src/utils/sanitize/userBlock.sanitize.ts
function sanitizeUserBlock(payload) {
  if (!payload || typeof payload !== "object")
    throw ServerError.invalidArgument(
      "User action payload must be an object."
    );
  const data = payload;
  if (typeof data.uid !== "string" || !data.uid.trim())
    throw ServerError.invalidArgument("User ID (uid) is required.");
  if (typeof data.isBlocked !== "boolean")
    throw ServerError.invalidArgument(
      "isBlocked boolean flag is required."
    );
  return {
    uid: data.uid.trim(),
    isBlocked: data.isBlocked
  };
}

// src/utils/sanitize/userRole.sanitize.ts
async function sanitizeUserRole(payload) {
  const { secret, targetUid, roleToSet: updateRole } = payload;
  if (!secret || typeof secret !== "string")
    throw ServerError.invalidArgument("Secret key is required.");
  if (!Object.values(Profile.Role).includes(updateRole))
    throw ServerError.invalidArgument("Invalid user type provided.");
  const trimmedSecret = secret.trim();
  const isValidKeyFormat = /^[A-Za-z0-9]{16}$/.test(trimmedSecret);
  if (!isValidKeyFormat)
    throw ServerError.invalidArgument(
      "Admin key must be exactly 16 alphanumeric characters."
    );
  if (trimmedSecret !== MAKE_ADMIN_SECRET.value())
    throw ServerError.permissionDenied("Invalid admin invitation key.");
  const targetUidDocument = await profileCollection.get(targetUid);
  const profile = targetUidDocument.data();
  if (!profile)
    throw ServerError.notFound(
      `Profile for user ${targetUid} does not exist. Please set up a profile first.`
    );
  if (updateRole !== Profile.Role.DeliveryBoy) return { ...payload, profile };
  const { vehicleDetails } = payload;
  if (typeof vehicleDetails.drivingLicenseNumber !== "string")
    throw ServerError.invalidArgument("Invalid driving license number.");
  else if (typeof vehicleDetails.vehicleNumber !== "string")
    throw ServerError.invalidArgument("Invalid vehicle number.");
  else if (!Object.values(DeliveryBoyType.VehicleType).includes(
    vehicleDetails.vehicleType
  ))
    throw ServerError.invalidArgument("Invalid vehicle type.");
  return { ...payload, profile };
}

// src/utils/sanitize/index.sanitize.ts
var Sanitize;
((Sanitize2) => {
  Sanitize2.Order = sanitizeOrder;
  Sanitize2.OrderUpdate = sanitizeOrderUpdate;
  Sanitize2.Product = sanitizeProduct;
  Sanitize2.UserBlock = sanitizeUserBlock;
  Sanitize2.Profile = sanitizeProfile;
  Sanitize2.UserRole = sanitizeUserRole;
})(Sanitize || (Sanitize = {}));

// src/utils/verifyAdmin.utils.ts
import { getAuth as getAuth2 } from "firebase-admin/auth";
async function verifyAdmin(auth2) {
  userAuthenticated(auth2);
  const user = await getAuth2().getUser(auth2.uid);
  if (!user.customClaims?.admin) {
    const adminProfile = (await profileCollection.get(auth2.uid)).data();
    documentFound(adminProfile, "User profile");
    if (adminProfile.role !== Profile.Role.Admin)
      throw ServerError.permissionDenied("Admin only");
  }
}

// src/admin/changeUserRole.cloud.ts
import { FieldValue as FieldValue2 } from "firebase-admin/firestore";
import { onCall } from "firebase-functions/https";
function createClientUser(profile) {
  return {
    uid: profile.uid,
    role: Profile.Role.User,
    details: profile.details,
    createdAt: FieldValue2.serverTimestamp()
  };
}
function createAdminUser(profile) {
  return {
    uid: profile.uid,
    role: Profile.Role.Admin,
    details: profile.details,
    createdAt: FieldValue2.serverTimestamp()
  };
}
function createdeliveryBoyUser(profile) {
  return {
    uid: profile.uid,
    role: Profile.Role.DeliveryBoy,
    details: profile.details,
    isActive: false,
    metrics: {
      completedToday: 0,
      rating: 0,
      totalDeliveries: 0
    },
    status: DeliveryBoyType.Status.Offline,
    vehicleDetails: profile.vehicleDetails,
    createdAt: FieldValue2.serverTimestamp()
  };
}
var changeUserRole = onCall(serverConfig, async (request) => {
  await verifyAdmin(request.auth);
  const { targetUid, ...user } = await Sanitize.UserRole(request.data);
  if (request.auth?.uid === targetUid && user.roleToSet !== Profile.Role.Admin)
    throw ServerError.permissionDenied(
      "You can't revoke admin to your self"
    );
  if (user.roleToSet === Profile.Role.User)
    profileCollection.set(user.profile.uid, createClientUser(user.profile));
  else if (user.roleToSet === Profile.Role.Admin)
    profileCollection.set(user.profile.uid, createAdminUser(user.profile));
  else if (user.roleToSet === Profile.Role.DeliveryBoy)
    profileCollection.set(
      user.profile.uid,
      createdeliveryBoyUser({
        ...user.profile,
        vehicleDetails: user.vehicleDetails
      })
    );
  await auth.setCustomUserClaims(targetUid, {
    admin: true,
    role: user.roleToSet
  });
  return {
    success: true,
    targetUid,
    role: user.roleToSet
  };
});

// src/admin/manageUser.cloud.ts
import { onCall as onCall2 } from "firebase-functions/https";
var toggleUserBlock = onCall2(serverConfig, async (request) => {
  await verifyAdmin(request.auth);
  const { uid, isBlocked } = Sanitize.UserBlock(request.data);
  const existingDoc = await profileCollection.get(uid);
  if (!existingDoc.exists)
    throw ServerError.notFound(`User with UID ${uid} does not exist.`);
  await profileCollection.update(uid, {
    "details.isBlocked": isBlocked
  });
  return {
    success: true,
    uid,
    isBlocked
  };
});

// src/admin/manageOrder.cloud.ts
import { onCall as onCall3 } from "firebase-functions/https";
var updateOrderStatus = onCall3(serverConfig, async (request) => {
  await verifyAdmin(request.auth);
  const { oid, status } = request.data || {};
  if (!oid) throw ServerError.invalidArgument("Order ID (oid) is required.");
  const existingDoc = await orderCollection.get(oid);
  if (!existingDoc.exists)
    throw ServerError.notFound(`Order with ID ${oid} does not exist.`);
  const sanitized = Sanitize.OrderUpdate({ status });
  await orderCollection.update(oid, sanitized);
  return {
    success: true,
    oid
  };
});
var updateOrderDetails = onCall3(serverConfig, async (request) => {
  await verifyAdmin(request.auth);
  throw ServerError.internal("Fnction not imlemented");
  const { oid, ...updateFields } = request.data || {};
  if (!oid) throw ServerError.invalidArgument("Order ID (oid) is required.");
  const existingDoc = await orderCollection.get(oid);
  if (!existingDoc.exists)
    throw ServerError.notFound(`Order with ID ${oid} does not exist.`);
  return {
    success: true,
    oid
  };
});

// src/admin/manageProduct.cloud.ts
import { onCall as onCall4 } from "firebase-functions/https";
var createProduct = onCall4(serverConfig, async (request) => {
  await verifyAdmin(request.auth);
  const { product } = request.data || {};
  const sanitized = Sanitize.Product(product, false);
  const addedDocRef = await productCollection.add(sanitized);
  return {
    success: true,
    pid: addedDocRef.id
  };
});
var updateProduct = onCall4(serverConfig, async (request) => {
  await verifyAdmin(request.auth);
  const { pid, product } = request.data || {};
  if (!pid) {
    throw ServerError.invalidArgument("Product ID (pid) is required.");
  }
  const existingDoc = await productCollection.get(pid);
  if (!existingDoc.exists) {
    throw ServerError.notFound(`Product with ID ${pid} does not exist.`);
  }
  const sanitized = Sanitize.Product(product, true);
  await productCollection.doc(pid).update(sanitized);
  return {
    success: true,
    pid
  };
});
var toggleProductStatus = onCall4(serverConfig, async (request) => {
  await verifyAdmin(request.auth);
  const { pid, inStock, isDeactivated } = request.data || {};
  if (!pid) {
    throw ServerError.invalidArgument("Product ID (pid) is required.");
  }
  const existingDoc = await productCollection.get(pid);
  if (!existingDoc.exists) {
    throw ServerError.notFound(`Product with ID ${pid} does not exist.`);
  }
  const existingData = existingDoc.data();
  const availability = {
    ...existingData?.availability || { inStock: true }
  };
  if (typeof inStock === "boolean") {
    availability.inStock = inStock;
  }
  if (typeof isDeactivated === "boolean") {
    availability.isDeactivated = isDeactivated;
  }
  await productCollection.doc(pid).update({ availability });
  return {
    success: true,
    pid
  };
});
var deleteProduct = onCall4(serverConfig, async (request) => {
  await verifyAdmin(request.auth);
  const { pid } = request.data || {};
  if (!pid) {
    throw ServerError.invalidArgument("Product ID (pid) is required.");
  }
  const existingDoc = await productCollection.get(pid);
  if (!existingDoc.exists) {
    throw ServerError.notFound(`Product with ID ${pid} does not exist.`);
  }
  await productCollection.doc(pid).delete();
  return {
    success: true,
    pid
  };
});

// src/admin/updateAdminProfile.cloud.ts
import { onCall as onCall5 } from "firebase-functions/https";
var updateAdminProfile = onCall5(serverConfig, async (request) => {
  await verifyAdmin(request.auth);
  const uid = request.auth.uid;
  const { profile } = request.data || {};
  if (!profile)
    throw ServerError.invalidArgument("Profile payload is required.");
  const sanitized = Sanitize.Profile(profile);
  await profileCollection.update(uid, sanitized);
  return {
    success: true,
    uid
  };
});

// src/client/placeOrder.cloud.ts
import { onCall as onCall6 } from "firebase-functions/https";
var placeOrder = onCall6(
  serverConfig,
  async (request) => {
    userAuthenticated(request.auth);
    const uid = request.auth.uid;
    const { orderPayload } = request.data;
    const sanitizedOrder = await Sanitize.Order(orderPayload, uid);
    const orderDocumentRef = orderCollection.doc();
    db.runTransaction(async (tx) => {
      tx.create(orderDocumentRef, sanitizedOrder);
      await cartCollection.deleteCollection(
        cartCollection.subCollection(uid)
      );
    });
    return {
      success: true,
      oid: orderDocumentRef.id
    };
  }
);
export {
  changeUserRole,
  createProduct,
  deleteProduct,
  placeOrder,
  toggleProductStatus,
  toggleUserBlock,
  updateAdminProfile,
  updateOrderDetails,
  updateOrderStatus,
  updateProduct
};
//# sourceMappingURL=index.js.map
