Clear-Host

Clear-Content -Path "./app/client/src/.env"


$repo = "EbadAnsari/ecomerce-online-delivery"
$config = Get-Content ".\firebase-credential.json" -Raw | ConvertFrom-Json

$config.PSObject.Properties | ForEach-Object {
	$name = "VITE_FIREBASE_$($_.Name.ToUpper())"
	$value = [string]$_.Value
	
	gh secret set $name --repo $repo --body $value
	Add-Content -Path "./app/client/src/.env" -Value $name + "=" + $value

	Write-Host "Uploaded secret: $name"
}

git add .;
git commit -m "Host";
git push origin master;
