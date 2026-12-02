import { auth } from "@services";
import { useProfile } from "@stores";
import { onAuthStateChanged } from "firebase/auth";
import { PropsWithChildren, useEffect } from "react";

export default function AuthWrapper({ children }: PropsWithChildren) {
	const { setUser } = useProfile();

	useEffect(() => {
		return onAuthStateChanged(auth, async (firebaseUser) => {
			setUser(firebaseUser);
		});
	}, []);

	return children;
}
