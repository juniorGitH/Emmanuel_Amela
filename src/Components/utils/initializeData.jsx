/**
 * Utilitaires pour initialiser les données du système
 */

export const initializeData = () => {
  // Créer l'admin par défaut s'il n'existe pas
  const adminUser = {
    id: 1,
    name: "Emmanuel Admin",
    email: "admin@emmanuel.com",
    password: "admin123",
    userType: "admin",
    createdAt: new Date().toISOString()
  };

  // Initialiser les données si elles n'existent pas
  if (!localStorage.getItem('users')) {
    localStorage.setItem('users', JSON.stringify([adminUser]));
  }
  
  if (!localStorage.getItem('projects')) {
    localStorage.setItem('projects', JSON.stringify([]));
  }
  
  if (!localStorage.getItem('adminResources')) {
    localStorage.setItem('adminResources', JSON.stringify([]));
  }
  
  if (!localStorage.getItem('mentoringSessions')) {
    localStorage.setItem('mentoringSessions', JSON.stringify([]));
  }

  // Créer quelques données de démonstration pour les ressources
  const resources = JSON.parse(localStorage.getItem('adminResources') || '[]');
  if (resources.length === 0) {
    const demoResources = [
      {
        id: 1,
        title: "qwen-coder-agent",
        description:
          "Agent de code local en CLI, inspiré de Cursor CLI. Propulsé par Qwen2.5-Coder via llama.cpp pour poser des questions, planifier et modifier des fichiers directement depuis le terminal (modes ask / plan / agent).",
        type: "project",
        category: "AI · Python",
        date: "2026-11-30T00:00:00.000Z",
        author: "Emmanuel AMELA",
        status: "published",
        link: "https://github.com/juniorGitH/qwen-coder-agent",
      },
      {
        id: 2,
        title: "EPL Analytics",
        description:
          "Suite Python pour l’analyse des notes étudiants : bibliothèque réutilisable, CLI et dashboard Streamlit (statistiques, visualisations, export CSV/Excel). Installable via PyPI (`epl-analytics`).",
        type: "project",
        category: "Data · Python",
        date: "2026-11-30T00:00:00.000Z",
        author: "Emmanuel AMELA",
        status: "published",
        link: "https://github.com/juniorGitH/epl-analytics",
      },
    ];
    
    localStorage.setItem('adminResources', JSON.stringify(demoResources));
  }
};

// Fonction pour obtenir l'utilisateur courant
export const getCurrentUser = () => {
  const savedUser = localStorage.getItem('currentUser');
  return savedUser ? JSON.parse(savedUser) : null;
};

// Fonction pour vérifier si l'utilisateur est admin
export const isAdmin = () => {
  const user = getCurrentUser();
  return user && user.userType === 'admin';
};

// Fonction pour formater les dates
export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
};

// Fonction pour formater les heures
export const formatTime = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleTimeString('fr-FR', {
    hour: '2-digit',
    minute: '2-digit'
  });
};