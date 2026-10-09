import { PhoneNumber } from "@fb/auth.utils";
import { User as FirebaseUer } from "firebase/auth";
import { createContext, PropsWithChildren, useState } from "react";
import { useProfile } from "../stores";
import { UserProfile } from "../types";

const INITIAL_GUEST_PROFILE: UserProfile = {
	fullName: "Guest Customer",
	email: "guest@upgrademandi.com",
};

interface AuthContextType {
	currentUser: FirebaseUer | null;
	userProfile: UserProfile;
	sendPhoneOtp(phone: PhoneNumber): Promise<any>;
	signInWithGoogle(): void;
	signOut(): void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: PropsWithChildren) {
	const [currentUser, setCurrentUser] = useState<FirebaseUer | null>(null);
	const [userProfile, setUserProfile] = useState<UserProfile>(
		INITIAL_GUEST_PROFILE,
	);

	const { loading, loginWithGoogle, loginWithOtp, verifyOTP, logOut } =
		useProfile();

	function sendPhoneOtp(phone: PhoneNumber) {
		return loginWithOtp(phone);
	}

	function signInWithGoogle() {
		return loginWithGoogle();
	}

	function signOut() {
		return logOut();
	}

	return (
		<AuthContext.Provider
			value={{
				currentUser,
				userProfile,
				sendPhoneOtp,
				signInWithGoogle,
				signOut,
			}}
		>
			{children}
		</AuthContext.Provider>
	);
}
