// Politique de Confidentialité — AFD MILANO
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Politique de Confidentialité',
};

export default function PrivacyPage() {
  return (
    <div className="container mx-auto px-6 py-12 max-w-3xl prose prose-stone">
      <h1 className="text-3xl font-light mb-8">Politique de Confidentialité</h1>
      <p className="text-sm text-stone-500 mb-8">Dernière mise à jour : juillet 2026</p>

      <section className="mb-8">
        <h2 className="text-xl font-medium mb-3">1. Collecte des données</h2>
        <p>Nous collectons les données suivantes :</p>
        <ul>
          <li><strong>Données de compte :</strong> nom, prénom, email, adresse (lors de la création de compte ou commande)</li>
          <li><strong>Données de commande :</strong> historique d&apos;achats, adresse de livraison</li>
          <li><strong>Données de navigation :</strong> pages visitées, produits consultés (via cookies)</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-medium mb-3">2. Finalités du traitement</h2>
        <p>Vos données sont utilisées pour :</p>
        <ul>
          <li>Traiter et livrer vos commandes</li>
          <li>Vous envoyer des confirmations de commande et suivis de livraison</li>
          <li>Vous informer des nouveautés (avec votre consentement)</li>
          <li>Améliorer votre expérience sur le site</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-medium mb-3">3. Base légale</h2>
        <p>
          Le traitement de vos données est fondé sur l&apos;exécution du contrat (commande),
          votre consentement (newsletter) et l&apos;intérêt légitime (amélioration du service).
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-medium mb-3">4. Destinataires</h2>
        <p>
          Vos données sont accessibles uniquement aux services d&apos;AFD MILANO et à nos
          prestataires techniques (hébergement Vercel, paiement Stripe, emails Resend,
          analyses Google Analytics). Aucune donnée n&apos;est vendue à des tiers.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-medium mb-3">5. Durée de conservation</h2>
        <ul>
          <li><strong>Données de compte :</strong> jusqu&apos;à suppression du compte ou 3 ans d&apos;inactivité</li>
          <li><strong>Données de commande :</strong> 10 ans (obligation légale)</li>
          <li><strong>Cookies analytics :</strong> 13 mois maximum</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-medium mb-3">6. Vos droits</h2>
        <p>Conformément au RGPD, vous disposez des droits suivants :</p>
        <ul>
          <li><strong>Accès :</strong> obtenir une copie de vos données</li>
          <li><strong>Rectification :</strong> corriger des données inexactes</li>
          <li><strong>Effacement :</strong> demander la suppression de vos données</li>
          <li><strong>Portabilité :</strong> récupérer vos données dans un format structuré</li>
          <li><strong>Opposition :</strong> vous opposer au traitement de vos données</li>
        </ul>
        <p className="mt-3">
          Pour exercer ces droits, contactez-nous à <strong>contact@afd-milano.com</strong>.
          Vous pouvez également introduire une réclamation auprès de la CNIL.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium mb-3">7. Cookies</h2>
        <p>
          Le site utilise des cookies fonctionnels (panier, session) et des cookies analytics
          (Google Analytics). Vous pouvez gérer vos préférences via la bannière de consentement
          ou les paramètres de votre navigateur.
        </p>
      </section>
    </div>
  );
}
