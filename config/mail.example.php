<?php
// SMTP settings for public/ContactEnquiry.php.
//
// Copy this file to public/_private/mail.php and fill in the real password.
// mail.php is gitignored; public/_private/.htaccess blocks the folder from the web.
// On the server it ends up at /_private/mail.php next to ContactEnquiry.php.
return [
    "host"       => "smtp.ionos.co.uk",
    "port"       => 587,
    "username"   => "contact@creativewiz.uk",
    "password"   => "CHANGE-ME",
    "from_email" => "contact@creativewiz.uk",
    "from_name"  => "Creativewiz",
    "to_email"   => "arlan.viray@gmail.com",
    "to_name"    => "Arlan Viray",
];
