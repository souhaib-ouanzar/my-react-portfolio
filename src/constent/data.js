import {
  RiCodeFill,
  RiDatabase2Line,
  RiDownloadLine,
  RiEyeLine,
  RiGithubFill,
  RiGlobalLine,
  RiLinkedinBoxFill,
  RiMailLine,
  RiStackOverflowFill,
  RiTwitterXFill,
  RiBrainLine,
  RiSmartphoneLine,
  RiComputerLine,
} from "@remixicon/react";

export const socialLink = [
  {
    id: 1,
    icon: RiGithubFill,
  },
  {
    id: 2,
    icon: RiLinkedinBoxFill,
  },
];

export const navItems = [
  {
    id: 1,
    label: "Home",
    href: "#",
  },
  {
    id: 2,
    label: "About Me",
    href: "#about",
  },
  {
    id: 3,
    label: "Projects",
    href: "#projects",
  },
  {
    id: 4,
    label: "Contact Me",
    href: "#contact",
  },
];

export const heroItems = [
  {
    id: 1,
    icon: RiBrainLine, // 🧠 AI icon
    subtitle: "Artificial Intelligence",
    text: "Machine Learning, Deep Learning, NLP",
  },
  {
    id: 2,
    icon: RiDatabase2Line, // 📊 Data icon
    subtitle: "Data Science",
    text: "Python, Pandas, Scikit-learn",
  },
  {
    id: 3,
    icon: RiSmartphoneLine, // 📱 Android icon
    subtitle: "Android Development",
    text: "Java, Firebase, XML, Android Studio",
  },
  {
    id: 4,
    icon: RiComputerLine, // 💻 Dev tools icon
    subtitle: "Web Development & Tools",
    text: "React, TensorFlow, GitHub",
  },
];


export const heroBtns = [
  {
    id: 1,
    icon: RiEyeLine,
    label: "View My Work",
  },
  {
    id: 2,
    icon: RiMailLine,
    label: "Get In Touch",
  },
  {
    id: 3,
    icon: RiDownloadLine,
    label: "Download Resume",
  },
];
export const aboutItems = [
  // 🧠 AI & Data Science
  {
    id: 1,
    icon: "/images/python.svg",
    label: "Python",
  },
  {
    id: 2,
    icon: "/images/tensorflow.svg",
    label: "TensorFlow",
  },
  {
    id: 3,
    icon: "/images/pandas.svg",
    label: "Pandas",
  },
  {
    id: 4,
    icon: "/images/numpy.svg",
    label: "NumPy",
  },
  {
    id: 5,
    icon: "/images/scikitlearn.svg",
    label: "Scikit-learn",
  },

  // 🌐 Web Development
  {
    id: 6,
    icon: "/images/react.svg",
    label: "React",
  },
  {
    id: 7,
    icon: "/images/nodedotjs.svg",
    label: "Node.js",
  },
  {
    id: 8,
    icon: "/images/tailwindcss.svg",
    label: "Tailwind CSS",
  },
  {
    id: 10,
    icon: "/images/firebase.svg",
    label: "Firebase",
  },

  // 📱 Android Development
  {
    id: 11,
    icon: "/images/androidstudio.svg",
    label: "Android Studio",
  },
  {
    id: 12,
    icon: "/images/androidstudio.svg",
    label: "Java",
  },

  // ⚙️ Others / Tools
  {
    id: 13,
    icon: "/images/c.svg",
    label: "C",
  },
  {
    id: 14,
    icon: "/images/cplusplus.svg",
    label: "C++",
  },
  {
    id: 15,
    icon: "/images/sqlite.svg",
    label: "SQL",
  },
  {
    id: 16,
    icon: "/images/github.svg",
    label: "GitHub",
  },
];



export const timelineItems = [
  {
    id: 1,
    title: "Master’s in Artificial Intelligence & Data Science",
    list: ["University of Oum El Bouaghi", "Oum El Bouaghi, Algeria", "In Progress"],
    time: "2025 - Present",
  },
  {
    id: 2,
    title: "Bachelor’s Degree in Computer Science",
    list: ["University of Oum El Bouaghi", "Oum El Bouaghi, Algeria", "Full-Time"],
    time: "2022 - 2025   ( Graduated )",
  },
  {
    id: 3,
    title: "Baccalaureate in Experimental Sciences",
    list: ["High School Gourari Rahmen", "Oum El Bouaghi, Algeria"],
    time: "Graduated in 2022",
  },
];


export const projectsItems = [
  {
    id: 1,
    img: "/images/portfolio-campusguard.jpg",
    title: "CampusGuard (PFE)",
    text: "Application Android intelligente pour la sécurité universitaire, combinant l'IA et l'IoT. Le dispositif matériel (ESP32 + caméra + capteur MQ-3) permet la détection d'alcool et la surveillance des flux d'entrées/sorties. L'application offre un suivi en temps réel du nombre d'étudiants, l'identification d'anomalies et l'envoi d'alertes instantanées via Firebase.",
    tags: ["Python", "OpenCV", "TensorFlow", "Flask", "Java", "XML", "Firebase", "C++", "Arduino"],
    link: "#",
  },
  {
    id: 2,
    img: "/images/portfolio-todo.png",
    title: "To-Do App",
    text: "Application Android de gestion de tâches avec fonctionnalités avancées : priorités, rappels, historique et interface intuitive basée sur Material Design.",
    tags: ["Java", "XML", "Android Studio"],
    link: "#",
  },
  {
    id: 3,
    img: "/images/portfolio-showroom.png",
    title: "Sohaib Showroom",
    text: "Création d’un showroom virtuel de voitures responsive avec React JS et Tailwind CSS, mettant en avant les modèles, les détails techniques et les prix.",
    tags: ["React", "Tailwind CSS"],
    link: "#",
  },
  {
    id: 4,
    img: "/images/portfolio-tictactoe.png",
    title: "Jeu Tic-Tac-Toe",
    text: "Implémentation du jeu Tic-Tac-Toe avec interface JavaFX, calcul des scores et possibilité de recommencer les parties.",
    tags: ["Java", "JavaFX"],
    link: "#",
  },
];

export const testimonialsItems = [
  {
    id: 1,
    text: "amet consectetur orem ipsum dolor sit adipisicing elit. Quidem fugit facilis cum voluptates.",
    name: "Sarah Mitchell",
  },
  {
    id: 2,
    text: "Quidem fugit facilis amet consectetur orem ipsum dolor sit adipisicing elit.  cum voluptates.",
    name: "James Rodriguez",
  },
  {
    id: 3,
    text: "consectetur amet  orem ipsum dolor sit adipisicing elit. Quidem fugit facilis cum voluptates.",
    name: "Emily Chen",
  },
];

export const statsItems = [
  {
    id: 1,
    value: "300+",
    text: "Happy Clients",
  },
  {
    id: 2,
    value: "100%",
    text: "Satisfaction Rate",
  },
  {
    id: 3,
    value: "8+",
    text: "Years Experience",
  },
  {
    id: 4,
    value: "80+",
    text: "Projects Completed",
  },
];