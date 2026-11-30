<?php
require_once __DIR__ . '/../home-data.php';
function v2text(string $value): string { return e(str_replace(['—', '–'], '-', $value)); }
function v2icon(string $name): string {
    $allowed = ['arrow-up-right','arrow-right','menu-2','x','sun','moon','search','phone','chevron-down','plus','minus'];
    if (!in_array($name, $allowed, true)) return '';
    $svg = file_get_contents(__DIR__ . '/../../assets/main-2/icons/' . $name . '.svg');
    $svg = preg_replace('/class="[^"]*"/', 'class="v2-icon"', $svg, 1);
    return str_replace('<svg ', '<svg aria-hidden="true" focusable="false" ', $svg);
}
$v2brands = ['daikin'=>'Daikin','midea'=>'Midea','daichi'=>'Daichi','axioma'=>'Axioma','lessar'=>'Lessar','kentatsu'=>'Kentatsu','haier'=>'Haier','royalclima'=>'Royal Clima','fujitsu'=>'Fujitsu','hisense'=>'Hisense','tosot'=>'Tosot','bosch'=>'Bosch','quattro'=>'QuattroClima','funai'=>'Funai','toshiba'=>'Toshiba','zanussi'=>'Zanussi','electrolux'=>'Electrolux','ballu'=>'Ballu','hitachi'=>'Hitachi','lg'=>'LG'];

// Пунктуация второго варианта применяется только к его копии данных.
$faqs = array_map(fn($item) => array_map(fn($text) => str_replace(['—', '–'], '-', $text), $item), $faqs);
