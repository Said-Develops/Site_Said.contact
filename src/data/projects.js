/*
  PROJECTS.JS - Données des projets
  ==================================

  Ce fichier contient toutes les informations sur tes projets.
  C'est séparé du code pour faciliter les modifications :
  - Tu peux ajouter un projet sans toucher au code React
  - Plus facile à lire et maintenir

  STRUCTURE D'UN PROJET :
  - id: identifiant unique (pour React)
  - title: nom du projet
  - category: catégorie pour les filtres
  - categoryFilter: valeur pour le filtre ('web', 'autre', etc.)
  - year: année de réalisation
  - image: chemin vers l'image principale
  - description: résumé court (pour la carte)
  - content: contenu détaillé (pour la modal)
  - technologies: liste des technos utilisées
  - link: lien vers le projet (optionnel)
  - images: images supplémentaires pour la modal (optionnel)
*/

// Import des images (Vite gère les imports d'images)
import serveurCover from '../assets/mon_serveur-cover.webp'
import serveurImg1 from '../assets/mon_serveur_img1-optimized.webp'
import serveurImg2 from '../assets/mon_serveur_img2-optimized.webp'
import veilleImg from '../assets/ma-veille-technologique.webp'
import veilleImg1 from '../assets/image_veille_1.webp'
import veilleImg2 from '../assets/image_veille_2.webp'

export const projects = [
  {
    id: 'serveur',
    title: 'Mon Serveur Personnel',
    category: 'Infrastructure & Réseaux',
    categoryFilter: 'autre',
    year: '2024',
    image: serveurCover,
    description: 'Infrastructure personnelle sécurisée avec Docker, Linux et services auto-hébergés.',
    technologies: ['Linux', 'Docker', 'Nginx', 'Apache', 'SSH'],
    images: [serveurImg1, serveurImg2],
    content: {
      sections: [
        {
          title: "L'Utilité d'un Serveur Personnel",
          text: "Avoir son propre serveur permet de garder un contrôle total sur ses données. Cela offre une flexibilité pour héberger des sites web, expérimenter avec différentes technologies, et créer des environnements personnalisés."
        },
        {
          title: "Une Opportunité d'Apprentissage",
          text: "Posséder un serveur constitue une précieuse opportunité d'apprentissage. Cela développe des compétences en administration système, gestion de réseaux, cybersécurité et virtualisation."
        },
        {
          title: 'Aspects Techniques',
          text: "J'ai mis en place une infrastructure sécurisée avec pare-feu, gestion des accès SSH et protocoles de sécurité robustes. L'utilisation de Docker facilite le déploiement et la gestion des services."
        },
        {
          title: 'Infrastructure et Déploiements',
          text: "Configuration de serveurs web Nginx et Apache, mise en place de reverse proxy, gestion des certificats SSL/TLS, et monitoring des services avec des outils adaptés."
        }
      ]
    }
  },
  {
    id: 'veille',
    title: 'Ma Veille Technologique',
    category: 'Apprentissage Continu',
    categoryFilter: 'autre',
    year: '2024',
    image: veilleImg,
    description: 'Méthodologie et ressources pour rester à jour dans le monde du développement.',
    technologies: ['Daily.dev', 'Dev.to', 'YouTube', 'Podcasts'],
    images: [veilleImg1, veilleImg2],
    content: {
      sections: [
        {
          title: "Pourquoi la Veille Technologique ?",
          text: "Dans le monde du développement, les technologies évoluent rapidement. La veille technologique permet de rester informé des nouvelles tendances, frameworks et bonnes pratiques."
        },
        {
          title: 'Mes Sources Principales',
          text: "J'utilise Daily.dev pour les articles quotidiens, Dev.to pour les tutoriels communautaires, YouTube pour les conférences et formations, et divers podcasts tech pour apprendre en mobilité."
        },
        {
          title: 'Ma Méthodologie',
          text: "Je consacre du temps chaque jour à la lecture d'articles et au visionnage de contenus techniques. Je prends des notes et expérimente les nouvelles technologies dans des projets personnels."
        },
        {
          title: 'Thèmes Suivis',
          text: "Je suis particulièrement attentif aux évolutions de l'écosystème .NET, React, les pratiques DevOps, la cybersécurité et les patterns d'architecture logicielle."
        }
      ]
    }
  }
]

// Catégories de filtres pour le portfolio
export const filterCategories = [
  { id: 'all', label: 'Tous mes projets' },
  { id: 'web', label: 'Développement web' },
  { id: 'autre', label: 'Autre' }
]
