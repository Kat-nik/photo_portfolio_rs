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
});