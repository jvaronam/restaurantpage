export function generateAbout() {
    const content = document.getElementById('content');
    content.textContent = '';

    const h1 = document.createElement('h1');
    h1.textContent = "About Us";

    const p = document.createElement('p');
    p.textContent = "Our restaurant was founded in 2025 with the mission to serve delicious food to everyone.";

    
    const p2 = document.createElement('p');
    p2.textContent = "We use only the freshest ingredients and provide a cozy atmosphere.";

    content.appendChild(h1);
    content.appendChild(p);
    content.appendChild(p2);
}
