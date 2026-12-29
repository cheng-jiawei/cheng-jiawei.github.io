$ErrorActionPreference = 'Stop'
Push-Location $PSScriptRoot
try {
    if ((& node -p "process.platform + '-' + process.arch") -ne 'win32-x64') {
        throw 'This dependency snapshot requires Windows x64 and Node.js (tested with v24.19.0).'
    }
    if (Test-Path node_modules) { throw 'Use a fresh checkout without node_modules.' }
    $snapshot = Join-Path $PSScriptRoot 'offline-windows-x64'
    $archive = [IO.Path]::GetTempFileName()
    try {
        $output = [IO.File]::OpenWrite($archive)
        try {
            foreach ($part in (Get-ChildItem -LiteralPath $snapshot -Filter 'modules.part*' | Sort-Object Name)) {
                $inputStream = $part.OpenRead()
                try { $inputStream.CopyTo($output) } finally { $inputStream.Dispose() }
            }
        } finally { $output.Dispose() }
        $expected = (Get-Content -Raw (Join-Path $snapshot 'sha256.txt')).Trim()
        if ((Get-FileHash $archive -Algorithm SHA256).Hash -ne $expected) { throw 'Dependency snapshot checksum mismatch.' }
        & tar.exe -xzf $archive
        if ($LASTEXITCODE -ne 0) { throw 'Dependency extraction failed.' }
    } finally { [IO.File]::Delete($archive) }
    $env:NEXT_TELEMETRY_DISABLED = '1'
    & npm.cmd run build
    if ($LASTEXITCODE -ne 0) { throw 'Website build failed.' }
} finally { Pop-Location }
