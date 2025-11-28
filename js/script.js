const menuBtn = document.getElementById('menuBtn');
const navMenu = document.getElementById('navMenu');

menuBtn.addEventListener('click', () => {
    menuBtn.classList.toggle('open');
    navMenu.classList.toggle('show');
});

document.querySelectorAll('.city-btn').forEach(button => {
    button.addEventListener('click', () => {
        document.querySelectorAll('.city-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        button.classList.add('active');
    });
});


document.querySelectorAll('.faq-question').forEach(button => {
    button.addEventListener('click', () => {
        const faqItem = button.parentElement;
        const answer = faqItem.querySelector('.faq-answer');
        

        document.querySelectorAll('.faq-item').forEach(item => {
            if (item !== faqItem) {
                item.querySelector('.faq-answer').style.maxHeight = null;
                item.querySelector('.faq-question').classList.remove('active');
            }
        });
        

        if (answer.style.maxHeight) {
            answer.style.maxHeight = null;
            button.classList.remove('active');
        } else {
            answer.style.maxHeight = answer.scrollHeight + "px";
            button.classList.add('active');
        }
    });
});


document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
            
            if (window.innerWidth <= 768) {
                menuBtn.classList.remove('open');
                navMenu.classList.remove('show');
            }
        }
    });
});