export interface ChatMessage {
  id: string;
  type: 'bot' | 'user';
  text: string;
  timestamp: Date;
}

export interface ChatbotQA {
  keywords: string[];
  response: string;
}

export const chatbotQA: ChatbotQA[] = [
  {
    keywords: ['bonjour', 'salut', 'coucou', 'hello'],
    response: '👋 Bienvenue sur Market Arbitrage! Je suis votre assistant VO. Comment puis-je vous aider?'
  },
  {
    keywords: ['filtre', 'filtrer', 'carburant', 'essence', 'diesel', 'électrique'],
    response: '🔍 Vous pouvez filtrer les annonces par:\n• Marque (recherche par nom)\n• Carburant (essence, diesel, électrique, hybride)\n• Kilométrage (0-50k, 50-100k, 100k+)\n\nUtilisez la barre de filtre en haut pour affiner votre recherche.'
  },
  {
    keywords: ['détail', 'modal', 'info', 'information', 'voir plus', 'cliquer'],
    response: '📋 Cliquez sur une carte d\'opportunité pour voir:\n• Simulateur de marge (ajustez les frais)\n• Tendance du marché (graphique prix/km)\n• Infos vendeur\n• Description complète'
  },
  {
    keywords: ['marge', 'profit', 'simulateur', 'frais'],
    response: '💰 Le simulateur de marge:\n1. Ajustez les frais (défaut 500€)\n2. Voyez le profit net en temps réel\n3. Analysez votre rentabilité\n\nFormule: Prix - Coût achat - Frais = Profit net'
  },
  {
    keywords: ['graphique', 'tendance', 'marché', 'prix', 'km'],
    response: '📊 Le graphique montre:\n• La tendance prix vs kilométrage du marché (points bleus)\n• Votre annonce actuelle (point rouge)\n• Permet de positionner votre offre'
  },
  {
    keywords: ['opportunité', 'buy', 'watch', 'ignore', 'recommandation'],
    response: '🎯 Les statuts:\n• 🟢 Buy Now: Opportunité forte (-20%+ marché)\n• 🟡 Watch: À surveiller\n• 🔴 Ignore: Moins intéressant\n\nLe système score automatiquement.'
  },
  {
    keywords: ['location', 'géographie', 'région', 'carte', 'paris', 'lyon'],
    response: '🗺️ La carte montre les opportunités par région. Cliquez sur une ville pour voir le nombre d\'annonces disponibles par statut.'
  },
  {
    keywords: ['vendeur', 'seller', 'agence', 'pro', 'particulier'],
    response: '👤 Les infos vendeur affichent:\n• Type (particulier/agence)\n• Localisation\n• Évaluation\n• Contact\n\nUtile pour négocier directement!'
  },
  {
    keywords: ['aide', 'help', 'comment', 'quoi', 'pourquoi'],
    response: '❓ Je peux vous aider sur:\n• Comment filtrer les annonces\n• Le simulateur de marge\n• La lecture des graphiques\n• Les statuts d\'opportunités\n• Les infos vendeur\n\nQu\'est-ce qui vous intéresse?'
  },
  {
    keywords: ['merci', 'thanks', 'ok', 'compris', 'bien'],
    response: '😊 De rien! Bonne chasse aux opportunités! Posez-moi d\'autres questions si besoin. 🚗'
  }
];

export function findResponse(userMessage: string): string {
  const normalizedMessage = userMessage.toLowerCase().trim();
  
  for (const qa of chatbotQA) {
    for (const keyword of qa.keywords) {
      if (normalizedMessage.includes(keyword)) {
        return qa.response;
      }
    }
  }
  
  return '🤔 Désolé, je n\'ai pas bien compris. Essayez: filtre, marge, graphique, vendeur, ou aide.';
}
