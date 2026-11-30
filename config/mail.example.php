<?php
// SMTP settings for public/ContactEnquiry.php.
//
// Copy this file to mail.php and fill in the real password. Do not commit mail.php.
// On the server, upload mail.php to a "config" folder NEXT TO the website folder
// (one level above index.html and ContactEnquiry.php), so it can't be opened in a browser:
//
//   config/mail.php
//   <website folder>/index.html
//   <website folder>/ContactEnquiry.php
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
