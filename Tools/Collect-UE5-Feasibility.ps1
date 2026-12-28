# KHAOS read-only UE5 feasibility inventory
# Run from a normal PowerShell window; no administrator rights required.
$ErrorActionPreference = 'Continue'
$lines = [System.Collections.Generic.List[string]]::new()
$lines.Add("# KHAOS UE5 feasibility inventory")
$lines.Add("")
$lines.Add("Generated: $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss K')")
$lines.Add("This report is read-only. It does not install, launch, or modify Unreal Engine.")
$lines.Add("")
$lines.Add("## Windows")
try {
  $os = Get-CimInstance Win32_OperatingSystem
  $lines.Add("- Caption: $($os.Caption)")
  $lines.Add("- Version: $($os.Version)")
  $lines.Add("- Build: $($os.BuildNumber)")
  $lines.Add("- Free physical memory at collection: $([math]::Round($os.FreePhysicalMemory / 1MB, 2)) GB")
} catch { $lines.Add("- OS query failed: $($_.Exception.Message)") }
$lines.Add("")
$lines.Add("## CPU")
try {
  Get-CimInstance Win32_Processor | ForEach-Object {
    $lines.Add("- $($_.Name); cores=$($_.NumberOfCores); logical processors=$($_.NumberOfLogicalProcessors)")
  }
} catch { $lines.Add("- CPU query failed: $($_.Exception.Message)") }
$lines.Add("")
$lines.Add("## Memory")
$installedRamGB = $null
try {
  $ram = Get-CimInstance Win32_ComputerSystem
  $installedRamGB = [math]::Round($ram.TotalPhysicalMemory / 1GB, 2)
  $lines.Add("- Installed RAM: $installedRamGB GB")
} catch { $lines.Add("- RAM query failed: $($_.Exception.Message)") }
$lines.Add("")
$lines.Add("## Graphics")
try {
  Get-CimInstance Win32_VideoController | ForEach-Object {
    # Win32_VideoController.AdapterRAM is a 32-bit WMI field and cannot
    # represent dedicated VRAM values above 4 GiB accurately.
    $adapterBytes = if ($null -ne $_.AdapterRAM) { [double]$_.AdapterRAM } else { 0 }
    if ($adapterBytes -ge 4294967295) {
      $vram = "4 GB or more (WMI 32-bit ceiling; verify with dxdiag)"
    } elseif ($adapterBytes -gt 0) {
      $vram = "$([math]::Round($adapterBytes / 1GB, 2)) GB (WMI-reported; verify if unexpected)"
    } else {
      $vram = "unknown (verify with dxdiag)"
    }
    $lines.Add("- $($_.Name); reported adapter memory=$vram; driver=$($_.DriverVersion); resolution=$($_.CurrentHorizontalResolution)x$($_.CurrentVerticalResolution)")
  }
} catch { $lines.Add("- GPU query failed: $($_.Exception.Message)") }
$lines.Add("")
$lines.Add("## Unreal Engine installations")
$ueInstallFound = $false
$buildsFile = Join-Path $env:ProgramData 'Epic\UnrealEngineLauncher\LauncherInstalled.dat'
if (Test-Path $buildsFile) {
  try {
    $data = Get-Content $buildsFile -Raw | ConvertFrom-Json
    foreach ($item in $data.InstallationList) {
      $editor = Join-Path $item.InstallLocation 'Engine\Binaries\Win64\UnrealEditor.exe'
      $editorExists = Test-Path $editor
      if ($editorExists) { $ueInstallFound = $true }
      $lines.Add("- AppName=$($item.AppName); path=$($item.InstallLocation); editor_exists=$editorExists")
    }
  } catch { $lines.Add("- Launcher manifest could not be parsed: $($_.Exception.Message)") }
} else {
  $lines.Add("- Epic Launcher installation manifest not found at $buildsFile")
}
$lines.Add("")
$lines.Add("")
$lines.Add("## Blender installations")
$blenderCandidates = [System.Collections.Generic.List[string]]::new()
$blenderRoots = @(
  (Join-Path $env:ProgramFiles 'Blender Foundation'),
  (Join-Path ${env:ProgramFiles(x86)} 'Blender Foundation'),
  (Join-Path $env:LOCALAPPDATA 'Programs\Blender Foundation')
) | Where-Object { $_ -and (Test-Path $_) }
foreach ($root in $blenderRoots) {
  Get-ChildItem -Path $root -Directory -ErrorAction SilentlyContinue | ForEach-Object {
    $candidate = Join-Path $_.FullName 'blender.exe'
    if (Test-Path $candidate) { $blenderCandidates.Add($candidate) }
  }
}
try {
  $pathBlender = Get-Command blender.exe -ErrorAction SilentlyContinue
  if ($pathBlender -and (Test-Path $pathBlender.Source)) { $blenderCandidates.Add($pathBlender.Source) }
} catch {}
$uniqueBlender = @($blenderCandidates | Select-Object -Unique)
if ($uniqueBlender.Count -eq 0) {
  $lines.Add("- No Blender executable detected in common install locations or PATH.")
} else {
  foreach ($candidate in $uniqueBlender) {
    try {
      $version = (Get-Item $candidate).VersionInfo.ProductVersion
      if (-not $version) { $version = "version metadata unavailable" }
      $lines.Add("- $candidate; file version=$version")
    } catch { $lines.Add("- $candidate; version query failed: $($_.Exception.Message)") }
  }
}
$lines.Add("- Detection is read-only and does not launch Blender or verify the Blender Bridge connection.")
$lines.Add("")
$lines.Add("## Disk free space")
try {
  Get-CimInstance Win32_LogicalDisk -Filter "DriveType=3" | ForEach-Object {
    $lines.Add("- $($_.DeviceID): $([math]::Round($_.FreeSpace / 1GB, 1)) GB free of $([math]::Round($_.Size / 1GB, 1)) GB")
  }
} catch { $lines.Add("- Disk query failed: $($_.Exception.Message)") }
$lines.Add("")
$lines.Add("## Automated risk flags")
if ($null -eq $installedRamGB) {
  $lines.Add("- RAM assessment: unavailable; query failed.")
} elseif ($installedRamGB -lt 16) {
  $lines.Add("- RAM assessment: HIGH RISK — less than 16 GB installed. Do not assume UE5 Editor is usable; test only if already installed and expect memory pressure.")
} elseif ($installedRamGB -lt 32) {
  $lines.Add("- RAM assessment: CAUTION — 16–31 GB installed. Run the full editor test and monitor peak memory.")
} else {
  $lines.Add("- RAM assessment: capacity is at or above 32 GB; this alone does not establish UE5 readiness.")
}
if (-not $ueInstallFound) {
  $lines.Add("- Unreal assessment: no valid UnrealEditor.exe was detected in the Epic Launcher manifest.")
} else {
  $lines.Add("- Unreal assessment: an editor executable was detected; launch and stability are still unverified.")
}
$lines.Add("- Overall gate: NOT PASSED by inventory alone. A 10-minute Third Person Play-in-Editor test and a close/reopen test remain mandatory.")
$lines.Add("")
$lines.Add("## Manual test still required")
$lines.Add("- Open a Third Person template project in the installed UE version.")
$lines.Add("- Run Play-in-Editor for 10 minutes; record crashes, freezes, FPS, resolution and peak RAM.")
$lines.Add("- Close and reopen the project. This script cannot verify editor stability.")
$out = Join-Path (Get-Location) 'KHAOS-UE5-inventory.md'
$lines | Set-Content -Path $out -Encoding UTF8
Write-Host "Saved read-only inventory to $out"
