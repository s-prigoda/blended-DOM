// // 1 - отримай body елемент і виведи його в консоль;
// const body = document.querySelector('body');
// console.log(body);

// // 2 - отримай елемент id="title" і виведи його в консоль;

// const title = document.querySelector('#title');
// console.log(title);

// // 3 - отримай елемент class="list" і виведи його в консоль;

// const listElem = document.querySelector('.list');
// console.log(listElem);

// // 4 - отримай всі елементи з атрибутом data-topic і виведи їх в консоль;

// const dataElem = document.querySelectorAll('[data-topic]');
// console.log(dataElem);

// // 5 - отримай перший елемент з списку всіх елементів з атрибутом data-topic і виведи його в консоль;

// // const firstDataElem = document.querySelector('[data-topic]');
// // const firstDataElem = dataElem[0];
// const firstDataElem = listElem.firstElementChild;

// console.log(firstDataElem);

// // 6 - отримай останній елемент з списку всіх елементів з атрибутом data-topic і виведи його в консоль;

// // const lastElemData = dataElem[dataElem.length - 1];
// const lastElemData = listElem.lastElementChild;

// console.log(lastElemData);

// // 7 - який елемент є сусідом для h1? Знайти і виведи його в консоль;

// const siblingTitle = title.nextElementSibling;
// console.log(siblingTitle);

// // 8 - по тегу h3 знайти всі заголовки та виведи їх у консоль;
// // 9 - для кожного елмента h3 додай class="active", який змінить колір заголовка на червоний колір

// const allTitles = document.querySelectorAll('h3');
// // console.log(allTitles);
// allTitles.forEach(title => {
//   console.log(title.textContent);
//   title.classList.add('active');
// });

// // 10 - знайти елемент li який має атрибут data-topic з значенням "navigation" і виведи його в консоль;

// const dataNavElem = document.querySelector('[data-topic="navigation"]');
// console.log(dataNavElem);

// // 11 - додай для знайденого елемента data-topic="navigation" атрибут style і зроби його backgroundColor жовтим

// dataNavElem.style.backgroundColor = 'yellow';

// // 12 - у елемента data-topic="navigation" знайди елемент р і зміни його текст на "Я змінив тут текст!".

// // const pElem = dataNavElem.querySelector('p');
// const pElem = document.querySelector('[data-topic="navigation"] > p');
// pElem.textContent = 'Я змінив тут текст!';

// // 13 - створи const currentTopic = "manipulation"; після цього знайди елемент у якогоо атрибут data-topic має значення, яке зберігається у змінній currentTopic і виведи його в консоль;

// const currentTopic = 'manipulation';
// const dataManElem = document.querySelector(`[data-topic='${currentTopic}']`);
// console.log(dataManElem);

// // 14 - додай до знайденого елемента атрибут style і зроби його backgroundColor блакитним;

// dataManElem.style.backgroundColor = 'blue';
// // 15 - знайти в документі заголовок, який має class="completed" і виведи його в консоль;

// const completedElem = document.querySelector('h3.completed');
// console.log(completedElem);

// // 16 - видали елемент li в якому знаходиться заголовок, який має class="completed"

// completedElem.closest('li').remove();

// // 17 - після заголовка h1 (перед списком) додай новий елемент p і задай йому наступний текст: "Об'єктна модель документа (Document Object Model)"

// // const createEl = document.createElement('p');
// // createEl.textContent = "Об'єктна модель документа (Document Object Model)";
// // title.after(createEl);

// const markup = "<p>Об'єктна модель документа (Document Object Model)</p>";
// title.insertAdjacentHTML('afterend', markup);
// // 18 - додай новий елемент списку у кінець списка, його заголовок це - "Властивість innerHTML" а опис (р) - "Ще один спосіб створити DOM-елементи і помістити їх в дерево - це використовувати рядки з тегами і дозволити браузеру зробити всю важку роботу". тобто, потрібно створити елемент LI потім наповнити H3 та P і готову LI закинути у кінець списку

// // const newP = document.createElement('p');
// // const newLi = document.createElement('li');
// // const newH3 = document.createElement('h3');

// // newP.textContent =
// //   'Ще один спосіб створити DOM-елементи і помістити їх в дерево - це використовувати рядки з тегами і дозволити браузеру зробити всю важку роботу';
// // newH3.textContent = 'Властивість innerHTML';

// // newLi.append(newH3, newP);
// // listElem.append(newLi);
// // 19 - зроби це саме, але використовуй шаблонні рядки та метод insertAdjacentHTML()
// const markup2 =
//   '<li><h3>Властивість innerHTML</h3><p>Ще один спосіб створити DOM-елементи і помістити їх в дерево - це використовувати рядки з тегами і дозволити браузеру зробити всю важку роботу</p></li>';
// listElem.insertAdjacentHTML('beforeend', markup2);
// // 20 - очисти список
// listElem.innerHTML = '';

// // task-3

// // Form Events, Input, Focus, Blur and Submit.

// // Використовуй шаблон форми з файлу html.

// // 1 - При події `input`, якщо користувач ввів в поле більше
// // 6 символів то додати клас `success`. Якщо ж символів менше аніж 6,
// // то клас `error`

// // 2 - При події `focus` зроби перевірку на пустоту поля інпута,
// // якщо ж поле пусте, то зроби `outline` => `'3px solid red'`,
// // якщо при фокусі поле непусте, то `outline` => `'3px solid green'`

// // 3 - При події `blur` зроби перевірку на пустоту поля інпута,
// // якщо ж поле пусте, то зроби `outline` => `'3px solid red'`,
// // якщо при фокусі поле непусте, то `outline` => `'3px solid lime'`

// // 4 - При події `submit`. Відміни поведінку браузера по змовчуванню.
// // Дістань данні з інпуту і чек боксу, зроби перевірку,
// // що інпут не порожній, також, що нажатий чек бокс у положення true,
// // якщо користувач все виконав вірно, збери данні (userName)
// // у обьект і виведи у консоль. У разі, якщо користувач не виконав
// // одну із умов, виведи повідомлення. Також при події інпут реалізуй додавання
// // ім`я користувача у span, замість слова "Anonymous".
// // Якщо користувач ввів ім`я, а потім видалив, зроби так,
// // щоб на місце повернулось дефолтне знаяення "Anonymous".
// // При відправці форми, очисти інпут, верни чек бокс у положення
// // false, верни дефолтне значення "Anonymous" у span.

// const form = document.querySelector('.js-contact-form');
// const userNameInput = document.querySelector('.js-username-input');

// userNameInput.addEventListener('input', handleUserNameInput);

// function handleUserNameInput(event) {
//   // userNameInput === event.target.value те саме.

//   const inputValue = event.target.value.trim();
//   console.log(inputValue);

//   if (inputValue.length > 6) {
//     userNameInput.classList.add('success');
//   }
// }
