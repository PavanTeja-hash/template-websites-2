# Aangan Studio: downloads HD interior photos and videos from Pexels into raw\
$ErrorActionPreference = "Continue"
$ProgressPreference = "SilentlyContinue"
$p = Join-Path $PSScriptRoot "raw\photos"; $v = Join-Path $PSScriptRoot "raw\video"
New-Item -ItemType Directory -Force -Path $p, $v | Out-Null
$ok = 0; $bad = 0
$photos = @(
  @("liv-white", "https://images.pexels.com/photos/29012619/pexels-photo-29012619.jpeg?auto=compress&cs=tinysrgb&w=2600"),
  @("liv-open", "https://images.pexels.com/photos/8089172/pexels-photo-8089172.jpeg?auto=compress&cs=tinysrgb&w=2600"),
  @("liv-india", "https://images.pexels.com/photos/33688058/pexels-photo-33688058.jpeg?auto=compress&cs=tinysrgb&w=2600"),
  @("liv-mumbai", "https://images.pexels.com/photos/7148849/pexels-photo-7148849.jpeg?auto=compress&cs=tinysrgb&w=2600"),
  @("liv-rattan", "https://images.pexels.com/photos/28542161/pexels-photo-28542161.jpeg?auto=compress&cs=tinysrgb&w=2600"),
  @("liv-navy", "https://images.pexels.com/photos/30386991/pexels-photo-30386991.jpeg?auto=compress&cs=tinysrgb&w=2600"),
  @("kit-blue", "https://images.pexels.com/photos/21765129/pexels-photo-21765129.jpeg?auto=compress&cs=tinysrgb&w=2600"),
  @("kit-scandi", "https://images.pexels.com/photos/10758468/pexels-photo-10758468.jpeg?auto=compress&cs=tinysrgb&w=2600"),
  @("kit-marble", "https://images.pexels.com/photos/20348123/pexels-photo-20348123.jpeg?auto=compress&cs=tinysrgb&w=2600"),
  @("kit-sun", "https://images.pexels.com/photos/18033166/pexels-photo-18033166.jpeg?auto=compress&cs=tinysrgb&w=2600"),
  @("kit-stools", "https://images.pexels.com/photos/38310837/pexels-photo-38310837.jpeg?auto=compress&cs=tinysrgb&w=2600"),
  @("bed-blue", "https://images.pexels.com/photos/34574606/pexels-photo-34574606.jpeg?auto=compress&cs=tinysrgb&w=2600"),
  @("bed-wardrobe", "https://images.pexels.com/photos/32331030/pexels-photo-32331030.jpeg?auto=compress&cs=tinysrgb&w=2600"),
  @("bed-green", "https://images.pexels.com/photos/8135505/pexels-photo-8135505.jpeg?auto=compress&cs=tinysrgb&w=2600"),
  @("bed-india", "https://images.pexels.com/photos/7712453/pexels-photo-7712453.jpeg?auto=compress&cs=tinysrgb&w=2600"),
  @("off-bright", "https://images.pexels.com/photos/15062127/pexels-photo-15062127.jpeg?auto=compress&cs=tinysrgb&w=2600"),
  @("off-library", "https://images.pexels.com/photos/8782143/pexels-photo-8782143.jpeg?auto=compress&cs=tinysrgb&w=2600"),
  @("off-shelves", "https://images.pexels.com/photos/18787885/pexels-photo-18787885.jpeg?auto=compress&cs=tinysrgb&w=2600"),
  @("des-samples", "https://images.pexels.com/photos/4977459/pexels-photo-4977459.jpeg?auto=compress&cs=tinysrgb&w=2600"),
  @("des-hands", "https://images.pexels.com/photos/6583355/pexels-photo-6583355.jpeg?auto=compress&cs=tinysrgb&w=2600"),
  @("des-swatches", "https://images.pexels.com/photos/5582595/pexels-photo-5582595.jpeg?auto=compress&cs=tinysrgb&w=2600"),
  @("des-blueprint", "https://images.pexels.com/photos/9617369/pexels-photo-9617369.jpeg?auto=compress&cs=tinysrgb&w=2600")
)
$videos = @(
  @("v-lounge", "https://videos.pexels.com/video-files/17211936/17211936-hd_1920_1080_30fps.mp4"),
  @("v-pool", "https://videos.pexels.com/video-files/18531414/18531414-uhd_2560_1440_60fps.mp4"),
  @("v-team", "https://videos.pexels.com/video-files/5390910/5390910-uhd_2732_1440_30fps.mp4"),
  @("v-living", "https://videos.pexels.com/video-files/37522009/15896878_1440_2560_24fps.mp4"),
  @("v-bedroom", "https://videos.pexels.com/video-files/35023423/14837352_1440_2560_30fps.mp4")
)
foreach ($x in $photos) { $out = Join-Path $p ($x[0] + ".jpg"); try { Invoke-WebRequest -Uri $x[1] -OutFile $out -UserAgent "Mozilla/5.0" -ErrorAction Stop; $ok++; Write-Host "ok   $($x[0])" } catch { $bad++; Write-Host "FAIL $($x[0])" } }
foreach ($x in $videos) { $out = Join-Path $v ($x[0] + ".mp4"); try { Invoke-WebRequest -Uri $x[1] -OutFile $out -UserAgent "Mozilla/5.0" -ErrorAction Stop; $ok++; Write-Host "ok   $($x[0])" } catch { $bad++; Write-Host "FAIL $($x[0])" } }
Write-Host ""; Write-Host "Done: $ok saved, $bad failed"
