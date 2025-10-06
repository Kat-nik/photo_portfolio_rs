document.addEventListener('DOMContentLoaded', function() {
  const burger = document.querySelector('.hamburger');
  const menu = document.querySelector('.nav__links-list');

  burger.addEventListener('click', function() {
    burger.classList.toggle('open');
    menu.classList.toggle('active');

    document.body.style.overflow = menu.classList.contains('active') ? 'hidden' : '';
  });

  // Закрытие меню при клике на ссылку
  const navLinks = document.querySelectorAll('.list__item-link');
  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      burger.classList.remove('open');
      menu.classList.remove('active');
      document.body.style.overflow = "";
    });
  })



  // Аккардион


  const detailsItems = document.querySelectorAll('.accordion__details');
  const storageKey = 'openFaqIndex';

  // Получаем сохраненное состояние из sessionStorage
  let savedIndex = sessionStorage.getItem(storageKey);

  if (savedIndex === null) {
    // Первая загрузка в сессии — открываем только первый
    detailsItems.forEach((detail, i) => {
      if (i === 0) {
        detail.setAttribute('open', '');
      } else {
        detail.removeAttribute('open');
      }
    });
  } else if (savedIndex === 'null') {
    // Все закрыты
    detailsItems.forEach(detail => detail.removeAttribute('open'));
  } else {
    // Восстанавливаем состояние с открытым аккордеоном по индексу
    const index = parseInt(savedIndex, 10);
    detailsItems.forEach((detail, i) => {
      if (i === index) {
        detail.setAttribute('open', '');
      } else {
        detail.removeAttribute('open');
      }
    });
  }

  // Добавляем обработчики toggle для сохранения состояния
  detailsItems.forEach((detail, index) => {
    detail.addEventListener('toggle', () => {
      // Ищем открытый элемент
      const openIndex = Array.from(detailsItems).findIndex(d => d.hasAttribute('open'));
      if (openIndex === -1) {
        // Все закрыты — сохраняем 'null'
        sessionStorage.setItem(storageKey, 'null');
      } else {
        // Сохраняем индекс открытого
        sessionStorage.setItem(storageKey, openIndex);
        // Закрываем все остальные
        detailsItems.forEach((d, i) => {
          if (i !== openIndex && d.hasAttribute('open')) {
            d.removeAttribute('open');
          }
        });
      }
    });
  });

  // Модальное окно

  const openModalButton = document.querySelectorAll('.card__btn');
  const form = document.querySelector('.footer__wrapper');
  const formModal = document.querySelector('.footer__form');
  const buttonForm = document.querySelector('.form__submit-btn');


  const formParent = form.parentNode;
  const formNextSibling = form.nextSibling;

  openModalButton.forEach(button => {
    button.addEventListener('click', () => {
      const backdrop = document.createElement('div');
      backdrop.className = 'backdrop';

      // Создаём контейнер для модалки
      const modalContainer = document.createElement('div');
      modalContainer.className = 'modal';

      // Создаём крестик закрытия
      const cross = document.createElement('button');
      cross.setAttribute('type', 'button'); // не submit, чтобы не отправлял форму
      cross.className = 'modal-cross';
      // cross.textContent = '×'; // например, крестик через символ

      // Помещаем форму и крестик в модалку
      formParent.removeChild(form); // убираем форму из исходного места
      modalContainer.appendChild(form);
      modalContainer.appendChild(cross);

      // Добавляем на страницу
      document.body.appendChild(backdrop);
      document.body.appendChild(modalContainer);

      // Добавляем класс для стилизации формы в модалке
      formModal.classList.add('modal-form');

      document.body.style.overflow = 'hidden';

      // Функция закрытия модалки — чтобы код не дублировать
      function closeModal() {
        // Удаляем модалку и фон
        if (modalContainer.parentNode) {
          modalContainer.parentNode.removeChild(modalContainer);
        }
        if (backdrop.parentNode) {
          backdrop.parentNode.removeChild(backdrop);
        }

        // Возвращаем форму обратно
        if (formNextSibling) {
          formParent.insertBefore(form, formNextSibling);
        } else {
          formParent.appendChild(form);
        }

        // Убираем класс и разблокируем скролл
        formModal.classList.remove('modal-form');
        document.body.style.overflow = '';
      }

      // Закрытие по клику на фон
      backdrop.addEventListener('click', closeModal);

      // Закрытие по клику на крестик
      cross.addEventListener('click', closeModal);

      // Закрытие по клику на кнопку внутри формы
      buttonForm.addEventListener('click', closeModal);
    });
  });
});