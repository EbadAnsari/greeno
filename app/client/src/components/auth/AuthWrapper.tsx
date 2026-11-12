import { auth } from "@services";
import { useProfile } from "@stores";
import { onAuthStateChanged } from "firebase/auth";
import { PropsWithChildren, useEffect } from "react";

export default function AuthWrapper({ children }: PropsWithChildren) {
	const { user, setUser } = useProfile();

	useEffect(() => {
		return onAuthStateChanged(auth, (firebaseUser) => {
			setUser(firebaseUser);
		});
	}, []);

	return children;
}
