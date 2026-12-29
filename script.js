// defilement horizental
const lignes = document.querySelectorAll('.galerie-ligne');

lignes.forEach((ligne) => {
  ligne.addEventListener('wheel', (event) => {
    if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
      event.preventDefault();
      ligne.scrollLeft += event.deltaY;
    }
  });
});


// Panneaux coulissent

const liensPanneaux = document.querySelectorAll('[data-menu-titre]'); 
const panneaux = document.querySelectorAll('.panneau');                
const tousLesLiens = document.querySelectorAll('.liens-menu');         
const lienProjets = tousLesLiens[0];                                   

// Ferme tous panneaux 
function fermerTout() {
  panneaux.forEach((panneau) => panneau.classList.remove('ouvert'));
  tousLesLiens.forEach((lien) => lien.classList.remove('lien-a'));
  lienProjets.classList.add('lien-a');
}

// Clic sur lien menu
liensPanneaux.forEach((lien) => {
  lien.addEventListener('click', (event) => {
    event.preventDefault(); // 

    const panneau = document.getElementById('p-' + lien.dataset.menuTitre);
    const dejaOuvert = panneau.classList.contains('ouvert');

    fermerTout();

    if (!dejaOuvert) {
     placerVolet();
      panneau.classList.add('ouvert');
      lienProjets.classList.remove('lien-a');
      lien.classList.add('lien-a');
    }
  });
});

// Clic bouton fermer
document.querySelectorAll('.fermer').forEach((bouton) => {
  bouton.addEventListener('click', fermerTout);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    fermerTout();
  }
});

// tel
function placerVolet() {
  const menu = document.querySelector('nav');
  if (menu.getBoundingClientRect().top < 0) {
    window.scrollTo(0, 0);
  }
  const bas = menu.getBoundingClientRect().bottom + 12;
  document.documentElement.style.setProperty('--barre', bas + 'px');
}

window.addEventListener('resize', placerVolet);
