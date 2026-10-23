<?php
/**
 * Contact form handler.
 * Project location:  public/api/contact.php
 * Live URL:          https://deltax.solutions/api/contact.php
 *
 * Replaces the old Next.js route (src/app/api/contact/route.ts), which cannot
 * run on a static export. Same request/response shape the form already uses:
 *   in:  JSON { name, email, company?, service, budget, message }
 *   out: JSON { success: bool, message: string }
 *
 * The Resend API key is NOT stored in this file. It is read from
 * contact-config.php, which you create on the server (see
 * contact-config.sample.php).
 */

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function respond($status, $success, $message)
{
    http_response_code($status);
    echo json_encode(['success' => $success, 'message' => $message], JSON_UNESCAPED_UNICODE);
    exit;
}

// Length / cut helpers that use mbstring when available and fall back to PCRE.
function textLength($value)
{
    if (function_exists('mb_strlen')) {
        return mb_strlen($value, 'UTF-8');
    }
    return (int) preg_match_all('/./us', $value, $m);
}

function textCut($value, $max)
{
    if (function_exists('mb_substr')) {
        return mb_substr($value, 0, $max, 'UTF-8');
    }
    if (preg_match_all('/./us', $value, $m)) {
        return implode('', array_slice($m[0], 0, $max));
    }
    return '';
}

// Trim, strip control characters, cap the length.
function clean($value, $maxLength)
{
    if (!is_string($value)) {
        return '';
    }
    $value = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $value);
    $value = trim($value === null ? '' : $value);
    return textCut($value, $maxLength);
}

// Same as clean(), but collapses line breaks (for subject / single-line fields).
function cleanLine($value, $maxLength)
{
    $value = clean($value, $maxLength);
    $value = preg_replace('/\s+/u', ' ', $value);
    return $value === null ? '' : $value;
}

function esc($value)
{
    return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

// ---- Method ----
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, false, 'Method not allowed.');
}

// ---- Only accept requests coming from the site itself ----
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '') {
    $originHost = strtolower((string) parse_url($origin, PHP_URL_HOST));
    $suffix = '.hostingersite.com'; // lets you test on Hostinger's preview URL
    $isAllowed = in_array($originHost, ['deltax.solutions', 'www.deltax.solutions'], true)
        || substr($originHost, -strlen($suffix)) === $suffix;
    if (!$isAllowed) {
        respond(403, false, 'Request not allowed.');
    }
}

// ---- Load secrets (outside public_html is best; the api folder also works) ----
$config = null;
$candidates = [
    dirname(__DIR__, 2) . '/contact-config.php',
    __DIR__ . '/contact-config.php',
];
foreach ($candidates as $file) {
    if (is_file($file)) {
        $loaded = require $file;
        if (is_array($loaded)) {
            $config = $loaded;
            break;
        }
    }
}
if (!$config || empty($config['resend_api_key'])) {
    error_log('[contact] contact-config.php missing or has no resend_api_key');
    respond(500, false, 'The contact form is not set up yet. Please email Hello@deltax.solutions directly.');
}
$to = !empty($config['to']) ? $config['to'] : 'Hello@deltax.solutions';
$from = !empty($config['from']) ? $config['from'] : 'DeltaX Website <noreply@deltax.solutions>';

// ---- Read the body ----
$raw = file_get_contents('php://input');
if ($raw === false || strlen($raw) > 20000) {
    respond(413, false, 'Your message is too large.');
}
$data = json_decode($raw, true);
if (!is_array($data)) {
    respond(400, false, 'Invalid request.');
}

// Honeypot: real visitors never see this field. Bots tend to fill it in.
// Pretend it worked so they don't retry.
if (!empty($data['hp_check'])) {
    respond(200, true, 'Message sent.');
}

// ---- Validate (mirrors the rules in the form) ----
$name = cleanLine($data['name'] ?? '', 100);
$email = cleanLine($data['email'] ?? '', 200);
$company = cleanLine($data['company'] ?? '', 150);
$service = cleanLine($data['service'] ?? '', 100);
$budget = cleanLine($data['budget'] ?? '', 100);
$message = clean($data['message'] ?? '', 5000);

if (textLength($name) < 2) {
    respond(422, false, 'Name must be at least 2 characters.');
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(422, false, 'Please enter a valid email address.');
}
if ($service === '') {
    respond(422, false, 'Please select a service.');
}
if ($budget === '') {
    respond(422, false, 'Please select a budget range.');
}
if (textLength($message) < 20) {
    respond(422, false, 'Message must be at least 20 characters.');
}

// ---- Light rate limit: 5 messages per IP per 10 minutes ----
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rateFile = sys_get_temp_dir() . '/dx_contact_' . md5($ip) . '.json';
$now = time();
$hits = [];
if (is_file($rateFile)) {
    $decoded = json_decode((string) @file_get_contents($rateFile), true);
    if (is_array($decoded)) {
        foreach ($decoded as $t) {
            if (is_int($t) && ($now - $t) < 600) {
                $hits[] = $t;
            }
        }
    }
}
if (count($hits) >= 5) {
    respond(429, false, 'Too many messages. Please try again in a few minutes.');
}
$hits[] = $now;
@file_put_contents($rateFile, json_encode($hits));

// ---- Build the email ----
$companyLine = $company !== '' ? $company : 'Not provided';
$subject = 'New project inquiry from ' . $name;

$html = '<div style="font-family:Arial,Helvetica,sans-serif;max-width:600px;color:#1a1a1a">'
    . '<h2 style="margin:0 0 16px">New project inquiry</h2>'
    . '<table style="border-collapse:collapse;width:100%;font-size:14px">'
    . '<tr><td style="padding:6px 12px 6px 0;color:#666">Name</td><td>' . esc($name) . '</td></tr>'
    . '<tr><td style="padding:6px 12px 6px 0;color:#666">Email</td><td>' . esc($email) . '</td></tr>'
    . '<tr><td style="padding:6px 12px 6px 0;color:#666">Company</td><td>' . esc($companyLine) . '</td></tr>'
    . '<tr><td style="padding:6px 12px 6px 0;color:#666">Service</td><td>' . esc($service) . '</td></tr>'
    . '<tr><td style="padding:6px 12px 6px 0;color:#666">Budget</td><td>' . esc($budget) . '</td></tr>'
    . '</table>'
    . '<h3 style="margin:24px 0 8px">Project details</h3>'
    . '<p style="font-size:14px;line-height:1.6;white-space:pre-wrap">' . esc($message) . '</p>'
    . '</div>';

$text = "New project inquiry\n\n"
    . "Name: $name\nEmail: $email\nCompany: $companyLine\nService: $service\nBudget: $budget\n\n"
    . "Project details:\n$message\n";

$payload = json_encode([
    'from' => $from,
    'to' => [$to],
    'reply_to' => $email,
    'subject' => $subject,
    'html' => $html,
    'text' => $text,
], JSON_UNESCAPED_UNICODE);

// ---- Send through Resend (cURL if available, PHP streams as a fallback) ----
function sendToResend($apiKey, $payload)
{
    $url = 'https://api.resend.com/emails';
    $userAgent = 'deltax-contact-form/1.0'; // Resend rejects requests with no User-Agent

    if (function_exists('curl_init')) {
        $ch = curl_init($url);
        curl_setopt_array($ch, [
            CURLOPT_POST => true,
            CURLOPT_HTTPHEADER => [
                'Authorization: Bearer ' . $apiKey,
                'Content-Type: application/json',
            ],
            CURLOPT_POSTFIELDS => $payload,
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_TIMEOUT => 15,
            CURLOPT_USERAGENT => $userAgent,
        ]);
        $body = curl_exec($ch);
        $code = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
        $err = curl_error($ch);
        curl_close($ch);
        return [$code, $body, $err];
    }

    $context = stream_context_create([
        'http' => [
            'method' => 'POST',
            'header' => "Authorization: Bearer $apiKey\r\nContent-Type: application/json\r\nUser-Agent: $userAgent\r\n",
            'content' => $payload,
            'timeout' => 15,
            'ignore_errors' => true,
        ],
    ]);
    $body = @file_get_contents($url, false, $context);
    $code = 0;
    if (isset($http_response_header[0]) && preg_match('#\s(\d{3})\s#', $http_response_header[0], $m)) {
        $code = (int) $m[1];
    }
    return [$code, $body, $body === false ? 'stream request failed' : ''];
}

list($status, $response, $sendError) = sendToResend($config['resend_api_key'], $payload);

if ($response === false || $status < 200 || $status >= 300) {
    error_log('[contact] Resend failed. HTTP ' . $status . ' ' . $sendError . ' ' . substr((string) $response, 0, 300));
    respond(502, false, 'We could not send your message right now. Please email Hello@deltax.solutions directly.');
}

respond(200, true, 'Message sent.');