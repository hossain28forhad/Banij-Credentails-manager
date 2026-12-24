<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Registration & Payment</title>

    <style>
        body {
            font-family: DejaVu Sans, sans-serif;
            font-size: 12px;
            color: #222;
        }

        .header {
            text-align: center;
            margin-bottom: 30px;
            border-bottom: 2px solid #333;
            padding-bottom: 15px;
        }

        .header h2 {
            margin: 0 0 8px;
            font-size: 22px;
        }

        .header p {
            margin: 0;
            color: #666;
        }

        table {
            width: 100%;
            border-collapse: collapse;
        }

        td {
            border: 1px solid #ddd;
            padding: 11px;
        }

        td:first-child {
            width: 35%;
            font-weight: bold;
            background: #f5f5f5;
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
        <h2>Registration & Payment Details</h2>
        <p>Client Registration Information</p>
    </div>

    <table>
        <tr>
            <td>Client ID</td>
            <td>{{ $registrationPayment->client_id }}</td>
        </tr>
        <tr>
            <td>Client Name</td>
            <td>{{ $registrationPayment->client_name }}</td>
        </tr>
        <tr>
            <td>Month</td>
            <td>{{ $registrationPayment->month }}</td>
        </tr>
        <tr>
            <td>Joining Date</td>
            <td>{{ $registrationPayment->joining_date?->format('Y-m-d') }}</td>
        </tr>
        <tr>
            <td>Brand Name</td>
            <td>{{ $registrationPayment->brand_name }}</td>
        </tr>
        <tr>
            <td>Domain Agent</td>
            <td>{{ $registrationPayment->domain_agent ?? '-' }}</td>
        </tr>
        <tr>
            <td>Domain Cost</td>
            <td>BDT {{ $registrationPayment->domain_cost }}</td>
        </tr>
        <tr>
            <td>Hosting Agent</td>
            <td>{{ $registrationPayment->hosting_agent ?? '-' }}</td>
        </tr>
        <tr>
            <td>Hosting Cost</td>
            <td>BDT {{ $registrationPayment->hosting_cost }}</td>
        </tr>
        <tr>
            <td>Validity Duration</td>
            <td>{{ $registrationPayment->validity_duration }}</td>
        </tr>
        <tr>
            <td>Expiry Date</td>
            <td>{{ $registrationPayment->expiry_date?->format('Y-m-d') }}</td>
        </tr>
        <tr>
            <td>Total Amount</td>
            <td>BDT {{ $registrationPayment->total_amount }}</td>
        </tr>
        <tr>
            <td>Entry Date</td>
            <td>{{ $registrationPayment->entry_date?->format('Y-m-d') }}</td>
        </tr>
    </table>

    <div class="footer">
        Registration & Payment Record
    </div>

</body>
</html>
