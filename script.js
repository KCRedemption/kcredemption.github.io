const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const currentYear = document.querySelector("#current-year");
const languageToggle = document.querySelector(".language-toggle");

const frenchText = {
  "Skip to content": "Aller au contenu",
  "Work": "Projets",
  "About": "À propos",
  "Get in touch": "Me contacter",
  "NETWORKS & TELECOMMUNICATIONS · STUDENT": "RÉSEAUX & TÉLÉCOMMUNICATIONS · ÉTUDIANT",
  "Thoughtful code.": "Du code réfléchi.",
  "Useful": "Utile",
  "by design.": "par conception.",
  "Hey, I’m Thomas — I like turning curious ideas into clear, considered digital experiences. Currently learning, building, and figuring out what’s next.": "Bonjour, moi c’est Thomas — j’aime transformer des idées curieuses en expériences numériques claires et soignées. J’apprends et je construis, tout en cherchant la suite.",
  "Explore my work": "Découvrir mes projets",
  "Say hello": "Me contacter",
  "Curious mind, hands-on approach.": "Curieux d’esprit, pratique dans l’approche.",
  "SOLAR / OVERVIEW": "SOLAIRE / APERÇU",
  "LIVE": "EN DIRECT",
  "Today’s energy": "Énergie du jour",
  "Production": "Production",
  "Made with curiosity": "Fait avec curiosité",
  "and a little sunshine": "et un peu de soleil",
  "SCROLL TO EXPLORE": "DÉFILER POUR EXPLORER",
  "A FEW THINGS I’VE BEEN WORKING ON": "QUELQUES PROJETS SUR LESQUELS J’AI TRAVAILLÉ",
  "Selected": "Projets",
  "work": "sélectionnés",
  "Small steps, real-world problems,": "Des petits pas, des problèmes concrets,",
  "and plenty of learning along the way.": "et beaucoup d’apprentissages en chemin.",
  "ENERGY, MADE VISIBLE": "RENDRE L’ÉNERGIE VISIBLE",
  "DATA · WEB APP": "DONNÉES · APPLICATION WEB",
  "Hybrid Architecture": "Architecture Hybrides",
  "A clear view of solar production and inverter data, bringing useful signals together in one place.": "Une vue claire de la production solaire et des données de l’onduleur, réunies au même endroit.",
  "Data visualisation": "Visualisation des données",
  "DAYLIGHT": "DURÉE DU JOUR",
  "FORECAST / 07 DAYS": "PRÉVISIONS / 7 JOURS",
  "WEATHER · API": "MÉTÉO · API",
  "Weather, in context": "La météo en contexte",
  "Exploring how local forecasts can add context to energy production and everyday decisions.": "Explorer comment les prévisions locales peuvent éclairer la production d’énergie et les décisions du quotidien.",
  "Interface design": "Conception d’interface",
  "BUILD": "CRÉER",
  "LEARN": "APPRENDRE",
  "+ LEARN": "+ APPRENDRE",
  "REPEAT": "RECOMMENCER",
  "// let the data flow": "// laisser circuler les données",
  "SOFTWARE · EXPLORATION": "LOGICIEL · EXPLORATION",
  "Virtual Inverter": "Onduleur virtuel",
  "A hands-on exploration of how inverter behaviour, live data, and software fit together.": "Une exploration pratique du lien entre le comportement d’un onduleur, les données en direct et le logiciel.",
  "Systems": "Systèmes",
  "Experimentation": "Expérimentation",
  "VAULT / OVERVIEW": "COFFRE / APERÇU",
  "IN PROGRESS": "EN COURS",
  "PERSONAL VAULT": "COFFRE PERSONNEL",
  "STRONG": "ROBUSTE",
  "Exposure check": "Vérification d’exposition",
  "Leak screening in progress": "Recherche de fuites en cours",
  "CHECKING": "VÉRIFICATION",
  "PASSWORD SECURITY / WIP": "SÉCURITÉ DES MOTS DE PASSE / EN COURS",
  "SECURITY · WORK IN PROGRESS": "SÉCURITÉ · EN COURS",
  "Password Manager": "Gestionnaire de mots de passe",
  "I’m developing a password manager that assesses password strength and checks for exposure in known data breaches.": "Je développe un gestionnaire de mots de passe qui évalue leur robustesse et vérifie leur présence dans des fuites de données connues.",
  "Password strength": "Robustesse des mots de passe",
  "Breach checks": "Vérification des fuites",
  "In development": "En développement",
  "These are a few snapshots — more experiments are always in progress.": "Quelques aperçus de projets — d’autres expérimentations sont en cours.",
  "A LITTLE ABOUT ME": "À PROPOS DE MOI",
  "Good work starts": "Un bon projet",
  "with": "commence par",
  "a good question.": "une bonne question.",
  "I’m a networks and telecommunications student who enjoys understanding how systems connect — then making them work better.": "Je suis étudiant en réseaux et télécommunications. J’aime comprendre comment les systèmes communiquent, puis les améliorer.",
  "From interface details to the systems behind them, I like the whole process: asking questions, trying ideas, and learning by building. I’m especially interested in web development, connected devices, and making complex information feel approachable.": "Des détails d’interface aux systèmes qui les font fonctionner, j’aime tout le processus : poser des questions, essayer des idées et apprendre en construisant. Je m’intéresse particulièrement au développement web, aux objets connectés et à la présentation claire d’informations complexes.",
  "RIGHT NOW": "EN CE MOMENT",
  "Learning by building": "Apprendre en construisant",
  "INTO": "INTÉRÊTS",
  "Web · Data · Connected systems": "Web · Données · Systèmes connectés",
  "APPROACH": "APPROCHE",
  "Curious, practical, collaborative": "Curieux, concret, collaboratif",
  "HAVE A QUESTION OR AN IDEA?": "UNE QUESTION OU UNE IDÉE ?",
  "Let’s make": "Créons",
  "something useful.": "quelque chose d’utile.",
  "I’m always happy to talk about projects, ideas, or opportunities to learn together.": "Je suis toujours partant pour parler de projets, d’idées ou d’occasions d’apprendre ensemble.",
  "Visit my contact page": "Voir ma page de contact",
  "Designed and built with care": "Conçu et réalisé avec soin",
  "Back to top ↑": "Retour en haut ↑",
  "OPEN TO GOOD CONVERSATIONS": "OUVERT AUX ÉCHANGES",
  "Let’s talk": "Parlons",
  "about it.": "ensemble.",
  "Have a project in mind, want to exchange ideas, or just say hello? I’d be glad to hear from you.": "Un projet en tête, envie d’échanger des idées ou simplement de dire bonjour ? Je serais ravi d’en discuter avec vous.",
  "BEST WAY TO REACH ME": "POUR ME JOINDRE",
  "Drop me a line.": "Écrivez-moi.",
  "Your email app will open with a new message.": "Votre messagerie s’ouvrira avec un nouveau message.",
  "GITHUB": "GITHUB",
  "LINKEDIN": "LINKEDIN",
  "Let’s connect professionally": "Échangeons sur LinkedIn",
  "BASED IN": "BASÉ À",
  "Back to selected work": "Retour aux projets"
};

const frenchAriaLabels = {
  "Skip to content": "Aller au contenu",
  "Main navigation": "Navigation principale",
  "Redemption, home": "Accueil Redemption",
  "Back to top": "Retour en haut",
  "Back to home": "Retour à l’accueil",
  "Scroll to selected work": "Défiler jusqu’aux projets",
  "Abstract illustration of a solar energy dashboard": "Illustration abstraite d’un tableau de bord solaire",
  "View Solar Monitor on GitHub (opens in a new tab)": "Voir Suivi solaire sur GitHub (s’ouvre dans un nouvel onglet)",
  "Other ways to connect": "Autres moyens de contact"
};

const frenchTitles = {
  "Thomas G. — Networks & Telecommunications": "Thomas G. — Réseaux et télécommunications",
  "Get in touch — Thomas G.": "Me contacter — Thomas G."
};

const frenchDescriptions = {
  "The portfolio of Thomas G., a networks and telecommunications student who enjoys building useful digital experiences.": "Le portfolio de Thomas G., étudiant en réseaux et télécommunications, passionné par la création d’expériences numériques utiles.",
  "Get in touch with Thomas G. about projects, ideas, and opportunities to learn together.": "Contactez Thomas G. pour parler de projets, d’idées ou d’occasions d’apprendre ensemble."
};

const englishTitle = document.title;
const metaDescription = document.querySelector('meta[name="description"]');
const englishDescription = metaDescription ? metaDescription.content : "";
const englishAriaLabels = Array.from(document.querySelectorAll("[aria-label]")).map((element) => ({
  element,
  label: element.getAttribute("aria-label")
}));
const translatedTextNodes = [];
const textWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);

while (textWalker.nextNode()) {
  const node = textWalker.currentNode;
  if (node.parentElement && node.parentElement.closest("script, style, .language-toggle")) {
    continue;
  }

  const key = node.textContent.replace(/\s+/g, " ").trim();
  if (Object.prototype.hasOwnProperty.call(frenchText, key)) {
    translatedTextNodes.push({
      node,
      key,
      english: node.textContent,
      leadingWhitespace: (node.textContent.match(/^\s*/) || [""])[0],
      trailingWhitespace: (node.textContent.match(/\s*$/) || [""])[0]
    });
  }
}

function updatePageLinks(language) {
  const pageLinks = document.querySelectorAll('a[href*="index.html"], a[href*="contact.html"]');
  pageLinks.forEach((link) => {
    const destination = new URL(link.href, window.location.href);
    if (language === "fr") {
      destination.searchParams.set("lang", "fr");
    } else {
      destination.searchParams.delete("lang");
    }
    link.href = destination.href;
  });
}

function setLanguage(language) {
  const isFrench = language === "fr";
  document.documentElement.lang = language;

  translatedTextNodes.forEach((entry) => {
    entry.node.textContent = isFrench
      ? `${entry.leadingWhitespace}${frenchText[entry.key]}${entry.trailingWhitespace}`
      : entry.english;
  });

  document.title = isFrench ? (frenchTitles[englishTitle] || englishTitle) : englishTitle;
  if (metaDescription) {
    metaDescription.content = isFrench
      ? (frenchDescriptions[englishDescription] || englishDescription)
      : englishDescription;
  }

  englishAriaLabels.forEach((entry) => {
    let label = entry.label;
    if (isFrench) {
      label = frenchAriaLabels[entry.label] || entry.label;
      const projectNumber = entry.label.match(/^Project (\d+)$/);
      if (projectNumber) {
        label = `Projet ${projectNumber[1]}`;
      }
    }
    entry.element.setAttribute("aria-label", label);
  });

  if (languageToggle) {
    languageToggle.textContent = isFrench ? "EN" : "FR";
    languageToggle.setAttribute("aria-label", isFrench ? "Passer la page en anglais" : "Switch language to French");
  }

  updatePageLinks(language);

  const currentUrl = new URL(window.location.href);
  if (isFrench) {
    currentUrl.searchParams.set("lang", "fr");
  } else {
    currentUrl.searchParams.delete("lang");
  }
  window.history.replaceState(null, "", currentUrl.href);
}

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    navLinks.classList.toggle("is-open", !isExpanded);
  });

  navLinks.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a, .language-toggle")) {
      menuToggle.setAttribute("aria-expanded", "false");
      navLinks.classList.remove("is-open");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      menuToggle.setAttribute("aria-expanded", "false");
      navLinks.classList.remove("is-open");
      menuToggle.focus();
    }
  });
}

if (languageToggle) {
  languageToggle.addEventListener("click", () => {
    const nextLanguage = document.documentElement.lang === "fr" ? "en" : "fr";
    setLanguage(nextLanguage);
  });
}

setLanguage(new URLSearchParams(window.location.search).get("lang") === "fr" ? "fr" : "en");
