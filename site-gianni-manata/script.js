/* Portfolio de Gianni Manata - petit script, deux fonctions seulement */

/* 1. Menu sur téléphone : le bouton affiche ou cache la navigation */
const boutonMenu = document.querySelector(".bouton-menu");
const menu = document.querySelector(".menu");

if (boutonMenu && menu) {
  boutonMenu.addEventListener("click", () => {
    const estOuvert = menu.classList.toggle("ouvert");
    boutonMenu.setAttribute("aria-expanded", estOuvert);
    boutonMenu.setAttribute("aria-label", estOuvert ? "Fermer le menu" : "Ouvrir le menu");
  });

  // On referme le menu quand on clique sur un lien
  menu.querySelectorAll("a").forEach((lien) => {
    lien.addEventListener("click", () => {
      menu.classList.remove("ouvert");
      boutonMenu.setAttribute("aria-expanded", "false");
    });
  });
}

/* 2. Bouton « Copier l'adresse » : copie l'e-mail dans le presse-papiers */
const boutonCopier = document.querySelector(".copier");

if (boutonCopier) {
  boutonCopier.addEventListener("click", async () => {
    const adresse = boutonCopier.dataset.adresse;
    try {
      await navigator.clipboard.writeText(adresse);
      boutonCopier.textContent = "Adresse copiée";
    } catch (erreur) {
      // Si le navigateur refuse, on sélectionne le texte pour une copie manuelle
      const texte = document.querySelector(".adresse-mail code");
      window.getSelection().selectAllChildren(texte);
      boutonCopier.textContent = "Sélectionnée, faites Ctrl+C";
    }
  });
}
