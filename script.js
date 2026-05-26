const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

if (navLinks) {
    navLinks.addEventListener('click', (e) => {
        if (e.target.tagName === 'A') {
            navLinks.classList.remove('active');
        }
    });
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

const addCartBtns = document.querySelectorAll('.add-cart-btn');
let cartCount = 0;

addCartBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        cartCount++;
        const productName = this.parentElement.querySelector('h3').textContent;
        const price = this.parentElement.querySelector('.precio').textContent;
        
        alert(`✅ ${productName} agregado al carrito!\n${price}`);
        
        this.textContent = '✓ Agregado';
        this.style.background = '#4caf50';
        setTimeout(() => {
            this.textContent = 'Agregar al Carrito';
            this.style.background = '';
        }, 2000);
    });
});

const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const product = this.querySelector('select').value;
        const message = this.querySelector('textarea').value;
        
        if (!name || !email || !product || !message) {
            alert('Por favor completa todos los campos');
            return;
        }
        
        alert(`¡Gracias ${name}!\nHemos recibido tu consulta sobre ${product}.\nNos pondremos en contacto pronto a ${email}`);
        
        this.reset();
    });
}

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.producto-card, .beneficio-card, .testimonio-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

console.log('✅ Cultivamente Landing Page cargada correctamente!');