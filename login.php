<?php
$conn = new mysqli("localhost", "root", "", "club");

if ($conn->connect_error) {
    die("Database connection failed");
}

$username = $_POST['username'];
$password = $_POST['password'];

$sql = "SELECT * FROM users WHERE username = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("s", $username);
$stmt->execute();
$result = $stmt->get_result();

if ($user = $result->fetch_assoc()) {
    if ($password == $user['password']) {
        header("Location: clubs.html");
        exit();
    } else {
        echo "Wrong password";
    }
} else {
    echo "User not found";
}
?>
