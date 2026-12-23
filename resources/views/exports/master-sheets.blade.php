
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Master Sheet Report</title>

    <style>
        body {
            font-family: DejaVu Sans, sans-serif;
            font-size: 10px;
            color: #222;
        }

        h2 {
            text-align: center;
            margin-bottom: 20px;
        }

        table {
            width: 100%;
            border-collapse: collapse;
        }

        th, td {
            border: 1px solid #ccc;
            padding: 7px;
            text-align: left;
        }

        th {
            background-color: #eeeeee;
        }

        .active {
            color: green;
            font-weight: bold;
        }

        .inactive {
            color: red;
            font-weight: bold;
        }

        .footer {
            margin-top: 15px;
            text-align: right;
        }
    </style>
</head>

<body>

    <h2>Master Sheet Report</h2>

    <table>
        <thead>
            <tr>
                <th>DF ID</th>
                <th>Client Name</th>
                <th>Brand Name</th>
                <th>Website Link</th>
                <th>Client Email</th>
                <th>Client Phone</th>
                <th>Status</th>
            </tr>
        </thead>

        <tbody>
            @forelse ($masterSheets as $sheet)
                <tr>
                    <td>{{ $sheet->df_id }}</td>
                    <td>{{ $sheet->client_name }}</td>
                    <td>{{ $sheet->brand_name }}</td>
                    <td>{{ $sheet->website_link ?? '-' }}</td>
                    <td>{{ $sheet->client_email ?? '-' }}</td>
                    <td>{{ $sheet->client_phone ?? '-' }}</td>
                    <td class="{{ $sheet->status }}">
                        {{ ucfirst($sheet->status) }}
                    </td>
                </tr>
            @empty
                <tr>
                    <td colspan="7" style="text-align: center;">
                        No records found.
                    </td>
                </tr>
            @endforelse
        </tbody>
    </table>

    <div class="footer">
        Total Records: {{ $masterSheets->count() }}
    </div>

</body>
</html>
