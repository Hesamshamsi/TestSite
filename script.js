

window.addEventListener("load", function () {

    alert("به سایت رزومه شخصی من خوش آمدید 🌸");

});
function logout(){

    let answer = confirm("آیا مطمئن هستید که می‌خواهید خارج شوید؟");

    if(answer){

        window.location.href = "login.html";

    }

}

const form = document.querySelector("form");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = document.querySelector('input[type="text"]').value.trim();

    const email = document.querySelector('input[type="email"]').value.trim();

    const message = document.querySelector("textarea").value.trim();

    if (name === "" || email === "" || message === "") {

        alert("لطفاً تمام قسمت‌ها را کامل کنید.");

        return;

    }

    alert("✅ نظر شما با موفقیت ثبت شد.");

    form.reset();

});


// =============================
// کلیک روی کارت مهارت‌ها
// =============================

const cards = document.querySelectorAll(".card");

cards.forEach(function(card){

    card.addEventListener("click",function(){

        alert("مهارت انتخاب شده: " + card.querySelector("h3").innerText);

    });

});


// =============================
// تغییر رنگ منو هنگام اسکرول
// =============================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", function () {

    if (window.scrollY > 100) {

        navbar.style.background = "#0d47a1";

    }

    else {

        navbar.style.background = "rgba(255,255,255,.85)";

    }

});


// =============================
// افکت نمایش بخش‌ها هنگام اسکرول
// =============================

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", function () {

    sections.forEach(function(section){

        const top = section.getBoundingClientRect().top;

        if(top < window.innerHeight - 100){

            section.style.opacity = "1";

            section.style.transform = "translateY(0)";

        }

    });

});


// =============================
// تنظیم اولیه بخش‌ها
// =============================

sections.forEach(function(section){

    section.style.opacity = "0";

    section.style.transform = "translateY(50px)";

    section.style.transition = "all .8s";

});