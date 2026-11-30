/* Переключатель монтажа и квиз вентиляции. Отправка — через общий диалог сайта. */
document.addEventListener('DOMContentLoaded', function () {
  var switcher = document.querySelector('[data-installation-switcher]');
  if (switcher) {
    var tabs = Array.from(switcher.querySelectorAll('[data-installation-tab]'));
    function select(tab) {
      tabs.forEach(function (item) {
        var active = item === tab;
        item.setAttribute('aria-selected', String(active));
        item.tabIndex = active ? 0 : -1;
        document.getElementById(item.getAttribute('aria-controls')).hidden = !active;
      });
    }
    tabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () { select(tab); });
      tab.addEventListener('keydown', function (event) {
        var next;
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') next = tabs[1 - index];
        if (event.key === 'Home') next = tabs[0];
        if (event.key === 'End') next = tabs[tabs.length - 1];
        if (next) { event.preventDefault(); select(next); next.focus(); }
      });
    });
  }
  var quiz = document.querySelector('[data-ventilation-quiz]');
  if (!quiz) return;
  var steps = Array.from(quiz.querySelectorAll('[data-quiz-step]'));
  var result = quiz.querySelector('[data-quiz-result]');
  var back = quiz.querySelector('[data-quiz-back]');
  var next = quiz.querySelector('[data-quiz-next]');
  var error = quiz.querySelector('[data-quiz-error]');
  var progress = quiz.querySelector('progress');
  var current = 0;
  function value(name) {
    var checked = quiz.querySelector('input[name="' + name + '"]:checked');
    if (!checked) return '';
    if (checked.value === 'Свой вариант') return quiz.querySelector('[data-quiz-other="' + name + '"] input').value.trim();
    return checked.value;
  }
  var transition;
  var initialized = false;
  function show() {
    var container = quiz.querySelector('.ventilation-quiz__form');
    var oldHeight = container.getBoundingClientRect().height;
    if (transition) transition.cancel();
    steps.forEach(function (step, index) { step.hidden = current !== index; });
    result.hidden = current !== steps.length;
    back.hidden = current === 0;
    next.hidden = current === steps.length;
    next.textContent = current === steps.length - 1 ? 'Получить решение' : 'Далее';
    progress.value = Math.min(current + 1, steps.length);
    quiz.querySelector('[data-quiz-progress]').textContent = current === steps.length ? 'Ваш предварительный подбор' : 'Вопрос ' + (current + 1) + ' из ' + steps.length;
    error.hidden = true;
    if (current === steps.length) {
      result.querySelector('[name="quiz_answers"]').value = JSON.stringify({place: value('place'), system: value('system'), cooling: value('cooling')});
    }
    if (initialized && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      transition = container.animate([{height: oldHeight + 'px'}, {height: container.getBoundingClientRect().height + 'px'}], {duration: 320, easing: 'cubic-bezier(.22,1,.36,1)'});
      (current === steps.length ? result : steps[current]).animate([{opacity: 0, transform: 'translateY(8px)'}, {opacity: 1, transform: 'translateY(0)'}], {duration: 300, easing: 'ease-out'});
    }
    initialized = true;
  }
  next.addEventListener('click', function () {
    var field = steps[current];
    var name = field.querySelector('input[type="radio"]').name;
    if (!value(name)) { error.hidden = false; return; }
    current += 1; show();
  });
  back.addEventListener('click', function () { current = Math.max(0, current - 1); show(); });
  quiz.addEventListener('change', function (event) {
    error.hidden = true;
    quiz.querySelectorAll('[data-quiz-other]').forEach(function (group) {
      var selected = quiz.querySelector('input[name="' + group.dataset.quizOther + '"]:checked');
      group.hidden = !selected || selected.value !== 'Свой вариант';
    });
    if (current < steps.length && steps[current].contains(event.target) && value(steps[current].querySelector('input[type=radio]').name)) {
      current += 1; show();
    }
  });
  show();
});
