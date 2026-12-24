<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Access Information</title>
    <style>
        body {
            font-family: DejaVu Sans, sans-serif;
            font-size: 12px;
            color: #222;
        }
        .header {
            text-align: center;
            border-bottom: 2px solid #333;
            padding-bottom: 15px;
            margin-bottom: 25px;
        }
        .header h2 {
            margin: 0 0 5px;
        }
        .section-title {
            background: #eeeeee;
            padding: 9px;
            font-size: 14px;
            margin-top: 20px;
            font-weight: bold;
        }
        table {
            width: 100%;
            border-collapse: collapse;
        }
        td {
            border: 1px solid #ddd;
            padding: 10px;
            vertical-align: top;
            word-wrap: break-word;
        }
        td:first-child {
            width: 30%;
            font-weight: bold;
            background: #fafafa;
        }
        .footer {
            margin-top: 30px;
            text-align: center;
            color: #777;
            font-size: 10px;
        }
    </style>
</head>
<body>

<div class="header">
    <h2>ACCESS INFORMATION</h2>
    <p>Credential Manager</p>
</div>

<div class="section-title">Website Information</div>
<table>
    <tr><td>DF ID</td><td>{{ $accessInfo->masterSheet->df_id ?? '-' }}</td></tr>
    <tr><td>Brand Name</td><td>{{ $accessInfo->masterSheet->brand_name ?? '-' }}</td></tr>
    <tr><td>Website URL</td><td>{{ $accessInfo->website_url ?? '-' }}</td></tr>
</table>

<div class="section-title">Domain Information</div>
<table>
    <tr><td>Domain URL</td><td>{{ $accessInfo->domain_url ?? '-' }}</td></tr>
    <tr><td>Domain Email</td><td>{{ $accessInfo->domain_email ?? '-' }}</td></tr>
    <tr><td>Domain Password</td><td>{{ $accessInfo->domain_password ?? '-' }}</td></tr>
</table>

<div class="section-title">Hosting Information</div>
<table>
    <tr><td>Hosting Email</td><td>{{ $accessInfo->hosting_email ?? '-' }}</td></tr>
    <tr><td>Hosting Password</td><td>{{ $accessInfo->hosting_password ?? '-' }}</td></tr>
</table>

<div class="section-title">Banij Login Information</div>
<table>
    <tr><td>Login URL</td><td>{{ $accessInfo->banij_login_url ?? '-' }}</td></tr>
    <tr><td>Email</td><td>{{ $accessInfo->email ?? '-' }}</td></tr>
    <tr><td>Password</td><td>{{ $accessInfo->password ?? '-' }}</td></tr>
</table>

<div class="footer">
    Confidential - Keep this document secure.
</div>

</body>
</html>
