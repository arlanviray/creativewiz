<?php
//session_start();
require_once("twitteroauth/twitteroauth.php"); //Path to twitteroauth library
 
$twitteruser = "GilletteVenusUK";
$notweets = 2;
$consumerkey = ""; // removed: old Twitter API v1.1 credentials
$consumersecret = ""; // removed: old Twitter API v1.1 credentials
$accesstoken = ""; // removed: old Twitter API v1.1 credentials
$accesstokensecret = ""; // removed: old Twitter API v1.1 credentials
 
function getConnectionWithAccessToken($cons_key, $cons_secret, $oauth_token, $oauth_token_secret) {
  $connection = new TwitterOAuth($cons_key, $cons_secret, $oauth_token, $oauth_token_secret);
  return $connection;
}
 
$connection = getConnectionWithAccessToken($consumerkey, $consumersecret, $accesstoken, $accesstokensecret);
 
$tweets = $connection->get("https://api.twitter.com/1.1/statuses/user_timeline.json?screen_name=".$twitteruser."&count=".$notweets);
 
echo json_encode($tweets);
?>