<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name = htmlspecialchars($_POST["name"]);
    echo "<h2>Привіт, $name!</h2>";
    $email = htmlspecialchars($_POST["email"]);
    echo "<p>Ваш email: $email</p>";
}