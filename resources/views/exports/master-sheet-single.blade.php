<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <style>
        body {
            font-family: DejaVu Sans, sans-serif;
            font-size: 13px;
            color: #222;
        }

        h2 {
            text-align: center;
            margin-bottom: 25px;
        }

        table {
            width: 100%;
            border-collapse: collapse;
        }

        td {
            border: 1px solid #ddd;
            padding: 12px;
        }

        td:first-child {
            width: 30%;
            font-weight: bold;
            background: #f3f4f6;
        }
    </style>
</head>
<body>

    <h2>Master Sheet Details</h2>

    <table>
        <tr>
            <td>DF ID</td>
            <td>{{ $masterSheet->df_id }}</td>
        </tr>
        <tr>
            <td>Client Name</td>
            <td>{{ $masterSheet->client_name }}</td>
        </tr>
        <tr>
            <td>Brand Name</td>
            <td>{{ $masterSheet->brand_name }}</td>
        </tr>
        <tr>
            <td>Website Link</td>
            <td>{{ $masterSheet->website_link ?? 'N/A' }}</td>
        </tr>
        <tr>
            <td>Client Email</td>
            <td>{{ $masterSheet->client_email ?? 'N/A' }}</td>
        </tr>
        <tr>
            <td>Client Phone</td>
            <td>{{ $masterSheet->client_phone ?? 'N/A' }}</td>
        </tr>
        <tr>
            <td>Status</td>
            <td>{{ ucfirst($masterSheet->status) }}</td>
        </tr>
    </table>

</body>
</html>