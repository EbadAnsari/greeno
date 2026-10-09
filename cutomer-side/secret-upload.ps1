
$repo = "EbadAnsari/ecomerce-online-delivery"
$config = Get-Content ".\service.json" -Raw | ConvertFrom-Json

$config.PSObject.Properties | ForEach-Object {
	$name = "VITE_FIREBASE_$($_.Name.ToUpper())"
	$value = [string]$_.Value

	gh variable set $name --repo $repo --body $value

	Write-Host "Uploaded variable: $name"
}
