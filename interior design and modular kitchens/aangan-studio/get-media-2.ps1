# Aangan Studio: 3 more HD videos for the hero reel
$ProgressPreference = "SilentlyContinue"
$v = Join-Path $PSScriptRoot "raw\video"
New-Item -ItemType Directory -Force -Path $v | Out-Null
$list = @(
  @("v-dining", "https://videos.pexels.com/video-files/29466021/12684208_1920_1080_60fps.mp4"),
  @("v-salon", "https://videos.pexels.com/video-files/29466027/12684223_1920_1080_60fps.mp4"),
  @("v-stone", "https://videos.pexels.com/video-files/38413577/16311874_1440_2560_30fps.mp4")
)
foreach ($x in $list) { $out = Join-Path $v ($x[0] + ".mp4"); try { Invoke-WebRequest -Uri $x[1] -OutFile $out -UserAgent "Mozilla/5.0" -ErrorAction Stop; Write-Host "ok   $($x[0])" } catch { Write-Host "FAIL $($x[0])" } }
Write-Host "Done"
