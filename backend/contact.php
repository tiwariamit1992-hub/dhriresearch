<?php
/**
 * DHRI Research — PHP Contact Enquiry Handler (cPanel / Apache / WordPress hosts)
 * Configure $recipientEmail before deploying.
 */
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

$raw = file_get_contents('php://input');
$data = json_decode($raw, true);

if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Invalid JSON payload']);
    exit;
}

// Spam checks
if (!empty($data['_gotcha'])) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Spam validation failed']);
    exit;
}

$required = ['fullName', 'email', 'whatsappNumber', 'country', 'subjectArea', 'serviceRequired', 'preferredContact', 'message'];
foreach ($required as $field) {
    if (empty(trim((string)($data[$field] ?? '')))) {
        http_response_code(400);
        echo json_encode(['ok' => false, 'error' => "Missing required field: $field"]);
        exit;
    }
}

$email = filter_var(trim((string)$data['email']), FILTER_VALIDATE_EMAIL);
if (!$email) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Invalid email address']);
    exit;
}

if (empty($data['privacyConsent'])) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Privacy consent is required']);
    exit;
}

// Set your verified official email address here:
$recipientEmail = '';

if ($recipientEmail === '') {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Recipient email is not configured on the server.']);
    exit;
}

$clean = function ($v) {
    return str_replace(["\r", "\n"], ' ', trim((string)$v));
};

$subject = 'New Academic Enquiry: ' . $clean($data['serviceRequired']) . ' (' . $clean($data['country']) . ')';
$bodyLines = [
    'Full Name: ' . $clean($data['fullName']),
    'Email: ' . $email,
    'WhatsApp: ' . $clean($data['whatsappNumber']),
    'Country of Study: ' . $clean($data['country']),
    'University: ' . $clean($data['university'] ?? 'Not specified'),
    'Subject Area: ' . $clean($data['subjectArea']),
    'Service Required: ' . $clean($data['serviceRequired']),
    'Preferred Contact: ' . $clean($data['preferredContact']),
    '',
    'Message:',
    trim((string)$data['message']),
];

$headers = [
    'From: DHRI Research <no-reply@' . ($_SERVER['SERVER_NAME'] ?? 'dhriresearch.com') . '>',
    'Reply-To: ' . $email,
    'Content-Type: text/plain; charset=UTF-8',
];

$sent = mail($recipientEmail, $subject, implode("\n", $bodyLines), implode("\r\n", $headers));

if (!$sent) {
    http_response_code(502);
    echo json_encode(['ok' => false, 'error' => 'Mail server could not dispatch the enquiry.']);
    exit;
}

echo json_encode(['ok' => true, 'message' => 'Enquiry submitted successfully']);
