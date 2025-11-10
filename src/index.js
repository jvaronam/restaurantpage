import './style.css';
import { generateHome } from './home';
import { generateMenu } from './menu';
import { generateContact } from './contact';
import { generateAbout } from './about';

// Event listeners
document.getElementById('homeBtn').addEventListener('click', generateHome);
document.getElementById('menuBtn').addEventListener('click', generateMenu);
document.getElementById('contactBtn').addEventListener('click', generateContact);
document.getElementById('aboutBtn').addEventListener('click', generateAbout);

// Mostrar Home por defecto
generateHome();
