<?php
// public/contact.php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

// Only allow POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(["result" => "error", "message" => "Invalid request method"]);
    exit;
}

// Read the incoming JSON payload from Next.js
$data = json_decode(file_get_contents("php://input"), true);

$firstName = isset($data['firstName']) ? htmlspecialchars($data['firstName']) : '';
$lastName = isset($data['lastName']) ? htmlspecialchars($data['lastName']) : '';
$email = isset($data['email']) ? filter_var($data['email'], FILTER_SANITIZE_EMAIL) : '';
$phone = isset($data['phone']) ? htmlspecialchars($data['phone']) : '';
$projectType = isset($data['projectType']) ? htmlspecialchars($data['projectType']) : '';
$message = isset($data['message']) ? htmlspecialchars($data['message']) : '';

// Validation
if (empty($email) || empty($message)) {
    echo json_encode(["result" => "error", "message" => "Email and Message are required."]);
    exit;
}

// Mail Configuration
$to = "info@renewaa.com"; // Your receiving email address
$subject = "New Website Inquiry: " . $projectType;

$body = "You have received a new inquiry from the Renewaa website:\n\n";
$body .= "Name: $firstName $lastName\n";
$body .= "Email: $email\n";
$body .= "Phone: $phone\n";
$body .= "Project Type: $projectType\n\n";
$body .= "Message:\n$message\n";

$headers = "From: no-reply@renewaa.com\r\n";
$headers .= "Reply-To: $email\r\n";

// Send the email and return the exact JSON format your React component expects
if (mail($to, $subject, $body, $headers)) {
    echo json_encode(["result" => "success"]);
} else {
    echo json_encode(["result" => "error", "message" => "The server failed to send the message."]);
}
?>