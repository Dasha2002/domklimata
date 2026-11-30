<?php
require_once __DIR__ . '/home-data.php';
$isInnerPage = true;
$isPrivacy = $pageKey === 'privacy';
?>
<!DOCTYPE html><html lang="ru"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#f2f8fc"><title><?= e($pageHeading) ?> | Дом Климата, Пермь</title><meta name="description" content="<?= e($pageIntro) ?>"><link rel="icon" href="/assets/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/css/style.css"><link rel="stylesheet" href="/css/<?= e($pageKey) ?>.css"><script src="/js/script.js" defer></script><script src="/js/form-select.js" defer></script><script src="/js/phone-mask.js" defer></script></head><body><a class="skip-link" href="#main">Перейти к содержимому</a>
<?php include __DIR__ . '/header/header.php'; ?>
<main id="main"><?php include __DIR__ . '/inner-hero/inner-hero.php'; include __DIR__ . '/' . $pageContent; if ($pageKey === 'installation') include __DIR__ . '/installation/installation-cases.php'; if (!$isPrivacy) include __DIR__ . '/service-cta/service-cta.php'; ?></main>
<?php include __DIR__ . '/footer/footer.php'; include __DIR__ . '/search-modal/search-modal.php'; include __DIR__ . '/calculator/calculator.php'; include __DIR__ . '/request-modal/request-modal.php'; ?>
</body></html>