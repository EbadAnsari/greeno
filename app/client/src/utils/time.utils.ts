import { Date as CDate } from "@shared/types";
import { FieldValue, Timestamp } from "firebase/firestore";

export function timestampToDate<T extends CDate | null | undefined>(
	timestamp: T,
) {
	if (timestamp && "seconds" in timestamp && "nanoseconds" in timestamp)
		return new Timestamp(
			timestamp.seconds,
			timestamp.nanoseconds,
		).toDate() as T extends CDate ? Date : null;
	return null as T extends CDate ? Date : null;
}

export function timeAgo(timestamp: Timestamp | FieldValue) {
	const date = timestampToDate(timestamp);
	if (!date) return "";
	const diff = Math.floor((Date.now() - date.getTime()) / 1000);
	if (diff === 0) return "now";
	else if (diff < 60) return `${diff}s ago`;
	else if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
	else if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
	return `${Math.floor(diff / 86400)}d ago`;
}

export function formatDateTime(timestamp: Timestamp | FieldValue) {
	if (!timestamp || timestamp instanceof FieldValue) return "";
	const date = timestampToDate(timestamp)!;
	return date.toLocaleString("en-IN", {
		day: "2-digit",
		month: "short",
		hour: "2-digit",
		minute: "2-digit",
	});
}

export function createCurrentTimeStamp() {
	return new Date().toLocaleTimeString("en-IN", {
		hour: "numeric",
		minute: "2-digit",
		hour12: true,
	});
}
