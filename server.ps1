$path = "c:\Users\USER\Desktop\heshan-portfolio\dist"
$port = 8080
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")
$listener.Start()
Write-Host "Listening on http://localhost:$port/"
while ($listener.IsListening) {
    $context = $listener.GetContext()
    $request = $context.Request
    $response = $context.Response
    
    $localPath = $request.Url.LocalPath
    if ($localPath -eq "/") { $localPath = "/index.html" }
    $fullPath = Join-Path $path $localPath
    
    if (Test-Path $fullPath -PathType Leaf) {
        $content = [System.IO.File]::ReadAllBytes($fullPath)
        $response.ContentLength64 = $content.Length
        if ($fullPath -match "\.js$") { $response.ContentType = "application/javascript" }
        elseif ($fullPath -match "\.css$") { $response.ContentType = "text/css" }
        elseif ($fullPath -match "\.html$") { $response.ContentType = "text/html" }
        elseif ($fullPath -match "\.svg$") { $response.ContentType = "image/svg+xml" }
        elseif ($fullPath -match "\.png$") { $response.ContentType = "image/png" }
        elseif ($fullPath -match "\.jpg$|\.jpeg$") { $response.ContentType = "image/jpeg" }
        else { $response.ContentType = "application/octet-stream" }
        $response.OutputStream.Write($content, 0, $content.Length)
    } else {
        $response.StatusCode = 404
    }
    $response.Close()
}
