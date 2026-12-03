import "leaflet/dist/leaflet.css";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import "./index.css";

// adminProfileCollection.setDoc("+917719823376", {
// 	createdAt: serverTimestamp(),
// 	details: {
// 		email: "ebadansari@gmail.com",
// 		emailVerified: false,
// 		fullName: "Ebad Ansari",
// 		isBlocked: false,
// 		mobileNumber: "+917719823376",
// 	},
// 	role: Profile.Role.Admin,
// } as AdminProfile);

// const role = Profile.Role.Admin;

// (users
// 	.filter((user) => user.customAttributes.role === role)
// 	.forEach((user, index) => {
// 		adminProfileCollection.setDoc(user.localId, {
// 			createdAt: serverTimestamp(),
// 			details: {
// 				email: `delivery-boy-${index}@gmail.com`,
// 				emailVerified: false,
// 				fullName: `User ${index}`,
// 				isBlocked: false,
// 				mobileNumber: user.phoneNumber,
// 			},
// 			role: role,
// 			// availability: DeliveryBoyType.Availability.Unavailable,
// 			// presense: DeliveryBoyType.Presence.Offline,
// 			// metrics: {
// 			// 	completedToday: 0,
// 			// 	rating: 0,
// 			// 	totalDeliveries: 0,
// 			// 	totalEarnings: 0,
// 			// },
// 			// drivingLicense: {
// 			// 	number: "MH-1220210483921",
// 			// 	wheeler: VehicleType.Category.TwoWheeler,
// 			// },
// 		} as AdminProfile);
// 	}),

// 1-6 user
// me - 7 admin
// 8 - 9 delivery

createRoot(document.getElementById("root")!).render(<App />);
