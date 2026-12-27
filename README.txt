Velazquez Dev / eclipse / web
Keep index.html, assets and licenses together. Use current Edge or Chrome
(tested on Edge 159), JavaScript and WebGL2 for live 3D. If graphics fail
check browser acceleration and all media files. Static artwork may appear.
Host over HTTPS, with JS modules served as text/javascript. Example
<iframe src="/campaigns/eclipse/" title="eclipse" style="width:100%;aspect-ratio:16/9;border:0" allowfullscreen></iframe>
Move the pointer, swipe horizontally or focus the scene and use the arrows.
Home recenters. Tilt is optional and may require permission or iframe policy.
Use Pause to hold motion. Use the browser fullscreen command for a display.
For local offline playback serve the extracted directory on loopback.
On Windows with PowerShell 7, paste the block below in the extracted
folder. Open http://127.0.0.1:8090/local/site/ and keep this window
running. Close it to stop. Use a clean folder with the supplied files only.

# Run in the extracted folder using PowerShell 7.
$ErrorActionPreference = 'Stop'
$root = (Get-Location).Path
$server = [System.Net.HttpListener]::new()
$server.Prefixes.Add("http://127.0.0.1:8090/")
$server.Start()
Write-Output "Open http://127.0.0.1:8090/local/site/"
$mime = @{'.html'='text/html';'.js'='text/javascript';'.css'='text/css';'.woff2'='font/woff2';'.png'='image/png';'.webp'='image/webp';'.svg'='image/svg+xml';'.webm'='video/webm';'.mp4'='video/mp4';'.wasm'='application/wasm';'.jpg'='image/jpeg';'.txt'='text/plain'}
try {
  while ($server.IsListening) {
    $request = $server.GetContext()
    $response = $request.Response
    try {
      $url = $request.Request.Url.AbsolutePath
      if ($url -eq '/local/site/') { $url += 'index.html' }
      if ($url -cnotmatch '^/local/site/(index\.html|README\.txt|(?:assets|licenses)/[a-zA-Z0-9_-][a-zA-Z0-9_.-]+)$') {
        $response.StatusCode = 404
        continue
      }
      $item = Join-Path $root $Matches[1]
      $bytes = [IO.File]::ReadAllBytes($item)
      $response.ContentType = $mime[[IO.Path]::GetExtension($item)]
      if (!$response.ContentType) { $response.ContentType = 'application/octet-stream' }
      $response.ContentLength64 = $bytes.Length
      $response.OutputStream.Write($bytes, 0, $bytes.Length)
    } catch { $response.StatusCode = 404 }
    finally { $response.Close() }
  }
} finally { $server.Close() }


Direct file URLs may block scripts. Check relative paths, media support,
autoplay permissions and reduced motion settings if playback is still.
Demo media supplied for this example. See licenses for software and fonts.
