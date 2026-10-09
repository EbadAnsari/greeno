import { auth } from "@fb/config";
import { onAuthStateChanged } from "firebase/auth";
import { PropsWithChildren, useEffect } from "react";
import { useProfile } from "../../stores/useProfile.store";

export default function AuthWrapper({ children }: PropsWithChildren) {
	const { setUser } = useProfile();

	useEffect(() => {
		const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
			setUser(firebaseUser);
		});

		return () => unsubscribe();
	}, [setUser]);

	return <>{children}</>;
}

