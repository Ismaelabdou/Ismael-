NCT AI API

NCT AI API est une API d'intelligence artificielle développée par Next Com Technology (NCT) pour intégrer des services d'IA dans des applications web, mobiles et WhatsApp.

🚀 Présentation

NCT AI API fournit une infrastructure permettant aux applications de communiquer avec des services d'intelligence artificielle.

Le projet est conçu pour être évolutif et peut servir à différents domaines :

- 🤖 Intelligence artificielle
- 📱 Applications mobiles
- 🌐 Applications web
- 💬 WhatsApp
- 🎓 Éducation
- 🏢 Services numériques
- 🇰🇲 Solutions adaptées aux Comores

🛠️ Technologies

- Node.js
- Express.js
- OpenAI API
- REST API
- WhatsApp Webhook

📁 Structure du projet

NCT-AI-API/
├── README.md
├── .gitignore
├── package.json
├── .env.example
├── server.js
└── src/
    ├── middleware/
    │   └── auth.js
    ├── routes/
    │   ├── chat.js
    │   └── whatsapp.js
    └── services/
        └── openai.js

⚙️ Installation

Clonez le dépôt :

git clone https://github.com/horizoninfojeune-ux/NCT-AI-API.git

Accédez au projet :

cd NCT-AI-API

Installez les dépendances :

npm install

🔐 Configuration

Créez un fichier ".env" à partir de ".env.example".

Exemple :

OPENAI_API_KEY=your_api_key_here

Ne publiez jamais votre véritable clé API sur GitHub.

▶️ Lancement

Démarrer le serveur :

npm start

Pour le développement :

npm run dev

🤖 Fonctionnalités

L'API peut notamment gérer :

- Conversations avec une IA
- Requêtes API
- Authentification
- Intégration WhatsApp
- Services d'intelligence artificielle
- Connexion avec des applications clientes

📱 Intégration WhatsApp

NCT AI API contient une route dédiée à l'intégration WhatsApp via webhook.

Elle pourra permettre de connecter un assistant NCT AI à WhatsApp et de traiter automatiquement les messages des utilisateurs.

🧠 Architecture

Le projet sépare les différentes responsabilités :

- "server.js" — serveur principal
- "src/routes/" — routes de l'API
- "src/services/" — services IA
- "src/middleware/" — authentification et middleware
- ".env.example" — variables d'environnement nécessaires

🏢 Next Com Technology

Next Com Technology (NCT) est une initiative technologique basée aux Comores, ayant pour objectif de développer des solutions numériques et d'intelligence artificielle adaptées aux besoins locaux.

NCT travaille notamment sur des solutions dans les domaines de :

- l'intelligence artificielle ;
- l'éducation ;
- la transformation numérique ;
- les applications mobiles ;
- les services numériques.

🔒 Sécurité

Les informations sensibles doivent être stockées dans les variables d'environnement.

Ne jamais publier :

- "OPENAI_API_KEY"
- tokens WhatsApp
- mots de passe
- identifiants privés
- clés secrètes

📄 Licence

Projet développé par Next Com Technology (NCT).

© 2026 Next Com Technology. Tous droits réservés.
