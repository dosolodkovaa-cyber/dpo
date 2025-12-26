document.addEventListener('DOMContentLoaded', function() {
    const menuBtn = document.querySelector('.menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuBtn) {
        menuBtn.addEventListener('click', function() {
            navMenu.classList.toggle('show');
        });
        
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('show');
            });
        });
    }
    
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 1 && value.startsWith('7')) {
                value = value.substring(1);
            }
            if (value.length > 0) {
                let formatted = '+7 ';
                if (value.length > 0) formatted += '(' + value.substring(0, 3);
                if (value.length > 3) formatted += ') ' + value.substring(3, 6);
                if (value.length > 6) formatted += '-' + value.substring(6, 8);
                if (value.length > 8) formatted += '-' + value.substring(8, 10);
                e.target.value = formatted;
            }
        });
    }
    
    const modal = document.getElementById('modal');
    const modalClose = document.querySelector('.modal-close');
    const modalBody = document.getElementById('modalBody');
    
    function openModal(content) {
        modalBody.innerHTML = content;
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
    
    function closeModal() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
    
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }
    
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            closeModal();
        }
    });
    
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            clearErrors();
            
            let isValid = true;
            
            const name = document.getElementById('name');
            if (!name.value.trim()) {
                showError('nameError', 'Введите имя');
                isValid = false;
            } else if (name.value.trim().length < 2) {
                showError('nameError', 'Имя должно содержать минимум 2 символа');
                isValid = false;
            }
            
            const phone = document.getElementById('phone');
            const phoneRegex = /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/;
            if (!phoneRegex.test(phone.value)) {
                showError('phoneError', 'Введите корректный телефон: +7 (XXX) XXX-XX-XX');
                isValid = false;
            }
            
            const service = document.getElementById('service');
            if (!service.value) {
                showError('serviceError', 'Выберите услугу');
                isValid = false;
            }
            
            if (isValid) {
                const bookingData = {
                    name: name.value.trim(),
                    phone: phone.value,
                    service: service.value,
                    comment: document.getElementById('comment').value.trim(),
                    date: new Date().toLocaleString('ru-RU')
                };
                
                saveToLocalStorage('bookings', bookingData);
                
                const serviceNames = {
                    'manicure': 'Маникюр с покрытием',
                    'extension': 'Наращивание',
                    'design': 'Дизайн ногтей'
                };
const modalContent = `
                    <h3>✅ Ваша заявка принята!</h3>
                    <div class="modal-info">
                        <p><strong>Имя:</strong> ${bookingData.name}</p>
                        <p><strong>Телефон:</strong> ${bookingData.phone}</p>
                        <p><strong>Услуга:</strong> ${serviceNames[bookingData.service] || bookingData.service}</p>
                        ${bookingData.comment ? <p><strong>Комментарий:</strong> ${bookingData.comment}</p> : ''}
                        <p><strong>Дата заявки:</strong> ${bookingData.date}</p>
                    </div>
                    <hr>
                    <p>Я свяжусь с вами в течение 30 минут для подтверждения записи.</p>
                    <button class="btn modal-btn" onclick="closeModal()">Отлично!</button>
                `;
                
                openModal(modalContent);
                bookingForm.reset();
            }
        });
    }
    
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('email').value.trim();
            const messageDiv = document.getElementById('newsletterMessage');
            
            if (validateEmail(email)) {
                const subscribers = JSON.parse(localStorage.getItem('subscribers') || '[]');
                
                if (!subscribers.some(sub => sub.email === email)) {
                    subscribers.push({
                        email: email, 
                        date: new Date().toLocaleString('ru-RU')
                    });
                    localStorage.setItem('subscribers', JSON.stringify(subscribers));
                    
                    const modalContent = `
                        <h3>📧 Спасибо за подписку!</h3>
                        <div class="modal-info">
                            <p>Вы подписались на email: <strong>${email}</strong></p>
                            <p>Теперь вы будете первыми узнавать о наших акциях и новинках.</p>
                        </div>
                        <button class="btn modal-btn" onclick="closeModal()">Продолжить</button>
                    `;
                    
                    openModal(modalContent);
                    newsletterForm.reset();
                } else {
                    messageDiv.textContent = 'Этот email уже подписан';
                    messageDiv.style.color = 'orange';
                }
                
                setTimeout(() => {
                    messageDiv.textContent = '';
                }, 3000);
            } else {
                messageDiv.textContent = 'Введите корректный email';
                messageDiv.style.color = 'red';
            }
        });
    }
    
    window.addEventListener('scroll', function() {
        const blocks = document.querySelectorAll('.block');
        blocks.forEach(block => {
            const blockTop = block.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (blockTop < windowHeight - 100) {
                block.style.opacity = '1';
                block.style.transform = 'translateY(0)';
            }
        });
    });

    document.querySelectorAll('.block').forEach(block => {
        block.style.opacity = '0';
        block.style.transform = 'translateY(20px)';
        block.style.transition = 'opacity 0.5s, transform 0.5s';
    });
   
    document.querySelectorAll('img').forEach(img => {
        img.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.transition = 'transform 0.3s';
        });
        
        img.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    window.scrollTo({
                        top: target.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
});

function showError(elementId, message) {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = message;
        element.style.color = '#e74c3c';
    }
}

function clearErrors() {
    document.querySelectorAll('.error').forEach(el => {
        el.textContent = '';
    });
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function saveToLocalStorage(key, data) {
    let items = JSON.parse(localStorage.getItem(key) || '[]');
    items.push(data);
    localStorage.setItem(key, JSON.stringify(items));
}

window.closeModal = function() {
    const modal = document.getElementById('modal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
};
