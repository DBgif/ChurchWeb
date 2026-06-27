<?php
$host = "localhost";
$user = "root";
$pass = "";
$db   = "registration";

$con = new mysqli($host, $user, $pass, $db);
if ($con->connect_error) {
    die("Connection failed: " . $con->connect_error);
}

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $firstname = $_POST['firstName'] ?? '';
    $lastname  = $_POST['lastName'] ?? '';
    $age       = (int)($_POST['age'] ?? 0);
    $address   = $_POST['address'] ?? '';

    $stmt = $con->prepare("INSERT INTO `2026` (`Firstname`, `Lastname`, `Age`, `Address`) VALUES (?, ?, ?, ?)");
    $stmt->bind_param("ssis", $firstname, $lastname, $age, $address);

    if ($stmt->execute()) {
        echo "<p>Data inserted successfully!</p>";
    } else {
        echo "<p>Error: " . $stmt->error . "</p>";
    }
    $stmt->close();
}
$con->close();
?>