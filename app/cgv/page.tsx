// Conditions Générales de Vente — AFD MILANO
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Conditions Générales de Vente',
};

export default function CGVPage() {
  return (
    <div className="container mx-auto px-6 py-12 max-w-3xl prose prose-stone">
      <h1 className="text-3xl font-light mb-8">Conditions Générales de Vente</h1>
      <p className="text-sm text-stone-500 mb-8">Dernière mise à jour : juillet 2026</p>

      <section className="mb-8">
        <h2 className="text-xl font-medium mb-3">1. Objet</h2>
        <p>
          Les présentes Conditions Générales de Vente régissent la vente de produits
          AFD MILANO sur le site afd-milano.com. Toute commande implique l&apos;acceptation
          sans réserve des présentes CGV.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-medium mb-3">2. Produits</h2>
        <p>
          Les caractéristiques essentielles des produits sont présentées sur chaque fiche produit.
          Les photographies sont les plus fidèles possibles mais n&apos;entrent pas dans le champ contractuel.
          Tous les prix sont indiqués en euros (€), TVA incluse.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-medium mb-3">3. Commande</h2>
        <p>
          La commande est validée après confirmation du paiement. AFD MILANO se réserve le droit
          d&apos;annuler toute commande en cas de problème de stock, de prix erroné ou de suspicion de fraude.
          Un email de confirmation est envoyé à l&apos;adresse fournie lors de la commande.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-medium mb-3">4. Prix et paiement</h2>
        <p>
          Les prix sont indiqués en euros TTC. Les frais de livraison sont offerts à partir de 150 €
          d&apos;achat en France métropolitaine. Le paiement s&apos;effectue par carte bancaire (Stripe),
          Apple Pay ou tout autre moyen proposé sur le site.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-medium mb-3">5. Livraison</h2>
        <p>
          Les commandes sont expédiées sous 2 à 5 jours ouvrés. Les délais de livraison sont indicatifs.
          En cas de retard supérieur à 30 jours, le client peut annuler sa commande et obtenir un
          remboursement intégral.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-medium mb-3">6. Droit de rétractation</h2>
        <p>
          Conformément à l&apos;article L.221-18 du Code de la consommation, le client dispose
          d&apos;un délai de <strong>30 jours</strong> à compter de la réception pour exercer son droit de rétractation
          sans avoir à justifier de motif ni à payer de pénalités.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-medium mb-3">7. Garantie</h2>
        <p>
          Tous les produits bénéficient de la garantie légale de conformité (24 mois) et de la
          garantie des vices cachés (articles 1641 et suivants du Code civil).
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-medium mb-3">8. Litiges</h2>
        <p>
          En cas de litige, le client peut recourir à une procédure de médiation conventionnelle.
          Les présentes CGV sont soumises au droit français. Tout litige relève de la compétence
          des tribunaux français.
        </p>
      </section>
    </div>
  );
}
