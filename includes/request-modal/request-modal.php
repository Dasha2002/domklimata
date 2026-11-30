<dialog class="modal-layer" id="request-dialog" aria-labelledby="request-title">
    <div class="modal-panel request-dialog">
        <div class="dialog-heading"><span class="modal-kicker"><?= icon('leaf') ?> Поможем выбрать с уверенностью</span><button class="icon-button" type="button" data-close-dialog aria-label="Закрыть заявку"><?= icon('close') ?></button></div>
        <div class="request-layout">
            <div class="request-product"><span class="eyebrow">Ваше решение для комфорта</span>
                <h2 id="request-title">Оставить заявку</h2>
                <div class="request-product-image"><img id="request-product-image" src="/assets/product-1.webp" width="500" height="330" alt="Выбранный кондиционер"></div><span class="product-brand" id="request-brand">AXIOMA</span>
                <h3 id="request-product-name">Поможем с подбором оборудования</h3>
                <p id="request-product-model"></p><strong class="request-price" id="request-product-price">Уточним стоимость и наличие</strong>
                <div class="request-benefits"><span><?= icon('check') ?> Проверим, подходит ли модель вашему помещению</span><span><?= icon('check') ?> Уточним комплектацию, наличие и гарантию</span><span><?= icon('check') ?> При необходимости рассчитаем доставку и монтаж</span></div>
                <div class="request-help"><?= icon('phone') ?><span>Есть вопросы? Позвоните нам<a href="tel:+73422717711">+7 (342) 271-77-11</a><small>Пн–Пт: 9:00–18:00</small></span></div>
            </div>
            <form class="modal-form" id="product-request-form" data-email-form>
                <h3>Расскажите, что вам нужно</h3>
                <p class="form-intro">Модель уже добавлена в заявку. Укажите контакты и параметры помещения.</p><input type="hidden" name="product" id="request-product-value"><input type="hidden" name="model" id="request-model-value">
                <div class="form-row"><label>Ваше имя<input type="text" name="name" autocomplete="name" placeholder="Как к вам обращаться" required maxlength="80"></label><label>Телефон<input type="tel" name="phone" autocomplete="tel" placeholder="+7 (___) ___-__-__" required minlength="10" maxlength="22"></label></div>
                <div class="form-row"><label>Тип помещения<select name="room">
                            <option>Квартира</option>
                            <option>Частный дом</option>
                            <option>Офис</option>
                            <option>Коммерческое помещение</option>
                        </select></label><label>Площадь, м²<input type="number" name="area" min="5" max="1000" step="1" placeholder="Например, 25"></label></div><label>Нужен ли монтаж?<select name="installation">
                        <option>Да, нужен монтаж под ключ</option>
                        <option>Только оборудование</option>
                        <option>Нужна консультация</option>
                    </select></label><label>Ваши пожелания<textarea name="message" id="product-request-message" rows="4" placeholder="Количество комнат, сроки, особенности установки…" maxlength="2000"></textarea></label><label class="consent"><input type="checkbox" name="consent" required><span>Я согласен с <a href="/politika/" target="_blank" rel="noopener noreferrer">обработкой персональных данных</a></span></label><button class="button button-primary" type="submit">Подготовить заявку <?= icon('arrow') ?></button>
                <p class="form-footnote">Без оплаты и обязательств. Заявка будет подготовлена для отправки по e-mail.</p>
                <div class="form-result" hidden role="status"><strong>Заявка подготовлена</strong>
                    <p>Откройте письмо, проверьте данные и отправьте его. Заявка ещё не отправлена.</p><a class="button button-outline" data-email-link href="mailto:info@domklimata59.ru">Открыть письмо <?= icon('mail') ?></a>
                </div>
            </form>
        </div>
    </div>
</dialog>