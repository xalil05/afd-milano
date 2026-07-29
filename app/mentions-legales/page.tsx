// Mentions Légales — AFD MILANO
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Mentions Légales',
};

export default function MentionsLegalesPage() {
  return (
    <div className="container mx-auto px-6 py-12 max-w-3xl prose prose-stone">
      <h1 className="text-3xl font-light mb-8">Mentions Légales</h1>

      <p className="text-sm text-stone-500 mb-8">Dernière mise à jour : juillet 2026</p>

      <section className="mb-8">
        <h2 className="text-xl font-medium mb-3">1. Éditeur du site</h2>
        <p>
          Le site internet <strong>afd-milano.com</strong> est édité par la société AFD MILANO.
        </p>
        <ul className="space-y-2 mt-3">
          <li><strong>Raison sociale :</strong> AFD MILANO</li>
          <li><strong>Forme juridique :</strong> [À compléter]</li>
          <li><strong>Capital social :</strong> [À compléter]</li>
          <li><strong>RCS :</strong> [À compléter]</li>
          <li><strong>Numéro TVA intracommunautaire :</strong> [À compléter]</li>
          <li><strong>Siège social :</strong> [À compléter]</li>
          <li><strong>Email :</strong> contact@afd-milano.com</li>
          <li><strong>Téléphone :</strong> [À compléter]</li>
          <li><strong>Directeur de publication :</strong> [À compléter]</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-medium mb-3">2. Hébergement</h2>
        <p>
          Le site est hébergé par <strong>Vercel Inc.</strong>, 340 S Lemon Ave #4133, Walnut, CA 91789, États-Unis.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-medium mb-3">3. Propriété intellectuelle</h2>
        <p>
          L&apos;ensemble des éléments du site (textes, images, logo, code) est la propriété exclusive
          d&apos;AFD MILANO. Toute reproduction, représentation, modification, publication, adaptation
          est interdite sans autorisation écrite préalable.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-medium mb-3">4. Données personnelles</h2>
        <p>
          Conformément au Règlement Général sur la Protection des Données (RGPD), vous disposez
          d&apos;un droit d&apos;accès, de rectification, d&apos;effacement et de portabilité de vos données.
          Pour exercer ces droits, contactez-nous à <strong>contact@afd-milano.com</strong>.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium mb-3">5. Limitation de responsabilité</h2>
        <p>
          AFD MILANO s&apos;efforce d&apos;assurer l&apos;exactitude des informations diffusées sur le site.
          Toutefois, AFD MILANO ne saurait être tenu responsable des omissions, inexactitudes
          ou carences dans la mise à jour.
        </p>
      </section>
    </div>
  );
}
