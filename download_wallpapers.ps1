$urls = @(
    "https://wsrv.nl/?url=images.unsplash.com/photo-1536440136628-849c177e76a1&w=1600&output=webp&q=40",
    "https://wsrv.nl/?url=images.unsplash.com/photo-1440404653325-ab127d49abc1&w=1600&output=webp&q=40",
    "https://wsrv.nl/?url=images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9&w=1600&output=webp&q=40",
    "https://wsrv.nl/?url=images.unsplash.com/photo-1542204165-65bf26472b9b&w=1600&output=webp&q=40",
    "https://wsrv.nl/?url=images.unsplash.com/photo-1478720568477-152d9b164e26&w=1600&output=webp&q=40",
    "https://wsrv.nl/?url=images.unsplash.com/photo-1489599849927-2ee91cede3ba&w=1600&output=webp&q=40",
    "https://wsrv.nl/?url=images.unsplash.com/photo-1505686994434-e3cc5abf1330&w=1600&output=webp&q=40",
    "https://wsrv.nl/?url=images.unsplash.com/photo-1517604931442-7e0c8ed2963c&w=1600&output=webp&q=40",
    "https://wsrv.nl/?url=images.unsplash.com/photo-1535016120720-40c746a6580c&w=1600&output=webp&q=40",
    "https://wsrv.nl/?url=images.unsplash.com/photo-1626814026160-2237a95fc5a0&w=1600&output=webp&q=40"
)

$assetsDir = "c:\Music Streaming Platform\Assets"
if (-not (Test-Path $assetsDir)) {
    New-Item -ItemType Directory -Path $assetsDir | Out-Null
}

for ($i = 0; $i -lt $urls.Length; $i++) {
    $outFile = Join-Path $assetsDir "movie_wallpaper_$($i + 1).webp"
    Write-Host "Downloading $($urls[$i]) to $outFile..."
    Invoke-WebRequest -Uri $urls[$i] -OutFile $outFile
    $fileSize = (Get-Item $outFile).Length / 1KB
    Write-Host "Saved $outFile - Size: $([math]::Round($fileSize, 2)) KB"
}
