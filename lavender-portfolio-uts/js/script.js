// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
menuToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("show");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.innerHTML = isOpen ? '<i class="bi bi-x-lg"></i>' : '<i class="bi bi-list"></i>';
});
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("show");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.innerHTML = '<i class="bi bi-list"></i>';
  });
});

// Light / dark mode, saved in browser storage
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const savedTheme = localStorage.getItem("portfolio-theme") || "light";
document.documentElement.setAttribute("data-theme", savedTheme);
updateThemeIcon(savedTheme);

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "light" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("portfolio-theme", next);
  updateThemeIcon(next);
});
function updateThemeIcon(theme) {
  themeIcon.className = theme === "dark" ? "bi bi-sun-fill" : "bi bi-moon-stars-fill";
}

// Typing text animation
const words = ["Excited about everything", "Friendly", "Cheerful", "Best Listener", "Kind", "Can be trusted", "Support System", "Sweet Smile", "High Empathy", "Appreciate the little things", "Expressive", "Carring", "Playful", "Joyful", "Ambitious", "Creative"];
const typedText = document.getElementById("typedText");
let wordIndex = 0, charIndex = 0, deleting = false;
function typeWords() {
  const word = words[wordIndex];
  typedText.textContent = word.substring(0, charIndex);
  if (!deleting && charIndex < word.length) {
    charIndex++;
    setTimeout(typeWords, 85);
  } else if (!deleting && charIndex === word.length) {
    deleting = true;
    setTimeout(typeWords, 1300);
  } else if (deleting && charIndex > 0) {
    charIndex--;
    setTimeout(typeWords, 42);
  } else {
    deleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    setTimeout(typeWords, 350);
  }
}
typeWords();

// Scroll reveal animation
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(item => revealObserver.observe(item));

// Active navigation indicator + back-to-top button
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-link");
const backToTop = document.getElementById("backToTop");
function onScroll() {
  let current = "home";
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 160) current = section.id;
  });
  navLinks.forEach(link => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
  backToTop.classList.toggle("show", window.scrollY > 450);
}
window.addEventListener("scroll", onScroll);
onScroll();
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Project category filter
const filterButtons = document.querySelectorAll(".filter-btn");
const projectItems = document.querySelectorAll(".project-item");
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    projectItems.forEach(project => {
      const match = filter === "all" || project.dataset.category === filter;
      project.classList.toggle("hide", !match);
    });
  });
});

// Contact form: opens user's email app (no backend required)
document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("visitorName").value.trim();
  const email = document.getElementById("visitorEmail").value.trim();
  const message = document.getElementById("visitorMessage").value.trim();
  const destination = "your.email@example.com"; // GANTI dengan email milikmu
  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`Nama: ${name}\nEmail: ${email}\n\nPesan:\n${message}`);
  window.location.href = `mailto:${destination}?subject=${subject}&body=${body}`;
});

// Dynamic footer year
document.getElementById("year").textContent = new Date().getFullYear();


/* ===== MAGIC TOUCH EFFECT ===== */

document.addEventListener("pointerdown", function (event) {

    // Hindari efek saat menekan tombol atau mengisi form
    if (event.target.closest(
        "a, button, input, textarea, select, label, [role='button'], [contenteditable='true']"
    )) {
        return;
    }

    // Pilihan efek acak
    const effects = [
        ["🫧", "○", "◦"],
        ["♡", "♥", "💕"],
        ["✦", "✧", "✨"]
    ];

    const colors = [
        "#C5A3E8",
        "#E8A9CE",
        "#A995D5",
        "#F0B9D8",
        "#B7A5E8"
    ];

    // Pilih satu jenis efek secara acak
    const selectedEffect =
        effects[Math.floor(Math.random() * effects.length)];

    // Jumlah partikel yang muncul
    const particleCount = Math.floor(Math.random() * 3) + 4;

    for (let i = 0; i < particleCount; i++) {

        const particle = document.createElement("span");

        particle.className = "magic-particle";

        particle.textContent =
            selectedEffect[
                Math.floor(Math.random() * selectedEffect.length)
            ];

        // Posisi mengikuti sentuhan atau klik
        particle.style.setProperty("--x", event.clientX + "px");
        particle.style.setProperty("--y", event.clientY + "px");

        // Arah gerakan acak
        particle.style.setProperty(
            "--dx",
            (Math.random() - 0.5) * 110 + "px"
        );

        particle.style.setProperty(
            "--dy",
            (-Math.random() * 110 - 25) + "px"
        );

        particle.style.setProperty(
            "--size",
            (Math.random() * 13 + 13) + "px"
        );

        particle.style.setProperty(
            "--duration",
            (Math.random() * 0.7 + 1) + "s"
        );

        particle.style.setProperty(
            "--rotate",
            (Math.random() * 100 - 50) + "deg"
        );

        particle.style.setProperty(
            "--particle-color",
            colors[Math.floor(Math.random() * colors.length)]
        );

        document.body.appendChild(particle);

        // Hapus elemen setelah animasi selesai
        particle.addEventListener("animationend", () => {
            particle.remove();
        });
    }
});


/* ===== EDUCATION SCROLL ANIMATION ===== */

const educationItems = document.querySelectorAll(".education-item");

const educationObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("education-visible");
            educationObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

educationItems.forEach((item) => {
    educationObserver.observe(item);
});


/* ===== EDUCATION PHOTO GALLERY ===== */

// Data foto untuk setiap jenjang
const educationMemories = {
    sd: {
        title: "Elementary School ♡",
        description: "Little moments from my childhood.",
        photos: [
            {
                image: "images/education/sd-1.jpg",
                caption: "A little achievement ♡"
            },
            {
                image: "images/education/sd-2.jpg",
                caption: "My school memories"
            }
        ]
    },

    smp: {
        title: "Junior High School ♡",
        description: "Memories from my junior high school days.",
        photos: [
            {
                image: "images/education/smp-1.jpg",
                caption: "Good old days ♡"
            },
            {
                image: "images/education/smp-2.jpg",
                caption: "School moments"
            }
        ]
    },

    sma: {
        title: "Senior High School ♡",
        description: "A chapter full of stories and memories.",
        photos: [
            {
                image: "images/education/sma-1.jpg",
                caption: "Graduation day ♡"
            },
            {
                image: "images/education/sma-2.jpg",
                caption: "A special moment"
            }
        ]
    },

    kuliah: {
        title: "University Life ♡",
        description: "My journey as an Informatics student.",
        photos: [
            {
                image: "images/education/kuliah-1.jpg",
                caption: "Campus memories ♡"
            },
            {
                image: "images/education/kuliah-2.jpg",
                caption: "Another little story"
            }
        ]
    }
};


// Membuka galeri
function openEducationGallery(level) {

    const data = educationMemories[level];

    if (!data) return;

    document.getElementById("galleryTitle").textContent = data.title;

    document.getElementById("galleryDescription").textContent =
        data.description;

    const photoContainer = document.getElementById("galleryPhotos");

    photoContainer.innerHTML = "";

    data.photos.forEach((photo) => {

        const photoCard = document.createElement("div");

        photoCard.className = "education-photo";

        const image = document.createElement("img");
        image.src = photo.image;
        image.alt = photo.caption;
        image.loading = "lazy";

        const caption = document.createElement("p");
        caption.textContent = photo.caption;

        photoCard.appendChild(image);
        photoCard.appendChild(caption);

        photoContainer.appendChild(photoCard);
    });

    document.getElementById("educationModal").classList.add("active");

    document.body.style.overflow = "hidden";
}
// Menutup galeri
function closeEducationGallery() {

    document.getElementById("educationModal").classList.remove("active");
    document.body.style.overflow = "";
}
// Menutup jika pengunjung klik area gelap
document.getElementById("educationModal").addEventListener("click", function(event) {

    if (event.target === this) {
        closeEducationGallery();
    }

});
// Menutup dengan tombol Escape
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeEducationGallery();
    }

});


/* ===== ORGANIZATIONAL JOURNEY DATA ===== */

const organizationData = {

    // HIMA
    hima: {
        title: "HIMA ♡",
        description:
            "My journey in HIMA, where I learned to grow, contribute, and work with others.",

        timeline: [
            {
                period: "March 2025 – September/October 2025",
                role: "Pengurus Muda – Divisi Pengembangan Internal",
                description:
                    "Memulai perjalanan organisasi sebagai pengurus muda dan belajar mengenal lingkungan serta kegiatan HIMA."
            },
            {
                period: "September/October 2025 – October 2026",
                role: "Wakil Divisi Pengembangan Internal",
                description:
                    "Mendapat kesempatan untuk berkembang menjadi wakil divisi dan ikut mendukung kegiatan serta tanggung jawab divisi."
            },
            {
                period: "October 2026 – Present",
                role: "Anggota Divisi KESOSMA",
                description:
                    "Melanjutkan perjalanan di HIMA dengan bergabung bersama Divisi KESOSMA."
            }
        ],

        activities: [
            "Seminar IT",
            "LDKM",
            "PKKMB",
            "HMIF Tour",
            "Other Activities"
        ],

        photos: [
            // Tambahkan foto HIMA di sini nanti
        ]
    },


    // BEM
    bem: {
        title: "BEM ♡",
        description:
            "A journey of learning, teamwork, and discovering new responsibilities through student activities.",

        timeline: [
            {
                period: "April 2025",
                role: "Anggota Perbantuan (Magang) – MC Workshop",
                description:
                    "Memulai pengalaman bersama BEM dengan membantu menjadi MC dalam kegiatan Workshop."
            },
            {
                period: "July 2025",
                role: "Anggota Perbantuan – Humas Eksternal IT DAY'S",
                description:
                    "Bergabung dalam kepanitiaan IT DAY'S sebagai bagian dari Humas Eksternal."
            },
            {
                period: "September 2025",
                role: "Anggota Perbantuan – MC Debat Calon Ketua dan Wakil Ketua BEM",
                description:
                    "Mendapat kesempatan menjadi MC dalam kegiatan debat calon Ketua dan Wakil Ketua BEM periode baru."
            },
            {
                period: "October 2025 – November 2026",
                role: "Anggota Departemen PSDM",
                description:
                    "Mulai menjadi anggota resmi BEM dan bergabung dalam Departemen Pengembangan Sumber Daya Mahasiswa."
            },
            {
                period: "November 2026 – Present",
                role: "Bendahara BEM",
                description:
                    "Mendapat kepercayaan untuk menjalankan tanggung jawab sebagai Bendahara BEM."
            }
        ],

        activities: [
            "Workshop",
            "IT DAY'S",
            "Debat Calon Ketua & Wakil Ketua BEM",
            "PKKMB 2025",
            "PKKMB 2026",
            "PKM ke Rumah Kanker"
        ],

        photos: [
            // Tambahkan foto BEM di sini nanti
        ]
    },


    // PMK
    pmk: {
        title: "PMK ♡",
        description:
            "A meaningful journey of serving, learning, and growing through fellowship and togetherness.",

        timeline: [
            {
                period: "December 2024",
                role: "Anggota Perbantuan – MC Natal",
                description:
                    "Memulai keterlibatan dalam kegiatan PMK dengan membantu menjadi MC pada perayaan Natal."
            },
            {
                period: "2025 – Present",
                role: "Sekretaris PMK",
                description:
                    "Dipercaya menjadi sekretaris dan bertanggung jawab membantu kebutuhan administrasi serta surat-menyurat kegiatan PMK."
            }
        ],

        activities: [
            "Natal 2024 – MC",
            "Natal 2025 – MC & Sekretaris",
            "Penyambutan Mahasiswa Baru",
            "Komsel",
            "Retreat",
            "Paskah"
        ],

        photos: [
            // Tambahkan foto PMK di sini nanti
        ]
    }

};



/* ===== OPEN ORGANIZATION MODAL ===== */

function openOrganization(organization, view = "journey") {

    const data = organizationData[organization];
    if (!data) return;

    // Judul dan deskripsi organisasi
    document.getElementById("organizationTitle").textContent = data.title;

    document.getElementById("organizationDescription").textContent =
        data.description;

    // Tampilkan Journey atau Memories
    document.getElementById("organizationJourneyView").style.display =
        view === "journey" ? "block" : "none";

    document.getElementById("organizationMemoriesView").style.display =
        view === "memories" ? "block" : "none";


    // ===== TIMELINE =====

    const timelineContainer =
        document.getElementById("organizationTimeline");

    timelineContainer.innerHTML = "";

    data.timeline.forEach((item) => {

        const timelineItem = document.createElement("div");
        timelineItem.className = "organization-period-item";

        const period = document.createElement("h4");
        period.textContent = item.period;

        const role = document.createElement("div");
        role.className = "role";
        role.textContent = item.role;

        const description = document.createElement("p");
        description.textContent = item.description;

        timelineItem.appendChild(period);
        timelineItem.appendChild(role);
        timelineItem.appendChild(description);

        timelineContainer.appendChild(timelineItem);

    });


    // ===== ACTIVITIES =====

    const activityContainer =
        document.getElementById("organizationActivities");

    activityContainer.innerHTML = "";

    data.activities.forEach((activity) => {

        const activityItem = document.createElement("span");

        activityItem.className = "organization-activity";
        activityItem.textContent = activity;

        activityContainer.appendChild(activityItem);

    });


    // ===== MEMORIES GALLERY =====

    const photoContainer =
        document.getElementById("organizationPhotos");

    photoContainer.innerHTML = "";

    if (data.photos.length === 0) {

        photoContainer.innerHTML =
            '<div class="organization-empty">' +
            'Our memories will be added here soon ♡' +
            '</div>';

    } else {

        data.photos.forEach((photo) => {

            const photoCard = document.createElement("div");
            photoCard.className = "organization-photo";

            const image = document.createElement("img");
            image.src = photo.image;
            image.alt = photo.caption;
            image.loading = "lazy";

            const caption = document.createElement("p");
            caption.textContent = photo.caption;

            photoCard.appendChild(image);
            photoCard.appendChild(caption);

            photoContainer.appendChild(photoCard);

        });

    }


    // ===== SHOW MODAL =====

    document.getElementById("organizationModal")
        .classList.add("active");

    document.body.style.overflow = "hidden";

}


/* ===== CLOSE ORGANIZATION MODAL ===== */

function closeOrganization() {

    document.getElementById("organizationModal")
        .classList.remove("active");

    document.body.style.overflow = "";

}

// Tutup ketika klik area gelap
document.getElementById("organizationModal")
    .addEventListener("click", function(event) {

        if (event.target === this) {
            closeOrganization();
        }

    });


// Tutup menggunakan tombol Escape
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeOrganization();
    }

});

const profileCard = document.querySelector(".profile-card");

if (profileCard) {
    profileCard.addEventListener("click", function () {
        this.classList.remove("shake");

        void this.offsetWidth;

        this.classList.add("shake");
    });
}

// Efek goyang saat foto About diklik
const aboutPhoto = document.querySelector(".about-visual .avatar-circle");

if (aboutPhoto) {
    aboutPhoto.addEventListener("click", function () {
        aboutPhoto.classList.remove("shake");

        // Memulai ulang animasi setiap kali diklik
        void aboutPhoto.offsetWidth;

        aboutPhoto.classList.add("shake");
    });
}