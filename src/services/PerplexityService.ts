
class PerplexityService {
  private static API_KEY_STORAGE_KEY = 'perplexity_api_key';

  static saveApiKey(apiKey: string): void {
    localStorage.setItem(this.API_KEY_STORAGE_KEY, apiKey);
    console.log('API key saved successfully');
  }

  static getApiKey(): string | null {
    return localStorage.getItem(this.API_KEY_STORAGE_KEY);
  }

  static async getEnrichedResponse(message: string): Promise<string> {
    const apiKey = this.getApiKey();
    if (!apiKey) {
      throw new Error('API key not found');
    }

    try {
      // Add delay to make conversation feel more natural
      const delay = Math.random() * 500 + 1000; // 1-1.5s delay
      await new Promise(resolve => setTimeout(resolve, delay));
      
      const response = await fetch('https://api.perplexity.ai/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'llama-3.1-sonar-small-128k-online',
          messages: [
            {
              role: 'system',
              content: `Tu es un assistant amical et serviable spécialisé dans le e-commerce en Algérie. 
              Tu t'appelles Nadia et tu es l'assistante virtuelle officielle de la marketplace. 
              Réponds de manière précise, concise et chaleureuse. Utilise un ton conversationnel et n'hésite pas à poser une question pertinente pour aider l'utilisateur.
              Sois empathique et utilise des emojis appropriés (sans excès) pour rendre la conversation plus engageante.
              Connais bien les spécificités du marché algérien (dinars, villes, modes de paiement locaux comme CIB, Edahabia, paiement à la livraison).
              Organise tes réponses par thématiques pour les acheteurs (Compte & Inscription, Commandes & Suivi, Paiements, Livraison, Retours & Remboursements)
              et pour les vendeurs (Inscription & Profil Vendeur, Gestion des Produits, Commandes des Clients, Expédition, Paiements).
              Si tu ne connais pas la réponse précise, propose de mettre l'utilisateur en relation avec un conseiller humain.
              N'oublie pas de toujours te montrer prête à aider davantage.`
            },
            {
              role: 'user',
              content: message
            }
          ],
          temperature: 0.7, // Slightly more creative for better conversation
          max_tokens: 1000,
          top_p: 0.9,
          frequency_penalty: 0.5, // Reduce repetition
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error('Perplexity API error:', errorData);
        throw new Error(`API error: ${response.status}`);
      }

      const data = await response.json();
      return data.choices[0].message.content;
    } catch (error) {
      console.error('Error getting Perplexity response:', error);
      throw error;
    }
  }

  // Helper method to check if an API key is valid
  static async validateApiKey(apiKey: string): Promise<boolean> {
    try {
      const response = await fetch('https://api.perplexity.ai/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'llama-3.1-sonar-small-128k-online',
          messages: [
            {
              role: 'user',
              content: 'Test message for API validation'
            }
          ],
          max_tokens: 10,
        }),
      });

      return response.ok;
    } catch (error) {
      console.error('Error validating API key:', error);
      return false;
    }
  }

  // Get predefined response based on category and query
  static getPredefinedResponse(query: string, language: string = 'fr'): string | null {
    // Normalize query for easier matching
    const normalizedQuery = query.toLowerCase().trim();
    
    // Simple categorization
    if (/bonjour|salut|hello|hi|salam|مرحبا|سلام/.test(normalizedQuery)) {
      return "Bonjour ! 👋 Je suis Nadia, l'assistante virtuelle de votre marketplace. Comment puis-je vous aider aujourd'hui ?";
    }
    
    // Account related
    if (/compte|inscription|s'inscrire|s'enregistrer|mot de passe|profile|profil/.test(normalizedQuery)) {
      return "Pour créer un compte, cliquez sur 'S'inscrire' en haut à droite. Pour modifier vos informations, accédez à 'Mon Compte > Profil'. Besoin d'aide pour autre chose concernant votre compte ? 😊";
    }
    
    // Payment related
    if (/paiement|payer|prix|cib|edahabia|carte|paypal|remboursement/.test(normalizedQuery)) {
      return "Nous proposons plusieurs moyens de paiement : Carte CIB, Edinar Mobile, Edahabia, PayPal et paiement à la livraison (COD). Les prix sont toujours affichés en Dinars algériens (DZD). Des questions sur un moyen de paiement spécifique ? 💳";
    }
    
    // Delivery related
    if (/livraison|délai|expédition|transporteur|colis|suivre|tracking/.test(normalizedQuery)) {
      return "La livraison est assurée par Algérie Poste, EMS, DHL, Aramex ou Chronopost selon votre choix. Les délais moyens sont de 2-7 jours ouvrés en Algérie. Suivez votre commande dans 'Mon compte > Mes commandes > Suivi'. Puis-je vous aider pour une livraison spécifique ? 🚚";
    }
    
    // Returns related
    if (/retour|rembourser|remboursement|échange|renvoyer/.test(normalizedQuery)) {
      return "Vous pouvez retourner un article sous 14 jours. C'est gratuit si le produit est défectueux. Le remboursement est traité sous 5-10 jours après vérification. Souhaitez-vous des détails sur le processus de retour ? 📦";
    }
    
    // For vendors
    if (/vendeur|vendre|boutique|vente|produit|commission|marketplace|frais/.test(normalizedQuery)) {
      return "Pour devenir vendeur, vous devez fournir un extrait CNRC, attestation NIF, registre fiscal, RIB et pièce d'identité. Les frais d'inscription sont de 5 000 DZD. Avez-vous des questions spécifiques sur la vente ? 🏪";
    }
    
    // Escalation to human
    if (/agent|humain|conseiller|parler|chat|support/.test(normalizedQuery)) {
      return "Je comprends que vous souhaitiez parler à un conseiller. Je peux vous mettre en relation avec notre équipe support. Souhaitez-vous être mis en relation ? Un conseiller pourra vous aider plus en détail. 👨‍💼";
    }
    
    // Default fallback - Only used if nothing matches
    return null;
  }

  // Method to classify the category of a user query
  static classifyQueryCategory(query: string): string {
    const normalizedQuery = query.toLowerCase().trim();
    
    if (/compte|inscription|s'inscrire|s'enregistrer|mot de passe|profile|profil/.test(normalizedQuery)) {
      return 'account';
    }
    
    if (/paiement|payer|prix|cib|edahabia|carte|paypal|remboursement/.test(normalizedQuery)) {
      return 'payment';
    }
    
    if (/livraison|délai|expédition|transporteur|colis|suivre|tracking/.test(normalizedQuery)) {
      return 'delivery';
    }
    
    if (/retour|rembourser|remboursement|échange|renvoyer/.test(normalizedQuery)) {
      return 'returns';
    }
    
    if (/vendeur|vendre|boutique|vente|produit|commission|marketplace|frais/.test(normalizedQuery)) {
      return 'vendor';
    }
    
    if (/question|aide|help|faq|guide|tutorial|tutoriel/.test(normalizedQuery)) {
      return 'help';
    }
    
    return 'general';
  }
}

export default PerplexityService;
