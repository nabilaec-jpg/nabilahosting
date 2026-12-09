// =====================================
// NAVBAR ACTIVE MENU
// =====================================

const navLinks = document.querySelectorAll(".nav-menu a");

navLinks.forEach(link => {
    link.addEventListener("click", function () {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });
});


// =====================================
// TAB PROJECTS, CERTIFICATES, TECH STACK
// =====================================

const tabs = document.querySelectorAll(".tab");

const projectGrid = document.querySelector(".project-grid");
const techStack = document.querySelector(".tech-stack");

const originalProjects = projectGrid
    ? projectGrid.innerHTML
    : "";

const originalTechStack = techStack
    ? techStack.innerHTML
    : "";

const certificates = [
    {
        icon: "fa-solid fa-certificate",
        title: "Sertifikat HTML",
        description: "Sertifikat pembelajaran dasar HTML."
    },
    {
        icon: "fa-solid fa-award",
        title: "Sertifikat CSS",
        description: "Sertifikat pembelajaran desain CSS."
    },
    {
        icon: "fa-solid fa-laptop-code",
        title: "Sertifikat Web Development",
        description: "Sertifikat pembelajaran pengembangan website."
    }
];

tabs.forEach((tab, index) => {

    tab.addEventListener("click", function () {

        tabs.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

        if (index === 0) {

            projectGrid.innerHTML = originalProjects;
            techStack.style.display = "grid";

        }

        else if (index === 1) {

            techStack.style.display = "none";

            projectGrid.innerHTML = certificates.map(item => `
                <div class="project-card">
                    <div class="project-icon">
                        <i class="${item.icon}"></i>
                    </div>

                    <h3>${item.title}</h3>

                    <p>${item.description}</p>
                </div>
            `).join("");

        }

        else if (index === 2) {

            projectGrid.innerHTML = originalTechStack;
            techStack.style.display = "none";

        }

    });

});


// =====================================
// SCROLL ANIMATION
// =====================================

const sections = document.querySelectorAll(".section, .hero");

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.1
});

sections.forEach(section => {
    observer.observe(section);
});


// =====================================
// CONTACT FORM
// =====================================

const contactForm = document.querySelector(".contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const nama = contactForm.querySelector(
            'input[type="text"]'
        ).value;

        const email = contactForm.querySelector(
            'input[type="email"]'
        ).value;

        const pesan = contactForm.querySelector(
            "textarea"
        ).value;

        const nomorWhatsApp = "";

        const isiPesan =
            "Halo, saya " + nama +
            "\nEmail: " + email +
            "\nPesan: " + pesan;

        if (!nomorWhatsApp) {
            alert(
                "Pesan berhasil disiapkan. Tambahkan nomor WhatsApp pada script.js agar pesan dapat dikirim."
            );
            return;
        }

        const url =
            "https://wa.me/" +
            nomorWhatsApp +
            "?text=" +
            encodeURIComponent(isiPesan);

        window.open(url, "_blank");

    });

}


// =====================================
// FOOTER YEAR
// =====================================

const footerText = document.querySelector("footer p");

if (footerText) {

    footerText.textContent =
        "© " + new Date().getFullYear() +
        " Nabila Hosting. All Rights Reserved.";

}


// =====================================
// CONSOLE
// =====================================

console.log("Nabila Hosting Website berhasil dimuat!");

