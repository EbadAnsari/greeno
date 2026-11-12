Clear-Host

Clear-Content -Path "./app/client/.env"


$repo = "EbadAnsari/greeno"
$config = Get-Content ".\firebase-credential.json" -Raw | ConvertFrom-Json

$config.PSObject.Properties | ForEach-Object {
	$name = "VITE_FIREBASE_$($_.Name.ToUpper())"
	$value = [string]$_.Value
	
	gh secret set $name --repo $repo --body $value
	Add-Content -Path "./app/client/.env" -Value "$name=$value"

	Write-Host "Uploaded secret: $name"
}
