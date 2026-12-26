
var themeBtn = document.getElementById("theme-toggle-button");

if (localStorage.getItem("theme") == "light") {
  document.documentElement.classList.remove("dark");
}

themeBtn.onclick = function () {
  document.documentElement.classList.toggle("dark");

  if (document.documentElement.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
    themeBtn.setAttribute("aria-pressed", "true");
  } else {
    localStorage.setItem("theme", "light");
    themeBtn.setAttribute("aria-pressed", "false");
  }
};

var navLinks = document.querySelectorAll(".nav-links a");
var navBox = document.querySelector(".nav-links");

function setActiveLink() {
  var scrollPos = window.scrollY + 200;
  var lastId = "";

  for (var i = 0; i < navLinks.length; i++) {
    var href = navLinks[i].getAttribute("href");
    var sec = document.getElementById(href.replace("#", ""));

    if (sec != null && scrollPos >= sec.offsetTop) {
      lastId = href;
    }
  }

  for (var j = 0; j < navLinks.length; j++) {
    navLinks[j].classList.remove("active");
    if (navLinks[j].getAttribute("href") == lastId) {
      navLinks[j].classList.add("active");
    }
  }
}

window.addEventListener("scroll", setActiveLink);
setActiveLink();

var menuBtn = document.getElementById("mobile-menu-btn");

menuBtn.onclick = function () {
  navBox.classList.toggle("active");
};

for (var i = 0; i < navLinks.length; i++) {
  navLinks[i].onclick = function () {
    navBox.classList.remove("active");
  };
}

var filterBtns = document.querySelectorAll(".portfolio-filter");
var projects = document.querySelectorAll(".portfolio-item");

var btnNormal =
  "portfolio-filter px-8 py-3 rounded-xl bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold transition-all duration-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700";
var btnActive =
  "portfolio-filter active px-8 py-3 rounded-xl bg-linear-to-r from-primary to-secondary text-white font-bold transition-all duration-300 hover:shadow-lg hover:shadow-primary/50";

for (var b = 0; b < filterBtns.length; b++) {
  filterBtns[b].onclick = function () {
    var filter = this.getAttribute("data-filter");

    for (var j = 0; j < filterBtns.length; j++) {
      filterBtns[j].className = btnNormal;
      filterBtns[j].setAttribute("aria-pressed", "false");
    }

    this.className = btnActive;
    this.setAttribute("aria-pressed", "true");

    for (var k = 0; k < projects.length; k++) {
      var cat = projects[k].getAttribute("data-category");
      if (filter == "all" || filter == cat) {
        projects[k].style.display = "block";
      } else {
        projects[k].style.display = "none";
      }
    }
  };
}

var track = document.getElementById("testimonials-carousel");
var cards = document.querySelectorAll(".testimonial-card");
var dotsBox = document.getElementById("carousel-dots");
var nextBtn = document.getElementById("next-testimonial");
var prevBtn = document.getElementById("prev-testimonial");
var cardIndex = 0;

function cardsInView() {
  if (window.innerWidth >= 1024) {
    return 3;
  } else if (window.innerWidth >= 640) {
    return 2;
  } else {
    return 1;
  }
}

function lastIndex() {
  return cards.length - cardsInView();
}

function makeDots() {
  dotsBox.innerHTML = "";

  for (var i = 0; i <= lastIndex(); i++) {
    var dot = document.createElement("button");
    dot.setAttribute("type", "button");
    dot.setAttribute("role", "tab");
    dot.setAttribute("data-index", i);
    dot.setAttribute("aria-label", "التوصية " + (i + 1));
    dot.onclick = function () {
      cardIndex = Number(this.getAttribute("data-index"));
      moveCarousel();
    };
    dotsBox.appendChild(dot);
  }
}

function moveCarousel() {
  if (cardIndex < 0) {
    cardIndex = 0;
  }
  if (cardIndex > lastIndex()) {
    cardIndex = lastIndex();
  }

  var step = cards[0].offsetWidth;
  track.style.transform = "translateX(" + cardIndex * step + "px)";

  var dots = dotsBox.querySelectorAll("button");
  for (var i = 0; i < dots.length; i++) {
    if (i == cardIndex) {
      dots[i].className =
        "carousel-indicator w-8 h-3 rounded-full bg-accent transition-all duration-300 cursor-pointer";
      dots[i].setAttribute("aria-selected", "true");
    } else {
      dots[i].className =
        "carousel-indicator w-3 h-3 rounded-full bg-slate-400 dark:bg-slate-600 transition-all duration-300 hover:scale-125 cursor-pointer";
      dots[i].setAttribute("aria-selected", "false");
    }
  }
}

nextBtn.onclick = function () {
  cardIndex = cardIndex + 1;
  moveCarousel();
};

prevBtn.onclick = function () {
  cardIndex = cardIndex - 1;
  moveCarousel();
};

makeDots();
moveCarousel();

window.addEventListener("resize", function () {
  makeDots();
  moveCarousel();
});

var gearBtn = document.getElementById("settings-toggle");
var sideBar = document.getElementById("settings-sidebar");
var closeBtn = document.getElementById("close-settings");

gearBtn.onclick = function () {
  sideBar.classList.remove("translate-x-full");
  sideBar.setAttribute("aria-hidden", "false");
  gearBtn.setAttribute("aria-expanded", "true");
};

function closeSideBar() {
  sideBar.classList.add("translate-x-full");
  sideBar.setAttribute("aria-hidden", "true");
  gearBtn.setAttribute("aria-expanded", "false");
}

closeBtn.onclick = closeSideBar;

var fontBtns = document.querySelectorAll(".font-option");

for (var f = 0; f < fontBtns.length; f++) {
  fontBtns[f].onclick = function () {
    var fontName = this.getAttribute("data-font");

    document.body.classList.remove("font-tajawal");
    document.body.classList.remove("font-cairo");
    document.body.classList.remove("font-alexandria");
    document.body.classList.add("font-" + fontName);

    for (var j = 0; j < fontBtns.length; j++) {
      fontBtns[j].classList.remove("active");
      fontBtns[j].classList.remove("border-primary");
      fontBtns[j].setAttribute("aria-checked", "false");
    }

    this.classList.add("active");
    this.classList.add("border-primary");
    this.setAttribute("aria-checked", "true");
  };
}

var myColors = [
  ["#6366f1", "#8b5cf6", "#ec4899"], 
  ["#3b82f6", "#06b6d4", "#6366f1"], 
  ["#10b981", "#14b8a6", "#84cc16"], 
  ["#f59e0b", "#f97316", "#ef4444"], 
  ["#ef4444", "#f43f5e", "#d946ef"], 
  ["#0ea5e9", "#6366f1", "#a855f7"], 
  ["#14b8a6", "#0d9488", "#10b981"], 
  ["#e11d48", "#be123c", "#f59e0b"] 
];

var colorsGrid = document.getElementById("theme-colors-grid");

for (var c = 0; c < myColors.length; c++) {
  colorsGrid.innerHTML +=
    '<button type="button" class="w-12 h-12 rounded-xl border-2 border-white dark:border-slate-700 shadow" style="background: linear-gradient(135deg, ' +
    myColors[c][0] +
    ", " +
    myColors[c][1] +
    ')" onclick="changeColor(' +
    c +
    ')" aria-label="لون ' +
    (c + 1) +
    '"></button>';
}

function changeColor(num) {
  document.documentElement.style.setProperty("--color-primary", myColors[num][0]);
  document.documentElement.style.setProperty("--color-secondary", myColors[num][1]);
  document.documentElement.style.setProperty("--color-accent", myColors[num][2]);

  var colorBtns = colorsGrid.querySelectorAll("button");
  for (var i = 0; i < colorBtns.length; i++) {
    colorBtns[i].classList.remove("ring-2");
    colorBtns[i].classList.remove("ring-primary");
  }
  colorBtns[num].classList.add("ring-2");
  colorBtns[num].classList.add("ring-primary");
}

document.getElementById("reset-settings").onclick = function () {
  changeColor(0);

  document.body.classList.remove("font-cairo");
  document.body.classList.remove("font-alexandria");
  document.body.classList.add("font-tajawal");

  for (var j = 0; j < fontBtns.length; j++) {
    fontBtns[j].classList.remove("active");
    fontBtns[j].classList.remove("border-primary");
    if (fontBtns[j].getAttribute("data-font") == "tajawal") {
      fontBtns[j].classList.add("active");
    }
  }

  document.documentElement.classList.add("dark");
  localStorage.setItem("theme", "dark");
};

var topBtn = document.getElementById("scroll-to-top");

window.addEventListener("scroll", function () {
  if (window.scrollY > 400) {
    topBtn.classList.remove("opacity-0");
    topBtn.classList.remove("invisible");
  } else {
    topBtn.classList.add("opacity-0");
    topBtn.classList.add("invisible");
  }
});

topBtn.onclick = function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
};

var selects = document.querySelectorAll(".custom-select");

for (var s = 0; s < selects.length; s++) {
  selects[s].onclick = function () {
    var options = this.parentNode.querySelector(".custom-options");
    options.classList.toggle("hidden");
  };
}

var allOptions = document.querySelectorAll(".custom-option");

for (var o = 0; o < allOptions.length; o++) {
  allOptions[o].onclick = function () {
    var select = this.parentNode.parentNode.querySelector(".custom-select");
    var text = select.querySelector(".selected-text");

    text.innerHTML = this.innerHTML;
    text.classList.remove("text-slate-500");
    text.classList.add("text-slate-800");
    text.classList.add("dark:text-white");

    this.parentNode.classList.add("hidden");
  };
}

var form = document.querySelector("form");
var msg = document.getElementById("form-msg");

function showMsg(text, ok) {
  msg.innerHTML = text;
  msg.classList.remove("hidden");

  if (ok) {
    msg.classList.remove("text-red-500");
    msg.classList.add("text-emerald-500");
  } else {
    msg.classList.remove("text-emerald-500");
    msg.classList.add("text-red-500");
  }
}

form.onsubmit = function (e) {
  e.preventDefault();

  var name = document.getElementById("full-name").value;
  var email = document.getElementById("email").value;
  var details = document.getElementById("project-details").value;

  if (name == "" || email == "" || details == "") {
    showMsg("لازم تكمل الاسم والايميل والتفاصيل", false);
  } else if (email.indexOf("@") == -1) {
    showMsg("الايميل مش مكتوب صح", false);
  } else {
    showMsg("تم ارسال الرسالة، شكرا ليك", true);
    form.reset();

    document.querySelectorAll(".selected-text")[0].innerHTML = "اختر نوع المشروع";
    document.querySelectorAll(".selected-text")[1].innerHTML = "اختر الميزانية";
  }
};
