
const links = document.querySelectorAll(".nav-link");
const linkToProjects = document.getElementById("link-to-projects");
const projectNavLink = document.querySelector(".projects");

links.forEach(link => {
    link.addEventListener("click", () => {
        links.forEach(lk => {
            lk.classList.remove("active");
        });
        link.classList.add("active");
    })
});

linkToProjects.addEventListener("click", () => {
    links.forEach(link => {
        link.classList.remove("active");
    })
    projectNavLink.classList.add("active");
})

const year = document.querySelector(".year");

year.innerHTML = new Date().getFullYear();

const toggle = document.getElementById('menu-toggle');
const nav = document.getElementById('nav-links');

toggle.addEventListener('click', () => {
nav.classList.toggle('active');
});
