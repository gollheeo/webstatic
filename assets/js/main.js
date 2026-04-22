document.addEventListener('DOMContentLoaded', function () {
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');
    let index = 0;

    function showSlide(i) {
        slides.forEach((s, idx) => {
            s.classList.toggle('active', idx === i);
        });
    }

    function next() {
        index = (index + 1) % slides.length;
        showSlide(index);
    }

    function prev() {
        index = (index - 1 + slides.length) % slides.length;
        showSlide(index);
    }

    if (slides.length > 0) {
        showSlide(index);
        setInterval(next, 5000);
    }

    if (nextBtn) nextBtn.addEventListener('click', next);
    if (prevBtn) prevBtn.addEventListener('click', prev);
});