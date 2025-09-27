import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacybeleid',
  description: 'Privacybeleid van Falounweb. Informatie over hoe wij uw persoonsgegevens verwerken en beschermen.',
  robots: {
    index: false,
    follow: false,
  },
}

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-32 pb-16">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">Privacybeleid</h1>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-600 mb-8">
              <strong>Laatst bijgewerkt:</strong> {new Date().toLocaleDateString('nl-NL')}
            </p>

            <section className="mb-12">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Inleiding</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Falounweb respecteert uw privacy en is verantwoordelijk voor de verwerking van uw persoonsgegevens. 
                In dit privacybeleid leggen wij uit welke gegevens wij verzamelen, hoe wij deze gebruiken en hoe wij deze beschermen.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. Gegevens die wij verzamelen</h2>
              <h3 className="text-xl font-medium text-gray-900 mb-3">2.1 Contactformulier</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Wanneer u ons contactformulier invult, verzamelen wij de volgende gegevens:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4">
                <li>Naam</li>
                <li>E-mailadres</li>
                <li>Telefoonnummer (optioneel)</li>
                <li>Bedrijfsnaam</li>
                <li>Website URL (optioneel)</li>
                <li>Budget informatie</li>
                <li>Bericht inhoud</li>
              </ul>
              
              <h3 className="text-xl font-medium text-gray-900 mb-3">2.2 Automatisch verzamelde gegevens</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Wij verzamelen automatisch bepaalde technische gegevens wanneer u onze website bezoekt:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4">
                <li>IP-adres</li>
                <li>Browser type en versie</li>
                <li>Besturingssysteem</li>
                <li>Bezochte pagina's</li>
                <li>Verblijfsduur</li>
                <li>Verwijzende website</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. Doeleinden van verwerking</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Wij gebruiken uw gegevens voor de volgende doeleinden:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4">
                <li>Het beantwoorden van uw vragen en verzoeken</li>
                <li>Het opstellen van offertes</li>
                <li>Het uitvoeren van onze diensten</li>
                <li>Het verbeteren van onze website en diensten</li>
                <li>Het versturen van marketing communicatie (alleen met toestemming)</li>
                <li>Het voldoen aan wettelijke verplichtingen</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Rechtsgrond voor verwerking</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Wij verwerken uw gegevens op basis van:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4">
                <li><strong>Toestemming:</strong> Voor marketing communicatie</li>
                <li><strong>Uitvoering overeenkomst:</strong> Voor het leveren van onze diensten</li>
                <li><strong>Gerechtvaardigd belang:</strong> Voor website verbetering en analyse</li>
                <li><strong>Wettelijke verplichting:</strong> Voor belasting en administratieve doeleinden</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Bewaartermijnen</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Wij bewaren uw gegevens niet langer dan noodzakelijk:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4">
                <li><strong>Contactformulier:</strong> 2 jaar na laatste contact</li>
                <li><strong>Klantgegevens:</strong> 7 jaar na beëindiging dienstverlening</li>
                <li><strong>Analytics gegevens:</strong> 26 maanden (Google Analytics)</li>
                <li><strong>Marketing gegevens:</strong> Tot intrekking toestemming</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Uw rechten</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                U heeft de volgende rechten betreffende uw persoonsgegevens:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4">
                <li><strong>Inzage:</strong> U kunt opvragen welke gegevens wij van u verwerken</li>
                <li><strong>Correctie:</strong> U kunt onjuiste gegevens laten corrigeren</li>
                <li><strong>Verwijdering:</strong> U kunt vragen om verwijdering van uw gegevens</li>
                <li><strong>Beperking:</strong> U kunt verwerking beperken</li>
                <li><strong>Dataportabiliteit:</strong> U kunt uw gegevens overzetten</li>
                <li><strong>Bezwaar:</strong> U kunt bezwaar maken tegen verwerking</li>
                <li><strong>Intrekking toestemming:</strong> U kunt toestemming intrekken</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Beveiliging</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Wij nemen passende technische en organisatorische maatregelen om uw gegevens te beschermen tegen:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4">
                <li>Onbevoegde toegang</li>
                <li>Onbevoegd gebruik</li>
                <li>Verlies of diefstal</li>
                <li>Onbevoegde wijziging</li>
                <li>Onbevoegde vernietiging</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">8. Cookies</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Onze website gebruikt cookies voor:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4">
                <li>Functionele doeleinden (noodzakelijke cookies)</li>
                <li>Analytics (Google Analytics)</li>
                <li>Marketing (alleen met toestemming)</li>
              </ul>
              <p className="text-gray-700 leading-relaxed mb-4">
                U kunt cookies beheren via uw browser instellingen of via onze cookie banner.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">9. Contact</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Voor vragen over dit privacybeleid of de verwerking van uw gegevens kunt u contact opnemen met:
              </p>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="text-gray-700 mb-2"><strong>Falounweb</strong></p>
                <p className="text-gray-700 mb-2">E-mail: info@falounweb.nl</p>
                <p className="text-gray-700 mb-2">Telefoon: +31 6 12 34 56 78</p>
                <p className="text-gray-700">Website: https://falounweb.nl</p>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">10. Wijzigingen</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Wij behouden ons het recht voor om dit privacybeleid te wijzigen. 
                Wijzigingen worden gepubliceerd op deze pagina en, indien van toepassing, per e-mail gecommuniceerd.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
