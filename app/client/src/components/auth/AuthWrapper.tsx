import { auth } from "@services";
import { useProfile } from "@stores/client";
import { onAuthStateChanged } from "firebase/auth";
import { PropsWithChildren, useEffect } from "react";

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
