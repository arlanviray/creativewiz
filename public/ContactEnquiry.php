<?php

    // Import PHPMailer classes
    use PHPMailer\PHPMailer\PHPMailer;
    use PHPMailer\PHPMailer\Exception;
    use PHPMailer\PHPMailer\SMTP;

    require "vendor/phpmailer/src/PHPMailer.php";
    require "vendor/phpmailer/src/Exception.php";
    require "vendor/phpmailer/src/SMTP.php";
    require "vendor/Autoloader.php";

    header("Content-Type: application/json; charset=UTF-8");

    function respond($sent, $message, $status = 200) {
        http_response_code($status);
        echo json_encode(["sent" => $sent, "message" => $message]);
        exit;
    }

    // Only accept POST requests
    if ($_SERVER["REQUEST_METHOD"] !== "POST") {
        respond(false, "Method not allowed.", 405);
    }

    // SMTP settings live in _private/ (blocked from the web by its .htaccess) and outside Git.
    // The website folder is the top of the hosting space, so there is no folder above it to use.
    // See config/mail.example.php.
    $configFile = __DIR__ . "/_private/mail.php";
    if (!is_readable($configFile)) {
        error_log("ContactEnquiry: missing mail config at " . $configFile);
        respond(false, "Something went wrong. Please try again later.", 500);
    }
    $config = require $configFile;

    $input   = json_decode(file_get_contents("php://input"), true);
    $name    = trim((string) ($input["name"] ?? ""));
    $email   = trim((string) ($input["email"] ?? ""));
    $message = trim((string) ($input["message"] ?? ""));
    $website = trim((string) ($input["website"] ?? "")); // honeypot: real visitors never fill this in
    $debug   = false;

    // Bots fill in the hidden field; pretend it worked so they don't retry
    if ($website !== "") {
        respond(true, "Thank you for contacting Creativewiz! We'll get back to you shortly.");
    }

    // Server-side validation (the browser checks can be bypassed)
    if ($name === "" || $email === "" || $message === "") {
        respond(false, "Please fill in your name, email address and message.", 422);
    }
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        respond(false, "Please enter a valid email address.", 422);
    }
    if (mb_strlen($name) > 100 || mb_strlen($email) > 254 || mb_strlen($message) > 5000) {
        respond(false, "Your message is too long.", 422);
    }

    // Escape everything that goes into the HTML email
    $safeName    = htmlspecialchars($name, ENT_QUOTES, "UTF-8");
    $safeEmail   = htmlspecialchars($email, ENT_QUOTES, "UTF-8");
    $safeMessage = nl2br(htmlspecialchars($message, ENT_QUOTES, "UTF-8"));

    try {
        // Create instance of PHPMailer class
        $mail = new PHPMailer(true);
        if ($debug) {
            // issue a detailed log
            $mail->SMTPDebug = SMTP::DEBUG_SERVER;
        }

        // Authentication with SMTP
        $mail->isSMTP();
        $mail->SMTPAuth = true;

        // Login
        $mail->Host = $config["host"];
        $mail->Port = $config["port"];
        $mail->Username = $config["username"];
        $mail->Password = $config["password"];
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
        $mail->setFrom($config["from_email"], $config["from_name"]);
        $mail->addAddress($config["to_email"], $config["to_name"]);
        $mail->addReplyTo($email, $name);
        $mail->CharSet = "UTF-8";
        $mail->Encoding = "base64";
        $mail->isHTML(true);
        // A separate subject per site and visitor, so Gmail does not merge enquiries into one conversation
        $mail->Subject = "Creativewiz enquiry from " . $name;
        $mail->Body = "<b>Name:</b> " . $safeName . "<br><b>Email:</b> " . $safeEmail . "<br><b>Message:</b><br>" . $safeMessage;
        $mail->AltBody = "Name: " . $name . "\nEmail: " . $email . "\nMessage:\n" . $message;
        $mail->send();

        respond(true, "Thank you for contacting Creativewiz! We'll get back to you shortly.");

    } catch (Exception $e) {
        error_log("ContactEnquiry: " . $mail->ErrorInfo);
        respond(false, "Something went wrong. Please try again later.", 500);
    }
