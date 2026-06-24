<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Workshop Registration</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<div class="container">
    <h2>Workshop Registration Form</h2>

    <form id="registrationForm">
        <label>Name:</label>
        <input type="text" id="name" required>

        <label>Email:</label>
        <input type="email" id="email" required>

        <label>College:</label>
        <input type="text" id="college" required>

        <button type="submit">Register</button>
    </form>

    <div id="confirmation"></div>
</div>

<script src="script.js"></script>
</body>
</html>