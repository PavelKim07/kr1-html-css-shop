// 1. Модальное окно и форма заявки
const orderDialog = document.getElementById('order-dialog');
const orderForm = document.getElementById('order-form');
const successMessage = document.getElementById('success-message');
const selectedProductInput = document.getElementById('selected-product');
const productName = document.getElementById('order-product-name');

if (orderDialog && orderForm) {
    document.querySelectorAll('button[data-product]').forEach((button) => {
        button.addEventListener('click', () => {
            if (successMessage) successMessage.hidden = true;
            orderForm.reset();
            orderForm.querySelectorAll('[aria-invalid]').forEach((field) => field.removeAttribute('aria-invalid'));
            selectedProductInput.value = button.dataset.product;
            productName.textContent = button.dataset.product;
            orderDialog.showModal();
        });
    });
    document.getElementById('close-order-dialog').addEventListener('click', () => orderDialog.close());
}

if (orderForm) {
    // Состояния ошибок и встроенная HTML-валидация.
    const fields = Array.from(orderForm.elements).filter((field) => field.willValidate);
    function showFieldState(field) {
        if (field.validity.valid) field.removeAttribute('aria-invalid');
        else field.setAttribute('aria-invalid', 'true');
    }
    orderForm.addEventListener('input', (event) => {
        if (event.target.hasAttribute('aria-invalid')) showFieldState(event.target);
        if (successMessage) successMessage.hidden = true;
    });
    orderForm.addEventListener('submit', (event) => {
        event.preventDefault();
        fields.forEach(showFieldState);
        if (!orderForm.checkValidity()) {
            orderForm.reportValidity();
            return;
        }
        // Учебный проект: серверная отправка не выполняется.
        orderForm.reset();
        fields.forEach((field) => field.removeAttribute('aria-invalid'));
        if (orderDialog) orderDialog.close();
        if (successMessage) {
            successMessage.hidden = false;
            successMessage.scrollIntoView({block: 'nearest'});
        }
    });
}

// ==========================================
// 2. Подробная карточка товара (product.html)
// ==========================================
const productTitle = document.getElementById('product-title');
const productPrice = document.getElementById('product-price');
const productDesc = document.getElementById('product-desc');
const productCategory = document.getElementById('product-category');
const productTablePrice = document.getElementById('product-table-price');
const productImage = document.getElementById('product-image');

if (productTitle) {
    // Читаем ID из ссылки (например, ?id=2)
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id') || '1';

    const products = {
        '1': {
            title: 'Товар 1 (Учебный)',
            price: '1000 руб.',
            desc: 'Это базовый учебный товар, который идеально подходит для демонстрации возможностей веб-разработки. Он отличается надежностью и доступной ценой.',
            cat: 'Базовые',
            img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=400&auto=format&fit=crop'
        },
        '2': {
            title: 'Товар 2 (Продвинутый)',
            price: '1500 руб.',
            desc: 'Продвинутая версия учебного товара с улучшенными характеристиками. Включает в себя расширенный функционал и повышенную производительность.',
            cat: 'Продвинутые',
            img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=400&auto=format&fit=crop'
        },
        '3': {
            title: 'Товар 3 (Со скидкой)',
            price: '2000 руб.',
            desc: 'Лучшее предложение месяца! Этот товар сочетает в себе премиальное качество и эксклюзивный дизайн. Специальная скидка действует ограниченное время!',
            cat: 'Акции',
            img: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?q=80&w=400&auto=format&fit=crop'
        }
    };

    if (products[productId]) {
        const data = products[productId];
        productTitle.textContent = data.title;
        productPrice.textContent = 'Цена: ' + data.price;
        productDesc.textContent = data.desc;
        productCategory.textContent = data.cat;
        productTablePrice.textContent = data.price;
        if (productImage) productImage.src = data.img;
        document.title = data.title + ' – Учебный магазин';
    }
}