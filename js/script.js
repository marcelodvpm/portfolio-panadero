// ===== EFECTO DE APARICIÓN AL SCROLL =====
document.addEventListener('DOMContentLoaded', () => {
    const items = document.querySelectorAll('.galeria-item');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.2 });

    items.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(item);
    });

    // ===== MENSAJE DE BIENVENIDA EN CONSOLA =====
    console.log('🍞 ¡Bienvenido a la panadería artesanal!');
    console.log('📸 Recuerda reemplazar las imágenes de ejemplo con tus propias fotos.');
});