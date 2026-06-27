document.addEventListener('DOMContentLoaded', () => {
    const bookTableBtn = document.getElementById('bookTableBtn');
    
    if(bookTableBtn) {
        bookTableBtn.addEventListener('click', (e) => {
            e.preventDefault();
            alert('Booking system integration pending. Please call us to book a table!');
        });
    }

    const addButtons = document.querySelectorAll('.btn-add');
    addButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.target.closest('.dish-card');
            const dishName = card.querySelector('h3').innerText;
            alert(`${dishName} added to cart!`);
        });
    });

    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if(href !== "#") {
                e.preventDefault();
                document.querySelector(href).scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
