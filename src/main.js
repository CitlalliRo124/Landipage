import './style.css'
import emailjs from '@emailjs/browser';
import { habilidades } from './habilidades.js';
import { proyectos } from './proyectos.js';
emailjs.init("mhDJoTBoZHpr118vn");
document.addEventListener('DOMContentLoaded', () => {
  // Habilidades
 const skillsGrid = document.querySelector('#skills-grid');
  habilidades.forEach(skill => {
    const div = document.createElement('div');
    div.className = "bg-[#1E293B] rounded-2xl p-6 flex items-center justify-center transition duration-300 hover:-translate-y-1 hover:shadow-[0_0_25px_#E3FF6A]";
    const img = document.createElement('img');
    img.src = skill.icon;
    img.alt = skill.name;
    img.className = "w-16 h-16 object-contain";
    div.appendChild(img);
    skillsGrid.appendChild(div);
  });

  // projectos
  const projectsGrid = document.getElementById('projects-grid');
  proyectos.forEach(project => {
    const article = document.createElement('article');
    article.className = "group relative bg-[#1E293B] rounded-2xl overflow-hidden shadow-lg transition-transform duration-300 hover:-translate-y-2";

    const img = document.createElement('img');
    img.src = project.image;
    img.alt = project.title;
    img.className = "w-full h-48 object-cover group-hover:scale-110 transition duration-500";
    article.appendChild(img);

    const overlay = document.createElement('div');
    overlay.className = "absolute inset-0 bg-linear-to-t from-black/90 via-black/60 to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-end items-center text-center p-6";
    overlay.innerHTML = `
      <h3 class="text-lg font-semibold mb-1 text-white">${project.title}</h3>
      <p class="text-[#A1A9C3] text-sm mb-4">${project.description}</p>
      <div class="flex gap-4">
        <a href="${project.live}" target="_blank" class="bg-[#E3FF6A] text-black px-4 py-2 rounded-full text-sm font-semibold hover:opacity-90 transition">Live Demo</a>
        <a href="${project.repo}" target="_blank" class="border border-[#E3FF6A] text-[#E3FF6A] px-4 py-2 rounded-full text-sm hover:bg-[#E3FF6A] hover:text-black transition">GitHub</a>
      </div>
    `;
    article.appendChild(overlay);
    projectsGrid.appendChild(article);
  });

  // Toggle menú
  const menuToggle = document.getElementById('menu-toggle');
  const menu = document.getElementById('nav-menu');
  menuToggle.addEventListener('click', () => menu.classList.toggle('hidden'));
  
    // Formulario de contacto
  const form = document.querySelector("#contact-form");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      emailjs.sendForm(
        "service_2bt366e",
        "template_on7ci7g",
        this
      )
      .then(() => {
        alert("Mensaje enviado correctamente ");
        form.reset();
      })
      .catch(error => {
        console.error("Error:", error);
      });
    });
  }
});
