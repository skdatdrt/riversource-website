<?php
declare(strict_types=1);

ini_set('display_errors', '0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

const INBOX = 'info@riversourcecap.com';

function respond(int $status, string $message = ''): void
{
    http_response_code($status);
    echo json_encode(['ok' => $status === 200, 'message' => $message]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    respond(405);
}

if (($_SERVER['HTTP_SEC_FETCH_SITE'] ?? 'same-origin') !== 'same-origin'
    || ($_POST['website'] ?? '') !== '') {
    respond(403);
}

function field(string $key, int $limit, bool $required = false): string
{
    $value = $_POST[$key] ?? '';
    if (!is_string($value) || strlen($value) > 4 * $limit || !preg_match('//u', $value)
        || ($key !== 'message' && preg_match('/[\x00-\x1f\x7f]/', $value))) {
        respond(422, 'Please check the form fields and try again.');
    }
    $value = trim(str_replace(["\r\n", "\r"], "\n", $value));
    if ($required && $value === '') {
        respond(422, 'Please enter your first name, email address and message.');
    }
    if (preg_match_all('/./us', $value) > $limit) {
        respond(422, 'Please shorten your entry and try again.');
    }
    return $value;
}

$first = field('first_name', 100, true);
$last = field('last_name', 100);
$email = field('email', 254, true);
$phone = field('phone', 40);
$message = field('message', 5000, true);

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(422, 'Please enter a valid email address.');
}
if ($phone !== '' && (!preg_match('/^\+?[0-9(). -]+$/D', $phone)
    || !preg_match('/^[0-9]{7,15}$/D', preg_replace('/\D/', '', $phone)))) {
    respond(422, 'Please check your phone number, or leave it blank.');
}

// Keep only short-lived counters outside the website, never the submitted details.
function limitEnquiries(): void
{
    $path = sys_get_temp_dir() . '/riversource-' . hash('sha256', __DIR__) . '.json';
    $file = fopen($path, 'c+');
    if (!$file || !flock($file, LOCK_EX)) {
        respond(503);
    }
    $now = time();
    $key = hash('sha256', $_SERVER['REMOTE_ADDR']);
    $counts = json_decode(stream_get_contents($file), true) ?: [];
    foreach ($counts as $id => $counter) {
        if ($counter['until'] <= $now) {
            unset($counts[$id]);
        }
    }
    $counts[$key] ??= ['until' => $now + 600, 'count' => 0];
    if (++$counts[$key]['count'] > 5) {
        fclose($file);
        header('Retry-After: ' . ($counts[$key]['until'] - $now));
        respond(429, 'Too many enquiries. Please wait a few minutes before trying again.');
    }
    $data = json_encode($counts);
    if (!rewind($file) || !ftruncate($file, 0) || fwrite($file, $data) !== strlen($data)) {
        respond(503);
    }
    fclose($file);
}

limitEnquiries();

$submitted = new DateTimeImmutable('now', new DateTimeZone('Asia/Kolkata'));
$body = implode("\n", [
    'Riversource Capital website enquiry',
    'Submitted ' . $submitted->format('d M Y, H:i') . ' IST',
    '',
    "First name: $first",
    "Last name: $last",
    "Email: $email",
    "Phone: $phone",
    '',
    'Message',
    $message,
]);

$headers = [
    'From' => 'Riversource Capital Website <' . INBOX . '>',
    'Reply-To' => $email,
    'MIME-Version' => '1.0',
    'Content-Type' => 'text/plain; charset=UTF-8',
    'Content-Transfer-Encoding' => 'base64',
];
$encoded = chunk_split(base64_encode(str_replace("\n", "\r\n", $body)), 68);
if (!function_exists('mail') || !mail(INBOX, 'New Website Enquiry - Riversource Capital', $encoded, $headers)) {
    respond(503);
}
respond(200);
