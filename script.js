// EmailJS init
emailjs.init("C8mbuCGcyd7wZHrh0");

// Модалка
document.getElementById("openModal").onclick = () => {
    document.getElementById("modal").style.display = "block";
};

document.getElementById("closeModal").onclick = () => {
    document.getElementById("modal").style.display = "none";
};

window.onclick = (e) => {
    if (e.target === document.getElementById("modal")) {
        document.getElementById("modal").style.display = "none";
    }
};

// Отправка формы
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const status = document.getElementById("status");

    emailjs.send("service_ahqwwc1", "template_v01a7ui", {
        name: this.name.value,
        phone: this.phone.value,
        message: this.message.value
    })
    .then(() => {
        status.textContent = "Заявка успешно отправлена!";
        this.reset();
    })
    .catch(() => {
        status.textContent = "Ошибка отправки.";
        status.style.color = "red";
    });
});

// Анимации при скролле
const animatedElements = document.querySelectorAll(".fade-in, .slide-up");

function checkAnimation() {
    animatedElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 50) {
            el.style.animationPlayState = "running";
        }
    });
}

window.addEventListener("scroll", checkAnimation);
checkAnimation();
