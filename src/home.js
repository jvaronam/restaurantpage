export function generateHome() {
    const content = document.getElementById('content');
    content.textContent = ''; // limpiar contenido previo

    const section = document.createElement('section');
    section.classList.add('home-section');

    const h1 = document.createElement('h1');
    h1.textContent = "Welcome to Gourmet Haven";

    const img = document.createElement('img');
    img.src = "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2d/3b/90/d6/o-melhor-da-gastronomia.jpg?w=900&h=500&s=1";
    img.alt = "Restaurant interior";

    const intro = document.createElement('p');
    intro.textContent = "At Gourmet Haven, we combine exquisite flavors, fresh ingredients, and a cozy ambiance to create unforgettable dining experiences.";

    const highlight = document.createElement('p');
    highlight.innerHTML = "<strong>Signature dishes:</strong> Truffle Pasta, Iberian Pork Tenderloin, and our famous Chocolate Lava Cake.";

    const hours = document.createElement('p');
    hours.innerHTML = "<strong>Opening Hours:</strong> Mon–Sun, 12:00–23:00";

    section.appendChild(h1);
    section.appendChild(img);
    section.appendChild(intro);
    section.appendChild(highlight);
    section.appendChild(hours);

    content.appendChild(section);
}
