<?php
// send-email.php

// Настройки
$to = "your-email@cleanhome-warsaw.pl"; // Ваш email
$subject = "Новая заявка с сайта CleanHome Warsaw";

// Получаем данные из формы
$name = htmlspecialchars($_POST['name']);
$contact = htmlspecialchars($_POST['contact']);
$message = htmlspecialchars($_POST['message']);

// Формируем email
$body = "
Новая заявка с сайта CleanHome Warsaw:

Имя: $name
Контакты: $contact
Сообщение:
$message

---
Дата: " . date('Y-m-d H:i:s') . "
IP: " . $_SERVER['REMOTE_ADDR'] . "
";

// Заголовки
$headers = "From: website@cleanhome-warsaw.pl\r\n";
$headers .= "Reply-To: $contact\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

// Отправляем
if (mail($to, $subject, $body, $headers)) {
    echo json_encode(['success' => true, 'message' => 'Message sent successfully']);
} else {
    echo json_encode(['success' => false, 'message' => 'Failed to send message']);
}
?>