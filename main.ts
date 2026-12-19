interface Tache {
  id: number;
  nom: string;
  terminee: boolean;
}

type Filtre = "toutes" | "en-cours" | "terminees";

const formulaire = document.querySelector<HTMLFormElement>("#formulaire");
const champ = document.querySelector<HTMLInputElement>("#tache");
const liste = document.querySelector<HTMLElement>("#liste");
const compteur = document.querySelector<HTMLElement>("#compteur");
const boutonsFiltres = document.querySelectorAll<HTMLButtonElement>("[data-filtre]");

if (!formulaire || !champ || !liste || !compteur) {
  throw new Error("Un élément HTML nécessaire est introuvable.");
}

let taches: Tache[] = [];
let filtreActuel: Filtre = "toutes";

formulaire.addEventListener("submit", (e: SubmitEvent): void => {
  e.preventDefault();

  const texte: string = champ.value.trim();
  if (texte === "") return;

  taches.push({
    id: Date.now(),
    nom: texte,
    terminee: false
  });

  champ.value = "";
  afficherTaches();
});

/** Protège le texte avant son insertion dans le HTML. */
function echapperHTML(texte: string): string {
  const caracteres: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  };

  return texte.replace(/[&<>"']/g, (caractere: string): string => caracteres[caractere]);
}

function afficherTaches(): void {
  const tachesFiltrees: Tache[] = taches.filter((tache: Tache): boolean => {
    if (filtreActuel === "en-cours") return !tache.terminee;
    if (filtreActuel === "terminees") return tache.terminee;
    return true;
  });

  liste.innerHTML = tachesFiltrees.map((tache: Tache): string => `
    <li class="${tache.terminee ? "terminee" : ""}">
      <span>${echapperHTML(tache.nom)}</span>
      <button type="button" onclick="terminerTache(${tache.id})">
        ${tache.terminee ? "Annuler" : "Terminer"}
      </button>
      <button type="button" onclick="supprimerTache(${tache.id})">
        Supprimer
      </button>
    </li>
  `).join("");

  compteur.textContent = `${taches.length} tâche(s)`;
}

function terminerTache(id: number): void {
  taches = taches.map((tache: Tache): Tache =>
    tache.id === id
      ? { ...tache, terminee: !tache.terminee }
      : tache
  );

  afficherTaches();
}

function supprimerTache(id: number): void {
  taches = taches.filter((tache: Tache): boolean => tache.id !== id);
  afficherTaches();
}

boutonsFiltres.forEach((bouton: HTMLButtonElement): void => {
  bouton.addEventListener("click", (): void => {
    const filtre = bouton.dataset.filtre;

    if (filtre === "toutes" || filtre === "en-cours" || filtre === "terminees") {
      filtreActuel = filtre;
      afficherTaches();
    }
  });
});

afficherTaches();

// Les fonctions sont exposées pour les attributs onclick utilisés dans le HTML généré.
(window as Window & {
  terminerTache: (id: number) => void;
  supprimerTache: (id: number) => void;
}).terminerTache = terminerTache;

(window as Window & {
  terminerTache: (id: number) => void;
  supprimerTache: (id: number) => void;
}).supprimerTache = supprimerTache;
