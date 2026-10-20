export function filePathExtractor(path: string) {
	return "/" + path.split("/").slice(3).join("/").split("?")[0];
}

export function filePathGeneratorForLazyLoading(
	metaUrl: string,
	fileName: string,
) {
	const metaUrlFilePath = filePathExtractor(metaUrl).split("/");
	metaUrlFilePath.pop();
	metaUrlFilePath.push(fileName);
	return metaUrlFilePath.join("/");
}
