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
try {
  $ram = Get-CimInstance Win32_ComputerSystem
  $lines.Add("- Installed RAM: $([math]::Round($ram.TotalPhysicalMemory / 1GB, 2)) GB")
} catch { $lines.Add("- RAM query failed: $($_.Exception.Message)") }
$lines.Add("")
$lines.Add("## Graphics")
try {
  Get-CimInstance Win32_VideoController | ForEach-Object {
    $vram = if ($_.AdapterRAM) { [math]::Round($_.AdapterRAM / 1GB, 2) } else { "unknown" }
    $lines.Add("- $($_.Name); reported adapter memory=$vram GB; driver=$($_.DriverVersion); resolution=$($_.CurrentHorizontalResolution)x$($_.CurrentVerticalResolution)")
  }
} catch { $lines.Add("- GPU query failed: $($_.Exception.Message)") }
$lines.Add("")
$lines.Add("## Unreal Engine installations")
$buildsFile = Join-Path $env:ProgramData 'Epic\UnrealEngineLauncher\LauncherInstalled.dat'
if (Test-Path $buildsFile) {
  try {
    $data = Get-Content $buildsFile -Raw | ConvertFrom-Json
    foreach ($item in $data.InstallationList) {
      $editor = Join-Path $item.InstallLocation 'Engine\Binaries\Win64\UnrealEditor.exe'
      $lines.Add("- AppName=$($item.AppName); path=$($item.InstallLocation); editor_exists=$(Test-Path $editor)")
    }
  } catch { $lines.Add("- Launcher manifest could not be parsed: $($_.Exception.Message)") }
} else {
  $lines.Add("- Epic Launcher installation manifest not found at $buildsFile")
}
$lines.Add("")
$lines.Add("## Disk free space")
try {
  Get-CimInstance Win32_LogicalDisk -Filter "DriveType=3" | ForEach-Object {
    $lines.Add("- $($_.DeviceID): $([math]::Round($_.FreeSpace / 1GB, 1)) GB free of $([math]::Round($_.Size / 1GB, 1)) GB")
  }
} catch { $lines.Add("- Disk query failed: $($_.Exception.Message)") }
$lines.Add("")
$lines.Add("## Manual test still required")
$lines.Add("- Open a Third Person template project in the installed UE version.")
$lines.Add("- Run Play-in-Editor for 10 minutes; record crashes, freezes, FPS, resolution and peak RAM.")
$lines.Add("- Close and reopen the project. This script cannot verify editor stability.")
$out = Join-Path (Get-Location) 'KHAOS-UE5-inventory.md'
$lines | Set-Content -Path $out -Encoding UTF8
Write-Host "Saved read-only inventory to $out"
