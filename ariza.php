<?php
header('Content-Type: application/json; charset=utf-8');

function javob($ok, $xabar) {
    echo json_encode(['ok' => $ok, 'xabar' => $xabar], JSON_UNESCAPED_UNICODE);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') javob(false, 'Noto‘g‘ri so‘rov.');

function maydon($nom) {
    return trim(str_replace(["\r", "\n", "|"], ' ', (string)($_POST[$nom] ?? '')));
}

$ism = maydon('ism');
$telefon = maydon('telefon');
$model = maydon('model');

if ($ism === '' || !preg_match('/^\+?[0-9 ()-]{7,20}$/', $telefon)) {
    javob(false, 'Ism va telefon raqamini to‘g‘ri kiriting.');
}

// Fayl .php: brauzerda ochilsa, mazmuni ko‘rinmaydi
$fayl = __DIR__ . '/arizalar.php';
if (!file_exists($fayl)) file_put_contents($fayl, "<?php exit; ?>\n");

$qator = date('Y-m-d H:i') . " | $ism | $telefon | $model\n";
if (file_put_contents($fayl, $qator, FILE_APPEND | LOCK_EX) === false) {
    javob(false, 'Saqlashda xatolik yuz berdi.');
}
javob(true, 'Arizangiz qabul qilindi. Tez orada bog‘lanamiz.');
