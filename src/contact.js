export function generateContact() {
    const content = document.getElementById('content');
    content.textContent = '';

    const h1 = document.createElement('h1');
    h1.textContent = "Contact Us";

    const p = document.createElement('p');
    p.textContent = "Phone: 123-456-7890 | Email: contact@restaurant.com";

    const p2 = document.createElement('p');
    p2.textContent = "Address: 123 Main Street, Your City";

    content.appendChild(h1);
    content.appendChild(p);
    content.appendChild(p2);
}
