(function () {
 'use strict';
 var root = document.querySelector('[data-gift-config]');
 if (!root) return;
 var designs = {home: {name:'Тёплый дом', phrase:'Тепло вашего дома'}, air:{name:'Свежий воздух',phrase:'Свежий взгляд на комфорт'}, energy:{name:'Энергия комфорта',phrase:'Пусть дома будет хорошо'}};
 var custom = root.querySelector('[data-gift-custom]');
 var greeting = root.querySelector('[data-gift-greeting]');
 var error = root.querySelector('[data-gift-error]');
 var preview = document.querySelector('[data-gift-preview]');
 function selection() {
  var amount = root.querySelector('[name="gift-amount"]:checked').value;
  return {design:root.querySelector('[name="gift-design"]:checked').value,amount:amount === 'custom' ? Number(custom.value) : Number(amount),greeting:greeting.value.trim(),format:root.querySelector('[name="gift-format"]:checked').value};
 }
 function format(amount) {return amount.toLocaleString('ru-RU') + ' ₽';}
 function update() {
  var choice=selection();
  custom.parentElement.hidden=root.querySelector('[name="gift-amount"]:checked').value!=='custom';
  preview.className='gift-card'+(choice.design==='home'?'':' gift-card--'+choice.design);
  preview.querySelector('[data-gift-phrase]').textContent=choice.greeting || designs[choice.design].phrase;
  preview.querySelector('[data-gift-type]').textContent=choice.format==='plastic'?'Подарочная карта':'Электронный сертификат';
  preview.querySelector('img').src='../img/logo'+(choice.design==='home'?'-light':'')+'.webp';
  root.querySelectorAll('[data-gift-greeting-option]').forEach(function(button){button.setAttribute('aria-pressed',String(button.getAttribute('data-gift-greeting-option')===choice.greeting));});
  var valid=Number.isInteger(choice.amount)&&choice.amount>0;
  preview.querySelector('[data-gift-sum]').textContent=valid?format(choice.amount):'Ваш номинал';
  root.querySelector('[data-gift-total]').textContent=valid?format(choice.amount):'—';
  error.hidden=true;
 }
 root.addEventListener('change',update);
 custom.addEventListener('input',update);
 greeting.addEventListener('input',update);
 root.addEventListener('click',function(event){
  var button=event.target.closest('[data-gift-greeting-option]');
  if(!button)return;
  greeting.value=button.getAttribute('data-gift-greeting-option');
  update();
 });
 document.addEventListener('click',function(event){
  var button=event.target.closest('[data-gift-request]');if(!button)return;
  var choice=selection();
  if(!Number.isInteger(choice.amount)||choice.amount<=0){event.preventDefault();event.stopImmediatePropagation();error.hidden=false;custom.focus();return;}
  var form=document.querySelector('#request-modal form');
  if(!form)return;
  var fields={gift_design:designs[choice.design].name,gift_amount:String(choice.amount),gift_format:choice.format==='plastic'?'Пластиковая карта':'Электронный сертификат',gift_greeting:choice.greeting,gift_inscription:choice.greeting||designs[choice.design].phrase};
  Object.keys(fields).forEach(function(name){var input=form.querySelector('[name="'+name+'"]');if(!input){input=document.createElement('input');input.type='hidden';input.name=name;form.appendChild(input);}input.value=fields[name];});
 },true);
 update();
})();
