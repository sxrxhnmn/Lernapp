/* =====================================================================
 * Ratio Legis — Hauptlogik (Editorial Dashboard, Kalender, 6 Bereiche,
 * Abfragemodus für Karteikarten & universeller Notizbuch-Export)
 * ===================================================================== */
(function () {
  const EVENT_TYPES = ['Klausur', 'Vorlesung', 'Hausarbeit', 'Sonstiges'];
  const BGB_AT_SEED = {
  "schemata": [
    {
      "id": "bgb_at_sc_01",
      "title": "Zustandekommen eines Vertrages (§§ 145 ff. BGB) & Prüfung einer Willenserklärung",
      "body": "I. Angebot (§ 145 BGB)\n  1. Objektiver Tatbestand (Rechtsbindungswille nach objektivem Empfängerhorizont, §§ 133, 157 BGB)\n    a) Ausdrückliche oder konkludente Willensäußerung (Schweigen grundsätzlich kein Erklärungswert)\n    b) Abgrenzung zur bloßen invitatio ad offerendum (z. B. Schaufenster, Website)\n    c) Abgrenzung zum reinen Gefälligkeitsverhältnis (fehlender Rechtsbindungswille auf Primärebene)\n  2. Subjektiver Tatbestand\n    a) Handlungswille (fehlt bei Reflexen, Schlaf, vis absoluta → keine WE)\n    b) Erklärungsbewusstsein (potenzielles Erklärungsbewusstsein nach h.M. ausreichend; sonst Anfechtung analog § 119 I BGB)\n    c) Geschäftswille (für Wirksamkeit entbehrlich; bei Fehlen ggf. Anfechtung nach § 119 I BGB)\n  3. Wirksamwerden der Willenserklärung\n    a) Abgabe (willentliches Entlassen in den Rechtsverkehr)\n    b) Zugang (§ 130 I 1 BGB bei empfangsbedürftigen WE; kein vorheriger oder gleichzeitiger Widerruf, § 130 I 2 BGB)\n\nII. Annahme (§ 147 BGB)\n  1. Tatbestand und Wirksamwerden der Annahmeerklärung\n    a) Abgabe und Zugang\n    b) Ausnahme: Entbehrlichkeit des Zugangs (§§ 151, 152 BGB)\n  2. Rechtzeitigkeit der Annahme (§ 147 I, II BGB)\n  3. Inhaltliche Übereinstimmung von Angebot und Annahme\n    a) Auslegung nach objektivem Empfängerhorizont (§§ 133, 157 BGB)\n    b) Vorrang des übereinstimmend Gewollten (falsa demonstratio non nocet)\n    c) Kein offener Dissens (§ 154 BGB → im Zweifel kein Vertrag) oder versteckter Dissens (§ 155 BGB → im Zweifel wirksam)"
    },
    {
      "id": "bgb_at_sc_02",
      "title": "Abgabe und Zugang von Willenserklärungen (§ 130 BGB)",
      "body": "I. Nicht empfangsbedürftige Willenserklärung (z. B. Testament, § 2247 BGB)\n  1. Wirksamwerden allein durch Abgabe (bloße Formulierung ausreichend)\n\nII. Empfangsbedürftige Willenserklärung (§ 130 I BGB)\n  1. Abgabe\n    a) Willentliches Entlassen der Erklärung in den Rechtsverkehr, sodass unter normalen Umständen mit dem Zugang beim Empfänger zu rechnen ist\n  2. Zugang\n    a) Unter Anwesenden (inkl. Telefon / unmittelbarer Dialog, § 147 I 2 BGB)\n      aa) Eingeschränkte Vernehmungstheorie: Erklärender darf nach den Umständen damit rechnen, dass der Empfänger die Erklärung richtig und vollständig verstanden hat\n    b) Unter Abwesenden (z. B. Brief, E-Mail)\n      aa) Gelangen in den Machtbereich des Empfängers\n      bb) Möglichkeit der Kenntnisnahme unter normalen Umständen (Urlaub unbeachtlich; im Geschäftsverkehr E-Mail während Geschäftszeit sofort, auch im Spam-Ordner)\n    c) Einschaltung von Boten\n      aa) Empfangsbote (geeignet und bestimmt): Zugang, sobald mit Weitergabe zu rechnen ist; Risiko der Falschübermittlung trägt der Empfänger\n      bb) Erklärungsbote (nicht geeignet/bestimmt): Risiko der Falschübermittlung trägt der Erklärende (ggf. Anfechtung nach § 120 BGB)\n    d) Zugang gegenüber Geschäftsunfähigen: Zugang beim gesetzlichen Vertreter (§ 131 I BGB)\n  3. Kein vorheriger oder gleichzeitiger Widerruf (§ 130 I 2 BGB)\n  4. Ausnahmen (Entbehrlichkeit des Zugangs der Annahme)\n    a) Nach Verkehrssitte nicht zu erwarten oder Verzicht des Antragenden (§ 151 BGB; Annahme selbst bleibt erforderlich)\n    b) Notarielle Beurkundung (§ 152 BGB)"
    },
    {
      "id": "bgb_at_sc_03",
      "title": "Geschäftsfähigkeit und Minderjährigenrecht (§§ 104–110 BGB)",
      "body": "I. Geschäftsunfähigkeit (§ 104 BGB)\n  1. Voraussetzungen\n    a) Noch nicht vollendetes 7. Lebensjahr (§ 104 Nr. 1 BGB) oder\n    b) Dauerhafte krankhafte Störung der Geistestätigkeit (§ 104 Nr. 2 BGB; Ausnahme: lucidum intervallum)\n  2. Rechtsfolge: Nichtigkeit der Willenserklärung (§ 105 I BGB)\n    a) Ausnahme: Geschäfte des täglichen Lebens Volljähriger mit geringwertigen Mitteln (§ 105a BGB)\n    b) Gesetzliche Vertretung durch Eltern (§§ 1626, 1629 BGB) oder Betreuer (§§ 1896 ff. BGB)\n\nII. Beschränkte Geschäftsfähigkeit (§§ 2, 106 BGB: 7 bis unter 18 Jahre)\n  1. Strenge Trennung nach dem Abstraktionsprinzip (schuldrechtliches Verpflichtungsgeschäft vs. dingliches Verfügungsgeschäft)\n  2. Einwilligungsfreie Geschäfte (§ 107 BGB) → sofort wirksam\n    a) Lediglich rechtlich vorteilhaftes Geschäft (rein rechtliche, keine wirtschaftliche Betrachtung)\n    b) Rechtlich neutrales Geschäft (weder rechtlicher Vorteil noch Nachteil, z. B. Übereignung fremder Sache)\n  3. Rechtlich nachteilhafte Geschäfte: Vorherige Zustimmung (Einwilligung, § 183 S. 1 BGB) der gesetzlichen Vertreter\n    a) Ausdrückliche oder pauschale Einwilligung (§ 107 BGB)\n    b) Konkludente Einwilligung: „Taschengeldparagraph“ (§ 110 BGB)\n      aa) Überlassung von Mitteln zu diesem Zweck oder zur freien Verfügung\n      bb) Vollständiges Bewirken der Leistung (§ 362 I BGB; keine Raten- oder Kreditgeschäfte)\n      cc) Zustimmung der Eltern nicht unter jedem denkbaren Gesichtspunkt ausgeschlossen\n  4. Fehlen einer Einwilligung: Schwebende Unwirksamkeit (§ 108 I BGB)\n    a) Genehmigung (nachträgliche Zustimmung, § 184 I BGB) → wirksam ex tunc\n    b) Verweigerung der Genehmigung → endgültig unwirksam\n    c) Befreiung des Vertragspartners: Aufforderung zur Erklärung (§ 108 II BGB) oder Widerruf bei Unkenntnis der Minderjährigkeit (§ 109 BGB)"
    },
    {
      "id": "bgb_at_sc_04",
      "title": "Wirksame Stellvertretung (§ 164 I BGB)",
      "body": "I. Zulässigkeit der Stellvertretung\n  1. Grundsätzlich bei jedem Rechtsgeschäft zulässig (auch bei Auflassung, § 925 I BGB)\n  2. Ausnahme: Höchstpersönliche Rechtsgeschäfte (z. B. Eheschließung § 1311 I 1 BGB, Testament § 2064 BGB)\n\nII. Eigene Willenserklärung des Vertreters\n  1. Abgrenzung zum Boten nach äußerem Auftreten (eigener Entscheidungsspielraum aus Sicht des Dritten)\n  2. Mindestens beschränkte Geschäftsfähigkeit des Vertreters (§ 165 BGB)\n\nIII. Handeln in fremdem Namen (Offenkundigkeitsprinzip, § 164 I 1 BGB)\n  1. Ausdrücklich oder konkludent aus den Umständen (§ 164 I 2 BGB, z. B. unternehmensbezogenes Geschäft)\n  2. Ausnahme: Verdeckte Stellvertretung („Geschäft für den, den es angeht“ bei Bargeschäften des täglichen Lebens; nicht bei Kredit-/Ratengeschäften)\n  3. Rechtsfolge bei fehlender Offenlegung: Eigengeschäft des Vertreters; keine Irrtumsanfechtung (§ 164 II BGB)\n\nIV. Vertretungsmacht\n  1. Gesetzliche Vertretungsmacht (z. B. Eltern §§ 1626, 1629 BGB; Notvertretungsrecht Ehegatten § 1358 BGB)\n  2. Rechtsgeschäftliche Vertretungsmacht (Vollmacht, § 166 II BGB – abstrakt vom Innenverhältnis)\n    a) Erteilung\n      aa) Innenvollmacht (§ 167 I Alt. 1 BGB)\n      bb) Außenvollmacht (§ 167 I Alt. 2 BGB)\n      cc) Kundgemachte Innenvollmacht (§ 171 BGB) oder Vorlage einer Vollmachtsurkunde im Original / notarielle Ausfertigung (§ 172 BGB; keine Kopien)\n    b) Form: Grundsätzlich formfrei (§ 167 II BGB); Ausnahme: teleologische Reduktion bei unwiderruflicher Bindung an formbedürftiges Geschäft (z. B. Grundstückskauf, § 311b BGB)\n    c) Umfang (Spezial-, General-, Gesamtvertretung, Prokura §§ 48 ff. HGB) und kein Erlöschen (§ 168 BGB)\n  3. Rechtsscheinsvollmacht (subsidiär zu echter Vollmacht!)\n    a) Duldungsvollmacht\n    b) Anscheinsvollmacht\n    c) Gesetzliche Rechtsscheinsvollmacht (z. B. Ladenangestellter, § 56 HGB)\n\nV. Kein Ausschluss oder Missbrauch der Vertretungsmacht\n  1. Kein Missbrauch der Vertretungsmacht (Kollusion → § 138 I BGB; Evidenz → §§ 177 ff. BGB analog)\n  2. Kein Verstoß gegen das Verbot des Insichgeschäfts (§ 181 BGB)"
    },
    {
      "id": "bgb_at_sc_05",
      "title": "Duldungs- und Anscheinsvollmacht (Rechtsscheinsvollmachten)",
      "body": "I. Subsidiarität\n  1. Zuvor ablehnen: Keine ausdrückliche und keine konkludente Vollmachtserteilung (§ 167 I BGB)\n\nII. Duldungsvollmacht\n  1. Auftreten einer Person als Vertreter ohne Vertretungsmacht\n  2. Kenntnis des „Vertretenen“ und Unterlassen des Einschreitens trotz Möglichkeit\n  3. Schutzwürdiges Vertrauen des Geschäftsgegners nach Treu und Glauben mit Rücksicht auf die Verkehrssitte (§§ 133, 157 BGB) – keine Kenntnis vom Fehlen der Vollmacht\n\nIII. Anscheinsvollmacht\n  1. Wiederholtes Auftreten als Vertreter („gewisse Häufigkeit oder Dauer“; einmalige unbefugte Nutzung eines eBay-Accounts genügt nicht)\n  2. Keine Kenntnis des „Vertretenen“, aber Fahrlässigkeit (hätte es bei pflichtgemäßer Sorgfalt erkennen und verhindern können)\n  3. Schutzwürdiges Vertrauen des Geschäftsgegners nach Treu und Glauben auf eine Bevollmächtigung\n\nIV. Rechtsfolge\n  1. Vertretener wird nach h.M. so behandelt, als habe er eine wirksame Vollmacht erteilt"
    },
    {
      "id": "bgb_at_sc_06",
      "title": "Insichgeschäft (§ 181 BGB)",
      "body": "I. Tatbestand des § 181 BGB\n  1. Selbstkontrahieren: Vertreter schließt im Namen des Vertretenen ein Rechtsgeschäft mit sich selbst (§ 181 Alt. 1 BGB) oder\n  2. Mehrvertretung: Vertreter schließt ein Rechtsgeschäft als Vertreter beider Parteien (§ 181 Alt. 2 BGB)\n\nII. Ausnahmen vom Verbot des § 181 BGB\n  1. Gestattung durch den Vertretenen („ein anderes gestattet“, z. B. Befreiung im GmbH-Gesellschaftsvertrag)\n  2. Ausschließliche Erfüllung einer bestehenden Verbindlichkeit\n  3. Lediglich rechtlich vorteilhaftes Geschäft für den Vertretenen (teleologische Reduktion des § 181 BGB)\n    a) Bei Schenkung von Eltern an minderjährige Kinder: § 181 BGB über §§ 1629 II, 1824 II BGB\n    b) Achtung bei Grundstücksschenkung: Rechtlicher Nachteil möglich (z. B. Vermietung § 535 I 2 BGB, WEG-Pflichten) → dann Vertretung ausgeschlossen, Ergänzungspfleger (§ 1809 BGB) erforderlich\n\nIII. Rechtsfolge bei Verstoß\n  1. Schwebende Unwirksamkeit des Rechtsgeschäfts (§ 177 I BGB analog; Genehmigung durch Vertretenen möglich)"
    },
    {
      "id": "bgb_at_sc_07",
      "title": "Haftung des Vertreters ohne Vertretungsmacht (§ 179 BGB)",
      "body": "I. Handeln als Vertreter ohne Vertretungsmacht\n  1. Abgabe einer eigenen Willenserklärung in fremdem Namen\n  2. Fehlen wirksamer Vertretungsmacht (auch keine Rechtsscheinsvollmacht)\n\nII. Verweigerung der Genehmigung durch den Vertretenen (§ 177 I BGB)\n\nIII. Kein Haftungsausschluss (§ 179 III BGB)\n  1. Keine Kenntnis oder fahrlässige Unkenntnis des Geschäftsgegners vom Mangel der Vertretungsmacht (§ 179 III 1 BGB)\n  2. Keine beschränkte Geschäftsfähigkeit des Vertreters ohne Zustimmung des gesetzlichen Vertreters (§ 179 III 2 BGB)\n\nIV. Umfang der Haftung (direkte Anspruchsgrundlage: § 179 BGB, kein Vertrag!)\n  1. Vertreter kannte den Mangel der Vertretungsmacht: Nach Wahl des Geschäftsgegners Erfüllung oder Schadensersatz (§ 179 I BGB)\n  2. Vertreter kannte den Mangel nicht: Ersatz des Vertrauensschadens, begrenzt durch das Erfüllungsinteresse (§ 179 II BGB)"
    },
    {
      "id": "bgb_at_sc_08",
      "title": "Anfechtung von Willenserklärungen (§ 142 I BGB)",
      "body": "I. Einordnung in der Klausur\n  1. Rechtsvernichtende Einwendung (Prüfungspunkt: „Anspruch erloschen“ bzw. bei § 812 BGB „ohne Rechtsgrund“)\n  2. Vorrang der Auslegung (§§ 133, 157 BGB): „Auslegung vor Anfechtung“\n\nII. Zulässigkeit / Anwendbarkeit der Anfechtung\n  1. Kein Ausschluss durch vorrangige Sonderregeln (insb. Kaufgewährleistungsrecht §§ 434 ff. BGB verdrängt § 119 II BGB ab Gefahrübergang; nicht jedoch § 123 I BGB)\n\nIII. Anfechtungsgrund\n  1. Irrtumsanfechtung (§ 119 BGB)\n    a) Inhaltsirrtum (§ 119 I Alt. 1 BGB): Gewolltes erklärt, aber Irrtum über dessen Bedeutung\n    b) Erklärungsirrtum (§ 119 I Alt. 2 BGB): Verschreiben, Versprechen, Vergreifen\n    c) Eigenschaftsirrtum (§ 119 II BGB): Irrtum über verkehrswesentliche Eigenschaft einer Person oder Sache (nicht der bloße Wert!)\n  2. Falschübermittlung (§ 120 BGB)\n    a) Unbewusst falsche Übermittlung durch einen Erklärungsboten (bei bewusster Falschübermittlung: §§ 177 ff. BGB analog)\n  3. Arglistige Täuschung (§ 123 I Alt. 1 BGB)\n    a) Täuschung über Tatsachen (bei Unterlassen: Aufklärungspflicht erforderlich, z. B. § 242 BGB)\n    b) Arglist (bedingter Vorsatz / Behauptung „ins Blaue hinein“ genügt)\n    c) Widerrechtlichkeit (fehlt z. B. bei unzulässigen Fragen im Bewerbungsgespräch)\n    d) Kausalität für die Abgabe der Willenserklärung\n    e) Bei Täuschung durch Dritte: Kenntnis oder Kennenmüssen des Erklärungsempfängers (§ 123 II 1 BGB; kein „Dritter“ ist, wer im Lager des Empfängers steht)\n  4. Widerrechtliche Drohung (§ 123 I Alt. 2 BGB)\n    a) Inaussichtstellen eines Übels, auf dessen Eintritt der Drohende Einfluss zu haben vorgibt\n    b) Widerrechtlichkeit (Mittel, Zweck oder Mittel-Zweck-Relation)\n    c) Kausalität\n  5. Abgrenzung zu unbeachtlichen Irrtümern\n    a) Bloßer Motivirrtum (unbeachtlich)\n    b) Verdeckter oder offener Kalkulationsirrtum (kein Anfechtungsrecht; beim offenen ggf. Auslegung oder Perplexität)\n\nIV. Anfechtungserklärung (§ 143 I BGB)\n  1. Ausdrücklich oder konkludent (Auslegung nach §§ 133, 157 BGB)\n  2. Gegenüber dem richtigen Anfechtungsgegner (§ 143 II BGB: bei Verträgen der Vertragspartner)\n\nV. Einhaltung der Anfechtungsfrist\n  1. Bei §§ 119, 120 BGB: Unverzüglich, d. h. ohne schuldhaftes Zögern (§ 121 BGB)\n  2. Bei § 123 BGB: Ein Jahr ab Entdeckung der Täuschung bzw. Wegfall der Zwangslage (§ 124 BGB)\n\nVI. Kein Ausschluss der Anfechtung\n  1. Keine Bestätigung des anfechtbaren Rechtsgeschäfts (§ 144 BGB)\n\nVII. Rechtsfolgen\n  1. Nichtigkeit ex tunc (§ 142 I BGB; Ausnahme: ex nunc bei in Vollzug gesetzten Arbeits- und Gesellschaftsverträgen)\n  2. Abstraktionsprinzip beachten (schuldrechtliches und dingliches Geschäft getrennt prüfen; Durchschlagen regelmäßig nur bei § 123 I BGB)\n  3. Rückabwicklung über §§ 812 ff. BGB (und bei dinglicher Nichtigkeit § 985 BGB)\n  4. Schadensersatz auf das negative Interesse (§ 122 I BGB; nicht bei § 123 BGB!)"
    },
    {
      "id": "bgb_at_sc_09",
      "title": "Formvorschriften und Formverstoß (§§ 125 ff. BGB)",
      "body": "I. Formbedürftigkeit des Rechtsgeschäfts\n  1. Grundsatz: Formfreiheit\n  2. Gesetzliche Formvorschrift (Funktionen: Beweis-, Warn- oder Beratungsfunktion)\n    a) Schriftform (§ 126 I BGB: eigenhändige Unterschrift; Scan/Stempel genügt nicht)\n    b) Elektronische Form (§ 126a BGB: qualifizierte elektronische Signatur, ersetzt Schriftform nach § 126 III BGB)\n    c) Textform (§ 126b BGB: lesbare Erklärung ohne Unterschrift, z. B. E-Mail)\n    d) Notarielle Beurkundung (§§ 127a, 128 BGB; ersetzbar durch gerichtlichen Vergleich, § 127a BGB)\n    e) Notarielle Beglaubigung (§ 129 BGB: bestätigt nur die Identität des Unterzeichners, nicht den Inhalt)\n\nII. Rechtsfolge eines Formverstoßes\n  1. Grundsätzlich Nichtigkeit des Rechtsgeschäfts (§ 125 S. 1 BGB stets mitzitieren!)\n\nIII. Ausnahmen von der Nichtigkeit\n  1. Gesetzliche Sonderfolge (z. B. § 550 BGB: Mietvertrag gilt auf unbestimmte Zeit geschlossen)\n  2. Heilung des Formmangels durch Erfüllung\n    a) Schenkungsversprechen: Bewirken der Leistung (§ 518 II BGB)\n    b) Grundstückskaufvertrag (§ 311b I 1 BGB): Auflassung und Eintragung im Grundbuch (§ 311b I 2 BGB; keine Rückwirkung, wichtig für Auflassungsvormerkung!)"
    },
    {
      "id": "bgb_at_sc_10",
      "title": "Prüfung von Allgemeinen Geschäftsbedingungen (§§ 305 ff. BGB)",
      "body": "I. Vorliegen von AGB (§ 305 I BGB)\n  1. Vorformulierte Vertragsbedingungen für eine Vielzahl von Verträgen\n  2. Einseitiges Stellen durch den Verwender bei Vertragsschluss (nicht im Einzelnen ausgehandelt)\n\nII. Sachlicher und persönlicher Anwendungsbereich (§ 310 BGB)\n  1. Kein Ausschluss nach § 310 IV S. 1 BGB (Erb-, Familien-, Gesellschaftsrecht)\n  2. Bei Arbeitsverträgen: Besonderheiten des Arbeitsrechts beachten (§ 310 IV S. 2 BGB)\n  3. Gegenüber Unternehmern (§ 310 I BGB): Keine Anwendung von § 305 II, III BGB sowie §§ 308, 309 BGB\n\nIII. Wirksame Einbeziehung in den Vertrag\n  1. Voraussetzungen des § 305 II BGB (bei Verbrauchern)\n    a) Deutlicher Hinweis des Verwenders bei Vertragsschluss\n    b) Möglichkeit zumutbarer Kenntnisnahme durch die andere Partei\n    c) Einverständnis der anderen Partei\n  2. Keine überraschende Klausel (§ 305c I BGB)\n  3. Kein Vorrang einer Individualabrede (§ 305b BGB)\n\nIV. Auslegung der Klausel\n  1. Unklarheitenregel: Zweifel gehen zulasten des Verwenders (§ 305c II BGB)\n\nV. Inhaltskontrolle (§§ 307–309 BGB – stets vom Speziellen zum Allgemeinen!)\n  1. Spezielle Klauselverbote ohne Wertungsmöglichkeit (§ 309 BGB – nicht ggü. Unternehmern)\n  2. Spezielle Klauselverbote mit Wertungsmöglichkeit (§ 308 BGB – nicht ggü. Unternehmern)\n  3. Generalklausel (§ 307 I, II BGB): Unangemessene Benachteiligung entgegen Treu und Glauben (insb. Abweichung von wesentlichen Grundgedanken des Gesetzes, § 307 II Nr. 1 BGB)\n\nVI. Rechtsfolgen bei Unwirksamkeit (§ 306 BGB)\n  1. Verbot der geltungserhaltenden Reduktion (Klausel fällt vollständig weg)\n  2. Ersatz der unwirksamen Klausel durch gesetzliche Vorschriften (§ 306 II BGB)\n  3. Vertrag bleibt im Übrigen wirksam (§ 306 I BGB)"
    },
    {
      "id": "bgb_at_sc_11",
      "title": "Verjährung von Ansprüchen (§§ 194 ff. BGB)",
      "body": "I. Verjährbarer Anspruch (§ 194 I BGB)\n  1. Recht, von einem anderen ein Tun oder Unterlassen zu verlangen\n  2. Abgrenzung: Gestaltungsrechte (z. B. Rücktritt) verjähren nicht, sind aber nach § 218 BGB unwirksam, wenn der parallele Nacherfüllungsanspruch verjährt ist\n\nII. Verjährungsfrist und Verjährungsbeginn\n  1. Regelmäßige Verjährungsfrist: 3 Jahre (§ 195 BGB)\n    a) Beginn: Mit dem Schluss des Jahres, in dem der Anspruch entstanden ist und der Gläubiger Kenntnis (oder grob fahrlässige Unkenntnis) erlangt hat (§ 199 I BGB)\n  2. Besondere Verjährungsfristen\n    a) 30 Jahre: Verletzung von Leben, Körper, Gesundheit, sexueller Selbstbestimmung (§ 197 I Nr. 1 BGB; Hemmung bis 21. LJ § 208 BGB), dingliche Herausgabeansprüche wie § 985 BGB (§ 197 I Nr. 2 BGB), titulierte Ansprüche (§ 197 I Nr. 3, 4 BGB; Ausnahme wiederkehrende Leistungen: 3 Jahre, § 197 II BGB)\n    b) Kurze Sonderfristen: z. B. Kaufrecht 2 Jahre ab Ablieferung (§ 438 I Nr. 3, II BGB), Werkrecht (§ 634a BGB), Miete/Leihe (§§ 548, 606 BGB)\n\nIII. Keine Hemmung der Verjährung\n  1. Schwebende Verhandlungen (§ 203 BGB)\n  2. Klageerhebung (§ 204 I Nr. 1 BGB; Rückwirkung der Zustellung nach § 167 ZPO beachten)\n  3. Zustellung eines Mahnbescheids (§ 204 I Nr. 3 BGB)\n\nIV. Rechtsfolge (Prüfungspunkt: „Anspruch durchsetzbar“)\n  1. Dauerhafte (peremptorische) Einrede: Leistungsverweigerungsrecht des Schuldners (§ 214 I BGB)\n  2. Anspruch bleibt erfüllbar; dennoch Geleistetes nicht rückforderbar (§ 214 II BGB)\n  3. Aufrechnung (§ 215 BGB) und dingliche Sicherheiten (§ 216 BGB) bleiben unberührt"
    }
  ],
  "definitionen": [
    {
      "id": "bgb_at_def_01",
      "title": "Willenserklärung",
      "body": "Die auf einen Rechtserfolg gerichtete Willensäußerung. Sie besteht aus einem objektiven (äußeren) und einem subjektiven (inneren) Tatbestand."
    },
    {
      "id": "bgb_at_def_02",
      "title": "Objektiver und subjektiver Tatbestand einer Willenserklärung",
      "body": "Objektiver Tatbestand ist das, was als Erklärung des eigenen Willens nach außen erkennbar dringt. Subjektiver Tatbestand ist das, was der Erklärende innerlich tatsächlich sagen wollte (Handlungswille, Erklärungsbewusstsein, Geschäftswille)."
    },
    {
      "id": "bgb_at_def_03",
      "title": "Konkludentes Verhalten",
      "body": "Ein Verhalten, das aus den Gesamtumständen einen Erklärungswillen erkennen lässt, ohne dass dieser ausdrücklich geäußert wird (z. B. Kopfnicken, Parken auf einem gebührenpflichtigen Parkplatz)."
    },
    {
      "id": "bgb_at_def_04",
      "title": "Invitatio ad offerendum",
      "body": "Einladung zum Angebot: Jemand präsentiert eine Ware dem Publikum zu einem bestimmten Preis, behält sich für den konkreten Fall aber ersichtlich noch vor, ob er mit einem Interessenten tatsächlich einen Vertrag schließen will (kein Rechtsbindungswille; z. B. Schaufensterauslage, Website-Angebot)."
    },
    {
      "id": "bgb_at_def_05",
      "title": "Handlungswille",
      "body": "Das Bewusstsein des Erklärenden, überhaupt eine willentliche Handlung vorzunehmen. Fehlt bei Reflexen, Handlungen im Schlaf oder unter unüberwindbarem Zwang."
    },
    {
      "id": "bgb_at_def_06",
      "title": "Erklärungsbewusstsein / Rechtsbindungswille",
      "body": "Das Bewusstsein des Erklärenden, durch seine Handlung überhaupt irgendetwas rechtlich Erhebliches zu erklären."
    },
    {
      "id": "bgb_at_def_07",
      "title": "Geschäftswille",
      "body": "Der auf einen ganz bestimmten rechtlichen Erfolg gerichtete Wille des Erklärenden. Fehlt er oder ist er fehlerhaft, bleibt die Willenserklärung wirksam, ist aber i.d.R. nach § 119 I BGB anfechtbar."
    },
    {
      "id": "bgb_at_def_08",
      "title": "Auslegung nach dem objektiven Empfängerhorizont (§§ 133, 157 BGB)",
      "body": "Eine Willenserklärung gilt so, wie sie von einer verständigen Person in der Rolle des Erklärungsempfängers unter Berücksichtigung aller Umstände bei Abgabe der Erklärung verstanden werden musste."
    },
    {
      "id": "bgb_at_def_09",
      "title": "Falsa demonstratio non nocet",
      "body": "Bezeichnen beide Parteien den Vertragsgegenstand übereinstimmend falsch, meinen aber tatsächlich dasselbe, schadet die Falschbezeichnung nicht; es gilt das übereinstimmend Gewollte (grundsätzlich auch bei formbedürftigen Geschäften)."
    },
    {
      "id": "bgb_at_def_10",
      "title": "Dissens – offener (§ 154 BGB) und versteckter (§ 155 BGB)",
      "body": "Mangelnde Einigung der Parteien über einen zu regelnden Vertragspunkt. Beim offenen Dissens (§ 154 BGB) ist den Parteien die fehlende Einigung bewusst (im Zweifel kein Vertrag); beim versteckten Dissens (§ 155 BGB) übersehen sie den Punkt (im Zweifel wirksam, Ergänzung durch Auslegung)."
    },
    {
      "id": "bgb_at_def_11",
      "title": "Abgabe einer Willenserklärung",
      "body": "Eine empfangsbedürftige Willenserklärung ist abgegeben, wenn sie vom Erklärenden willentlich so in den Rechtsverkehr entlassen wird, dass sie den Empfänger unter normalen Umständen erreicht. Bei nicht empfangsbedürftigen WE genügt die bloße Formulierung."
    },
    {
      "id": "bgb_at_def_12",
      "title": "Zugang unter Abwesenden (§ 130 I BGB)",
      "body": "Eine Willenserklärung unter Abwesenden geht zu, sobald sie derart in den Machtbereich des Empfängers gelangt, dass unter normalen Umständen mit dessen Kenntnisnahme zu rechnen ist."
    },
    {
      "id": "bgb_at_def_13",
      "title": "Zugang unter Anwesenden / Eingeschränkte Vernehmungstheorie (§ 147 I 2 BGB)",
      "body": "Eine Willenserklärung unter Anwesenden (auch per Telefon oder unmittelbarem Dialog) geht zu, wenn der Erklärende nach den Umständen des Einzelfalls damit rechnen konnte und durfte, dass der Empfänger sie richtig und vollständig verstanden hat."
    },
    {
      "id": "bgb_at_def_14",
      "title": "Rechtsfähigkeit vs. Geschäftsfähigkeit (§§ 1, 2, 106 BGB)",
      "body": "Rechtsfähigkeit ist die Fähigkeit, selbst Träger von Rechten und Pflichten zu sein (beginnt mit der Geburt, § 1 BGB). Geschäftsfähigkeit ist die Fähigkeit, selbst durch Willenserklärungen Rechtsfolgen herbeizuführen und Rechtsgeschäfte voll wirksam vorzunehmen (ab Vollendung des 18. Lebensjahres)."
    },
    {
      "id": "bgb_at_def_15",
      "title": "Lucidum intervallum (§ 104 Nr. 2 BGB)",
      "body": "Ein „lichter Augenblick“ einer ansonsten geisteskranken Person, in dem sie im Zeitpunkt des Geschäfts voll einsichtsfähig ist; ihre Willenserklärung ist dann wirksam."
    },
    {
      "id": "bgb_at_def_16",
      "title": "Einwilligung (§ 183 S. 1 BGB) und Genehmigung (§ 184 I BGB)",
      "body": "Einwilligung ist die vorherige Zustimmung (§ 183 S. 1 BGB). Genehmigung ist die nachträgliche Zustimmung (§ 184 I BGB), die das schwebend unwirksame Geschäft rückwirkend wirksam macht."
    },
    {
      "id": "bgb_at_def_17",
      "title": "Lediglich rechtlich vorteilhaftes / neutrales Geschäft (§ 107 BGB)",
      "body": "Ein Geschäft ist rechtlich lediglich vorteilhaft, wenn dem Minderjährigen daraus ausschließlich rechtliche Vorteile und keinerlei rechtliche Verpflichtungen oder Rechtsverluste entstehen (wirtschaftliche Günstigkeit ist unbeachtlich). Rechtlich neutrale Geschäfte bringen weder rechtliche Vor- noch Nachteile und fallen ebenfalls unter § 107 BGB."
    },
    {
      "id": "bgb_at_def_18",
      "title": "Stellvertreter vs. Bote (§ 164 I BGB)",
      "body": "Der Stellvertreter gibt eine eigene Willenserklärung ab und hat nach dem äußeren Auftreten einen eigenen Entscheidungsspielraum. Der Bote überbringt lediglich eine fremde Willenserklärung."
    },
    {
      "id": "bgb_at_def_19",
      "title": "Empfangsbote vs. Erklärungsbote",
      "body": "Empfangsbote ist, wer geeignet und vom Empfänger bestimmt ist, Erklärungen entgegenzunehmen und weiterzuleiten (Übermittlungsrisiko beim Empfänger). Erklärungsbote ist eine vom Erklärenden eingeschaltete oder vom Empfänger nicht bestimmte/geeignete Person (Übermittlungsrisiko beim Erklärenden, ggf. § 120 BGB)."
    },
    {
      "id": "bgb_at_def_20",
      "title": "Offenkundigkeitsprinzip (§ 164 I BGB) & Geschäft für den, den es angeht",
      "body": "Offenkundigkeitsprinzip: Der Vertreter muss ausdrücklich oder konkludent offenlegen, dass er in fremdem Namen handelt; sonst wird er selbst verpflichtet (§ 164 II BGB). Ausnahme („Geschäft für den, den es angeht“ / verdeckte Stellvertretung): Bei Bargeschäften des täglichen Lebens, bei denen dem Vertragspartner die Person des Käufers gleichgültig ist."
    },
    {
      "id": "bgb_at_def_21",
      "title": "Vollmacht (§ 166 II BGB) – Innen-, Außen- und kundgemachte Innenvollmacht",
      "body": "Vollmacht ist die durch einseitiges Rechtsgeschäft erteilte Vertretungsmacht (Außenverhältnis / rechtliches Können, abstrakt vom Grundgeschäft / Innenverhältnis / rechtliches Dürfen). Innenvollmacht: gegenüber dem Vertreter (§ 167 I Alt. 1); Außenvollmacht: gegenüber dem Dritten (§ 167 I Alt. 2); kundgemachte Innenvollmacht: Mitteilung der intern erteilten Vollmacht an den Dritten (§ 171 BGB)."
    },
    {
      "id": "bgb_at_def_22",
      "title": "Teleologische Reduktion",
      "body": "Einschränkende Auslegung einer Norm entgegen ihrem zu weit geratenen Wortlaut, um Fälle auszunehmen, die nach Sinn und Zweck (telos) der Vorschrift nicht erfasst sein sollen (z. B. bei § 167 II BGB oder § 181 BGB)."
    },
    {
      "id": "bgb_at_def_23",
      "title": "Kollusion (Missbrauch der Vertretungsmacht)",
      "body": "Bewusstes und gewolltes Zusammenwirken zwischen Vertreter und Geschäftsgegner zum Nachteil des Vertretenen. Rechtsfolge: Nichtigkeit des Geschäfts wegen Sittenwidrigkeit nach § 138 I BGB."
    },
    {
      "id": "bgb_at_def_24",
      "title": "Duldungsvollmacht und Anscheinsvollmacht",
      "body": "Duldungsvollmacht: Der Vertretene weiß, dass ein anderer ohne Vollmacht als sein Vertreter auftritt, und schreitet trotz Möglichkeit nicht ein; der gutgläubige Dritte darf auf Bevollmächtigung vertrauen. Anscheinsvollmacht: Der Vertretene weiß nichts vom wiederholten Auftreten, hätte es aber bei pflichtgemäßer Sorgfalt erkennen und verhindern können."
    },
    {
      "id": "bgb_at_def_25",
      "title": "Insichgeschäft – Selbstkontrahieren und Mehrvertretung (§ 181 BGB)",
      "body": "Selbstkontrahieren liegt vor, wenn der Vertreter im Namen des Vertretenen ein Rechtsgeschäft mit sich selbst schließt. Mehrvertretung liegt vor, wenn er ein Geschäft im Namen des Vertretenen mit sich als Vertreter eines Dritten abschließt."
    },
    {
      "id": "bgb_at_def_26",
      "title": "Geheimer Vorbehalt (§ 116), Scheingeschäft (§ 117) und Scherzgeschäft (§ 118 BGB)",
      "body": "Geheimer Vorbehalt (§ 116 BGB): Erklärender will das Erklärte innerlich nicht (wirksam, außer Empfänger kennt den Vorbehalt, § 116 S. 2). Scheingeschäft (§ 117 I BGB): Einverständliche Abgabe nur zum Schein (nichtig; verdecktes Geschäft gilt nach § 117 II BGB). Scherzgeschäft (§ 118 BGB): Nicht ernstlich gemeinte WE in der Erwartung, der Mangel werde erkannt (nichtig)."
    },
    {
      "id": "bgb_at_def_27",
      "title": "Inhaltsirrtum (§ 119 I Alt. 1) und Erklärungsirrtum (§ 119 I Alt. 2 BGB)",
      "body": "Inhaltsirrtum: Der Erklärende erklärt zwar das, was er erklären wollte, irrt sich aber über die rechtliche oder tatsächliche Bedeutung des Erklärten. Erklärungsirrtum: Gewolltes und Erklärtes fallen auseinander (Verschreiben, Versprechen, Vergreifen)."
    },
    {
      "id": "bgb_at_def_28",
      "title": "Verkehrswesentliche Eigenschaft (§ 119 II BGB)",
      "body": "Eigenschaften einer Sache sind alle wertbildenden Faktoren (nicht der bloße Wert selbst). Verkehrswesentlich sind sie, wenn sie für den Wert oder die Verwendbarkeit der Sache nach der Verkehrsanschauung unmittelbar von Bedeutung sind."
    },
    {
      "id": "bgb_at_def_29",
      "title": "Täuschung und Arglist (§ 123 I Alt. 1 BGB)",
      "body": "Täuschung ist jede Einwirkung auf das intellektuelle Vorstellungsbild eines anderen mit dem Ziel, eine Fehlvorstellung über Tatsachen hervorzurufen (durch Unterlassen nur bei Aufklärungspflicht). Arglist erfordert Vorsatz, wobei bedingter Vorsatz („Behauptung ins Blaue hinein“) ausreicht."
    },
    {
      "id": "bgb_at_def_30",
      "title": "Drohung und Widerrechtlichkeit (§ 123 I Alt. 2 BGB)",
      "body": "Drohung ist das ausdrückliche oder konkludente Inaussichtstellen eines Übels, auf dessen Eintritt der Drohende Einfluss zu haben vorgibt. Widerrechtlich ist sie, wenn Mittel, Zweck oder die Relation von Mittel und Zweck außer Verhältnis stehen."
    },
    {
      "id": "bgb_at_def_31",
      "title": "Motivirrtum, Kalkulationsirrtum und Perplexität",
      "body": "Motivirrtum ist ein bloßer Irrtum im Beweggrund (unbeachtlich). Beim Kalkulationsirrtum irrt der Erklärende über Grundlagen seiner Preisberechnung (verdeckt: unbeachtlich; offen: ggf. Auslegung). Perplexität liegt vor, wenn eine Erklärung in sich so widersprüchlich ist, dass gar nichts als erklärt gilt."
    },
    {
      "id": "bgb_at_def_32",
      "title": "Unverzüglich (§ 121 BGB) und Ex-tunc-Wirkung (§ 142 I BGB)",
      "body": "Unverzüglich bedeutet „ohne schuldhaftes Zögern“ (§ 121 I 1 BGB). Ex-tunc-Wirkung (§ 142 I BGB) bedeutet rückwirkende Nichtigkeit des Rechtsgeschäfts von Anfang an (im Gegensatz zur ex-nunc-Wirkung nur für die Zukunft)."
    },
    {
      "id": "bgb_at_def_33",
      "title": "Vertrauensschaden (negatives Interesse, § 122 I) vs. Erfüllungsschaden (positives Interesse)",
      "body": "Beim Vertrauensschaden (negatives Interesse) ist der Berechtigte so zu stellen, als hätte er von dem angefochtenen Geschäft nie etwas gehört (z. B. Verpackungs- oder Versandkosten). Beim Erfüllungsschaden (positives Interesse) wäre er so zu stellen, wie bei ordnungsgemäßer Erfüllung (inkl. entgangenem Gewinn)."
    },
    {
      "id": "bgb_at_def_34",
      "title": "Sittenwidrigkeit (§ 138 I BGB)",
      "body": "Ein Rechtsgeschäft verstößt gegen die guten Sitten, wenn es gegen das Anstandsgefühl aller billig und gerecht Denkenden verstößt (u. a. verfassungskonforme Auslegung, z. B. im Lichte der Grundrechte)."
    },
    {
      "id": "bgb_at_def_35",
      "title": "Allgemeine Geschäftsbedingungen (AGB, § 305 I BGB) & Verbot der geltungserhaltenden Reduktion",
      "body": "AGB sind alle für eine Vielzahl von Verträgen vorformulierten Vertragsbedingungen, die eine Vertragspartei (Verwender) der anderen bei Vertragsschluss einseitig stellt. Verbot der geltungserhaltenden Reduktion: Eine unwirksame AGB-Klausel darf nicht auf ein gerade noch zulässiges Maß reduziert werden, sondern fällt ganz weg (§ 306 II BGB)."
    },
    {
      "id": "bgb_at_def_36",
      "title": "Anspruch (§ 194 I BGB), peremptorische und dilatorische Einrede",
      "body": "Anspruch ist das Recht, von einem anderen ein Tun oder Unterlassen zu verlangen (§ 194 I BGB). Eine peremptorische Einrede wirkt dauerhaft (z. B. Verjährung, § 214 I BGB), eine dilatorische Einrede nur vorübergehend (z. B. Zurückbehaltungsrecht)."
    },
    {
      "id": "bgb_at_def_37",
      "title": "Culpa post contractum finitum",
      "body": "Schuldhafte Verletzung nachvertraglicher Schutz- und Rücksichtnahmepflichten nach Vertragsabwicklung (§§ 280 I, 241 II BGB, z. B. bei rechtswidriger Schmähkritik in einer eBay-Bewertung)."
    }
  ],
  "streits": [
    {
      "id": "bgb_at_st_01",
      "title": "Fehlendes Erklärungsbewusstsein („Trierer Weinversteigerung“)",
      "body": "Problem: Kommt eine Willenserklärung zustande, wenn jemand mit Handlungswillen handelt, aber ohne das Bewusstsein, überhaupt etwas rechtlich Erhebliches zu erklären (z. B. Winken auf einer Versteigerung)?\n\n1. Willenstheorie:\nOhne Erklärungsbewusstsein liegt keine Willenserklärung vor. Der vermeintliche Empfänger erhält jedoch bei Fahrlässigkeit des Handelnden einen Schadensersatzanspruch analog § 122 I BGB.\n\n2. Erklärungstheorie (h.M.):\nEine Willenserklärung liegt trotz fehlenden Erklärungsbewusstseins vor, wenn der Erklärende bei Anwendung der im Verkehr erforderlichen Sorgfalt hätte erkennen können, dass sein Verhalten als Willenserklärung verstanden wird (potenzielles Erklärungsbewusstsein). Zum Ausgleich darf er analog § 119 I BGB anfechten (mit Schadensersatzpflicht nach § 122 I BGB).\n\nArgument für h.M.: Gerechterer Ausgleich zwischen Verkehrs-/Empfängerschutz und Privatautonomie; im Ergebnis nähern sich beide Ansichten stark an."
    },
    {
      "id": "bgb_at_st_02",
      "title": "Haftungsmilderung beim Gefälligkeitsverhältnis",
      "body": "Problem: Besteht bei einem Gefälligkeitsverhältnis mit schuldrechtlicher Haftung auf Sekundärebene (§ 280 I BGB) für den Gefälligen eine Haftungsmilderung auf grobe Fahrlässigkeit?\n\n1. Mindermeinung:\nAnaloge Anwendung der Haftungsmilderungen für unentgeltliche Verträge (§§ 521, 599, 690 BGB), da der Gefällige uneigennützig handelt.\n\n2. Herrschende Meinung (h.M.):\nKeine pauschale Haftungsmilderung. Das dem Gefälligkeitsverhältnis am nächsten stehende Auftragsrecht (§§ 662 ff. BGB) kennt ebenfalls keine Haftungsmilderung."
    },
    {
      "id": "bgb_at_st_03",
      "title": "Zugang und Abgrenzung Anwesende/Abwesende bei modernen Kommunikationsformen (Messenger, E-Mail)",
      "body": "Problem: Wie sind Erklärungen über Messengerdienste (WhatsApp u. Ä.) und E-Mail in § 130 I BGB bzw. § 147 I 2 BGB einzuordnen, und wirkt das Löschen einer Nachricht als Widerruf nach § 130 I 2 BGB?\n\n1. Messengerdienste:\nNoch nicht abschließend geklärt; nach der Wertung des § 147 I 2 BGB kommt es nicht auf räumliche Anwesenheit, sondern auf den „unmittelbaren Dialog“ an (im Live-Chat wie unter Anwesenden).\n\n2. E-Mail:\nWird wie eine Erklärung unter Abwesenden behandelt (Zugang, wenn unter gewöhnlichen Umständen mit Kenntnisnahme zu rechnen ist; im Geschäftsverkehr laut BGH sofort innerhalb der Geschäftszeit; auch im Spam-Ordner zugegangen).\n\n3. Löschen einer Textnachricht:\nNach Sinn und Zweck des § 130 I 2 BGB müsste ein Widerruf durch Löschen zumindest so lange möglich sein, wie der Empfänger noch keine Kenntnis genommen hat."
    },
    {
      "id": "bgb_at_st_04",
      "title": "Rechtsnatur der Duldungsvollmacht",
      "body": "Problem: Handelt es sich bei der Duldungsvollmacht um eine echte (konkludent erteilte) Vollmacht oder um einen bloßen Rechtsscheinstatbestand?\n\n1. Mindermeinung:\nKonkludent erteilte, echte Vollmacht (Willenserklärung durch bewusstes Gewährenlassen). Folge: Anfechtbarkeit nach §§ 119 ff. BGB wäre grundsätzlich möglich.\n\n2. Herrschende Meinung (h.M.):\nReiner Rechtsscheinstatbestand. Folge: Da ein Rechtsschein keine Willenserklärung ist, kann die Duldungsvollmacht nicht nach §§ 119 ff. BGB angefochten werden."
    },
    {
      "id": "bgb_at_st_05",
      "title": "Rechtsfolgen der Anscheinsvollmacht",
      "body": "Problem: Führt die Anscheinsvollmacht zu einem wirksamen Vertragsschluss (Erfüllungshaftung) oder nur zu einem Schadensersatzanspruch?\n\n1. Mindermeinung:\nNur Haftung auf Schadensersatz aus c.i.c. (§§ 241 II, 311 II BGB), da im BGB durch bloße Fahrlässigkeit kein Vertrag zustande kommen dürfe.\n\n2. Herrschende Meinung (h.M.):\nDer „Vertretene“ muss sich so behandeln lassen, als habe er eine wirksame Vollmacht erteilt (Erfüllungshaftung). Argument: In der Praxis lässt sich die Kenntnis des Vertretenen (für die Duldungsvollmacht) kaum beweisen; die Anscheinsvollmacht beugt Beweisschwierigkeiten vor."
    },
    {
      "id": "bgb_at_st_06",
      "title": "Anfechtung der bereits gebrauchten Innenvollmacht",
      "body": "Problem: Ficht der Vertretene eine bereits gebrauchte Innenvollmacht an (§ 119 I, § 142 I BGB), wird der Vertreter rückwirkend zum Vertreter ohne Vertretungsmacht (§ 179 II BGB). Wer trägt das Insolvenzrisiko des Vertreters, und wer ist Anfechtungsgegner?\n\n1. Schadensersatz / Insolvenzrisiko:\nOhne Korrektur müsste der Geschäftsgegner sich an den Vertreter (§ 179 II BGB) halten und dieser an den Vertretenen (§ 122 I BGB) – der Geschäftsgegner trüge das Insolvenzrisiko des Vertreters. Die h.M. gewährt daher ausnahmsweise einen Direktanspruch des Geschäftsgegners gegen den Vertretenen aus § 122 I BGB analog, weil dieser den Irrtum verursacht hat.\n\n2. Anfechtungsgegner (§ 143 BGB):\nUmstritten; ein Teil der Literatur lässt bei bereits gebrauchter Innenvollmacht die direkte Anfechtung gegenüber dem Geschäftsgegner zu (gleiches gilt analog für die kundgemachte Innenvollmacht als rechtsgeschäftsähnliche Handlung, § 171 BGB)."
    },
    {
      "id": "bgb_at_st_07",
      "title": "Missbrauch der Vertretungsmacht (Außen- vs. Innenverhältnis)",
      "body": "Problem: Wie wirkt es sich auf den Vertrag aus, wenn der Vertreter im Außenverhältnis von seiner Vollmacht gedeckt handelt, aber gegen interne Weisungen verstößt?\n\n1. Grundsatz (Normalfall):\nRechtliches Können geht vor rechtlichem Dürfen. Der Vertrag ist wirksam; der Vertretene hat nur interne Schadensersatzansprüche gegen den Vertreter (§§ 665, 280 I BGB).\n\n2. Kollusion:\nArbeiten Vertreter und Geschäftsgegner bewusst zum Nachteil des Vertretenen zusammen, ist das Geschäft wegen Sittenwidrigkeit nach § 138 I BGB nichtig.\n\n3. Evidenz:\nDrängt sich der Missbrauch dem Geschäftsgegner geradezu auf (Evidenz), greifen §§ 177 ff. BGB analog: Der Vertrag ist schwebend unwirksam; ohne Genehmigung haftet der Vertreter nach § 179 BGB."
    },
    {
      "id": "bgb_at_st_08",
      "title": "Konkurrenz zwischen Eigenschaftsirrtum (§ 119 II BGB) und Kaufgewährleistung (§§ 434 ff. BGB)",
      "body": "Problem: Kann ein Käufer oder Verkäufer den Kaufvertrag nach § 119 II BGB anfechten, wenn die fehlende verkehrswesentliche Eigenschaft zugleich einen Sachmangel darstellt?\n\n1. Käufer-Anfechtung:\nAb Gefahrübergang sind §§ 434 ff. BGB als Spezialregelung vorrangig; § 119 II BGB ist ausgeschlossen (Ausnahme nach h.M.: vor Übergabe/Gefahrübergang).\n\n2. Verkäufer-Anfechtung:\nAusgeschlossen, wenn der Verkäufer sich dadurch seiner Gewährleistungspflicht entziehen will; zulässig hingegen, wenn die Sache wertvoller ist als gedacht (z. B. unentdecktes Bach-Autograph).\n\n3. Abgrenzung zu § 123 I BGB:\nBei arglistiger Täuschung bleibt die Anfechtung neben §§ 434 ff. BGB stets anwendbar."
    },
    {
      "id": "bgb_at_st_09",
      "title": "Bewusste Falschübermittlung durch einen Erklärungsboten",
      "body": "Problem: Ist § 120 BGB anwendbar, wenn der vom Erklärenden eingesetzte Erklärungsbote die Willenserklärung absichtlich (bewusst) falsch übermittelt?\n\n1. Lösung:\n§ 120 BGB erfasst nur die unbewusst unrichtige Übermittlung. Bei bewusster Falschübermittlung (Sabotage) gelten §§ 177 ff. BGB analog: Der Erklärende muss nicht anfechten, sondern kann entscheiden, ob er genehmigt (§ 177 I analog); sonst haftet der Bote persönlich nach § 179 I BGB analog."
    },
    {
      "id": "bgb_at_st_10",
      "title": "Bereicherungsrechtliche Anspruchsgrundlage nach wirksamer Anfechtung",
      "body": "Problem: Erfolgt die Rückabwicklung eines wirksam angefochtenen Vertrages nach § 812 I 1 Alt. 1 BGB oder nach § 812 I 2 Alt. 1 BGB?\n\n1. Ansicht 1 (§ 812 I 1 Alt. 1 BGB):\nWegen der ex-tunc-Wirkung des § 142 I BGB war die Vermögensverschiebung von Anfang an ohne Rechtsgrund.\n\n2. Ansicht 2 (§ 812 I 2 Alt. 1 BGB):\nBis zur Anfechtung bestand zunächst ein wirksamer Vertrag, sodass der rechtliche Grund erst später weggefallen ist.\n\nKlausurhinweis: Der Streit kann regelmäßig dahinstehen, da die Rechtsfolgen in beiden Fällen identisch sind."
    },
    {
      "id": "bgb_at_st_11",
      "title": "Verhältnis von Wucher (§ 138 II BGB) und wucherähnlichem Rechtsgeschäft (§ 138 I BGB)",
      "body": "Problem: Nach welchem Absatz des § 138 BGB sind wucherische Geschäfte zu lösen?\n\n1. Systematik:\n§ 138 II BGB ist grundsätzlich vorrangig, setzt aber subjektiv vorsätzliches Handeln („unter Ausbeutung…“) voraus, das in der Praxis schwer nachweisbar ist.\n\n2. Praxis / Klausurlösung:\n§ 138 II BGB kurz anprüfen und bei fehlendem Nachweis des subjektiven Elements ablehnen; anschließend das wucherähnliche Rechtsgeschäft über § 138 I BGB (Sittenwidrigkeit) lösen."
    },
    {
      "id": "bgb_at_st_12",
      "title": "Sich widersprechende AGB („Battle of Forms“)",
      "body": "Problem: Beide Vertragsparteien verweisen auf ihre jeweiligen AGB, die sich in einzelnen Punkten widersprechen, führen den Vertrag aber dennoch durch. Welche Regelungen gelten?\n\nEinigkeit: §§ 154, 155 BGB (Dissens) greifen nicht, da die Parteien den Vertrag offensichtlich durchführen wollen.\n\n1. Theorie des letzten Wortes (frühere Ansicht):\nEs gelten die zuletzt eingeführten AGB (§ 150 II BGB als neues Angebot, konkludente Annahme durch Lieferung). Gegenargument: Zufallsabhängig und provoziert ständiges „Nachschießen“ eigener AGB.\n\n2. Herrschende Meinung (Kongruenzgeltung / § 306 BGB analog):\nDie sich widersprechenden Klauseln heben sich gegenseitig auf; an ihre Stelle tritt analog § 306 II BGB das dispositive Gesetzesrecht. Im Übrigen bleibt der Vertrag analog § 306 I BGB wirksam.\n\n3. Sonderfall Eigentumsvorbehalt auf Lieferschein:\nAuf dinglicher Ebene (§ 929 S. 1 BGB) kann der Verkäufer einseitig von der unbedingten Übereignung abrücken; nimmt der Käufer die Ware rügelos an, akzeptiert er den Eigentumsvorbehalt konkludent."
    },
    {
      "id": "bgb_at_st_13",
      "title": "Vertragsschluss bei Online-Auktionen (eBay)",
      "body": "Problem: Wie kommt ein Vertrag auf eBay zustande, und welche Grenzen gelten bei Schnäppchen- oder Abbruchjägern?\n\n1. Rechtsnatur des Einstellens:\nKein Vertragsschluss nach § 156 BGB (kein Zuschlag) und keine bloße invitatio ad offerendum. Nach h.M. verbindliches Angebot ad incertas personas (§ 145 BGB) an den Höchstbietenden bei Auktionsende (a.A.: vorweggenommene Annahme – praktisch kein Unterschied). Die eBay-AGB wirken als Auslegungshilfe (§§ 133, 157 BGB).\n\n2. Extrem niedriger Preis / Schnäppchenjäger & Abbruchjäger:\nEin Verkauf weit unter Wert (z. B. Pkw für 1 €) ist grundsätzlich nicht sittenwidrig (§ 138 BGB) und kein Spiel/Wette (§ 762 BGB). Ausnahme (BGH): Bei gezielter Schädigungsabsicht eines „Abbruchjägers“ kann ausnahmsweise § 242 BGB entgegenstehen.\n\n3. Manipulationen & Account-Missbrauch:\nEigengebote des Verkäufers sind wegen Konfusion unwirksam; Strohmanngebote ggf. nach § 117 BGB nichtig (zudem § 123 BGB & c.i.c.). Einmalige unbefugte Nutzung eines fremden Accounts begründet keine Anscheinsvollmacht; es gilt aber die sekundäre Darlegungslast des Account-Inhabers."
    },
    {
      "id": "bgb_at_st_14",
      "title": "Durchschlagen kurzer vertraglicher Verjährungsfristen auf Deliktsansprüche (§§ 823 ff. BGB)",
      "body": "Problem: Erfasst eine kurze vertragliche Verjährungsfrist auch konkurrierende deliktische Schadensersatzansprüche aus §§ 823 ff. BGB?\n\n1. Miete und Leihe (§§ 548, 606 BGB):\nDurchschlagen wird bejaht, da neben dem vertraglichen Anspruch wegen Beschädigung der Sache praktisch immer ein Deliktsanspruch besteht und die kurze Verjährung sonst leerliefe.\n\n2. Kauf- und Werkvertragsrecht (§§ 438, 634a BGB):\nDurchschlagen wird nach h.M. verneint, da vertraglicher Mängelanspruch und deliktisches Integritätsinteresse unterschiedliche Schutzrichtungen haben."
    }
  ]
};

  const HERO_IMG_DATA = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAUEBAQEAwUEBAQGBQUGCA0ICAcHCBALDAkNExAUExIQEhIUFx0ZFBYcFhISGiMaHB4fISEhFBkkJyQgJh0gISD/2wBDAQUGBggHCA8ICA8gFRIVICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICD/wAARCAIIBJsDASIAAhEBAxEB/8QAHAAAAgIDAQEAAAAAAAAAAAAABQYABAECAwcI/8QAXBAAAQMDAgMDBgkEDQgLAAAHAQACAwQFERIhBjFBE1FhFCIycYGRBxUjQlKhscHRFjNiciQ0Q1NUY3OCg5KT4fAlNURVdISishcmNkVklKOzwtLxVoUnN7Ti8v/EABkBAAMBAQEAAAAAAAAAAAAAAAACAwEEBf/EACcRAQADAAICAwEBAQADAAMAAAABAhEDEiExIjJBE0JRBCMzFFJh/9oADAMBAAIRAxEAPwDzt8LW8E3KF0OhzKx7QPYMLxqVx18url7gyTteEqt725NRWNeT3ZC8QqMCR4HRxAXNQT4V2PEtW6aRu2Ts1ZyucHzlvnKcjlUegqLg7tOSuz+jha00PbR1UuMmIA4TSpSPJm4b4ehrrJcLncGvbDThvZBu2tzjy9yK8C36OzU9dPK8bRFrc+ITFw9Tx3LgaW3hgiDZxIHDptkBJN54crYa6JtNDmOWmbM8N7icHbwPRcfeLTlnpRTI2A6mkc8yS7nVzLl2aSOfVHuJLCeHfJKZoa7tYBJlpzv1S/k5A6hWp5cPL4nHZi6s2XGNd2gnktmUvLowkrr+Gy0YAOeB4rfGFgdGellW2Y96qsBXdhO3gsMu1n/9sbv43SP/AJF2e4+UPb1EUAP9RVqt2fgzuo6/GjP/AG12cQayXH73Af8A01GHXefhDoxwD9yujsfWuIB1+xdBk81RyJnCwz90PqUO5wOajPRePUhr1v4MbxaLTwxc6mspYpJ3VhDZZI2ueR2YwGlw70s/Cj8IdPPCyks9ughlfu+Y07Mt9QTL8GFktl+sFwNxhdLLBWfJgbNOWDmlP4SbNwZb5nU9E24TyslMb6plM50GoekwPAwSPBcn+np0+rt8E/lroJq+sq53W6mjdNKxu2SBnASHxJeq6/xVF5ubmmapqGv80YAGdh7F6rwRcbZcuDJeFrBTzV1/rmPja10bo2QtIxqe4gfVleR3mhqrda5KCuhdBUU07GSRu5tOrkr8cOXndLc1gvtyefpNPLwR+N7ycAtz3agvPbtfLlZuIqxlFPoDtOfNB+b4rjDxzfIY+ze2kqB9KWHLl09HJr0skjmcLRpjLHPDtDnc3AbH2rzscfXT+BUY/VjI/wDkst4/uobvTU+f532ZWfzkPRAHjlID610Esw5g+9edj4Qq0f8AdlN/Wd+K2HH8552mm/ruR/OWvQmztHptwsmSM+k4H+cvPx8IMvW1xj+lP4Lf/pAb/qn/ANc/gs/nI16FqYe7+sFjtAeg9yQB8IEQ/wC63f2o/wDquo+EClH+g1P9qEdJGnjWHenhY1tGMhhSY34QLf8APt1Qfa38VuePrQf9Bq/e38Ufzkacdeen1FZMjDyjP9XCUBx9Zh/o1Z7m/iuzOO7B881Z/om//ZZ1kGwzRhuXYaPHZde1He32BKjOO+HC4PLqqQj5slO0j7Vu3jfhw86uZnqptvtWdJBj1NPNur15WPNPLS31tLkB/LThn/WUn/lXLccYcMnldx/5Z/8A9UdZGjTmMj9CUS93mFuFq5jW+k/DkH/Kvhw/99M/sn//AFW54l4ceM/HcBd3kO/BHWWDAGPRB9yml3R2PYhvx9YP9d0f9Y/gs/HNj/1zSf11nWWiIyPnD3rbWe9D/jG0/wCuKP8AtW/it/LLf/rSi/t2/is6yxdjf3Sge1bmQ/vrf5pVPyiAcq2l/tG/ithg8qiH2SM/FHWWup3/AHR31LUnHID3rHZyn97/AK4/FY7F/h9SOshqQ7vPuWpGRk4JWxZL3N/rLTz+/wCv+9bksdWZaAc79eSnZO+iPeFx1PPRq7/K/RCzrLdZDCPmOWolJ6H3qdlJ9Bn9YrRofJ6FPI/+aQjrLG2r9B3vC1Jy3Bc5dhRVZ5Ucv9VYNJX/AMBn/syjrIaNlkDRmaTI6LftpdOPlFr5HWn/AEKo/snfguRhqBzpZR/Md+C3A6dpLv8AKHwWDJIDsW+1c8S/vMn9Q/guZLgMuie31tIRgdzVSD0Y2n14WvaZBBZHg8/M/uVbIHzCstcXejTk/wA1aHfUeoafW3+5ZL8DIYzPg/8AuXJw0AF1O/fubn71qXs/e8+pw/FLktdO1cAWtGAd/wDGyw2RgdnyaJ5/SauXa/xbvetmuBONDslA1u7sjypWj2tWHOYeVPv35H4LXs99osf0ZW3Yu+i/+qVmSGToP+jMH8xqxpg/gUHtYPxWpYD853uWNLh84+4oyQ3ENLqyaVoPcB/etXQ0oGexaR4tCxrwM4Gfaucj3g4LXY9RW+RqeR2/pTt9y08mov4KFp2jfpH3FYJJ5D3ArcKz2VOPmOeO5owFgNcPRnqB/OWGSSZIdgfqrbUO8pckzbsmmPS6ok/ruWSyIei97fW8/gsaWnv9x/Bc3x/ov9y3GOkri+HS+pnc36JqCFya1h6yj9WUgrDnvLMA5Pi0KMADtJ2PgCtYz2bOjpx/Tu/FasiY04jlqYj4TOP3rYaR6Lu09mFgNcH51j3obrjJBI848rnI8ZHfiunxfMfSuNUPXKu2o/oqdqR0x6gT9qzrLdchRYdk1tS4fpSFbOpiXucaupe93pPc/wBL3LJeQeW/etC54OMZ9W6Ga2ENUw4jragDxmd+K2E9exmIbjM0+L3fiuXaeJPqGVr2vifcUNd2VV0i9C71f9q/8Vo6svBbgXOb+3k/Fcu19axrd9FAbeU3p3/elR/aFc/KLudOq41G38YVsTIFrqe70nYQzUNTdjyuLwtxNc28rjIe/IC562/vwWdTNvP9eyYaxI+41ERhnrjIzIPnMHQrqLhf42lkVzLR4NXMTsHUKdsT1+pYNlYbe+KGMwy8Pb4aAfrW7eI+LGtx8cH+oPwVTWfBY1Z6BGM8/wDXd3EnFTzg3EY/UatHX3ih7NJrYm+JiBXLSCcZGfWuhwOYR4ZssPvN6edUlSx525xBaw3e5UYmMLYWmZxkkwzOp3fusuJAyQMLDtxkgLfDe0t3cTX8/u0fsauZu1+d6U3ueVz0M7/qWGxtdyd9q3wNls6tuZ9NzHeuWQfYVWPxj0rnN/VlerBhB9Ik+9bCAHk5Z4Gyq9jXO51sn9u5d45pGUMkTo81ROW1PlMmQO7TjC7mKJhw6DHtWuhnePf/AHo0bLgKq4F7mOeHNc0gjUV3oLjU2y3NoaWKLQ07OxutGhna5296y6Md49hWm7OdXceIOz7Wnuxhd+95J+5A38U8ZU/O5z+zCYiIyPOO/fhV5I4ZObfqWxLNkv8A5e8X/PucvuC5flxxP865PHsCLOtUT+cJHsXE2CA/MKfajvKg/jriCQEzVRk9YCFXGvZcawTsa9mRvkpgfZabsHlrASBkjO+EoRrYz8ZM69LtbI57XZ+2OnRTSvHrC4f98xD+I+9SDIslgeDp1NkY71ELOc3ph/iVIq6d1IwSJCFgv08ytGSAMfg9yXGasUhPlFM3qQ4fWEp3VhPE1dI2V4PaYTTSPPl1G3G51Y94Stcz/wBYK3+VytobXVkM8pINS/B8VDb5HnD6t7iukLiOasgnXnBTDQ5trMM7ZzLrf4r0KzfCdxdZqDyKiqhDFjoxv3hJ535rTLndcLPbYmTHc+PuKLmSKm5vP9Gz8Ep1PlFZntXReyNWA1pdklQnHII9Dso0UApLiap0UTx9HC9LtvHkdntlNUQwWXJ5wspC57PXqGCvPy0FakZAyXZGcHb61sxoi0vRbh8J5uDcPttEP90YEhXa4QV73FtugYP0WKrpaOiyMHmEQO0hMNJpuDJiMMb0XqNguvBdPp+NpbpJj950D7QkU6RyatNO4AJBPgiZ0ROPVbndPg6nixDUXZp/SkYV51dKW11U7xa56iUnlrYPuQ50THDGlnuUaNPoOIPeSliME20Dr7bUU9W2OWGSN7eYc3Cc7BRWtlTC+tdUvi6iPSw/Whcj5Jnh0r+0PXJP2riG48ccvOKeZ0a9fdRfB75GWeSXvUenlUf4rz2+UFga5xtslZED0mDXfYUEJfnVqd6tZWCZHem9zkkRg7BFZQlsRlbLqA5goUml8Qewsc3Yrn5LD+8tVdK9eLC7g+qiZ80Mc31rxGfPauP6ZC93haDw5PEO5oPsK8Jn2keD++E/WloeyvBgZUG3NRuxwFu4Ac1QjhOulq84VEfWRmMd65T8s9Fm3O7GvhlfuHZyPYiVaS9g4AINj7Rx0xCAl554I2O3NPFutcdNQMvd4haySkpyyGN3Uncud7ei834AiravhK80lE1zakPaYX42c4HOkZ70y1l6484to5KSsoobTRtl7GpqmNGt5xnAB+1eXenyl68T8SFxDXT19NQSzAjDZCHEc2mTbHel9u4z1Rm+va0UlGwuMdJF2URP62SSg8RDuWTnwXZTxXXmcsbZ1Y1xAIGxOAjbLDdDQPr5qOWChYAXVEzC1uDy57lNrfgyvtLwf8fwyxG647VtAG5Ji8Dy1eHNPlBxPbuMfg8bS1TO1YGijq2Ehph1jDTjwKS3J/xSvD/+zzan4CulTb7dW0k1NM24vMcDe0OS4AnB6cgUGhtdTU0nlVI1lTFrdH5jhkuHMBpOT7k6cMcQWCycN2yhrL3FS3Siq6p01PISTDiB7Rg8t3EdUocLWqivHFUVNbbjGwRMZ57JC1z3Eb6c8yjtb/h/50UjG5khjeNLgQCDtgrZg0nBTre7DVwwRz3J0E1JI/sBUsYQ6llHJkgHzXdHFJ9TDJS1UtM8gOjOD6/vTVt2c9qTWWasgfBxcweZubP+RddX7Mm8IoP/AG1Xrc/9Htx8bkz/AJF2/wBNqB+jCP8A00kL3+rvnzc9V11DvXDm3C2ycZVHI6A7Z6hZb85a9/iFGkechr1f4KaqshsF7lgiOhtYzB/owkTjriFtLQss8jLnK1kplcI6jTC/JySRjJd47J5+CviW2Wfhu+0lymaxjqoSNaDuRoCVvhRu1lvmipoDE3P7i3n9S5P9PS4/qTrBWXyOkq+I6CWvigomF0jI6tx1DxIVO9VVdcbRPdrlUuqK6rqWzyvPI5K9k+Dmjpaj4Oa2mpOybJUwSRuyMl5I28Oa8YurZYeG5KaWMsmheyORjti1wduunjlz88FTiwgcTVR79P2IHkIxxSSeI6kn9D/lQVdseXEiimFFrdYyVMlZwe5TCGMZK3wtcErO6wMLOVjCiG6zqPcplYU5IYzl30lBt/8Ai13Wy1uoCByWdXgtFMnxWDW2XfSWQQOS0ye9TJWsbgkfOPvWMkcvuWuT4rZaEBPh7lPWMqLOFga4H0QtsrC1yfFAZwFkOI5H7Vrk+KyjA3Dj3n3rbXJ9I+8rmpqRkBuXOPz3e9ZL3d5965ZW6zAyJH/Td7ys9q/6bvefxXNRGB07ef8AfX/13fisionHKWQfzz+K5ZUygzu2sqx/pEg/nu/FbGvrT/pc/wDau/FVlMoKti5XAf6fUf2zvxXUXq79btWj+nf+KHqZQF03S59LhV/27vxVmLiG/QNxFd6pnqmd96EbrOfFAGTxLxB/rqs/rqHiTiA/98VI/n/3INlZytyALt4nvzS0i61Jx0LlZPGnEzvSup9sMZ/+KX8LTJRkAzM434nj5XBjv93j/wDqucnGXEUjml9eDjuhYP8A4peys5WdYBj/AC04i/hcf9iz8Fr+WnEP8MZ/Ys/BLuVlHWAZPy1v/wC/wf2DfwUPG3EB/d4P7Bv4JbyojIBmPHF776b/AMuPxW35c3v97oj/AEH96VlMo6wDN+Wt3/eaP+xCg4zuX8Go/wCy/vS0ojIBk/LK568+T02PBi3HG1z/AILTe53/ANksZUyjrANQ45un8Fpf6pWRx1dBzpKQ/wA0pUyplHWG6bfy6uX8Bov6iz+XVTpx8UUee/f8UoZWVnWGGx/G1U/la6Ro7sFdfy3d/qiH+1ck3KmUdYBx/Lg/6nh9krvwWBxqOtqH9sUoZUyjrAN541ixgWhoPf2x/BbR8bR4zNatR/RmISaos6wDw3jml+fw613rq3j7Atvy9pf/AOHYsd3lD0i5WcresA8jjqi/1A3+3Kx+XNH/AKgZ/bH8Ej5Uys6w3TweOKA/9xf+uVp+Wds/1I/+3KSVFvSGHX8sLWOVrqG+qp/uW54vtZ/0Ws/rM/BI6iOkA8/lfa/4PV/8P4qDiq0/vNZ/wpHysZS9IB7ZxZZv3SmrT7W/itxxZZP4NXf8KQ8ha+we8o6QHoA4tsWM6K7PqatmcWWJ/peVt9UbfxXnqg25LekB6E/ibh9xwJK3H8mPxXJ/EfDpbgeW/wBUfikLJ71nKzpAPg4ksbetSfXGFs7iSzfNnnH9EEgZPeplHSAfDxFav4ZL/ZLDOILJ/CJv7NImVkHCOkB6BT3myTyCFtwFO3pI+J23uBUfe7Qzlc8/0Z/Bef6nY06jjpupqPXf2I6QD+L/AGUPz8YbfyR/BdBdrC4ZN02/k3fgvPM+B9/9ygwDgAYR0gPQTebEf+8z/VP4KfHVj/1if7By8/1eP1BaZd3n3o6Q3HoPx5Zv9Ys/snfgtvj+zfw//gXnv+OS21DuPvR0hj0QcQcOuoKmPXUS1LmEREAAA46rz9jXNdpcMFSGbsX5aAfYumszSOkeME9FuYzDxrxw9w/p33eujcm7gjpB96rtIPDtgI+m4LelcXXXzv3n71BghMcDJ6KjHKSXAcirlUQGHKGB2lYMW6aqc2tonH5urKAXiqhg4hrNXV2yvte5skTu7V9qXeIXF9+qHcgSqUjyBRl0of4QfcVaF1t/8LCTASOTj7lPd7lTrDcPBuFvP+mxrBqaXpXRf1kkYH+GhYwPD3BHWBh78ppv4XD/AFlgzQn91Z/WSLj9M+5Zy76ZR1gYetTD89n9YLILT89vvCRAXD57/esiR/03f1lnSBh4LAen1rPZu8PeEk9tL++u/rFQVEw/dH/1lnSBh1bE75wePUFl0Y1ksLgBySX5ZVfv8n9crby6r/hEnvR0gYbhG88sqaXdyUxcK0cql62+NK/+EH3BHUYafO7j7itcH6J9yW/ji4fv59wW/wAd1/74PcjpIMWCVnzD/wDn9yXRfK0dGe5bC+1I/cY1nSRg+pg9yB/H0v7yFv8AlC7+Bx+8o6DHvMmGWOpxt/8A9Lwap/OyH9M/avda6YC0VA0ahpzt614VUH5SQddZKWhpV4SC7JXSTnhcIV2f6aoRXqCAxYhIbNDnbHNdJY3SNwwZ9qsstFxc2AtpHkvGW8twiytIfQPDFpltHBlsqhcTBFgVbpCwBm/I56hZprxLefjqqqC9lM5onhh5Zbpxq/xukfhm1TUlMBe7mK2Kn7N0VH5aDDpdy5Hcju5L0G7NYaKurqeminjqIOyaaWrDgc9POxheVesxOvWpMTV4hWtkdE18j93Nc4NPUA81vY7NWX+8R2ykeYpZgTrxnAb4IpxLYp6dsUzQJIYgGPcw6sO+c3bmFT4TvlVw/wAXUNzp4WzODnQuZJJ2TGhw3JceXtXXS20cV6z/AEeiWviXjCwyOs/FdsnuttawgVNLntIAG7ub3e1eW3u6SX67z1tBTC200+HPigeWCRwP5wj6R59y9aq6U3alqay/cQxTQRQPc6jtTx2ONPJz86ne5eQgjsstbp25I44bzznpzbbIPTlzK9x1O1cyeuT1yiMDYqd4dEDC5mHRSRAB8bx84FcdXiuse/Pqq65Nl7rwlxNS8VUFWbnTxOuDITFdqJow2tpv4QwfSb1xuOiQ+KbOLVVVNG5/bfFszYfKB+6xPbqhk8SW7esJUt10q7NdqS90Di2po5NYGfNkHz2n9F3UL0HiZwulXKKI6qO5tt5oz9BuZHhu/VoBHsXNaOk+HXX5xkkOt3+D64Abn4yZ/wAqy0uNwqR1xF/7a7V0Yi4BvQG+m5xhv9VagBtzqgdvzf8A7YT1gcnircFbZOcdFz7vFdtKdyJk/UstI87fmttLT0UDWdyGvSeAmcDR8K3G6cT26iq6k1RZGycajp0DHUdyWvhEv/ATKJjbFwrQ+U/TMZH3o9wBwpZr1a6+oqhNOI6luGPA2JYg3wk8KcNWuJlK2/00FyjGZITJnR4EgYB8M5XJ/t6XH9VD4Mqm5SVEtQ6rdFRRB0r4YRgNaBkgeKUr5cqi8wV93qgGSV1UJdI5NYTsF6xwlcuErbwBUWizSR3DiGua6OlpYTrfK9zcAnGwA8SF5Dc43U/DvYzMcySJ0bXtcC0tOfFdHG5+crcUj/rDU/zP+VBEc4qH/WGpHXzP+VBAu6riZwpgdyyogJgdymAsrHNAQAKYHcshRAY074XTQFrzeuuMIDTQFHNas9yjkaGvZhb6GqLppRocdDVMDuWyxjKNDGhq10LoojQ5dmO5baFsso0NdC10LstcBGhx7MDqs9n4fYuhCyjQ5dn4fYp2XiuqwjQ5dmO9baHd63wFlGhy7M9yx2fiuywjQ56Fr2RXZRGhy0HuU0HuXVRGt1y7PxWNC7KYCNY49kVNC7LXARoc+yKnZFdlEaHHQpgrtgLXARoaLGnC3wO5RyNDTSpoW6yjQ56FNJ7l0URoctJ7lnBW+AsIDngqYK35nHVZwUBrhTCzhTCA0wVMFb4WcBAc8FTC3UwEBphbYWcBRAaKLfS1TS1AaYUwt8BTAQGmFFvgKaWoDRRb6WqaWoDRRbaVNKA1UW2lTSt0NVMLbSphGhqottKmlYGqi20qaUBqphbaVMIDVRbaVNKA1wotsKaUBrhRbYU0oDVRbaVNKA1UWcBTAQGFFMKIbqKKKIYnnKxGCOa5NAJAHVWHANcWnmOaywN7SRw1YSeXbPXWjcDdXYP7j964kj8lrD/LvWaFuLqcnnD96hJVyvkLW6TzQx73K5cnjtAM8lTABGT3rMCavzfqd9qXb6c3ecjw+xMTh+b8Q5Lt6/zrP7PsVaAOUUUVDIooogIooogIooogIooogIooogIooot0IooojQiiiiAiiiiND6Pkf2FsqJnMLhs7GO53JeFT7zPPQnZe4V1S2S1VUbdTCNLcdMuOQvDp9pSDza7dc9G2Vogur/TK5xFdH7PKoRwmJON9PqVryOeCnjll1xsLcNJlaMexU6okAEdFbtlTPFPG9sNNUNHJtSB9eSifK1DlYKOvu9FNG+7VOmFmmFrauPBPQYOfamuioePbXBDcazRXUcjMS+TPY+Vng9mcP9W/rQWxUdwnneK2h4ZpocayZY2O39Qej1XwlapWGTVYPRyPJpnxE+5y5OTHo0jx7AW1jLvdaSjtdc2hp5HudN2p+RPqYeQXolDwVPapRWVlhg1CNpLIezMDw/5xBdqK8WvVmfb61zqS4UwiGrzGyHIPjkI474ReLH2vyCWameOxEHa6XatI5JZ4p6+Czy1rOS5ca2u00N+mpra51C92lr6eF5cHNPPfkNkBZ5zcBcXudNVPqKqR0tS/Je8n0lYp2F4JY0uAGfNGV0Vjq4uS3afDoF2btjVvhY7PYEgAHlnAW+x6o9pbjcAF2T6O5PqXovBVtqpblwtBWTOfT0tWxwYWnLYycRA+OC73pItlI2rutHSy5Y2aVrDkdM7r06m4Oudko/jq13ZlLSsb2rPjBxMbWtGWHtB9WVy80+eru/8AHr4mSBdWNi4GvsbXamfHDQHeAaq0hAulU48iIyP7MLm+Rx+C+tEhJd8ZMyT1Jjz9q6ytzXz4+hF/7aesjk+qD5vgugOeS5lrhzC6NGnnsqOJuHY5rOr9BcjlZY9x5uQNesfBnXmj4Wu0wadqxoOduUYSnxjxEKejqqOa/PpjLUOlNKaJshcXdTIeePWnL4MbhZafhC7x3maIvfWBwa92MgxjfCXfhOprJcZHOpBA2RwyNBxuuOfF3qccfEk8BXG5xcRsm4cr/i2RjHNdUVEMeA088uA2KGcR3a58QRV16ukzZKmqqGy+YwNDR6hsvU/gz4as7+FLgZo2vqRG5xDzjIx7l5JWtLOHMOBHodPFdFJ845ef0WeK9uJKnP6H/KgYR3izfiSpx+h/yoCF31cbdRRRDcZysDZRRAxBssrCyhjLfzi3JWg2etsoDKjljKjkBtlbZWiygJlQbLC1ys0OhWMqLC0MZW2VotkBtkLGVhRAZypla5ws4QGVgrOVg7oCLOVrlZQGcrCxlTKAmVMrCiA2WMqZWMoDZRYyplAZWqzlYQGyxlTKwgNlqs5WEBMrBWFM4QGSs5WqiA2yplaqICKKclMoDDfTz0W60at8oDVRRRARRRTKAwooogIooogIooogIooogIooogIooogIooogIooogIooogIooogIooogIooogIooogIooogIooogIooogMYUwsrGUBMLXC3WqAwpzUUGyA3jHnt9YVypbpqpgPpKrECXt9YVyr/bs4/TKWQYnOI4Vsuf3+TC70hPxr/Q/euEDTPZbJCASe3eu8JdFdsSDT8jjn4qUsxmvIMxIXEYDcLaodl+606Z7ljEf+5eAel297Xacd+PsTE7fRjuf9yXb2QbtK4ctlSgDVFFFQyKKKICKYUWcoDGFMLOVMoDGFMLKiAxhTCyplAYwphZUygMKKKICKKKICKKKID3u8PMdufENjJLkHvGAF45VZFVMD9MhevXyZj6C2zuBa2Vz9IPzdxj7F5FV/tuY98h+1Qo2ytCusm8gGPeuUKszT9q1jHs2b84KhFKqB0KoM6icZ7sq5UbswOartGU2nqb7Lw3SPZbKurJkhrJOzLRkbp6pvgzt5qK2illDZI9DopW5yA7l7kDp5BBwpw27QR+zGOz616tLKxlM2ra8ds6JkbhnoF5vNyWh63HWHj3F9ktFjq7abLE98ejL5JmEiZ4O2M89ktg6uW69G+E2WV1HZwZCGDtNDefL2YC83BDBnounimbV8uDnjLYOWWzVN2m+SZnYn2DmV6fbODbbWW4yWmW79sG4M1LSdozPeAea0+DKjidww6vM0TCYA5xccYbre5+e8bAIJV/CpxPFWukss1PQUTPzTXQCR7v1idvcue3a1sh0VrSsRrTifyBuIm0EMczHBhqYXOa6QgZ85jgHNx1+pK7KfUQGgnOcYHdzTLc7DUU12rLxxZfqd9U6E1L5BI2aSYkY0hrCQM+KCXOCKskpm8M1tTUN7LVI4xgAvPzQqVtP6S3FvoapeGBdmCndVmlrGAuY7Dg6nPTWAMjV48uqKX/AIzu9LwI/hC4w1VJcq54p5hNHmF8I3MkZ5HPgdkO4R4kqap8jp61lt4iomdoKmowG1DB82bPpFB79xZU8WV7Kt8L6SipvNpqTtNbIc+mWkjOD3JYrO7J7WikZDlVy6Pg2roA3zfjSPzv6NdpC4V8+R8yP/2wqtccfB7XZ63OP/21YnkIuMoI30Qn/wBMJqwS8/FuXOGMO0/WslxPpb7LiHE4z0W2fFUxxttJPVRh+1YLsKR88LTY9S+Dzhvgm48O3e78S0zZpmVbIs9q5g0aB0DlR47oPgyslL5TTU9RUz/NjjrHH7VX4F4THEdDdXTVb4qaKpYzs2n0vM5rb4Qfg9tNpo483ykjr8A+SSTjWAeWRzC4J+71KfUufBxU11yupt9NM+ko6h+l0Y8/A67lLV3ljno7tV0rDDRyVIZDCTnQwFemcCss1h4MqH0c0ddxVWvdBb6aN4c97iNnHGwaO9eZV0T4eG+xlbofHI3UD3g7rp448zLk5itxM10vEtQIwXZ049yGw2m5y/m7fUO/oymG8nPE0paAM4+xHaGjuTmh0bpSP5XC6++OXCeOGOIjysdd/YO/BaDh2/mTQLLXF3cIHH7l6/R2O8ytDsOwe+pA+1yK0/DHE5bqiuTWM+ibg1v2FJ/Y3SXh35NcR4z8QV+P9nf+Crvst4j9O1VYz/Eu/BfQf5N3oM2qqYf7+z8VRntt3jY1+oOaO+qZ+Kz+zej5+fFLF+ciez9ZpCwWuGctIxzBG4XslxZX08Ikka0A8gXNcqFqsVmq4G1NZboZJX7vLiQHfWm/pBeryrBDs6T7lnmM5Xtz7PwsOfDVD7j+K3Ft4eEeTw7bB/Rn8Uf2qOrw7I7wsu2XtZobMThtmtZ/3dv4qnJb7QHYNqtp9UIKP7VHV5BnBxg+5bDbx9W69FraSy0dZTTttdG7VLhzezOnHvTfFY7O1jXstVp0u5GWnAz9a2eWGdXhPMZU80fOC94NDYY26X2Gzg/yf962fTcItBJ4et238UUv9Yb1eDam7ec3fxWNTcZ1Nx617tJBwy8AssNv25/JqjUwWh8WIrRbQe4Qtz9ib+sN6S8WHnP0tOT4LZFLnR1c94q2Q0D3NY7T8lE7A9wWGcO36QZZZa0j+Qd+Cp2gmSGYWEaHCfE7uVhrj/QO/BYPCnEv+o63+yKO0N6yCndZ3V6ey3amOKi3zxfrMIRGPg2+yejTRt/pW/is7QzJAMqHbnsmmPgS/S+iaNvrqArUfwb3Rxw+5WxvrncfsajvAySXkFZ9h9yeR8GtcBn48tf9Z5/+K5v+D6qHK9Uh9TH/AII7w3qSSCBu0+5TKNXLh6S2xtJq46iR3KOFrifsQ0W+4HlQVH9k78FvaGYr5UV74mu2M/FVZ/YP/BZNkvAzmz123/h3/gt2BkqC1V42q6DnbKv+wd+C5S0NbBG589JNE1vMvYR9qNhjhnKi1Zvy3XZsMzvRie71NJRsBzUXfyOsxnyOf+zd+C1NNUgZNNMP6M/gjYDllYC2McjRlzHAepaZGcZGfWgZLZRTLu4+4qDB5EIDVYctsHuWMhxwCPacICKLIweTm+8KYWjJYys4PctcHGcHC3ORzDvcsGSw5arJz3j3rGPN1dEQ3EGyysDfks7d4RLEUWcLXU36Q960M5Cwseb3hZ5Y8eSMCKKcue3r2U27x70DEUUBB6j3qIGSiimDnHXuURgRRTn1Cg35LcbiKLGfX7lnn0KxiKKKLG4imFjIWchDEUUU9h9yAiih2WM455HsWhlRZ0u7lNJ7igMKYUUw7uQ3EUUG/Ij3rGUMZUUG/JT3oCKKdCegUWQGMqZUwsLQzlTKmFhGBnKwpzUWBstVstVuBhRRTGVgd4fTb6wrVX+3pz+mVVh/ON/mq1Vb1s466ylBqo5zBw/ZAyPUe2ec+xV3Etu2t51ExkYKlNL2Ntsu2WiSQ/UuEjibk3P0VOQsv3fkrGRoco8hQYDClKydmtceWl/3JZvBzcZfYmV5xTNz1D/uSzdiDcXkeCpQKKiiioZFFPHopg9yAiimD3FZAQGMKLbC1wgMqZUWMIDKwsrCAysLOVhARRRRARRRRARRRRAe73qAikopgMshfsGnVgdSvJa+QS3CZwbgaz7F6nchK3hiNxk0PkyHhvr5epeVVbS2unaeetyhRtlSPZdD9q5MK6EcvBUI4zLhGMu0jmrEw2yuEJHbZ70Hq9GnkcOD+HNJ/wBJjK9S8onfwy8Pp4Q6PrjdeTVupnBnDbyMN7YHPq2Xq1TOxtkccgRlmSV5nO9ni8kn4Q8yWC0TFwJbJI0+1uV502CorZYaWnjL5ppBExoIGonkMp047r4n09BRRx+bHI4nf9HCS2TyQSxVMB0ywyNkjJPouadiuzhj4w4ebO5l4UuVXDTzcL1MMh8qM1JGQcdm95A0nwDmj+sUJq4pYQ6mcdOklhzzBB2Cc7XRwcSNq77JUMo4pHOkrZI/N7Bx/cwOe/MuC43aP8pobne6SlZTSWyKJskIG8kROBLjvyl7ZcclfhEw82ZJNSVIfK3WM4c3Jw8HonOw8R2uzVj4qmd1RQVLMns4tUjHHuzgIFLHG94L2g5Xfsoxp0Nxp3GSqTETGo15bVXuKayHijiEXOG3soWOAa4s9Ocj57xyB8BstoYmRsDGjzdwB3KqHFpaQRt0VlhdgHHJZPkk2myxcf8A+31d4XNmf7NWK0Yur8dIIP8A21wuBB+D64AdbjEffHsu9aR8bSjugg/9sJKuq/0hqSBzWupy1eTnHVTV/j2J3HjqCDjPVbRemuWfRXWAgv2KG69a+C6een4fvcscRczy1gz46B+ISvxrV2wUNbFX3KigqaipM0jJ6Dt52t7myZ+1PXwX3+y0HBN1o7hOyOZ1eSQ4b40NwUr/AApUtkutKyW2TUpeRl2kZI9q4f8Ab1afV5/wrfPiO8OuHDU7Y3RxFr556FvaAddBBIBQ+5zzVtqrK2dwPlE4kDR0BK9E4L4XttR8HVyl7V3lJjdoy8AnbxXnNU0t4XDXDDhpyO7cLpp7xyc4LdjniN59X2IzbNTmY0gA+JQW6b8Qvx3BH7UBoA6hWs5oH6WNr3lrgS0cvOKuCm0N0kOI/WXOlj8/ICKFpPIqWKaoikbnDWgD1LSqpgafIxnuwiugA4PRV52AwnwWMK9bhtO4gkFvQbZ+tEOG6uIW6Nz6GnlGPn5KpXJvyT2jmpwzEX2NhDskEtPrWjTiy5UceccPW1/ra78USbdafssN4bs7f6En70sxseTguV6LJZzS5DdEai+xzx6Pyes0fiykx96FVd0ZOGtfardCwdIYNP3rLw0+CpTsycdUZA7SVeJ6hrnU57EMxI0nRsvQbLxNdqKywRRSwZbyc6na/wC1ebcSA5YO57cpztUIfbYMn5qaYZoxU8VXuZ2X1cW//hmfgqsvEN9cwAVrd+eIGrD6SHbwU7JrfRal8G1Ubeb0xrsVmf5jfwWH3CqMMjctJ3w4tBcuhjaNWWrg9gYyTqjGaC8MQ3KrkuXYO16ZdzrDftTrbbJd5YsRvpWn9Kta37XLzizBxuFwbrLQZM4AzhM9HBuSCDjoWpp2Bpzdw7e/nV1uZ/8AzJv3FDZeH6mP0rjb3f70PwVNlLE75gPsC5zQMONsY70uy3QTiShmYdEtRCD/ABVRrH2ranj14xLGMY6obfW6cuAAIxnAW1K3u6fWnJpjpaWKR+JbnTQD6UhJ+wIqLXaZXgy8WUrf6GUpcjjHm5JKvUsMfm5LjjPckw0DXxZY4xrbxdA4eFJIhFXTULDiO6tnI/iS0KyYgYfTJQeqDYnuwwFGDQGSomZxLSthkBcdvksnp4hP9LHxJUjMFLcZB3hjvwXllRI5l4pHxOMbtWMtT7S1NeYf85VIB6dqU8zhYNTrdxVoGbbX+0uH/wAlUmt3FJ9GhrfHMhGPrQt7qpzMeWVDvXK78VzmgkABM73Drlzt/Xul2TOMw4hjqMS9u0eEmfschNRPVR1HYSyF7DjIkaHKxqeyTUJJM+MhQqoqZI7m3JPnN2xvn3pm+Btk02kOjbseWIP/APVGYZbrjJFe3+TgI+0IPT3W5ERtbXTgM5YkKKx3W7aMG61Z/pEuyPAhCzimeP5KC8O/mP8AwVCYX5npeXuH8m5SS6XZ7N7vXn/eH/ihlTPUuOBUzlvd2hRsjIV6x1wjjy/tmj+MjA+0JbouGLLPEJqhtTJn+OA+wIndJ6iSmIdUyu25PdlYt08PxdGzycZx6WU3aS4xDwhw0fSt8/8A5l34K43hThUc7C7/AM3KiNBW0sGO0tMNX/KvcB9SOfHFA7lwhbf7R6b+lmdYI0vC3DI9Kzkf070I/J+wyXMUnkksbScB0dQfvBXoNTdaMZ7Lhi2w47tR+9Is1e2PiKjlFKzRrwWAo7yOoqeB+Goca6Ormz/4kj7l2HCnB5APxLLg/wDjZExtuFrfKyV1ibg/N8od+C7xV9ryQ/hyB46fsmRL/SxsKsnDXCgjy3hd2P8AapfxVU8P8NuHm2IH+ml/FOdVcLW6LEXCtDH/AEzyhz7hQ6OzZw7QxN+kHvJR3kYVDw9w1sPi3Ge+oePvQi5cP22Rzae1wCCdxwHSSkgpwfVUjst+KYWY5aXE/al6re1l0pjGwE6hz8U0XknWAiL4O70/lWUDf94/uVkfBnfnejV20+qc/gnRrXycqqmj9pP3IrRUsLxmTiahgHf2Mjj9QRPLLerztvwW3jODdLaP57vwWH/BpWRjL79bh7JP/qvUTSUYeNXGdMc/+Dl/BaPt9BKx0v5X0mlvPVSSpf6y3pDyqX4P5m+hfqJ38yQf/FSm4LoJ5+x+PQJW+kI4CfdunOvpmQjIvEVR+rTuH2hArPWRMu1ZHVQGckAN8/T9ieLyXqzD8HlmIzLe6vHhTM+8q234NrARkXuux/IM/FFYqi3acfE2/jUuVxldSRjsxYIiO/tnJf6SbrBcPwc8NxDJu9yl/UiYz71Rl4IsbRls1cP6Rn4J1mq6WVmG2KmZjulfuhtXJGZDILdAMfN3W/0luEq5cJ2ulpDLBPUlw6DSfrVGPgPiGWMPayna0jI+Xb+KYr1K3yCbMONtuzOE32FlvrbPTH43paNpY3adji7l3gLe8s6w83j+Du9yHBrrdH+tUH8FYHwZ3YDJudsx4Oef/ivTG2i26sni+2D1Qyn7lsy12YNw/i2AnxoJD9yP6y3pDy6X4O66P07xbx/Of+C5ngSVnpXimH9G8/cvUKqisrfzfFLXfr0En4oNV0tI30Lu0+qArP6WL1eeScJS9q2KC408r3HSBoczf+cAuzOAr0/GKijbnvmRqsPYVEEbKqN47Zu5BH4lOgtEUgBN2tmB/Gu/BbPLMDq88j+Di6TeldLc3+c//wCq0f8AB7VxHBvtsz63/wD1XqjbJb+vFVtj9r//AKrhUWezw0+s8VUcpH73DL94R/WzesPLn8CTjneKT3Sf/VU38JzMxm6Ue5wNn/gvR5qKg/1uz+wKX7m9kIBbMw4cPmrY5LFmAWLgOscPOudGPWH/AIK5H8G83Z9o7iCiDe/s3n7k+UjrPPbtU93MMn0WwuP15V6FnDzWanX57X9zKLb60v8ASzerz3/oypRz4qph66Ry1PwbUTTgcUQH10bgvRzTcOyDLuIZ5P1KI/eUPko+HdXn3ytd/uY/FZ/WzesER3wfW7OPykb/AOXP4ofceEKChpg9l57UnlmAj/5J+NJZWy+ZeZtHd5J/elziptDHRONFUOqtPLXHp6po5LSyawH0vwfxVDQTf42g/wDhnIgz4MaZ3Liin2/8I5G+H5eH32qN9fHcnz7bwvY0I7FV8LDVmgum/wD4kfgsnktAisEX/oyo2fneKovZSu/FcXfB7b2Ox+UzXH/Yz/8AZegNreFNu1tlzkz/AOLAXCSp4edLllBWsA/8V/cj+ljdYeVX7helslI2eG7iqe52nS2Es39qWAQeRXqN9fQyVlEyOEGJ0+4nOtF4obKeVttZHeYI8e9Ujlj9T6vGMLAI7x717fmyn0bRbHfq0zD9gWGvsn+qbT/5Yfit/tVvSXiQ35LUb8iPevXaqC2nPZ2a2sx306qzU9GBkUVKPVCEf2hnV55QWi4XKUxUVMZXjmNQH2lEPyL4o/1RJ/Xb+KOWCNzuL5WTSNjxqy0hegiyVT/zNbRO9dYB9pSzyzDYrEvIzwZxQBk2acD2fiuL+E+JGelZqr2MyvbDwrdmyaC6jkP6Naz8VRquG7qyo7M0bHH9Gdn3LP7G/m8Yfw/fI3aXWqqz4Rk/YuXxTdW87bVf2LvwXqjLZc4qrDopWnwOfvW7pa0c31Dfam/qXrDydtLVRFrpKaVoyObCrFxZpuE4Zz1Ep9rqibyY9pJUPI9aQC4zTukfzcVtbaSYwXMb2WyzvdsNT1l/+cm/qLpM/Xb7OCMNGrPrXI73IY+gsLru8g8lnOWkdy1dtzWWg4ce9KxtLtTRk8sSD7Es3Mfs9yZ5x+woT4v+5AZqCeuuLmwaXH1hPWWxGhCzg9xR5vC1yDNbn0+nv7VVXWepZzdE71OVO0GxcpOE7hWUZqYJYNIcGlhkIc0+3mpJwld4/S7A/qypy4NreEaW3VEPElrulfUawWPo6vswG926Zau4/BmBmmtfEVN/vzXKU3sbHkD+Hbm0E9i3AOPTH4rg6yXJvpQEe5ehT1XCfkRMFVemuMmRqDDt70MqKqxP9GsuLf5jfxRF5/4OsEt1BVs9KHHrIVUjBwUw1DqL5lXK/wDWYl6QjUTnqqxOlmGFFjUP8BZaFrEWMLKxqBOMoCYUWVhbgRRTCx3+CwMqKdM9Apg9yG4iix7D7lnB8PegY9vuDwOGoiT2gyfqK8tqiPLZXPOCXuXpVwj7Dh+GMuycnn1yV5nXgsrpmv8APIe4FQo2ykxdDlc2rqdw09FRNxmyWYVZhIe3PRXZIx5N2moatWNOd1Rz563Dw9FoqqluXBVDQyPeKilq9eenZfjlNVzuL5LeyihdntCxhx1yvPOHv2q4YOO00+K9Iqbaya7WqONpjb5S1vm75dpyvM5o+WPY45+OkrjUtF3jjaMaXPKXMAswjvGDw6/4zvl/2oE3fkuzi8RDzuf7SvWT/PLKGWTRS1soY4F5DA8+i494RtlddOGuNqxluaLgZIjSSxkFwcxw0gHHQHdLMkTXwYw7AIILe/pheyW6G32CW3S2iBpqJjp8vqHE9u9wzjGNyCs5J6Tq3F8q5LyqeJ8Mr4pW6XsfpI8VurV8tc9ovlXRVDnvdHJtK8Y1g9cqmDzTROw47e22SVcjOW7Km1do3EDIRgqIV7dPwf1xOwNdAf8A01vWki8zA9YICP7MLW65bwRc4zybXwAf2alwJbfHg9aaAj+yCSrrv9Ic3E61MnOFg+llbba+aZyNiusHp7Ec1XJ2JXSna0v6oD1rgDhHgu68K3C8cSvmZUGs7JpbUGMRtawcu9CePLB8H3D0Us/l90kfIz5OOOoyT7xhcuFLddbrw/XxUbYxE2rydTiDnQOQwqnH/wAGl2oYoKqvqYnzlgJYZMkA+GchcP8At6vH9Fb4Kq641N8FJSdpHTOz5sx7QNb3nKWuKrnBc6+8V1HT9jQyVHyGAASBjJA8V6Xwdb7DwzwBV32S5Ga4vjcyOOM63SuI2Y0DJJXj83/ZkDGH4aHDmR53LwK6eP7S5OcMuIP5Qv8AU1MFqAQG4/8AaJ48G/Yj9uBa3IGytZy1NVJgnHVEhjOEKpCQ/fKMxgyOy1ulSmVIauyXEj53PwVSqdiEY6lXtLsZwqdUG9i3ZY3C9XYdnxXPhQu+LS3HmiZ2V0qgXcgpwuSLfO0DcTuymL+mF7Q12Qu8RaW4ad1oBn0lbYw6dQYADuptV3NBGRhU5m+ZqRMteW4/+KHVAI8wpgSeJW4j1nYamn606Wf/ADZAf0AEncU/tMnxCcrLvaacjq1NJYXXHV6O+Fkk/RW4YD4d6zpb3KZ8UngKtMBokCvvYqdSA3tMJmE6zbXW4NPMuH1ptomYGSduqVLbht9rm9SW/Ym6kx2WOq2WQIxgNzpbhcpwcZO631aefneoLE4PZ5S40nX/APakzvnDC3oxnks34N8iqCudJqABHcqYwXYRtuiFMDnHeqEQz0CI04w9udsJJbCzJsMDkglf6RPgjL3A5x9iD12ojIOUAmVTcXWkz9NP1LEOxbukS4gtr6V46PAT5SOzC1NZkCDWjpssTNyzZZZkjPRZfu1w2Sa0DkaA/JS/Wgi60+fnZCZ6kgc/sS1cji40h65ITR5LIzStAxnqikWn/AQyAEacgopEdQyHZ9iwywxgEfnOx7FRlYN9G2EQdq0c1Qly7V0yswAdyZmH1KnaiDb2N8OaJVgzC7PiEJtJ/YLR1wVTGGKiLXN1Y2KvMIHNUKMaQ0dAiAalxofWAedpdzSnVtb8cUn8rhNlWzHVKdXteKXP7+ER5ZMnlkfmDbkrUIa0ZxlcmA6PWusQy0gdEuG1xmjBZz5Kg9gzjqi2AWOzzPgh0jdL8nksGhs7Q1/Xql6vdpnZJndr2496Yqr00u3dukA4+c37VSCzJmY3UMiYtz3K4wNLMbkdwwEOhcSxo25IhS+ccDZYIlYdCSAAeXXKrT0xIcQ4Bp7wr7XBcZd4dkuH0Cq2hjcB+CgNrIdfpfEAo/cWYGQef4JetvmX94btlgIVIghxpy3q1WY2hz8lowfFUqM4ODuUUgaDpx0U8a3czBwMZQ+pzhx7/BFSMtyOaoV2GtxjdGgo3cl1BINO4BV7h49vY6UtGpwaRl56j2LhcNT6WUdd1a4NaH2KMHmHOHtT/g3yLR07DzA9i7iAHGGbdystgY3qtycDICmbQmfB5NPtVSrGPR2yUSmJwTo5qpUxEhpDcp8KVroAI2u662nOEzwNBjyBz9SXbs0Np3E8mkfamSm/MMPetlkSuRxNdjIHtC0nhY140DDeq7s25LE4yMpTaFzB30h7kr3d+lnLO46eKaZmuAzjZK93bmKVwGwTQSR+iAfA1+D5/TVsiVPGxzdBYqNqaXUUB6aQi1MG61kwZ27FpZsceoEKrLE0HGyIlwDMAHPNUpg3VySGUJGNGcBK/EAaKCXAzgJvlAAJ70pcQtzQTnwKpWCWE7LvbY8DoEwNpwBnGyB2JubdTgdQPsTTGwCEY3yssKqXkzfN2GyqTNYNWyLStx0Q+pj0kgjGVhyfedIqKTAO1QDunagvlfB5mqB7e40zMJOvLB21J/LhMEDcRZxvstmPBYnDRBxDdh+bht0Xqo410/K3iAelcGH/AHWP8EKgAe3UWgArrLG0DICTD6r1fEF3nDjNVg57omhLlzutY5mO20fqNARmoZhnopZuDSeipWNLMl+wSmTiqTtAXOOrmV6C2ONunMf1rzvh4E8XOHXz16YxodpTXjC1lzZStJ1MjDXetc56YdqX4Of1j+KKxNaDglcp2NOfBSOEujex3aNcSfWVwk7RozrJ/nFEntw7T0VGobpZvstKFXCWQQuzLJyPVIUR+1PNx/NEdcFI0I5+tXonYwEskt9pbnfW/Zcxj4y/mLpE/sKO0yNYHefJsuLSDcSf0PvWpu0my6MxoXN2/NbM9HCUOtRjyGBuRnL/ALlStdTa4Ly43GjkqGfxMhZ9qMU76VtPA+pbqHn8h6kCraiCo4hdNDD2MeGta3w71tTw9GkrOC/JMRWS4D/fP7kn3CezSHEFHUxf0oRHs2mk1Z2wlmsOl5PRZEHmXezu/wAoPZEfN8UWrqeMM2JQKxNJuTsHomSta7s842WyC7NGeza0d/eqcx0ojMC3OfYhc5TQWZhVkcVvR01JM7TOZifDAXKRO3B94ZTU/YPs9tqB9OeDWftTTOM9lx9BbB86ob7WlUJ6Kmb6D5F6hXVtJO7XJYLbGP4phCVLhJQtOGW6FnqJWRaZYUzBEDglyuQ2eOdgeK+NmeWpp/Bayvj150bJq4erOG46aL4y4eNZjunIRM4IwvOsVIG6hdWY/kyqUlvYw4bVsJ8dl65UVfAD4fM4PrWf79/clK6y8MvfmhtFTBj6dTn7lkWmTZH/AEkuo8fui0bC0uAJ3KJVIo3+gyRntVNoBmbhPpRKG02swiQ3KSJ/VpjChtFpBw24zOP8mE78PcSSUdJHE6x2iqMfIz0wOr17ovW8Vhzc/kxZWH9CBT72P4eVuobYzlWzH1sAXDyWk/fpvcE41t5fPzt9Cz1QhAvKh/BYP6ibZZ4egXp5FrpxyPv6rzSrLpLhM7mTI8r0S7P1W2myvPavDa+Yj6bklGWUWrtj5MLizddxsxUI73CGngt1OS0iWTJ8MDog+AZPbj2oy2qhc6A3CPt2hrgMdMre72J1soLbXNqRNDcGGSJ7ccxza4cwUykQuWOdkdskeekurYZ2XotXeHR3C01ETg2Nhkna47ZxHsUD4GrLRD2MFQxr2g+dqaN16NxTY+F30kl1o7jJHFHTub2Ubw0R5K8vln5vU45+Lwy6zGquLpnv3zjOfHdVWENzq2wN08WvgGruDWXeunhhoKjW8P1tJIGdwAfBLVxlp43+QxwNMsXKfq71hdfHaMcfLWZnZd+HpbFHeWniGeeOii+VLaePtHynowdAjvE/Gjr3cqR9qpDbaS2lrqJrsF4f1e4jbKTC4E6mtDTz/wDxdmkuGvke5NNYn2jFpiMgz8WcaVnGVwp6yutdNS1MUQilfBnE3jjogDSCuBJDgQ7fqurFsRhZ8uzSDyXZmzcKuNuSsN35LBC3XvL+CLoXc/L4f/bWbo4/HpPdSwA/2QC0rP8AsNdD0+MIh/wKV5ze35601Pj+olq6bT8UzhZJw/JWDvnw5rI35rXK2+aR3qzTjDslVlahQ16v8Flc+KyXUBwyysBxjf8ANhL/ABhUUF4tVbWXV1kkuMtWZO2qnyNqIwOTfN83T4Jy+Ce4WSl4Iugrn08c7rhjD3AOx2Ywk34TbDYauR9fRVYfI7JcA4ecVwz93rccfAvfB1Vm18V0Nba6G33CqgOtrmueXh3eA7ABVLjq60dyut5q7dTxRULqlrWGIaQ4j0nDwJTF8HPwfR3Th6suQrS18edAYSxx27wkCsiDOHwxrDpa4A55t87fI711cedpcfMG3E/9Y5D6kx0DnGPHVLdx/wC0Lz6kwW8lVs5amula06JBjSeuUYicXOIaACBk7qrZKmkaKYzyxROa5xD3AnBx5pcBz3TZT3SgdZZqeSsp2VMlMxvaxwHZwe9zunUaQorREAT2vdHq5OwTj1c1QqtAhOXAYT1c7xabjDVGGRtFNJEBqZT5BIe7U3+cCMpS4gqIJsSU8gfmNoxox5wHis0FKpA6dFz4W3hrGjmKh2VYq2EasDmqXDD8G44PKc5Tl/TgGY54VlhyQwOzjn6lpaYae4XOGCqn7Fj9WSNsd3ej9PY6djfJ3xVvbmmNQXNc0sJMmNGcKbcBcjBOORxjO/uQusfE2XJeMJ4uPDtqgkurHTT0joJC2AyPOJI2txncDcH3peu1ribSXLTQOikglaIQ6Qv1R9XHzvq5rdbjzDic5oHY8PtThYn5s1MRy0BJ/EgAoHeCbOGvPsNP+on/AAkDO4IBYQTy8f8AGVhx3IO+Bkpgttgir7ZFWCrlDwZDO2NrSYwwE6QCeoGy7zcP0TrTLWNFcXOgie1sjADlz3g/N22aFNTCm7J5DPq9n4hVanU4SYZ9Sb7zYqO3wVc1M+evZE3MOgaSGlzhrcOY9EbHdAuI7fHba91LGwtiMYcC8OIOfXg5Wlx51byPylrR3BhTjRD5PT070l0uWcTVZ72NKfKG3XAt1mmDfN16nSNbt6iVsyKwsMYAMtO3rCkw+TxyPjsjMfD90eIcx0wkmndTxjthlz28/BVprNXCWOKV8cckkgha17ySTtq5fR1DPrS9m4Qb63FBVA9G5UpGAsbjuXXiSEwx11O94eWDTlox9RXChcezjd0wqaQXgbggFEIhl++65UNJNNDE8MbokOlpJAyfUjFFa6ypi1CSlZvGMul+nySaaIxSlwPScGoZVsboxkZTZcbJXW1s76w01K2IBpEshOtxJw1uOuGkoDfbfJa7lJRTmN8sfpBrSce/C0Y87u21RTEfvwTvR57EeCTb0wNkgPQSjPvTpSPBpm8suxjxyFtp8FgTiB04UcDv4raM4DSepwB1J9S3dBNhpDXlp85rgw4I268hzCnp8CqkE82pWujf8pUv6+PqTlVU8zztDKefJpPLmku6uLaymeekn3J6ySTGzUA0nYeCvx5a3Gn3Ki1xLGjVur0Lg3Y7nlyQ2F1jWlm6GztI5BFWR7BujBPQ81UqGsBxqb7DlZrcku1m0TmnnkoNaQfI2eBcD70dr37vGnJDuiDWYZpCDsQ9w+tPvgo/RZOM9UUaAh1Mxw04CJRtdjLhss1uSH1kbsZ1JPuQLaunk6iZmU7VoPZvIBGTgZ2z70l3g4mZj99afrW1ZJ8Y/wAwbcl2jY/BIdsVyY0OjBG+d1bp2kR9Dz6pWuOD4571VnZlEcjGcA8+W5VSZu2UrckDqWESYwl+7tzGSemCfemapYRN5wwO/ol67DMMmN/WngswNwMAaxx5EbK/Rjzye5VaZuaWFx5aQURo2BxcADkjI2RMtrDvs04Iwd1wlA7LA5q7IzEIc4YcOeVSlIDCT1GQsaX7g49m0+tAKDfiHH8UmGva7seWfUcpeo9uJBjrHhPBTbSAh2cIxCA1CKYuBxnplGGR4Gc7JJa64Lo88gh9xBH+N0WY0AaXckNuLc5wQcHB3CxpXrAOxf48l04JJdZXAc2zO+1YrB8iduS5cDSjyWriz6M7lT8LPs46dic7BZ0nRyWSNwBuDzWw2ZufFSNirK4BuNKoTOaI25LtlcqfO9DzdsqjK1xjyQQDvun8gs3nPkcv+OqO0mTSQkHYtBQa8j9hy+IRe2u1UEH6gK0sDMG/NbTAadPVZibhuTsFmZoI9IgnvBCXDYFVHoY3S1dGg00oHMpoqm4GSNktXIfJSDwTRJJHLIC62U/6gKLUzfldPXuQWwyarPT4OXdkAj1Nh1RqB2HXqsmTQ7OAHNVpWEjIGRt9ivylj86SG55b898KpL6G/q32S43yoT4DN0q39v8Ak6UdSCm+aPLCD0//AFKt+H7Hkb4FPVllzh5pdb6Yg7aR9iaoGl0DTnbuSxwz51lp3N380BOVNH8g1uNz0wssyrhKxx5BDK05fnvR9xd+9nfwQytha07j/GFhyVeB8tS/y7Uwwj5H3IBeP2xTDr27EwU4OnGNtls+iC1M35Fvgt3jLcBaUzXOGlvmruWYGenrSKBVV6PVLFfzwmaqDtOMHql2tb5+eipSSWKvDmfyycf116dFyaV5jw4QOLXu6ecvUoQNDR3p+RlXdjMOzlSZvpLsG74WJW41KOGwMlHnZVGs9BX5Tg4PNUKsjThawErN2HPQJHiHpfrJ2rD5pHekqP5365V6J2Gc5t9pb11vWGNxX/zfvUG1LavBz1sP84Y7m/etTdSFBsslY5pQ3qBpoINJ6v8AsCCkj4y9yNVJAoIP1nj7EDccXJNHg8HMO/YHsSxXEO5JkyPIB4t2SxVnScHmtg0u9g2uRz3Jzdb6+pphNTUFRNES5oe2IkZa3U4cuYG+ElWIn4xJ7gvaOGeI+LHWr4psFroqmnoAZ8yOa3Q92zpCSd8jb1Kd5w1I328trrRdYRiW2VTWbecYXd2e5L1VBNH6cT2+tpC9eul940qmvln4egdoIDsYyNQ7tXXCRrvdblUft606eXJLW0ye1IJjwdWMb+KPcPOxnCC1UnlEpIbowEUsJd0V58wgZamod2ecJarXl7spiqW/sfV0S3UpawyfAVNlH7TGDSxkoBKmW0gOo48LbEGHk9j6KX6wAas7ZTDJqEWM4KX69ZEQcFkK4xEds1dJVxj2naCqYU4WgZZuiNUAY8hCrTKezzhFqgjsVOWAFSSOSH4V2pO+OqH6neKbWnq6yH4tofHP2pErCTVzHvc7Cc7rLilpGkbBJc29Q8nkSUlD2VYyAu2RoXBgXUeh7VQivUucGMA9iyRI6lY/ttmOIa0v6nrjkFu4Ne6OPO2cZ8U2D4PK2W2ungnY9zWdppDTyxn7ETeI9r0rNinRyTRzgQOIcPHCarXXPvNxgtFXVmOmlkxO97w0aRz69Ve4HrYqK3Oc2mgknbJkiSPWQ3v3Q6+UdNe+IK2rtkMdPEXAaWDDQcc1C3WbeYddNiHO4cTvbb2W6kkfHRxGRsUYPosMhcB9eECp3S1E5qJXbAYznmmGDg2RzY3VU+kSEtbyGSOi2uNhba6X5PJ7P841wwW+xNWax6Q5ItIPkrtG7BweS5dVuNk7ndSurCAuOcroCsGrA35LvGfRVdhC7MOM/Ula71jj+Ql0HX4xjP8AwLpXj/LTndG01Nn+ouVWf+o90HXy+P8A5F1riDdZ/wDZ6cf8Cyrpt9WhPPxW64krrkocjpld4Sq3JWISgz1D4OOALJxPYLjdrrdKumeyqbCIqeVrcYYMO87PNUuOeDOEbFTyVJ4srsdGkRyfVhVuA+HrxerTeHUFzjoYPKGRuaSRqwz71y4w+Cy/0dtFyq5TWtk9HG+r1Linzd63H9cT4L71Vi7GgtbTPSvxpfV7ObnwCWPhCnt019vAtjQ+kiqGMdpGA5/zyP0cr0v4LuGBZeGKy+STN8qhaXiPr+qM8yeg5rxq4MLeHqjVG6OaWR0krTzaS7Jz6lfjjzLk5o8aEXHe/kDqAma2MaeaW68D8of5jSmO2lWs5amKmY1xAzhpzqGAi8AwcYONP0kHgYD6WUZi6epSOvucyODON+nghs7A6Iju2CvP86LHqVGY6Y3E7ZWY3QiuaAMjp3ILwwT5ddI+nbA+woxcHBzHb4yEE4cdi93Zo72H6k5Z9najfNSubJBM6N7eRa4t6eC7tMx2dO/GeQcQPtVVhXdvaH549yTDazI3UwskdJIN9yT9W6F10bWyOkODkbNwjL3E8iCgdwcS7T1QNKvEIzQSepNPC3+YafxYlviBo8gf6kw8KEmw0uPohP8Ahf0yCurKdkccNRIxkRyxrXY07Y2PtPeuVRWV8rPOragh22O1dyyTvv4rJaDnPRSTVpPLbkpn1UcZmwkNe7U5ukuLjuOe/f1VGd0spLn5JazAyScepEXgk46Ko5oOvGeS1mkeIkcS1IPMxBPsN0E9F5HPSRTQlunTI5ziD35SE3/tdOP4vCZqN5yAttAiTnJf6upbodS0zB2r52Obr1ROcNyPOVStv1bPIJqiKnnmDxIJJWZLTgZxjvwMqoz83nrhV6nBWZDdAeI5nVcNVM9scesEkRt0hcqANNLCR3KXr9o1A7mFc7bI0UsLc76R9ichpt1aY6TydtKx7MkkOefOGOXgiUVydHTmCOigdHhg+Uc93o8uqB0jmjGCiLBjV4pMMKVN/r6yB7a2Knqy5rQO2iB0FoI1N32ODhA73XTXWsdW1MEEdR3wgt1etWyAhdUQMZ6o0Eu+ZDWE8u0aU5W7zoID2gxlp3GyUL8B5O13TW37U224B1HH5uMBNPmCwe6a721lbBMyvmpmNnbLKxkD3CYdQMnzeSsxcQUdOYnO7aZop200kTotnDW0udnXzwClKJpxnS3A5ZyujwO7bu3SH0QqbxRNDXudVO+QdAIi1paM8nc+a8zvLR2sJ7ph7inGtZ5jNAxjmlS8tALHnZokYSU1S2E2AgNOdk2x0NBFbxNFSNlmMTDoleWnPznelz7ksNaCxngrUDGOYQBggYwdwgQeDBa4I4NVPTPi7eoErBKN48YZg5z6kKrBbG1MPk09K6m7fEurmQORHsVCMMkj0ua3PPOFQneWv80lpx/gcuSU+hlzYxldOwEOGokOZsEAsDdckrJG5AlfnT/ejVbsHEEbnuQC0NJNQdTmkSuG3inxP9P1nt7DI0mnJOWOyXgDx6phgp7H2bBWwspKjt/lI3SZzGX4wMdfuSJTN0NbhgI3GSUWgaxg84NznPI/akxbVy8RQttNS1sFuiq45suEErXgNxyaQTnfuXmF8JbG1/c5v2p5rocAENaNO42CTL+0CkJPIEJqpWPNI7VSQnrjdGbTSCsmfE55a7BLATjJ7vD2oPQN1UMDgNnAK/DJNAS6KXQ451Fnm5HcgQY2WSlMr6Z8dcdBhD3lvmv1+kW4GdkIqrZAGl2Z2uEpzG4Fu2cbEhcXT1IDGslkADcD5Q7DpjdUJXSOeO0mfIeRLzlLimqtypMQmQQPheHkOaTkj3bJUubR2Tx1wmOoDiWucdRAJ3J84+KXq8E6s9xTQnYRonB1DB5x/NN+xM9qt3lFD5Z2vyYc4O0tyQAMnklagjPxfTO6GFuPcmS2VlXSRNjgqOxa15dpDBvtjfZEtqPC10slqfWyV50R9jodGxo1a86s774wVyvFihoKeplFVLVtYW9k6FmvUHavOPc3zVXkuN3DNAuc4acZGvY923TmUNnlqA57o6mZodhpw7GpvUEddyUmG8BfE1MKCtlpYBL2Y9FzwST7wkqk24jhJ6tP2pruckjy9zpHucPQ1OJ0pWgb/wBYafPUOwq1TsbreYn1sMDpAxjn6S555ZTVHbmteIJ5jHJIJOzBh9LA9aVYDJDUskj0tI3B0g4PtTFFcbm7QW18jSMnUCMjI3x3JJbBjfYKFs9fBBXTyPpWMeA7BEoLckNI2QG50LHeU6WVLuxZqGpmO03+bgcvWutVW19S3M1dPKAwAZcSdhjfcIPUvm0EPqZxpGlp1nYd3qWHwuVe9OXBuxQzgsta64tI3EwPvRadxNN2fggvCBIulziP740q0ek/16Jb6Sa41go6cgvDS4l3JoG5KuUtqrJ4xh1MCA0kGXdoc4BpI8chUbdVOttyZXxMD3sB0tc5zQCfneaRnbplFG36sYTIyjohUOYGOm7HznAOBAPqxsoqeGJOGKt5nDJYXGnn7B41OaWu26EeIQGtoYIrZWVUdeybsZBDpjjwM9dzg7ItPda6fttRhhEx89tPEIw8/SO/gEMra+tngnY+o1NlGXDQ0b45jAR5Z4Jl2GaOTKLWBhnpKaGPGXhrdyhl1A8keOp/BXuHpSyhpJW4Jbjm0HknJB3gtEjHx076unilf2nZse12p2jn08Ffn4aLpZoqe6RudAxkha1rRqDhnzd+g5odHermxreynZEQSWaYwdGQc4J33ysVF2ulVBH2tZJmNgYCMNz4nAykU8KNbao43VI7eoIp2iV3m+nnmG+pI1yA0vHVN1ZW1pDdVXPhjCzOvolCtaBqy7KapLLvDpItcIPMNwU4WqhFaKgMna2WINDYyN3Z+cO8DuSbY8i3MA7sfWmKgqJadkkccha2QYccbnHLHciwg32/h2kq6l7WXGQNiklif8iG4LI9Rx61o+wUcdupq3yuokjfES6MNAkjIbq046nCGsulyLw51wqDlxe7zgMnGk8h1C4urKnWXGplEgOQ8SO5jr7kh9c7nRR0lvpZmsnPajLst5HOEg33PYyeopurJpnQ6JJZXt5gF/LfKVb03MTweZyqVJYQ4S0SWinZncp+ht07GMhJZqBcMdoTy5rz7g7a3wOIDg3T6W/VejwXOqMfaSQ05exzjGXM1luR4rLNqsO4dqnOkYypje+GITvaNQIY7qAefsQivotMkrRO0ujj7WRuN2j18kVfdK+SRsjXwskDBGHtjDTpA9EnCCVVwrIywCVhDI+yLuzb5zfHbdJ5MQrw0eV0h6GoYmGihknnbBDl8juTQEv3olslGTsPKGI9RPcyVsrgHOb0Lj9qp+EwxUNsnmewOfCx78hsZcASRnJ+oogbHVBojMkLnOgbU4a47Nd05blU7bdaiOannMUMssJcWPkbuC7mPVuVa+NarRA8RwtlhjbG1wZ3cj7FPyr4LNTRP1MbpZl+dPnc/wDGEr1pGcdyaa2rka1vycWpmQPN6b+PilSvaHPcc4CrRKxT4cz+U7x3616pTEkMJ6c15Xw3vxUcfpr1KnDg3BGMp+RlRAZEnsyucsgPo5O+NmndEbPUR08s/bns2TRdmSG6iPEK5LdKFhkJleWGSN8cJiyI2D0m5x1UdU8FV7S6XSWuz3Y/x3IbV41BvUppfcaYxNhOpzw/PaFgzgk/igFymhkp2RB73FpPnEAbLRkFisP1JLj3Lh+mU61sY87dJUXpuP6SvRCw9SRGaC1x4+c9y4kkXJ2erFlkzoqe1uZz+UXNxJuW30PvWprDit2hczutg7HMpQ6zDVQQeD3/AHIZS2+ruN7FPQ07ppT81qKS7W+EnkXP+5crVFcpL/m2Tinc3GX4JPuG5W6evk8T8D8Qw22EuZTauz1aO3AOM47+9ItyslxpHOdPECG88EHC9hrrTxoLU6Kv4nZ2YhaGP7PzHZ32djffuXll5pbpH2na14laM40/P9alW1l7xEBNkY5lxcHDBwvQae93mzUE8NDPHEyYtfIHRhxkHcfDw5Lz+xuLro8nryXr1i4H+P7F8avvDaNpc9hhcwFxxjTjJ65GU3J49loWn3rjS+yV89PVxVDw9muNrWanZBHQYwEnXe73byuSCrex7o9iB03TvcOCa+grZGUV/wCzYQWvl0ub5vsckWvsVUyV8rp4ZXPGSfOS0xtokvy4kcT6OUdsIbgnUNvFBJmFjtJG4Xo3wcX+ktkL6eawSXJ8c7KgvYzVoDdgDnoRkOHiuifFU6xqnUHNG3TvyxjrlLFQGjm7HrXutXxbTviFPQ8JVlLI3GlhhaQcDfbC82vV7jc/TUWWSEj9EfgpVtJppDz+Y746pnsuDSMA5hAa+Zk0uGRdifFHuHnQmSmbL5kLiA536KpPpLPOC8+Q12Wnzee3JL9YDq0kHOcd69hdcfgvJnfJb3hzpCYm9mTp1Y8w778jj1pbvly4DdSytprW1xJLmljMZGfEqEXV/m8lkIPUe9cR+2GlHa6W0uJENMdsoEPzrT4rpidSmDdaGgwkdx3RSoLRDzCF2c+Y9eqS8T8GMggdT2GpeGxxxZfE3dzP3T9boQo2nG0prxyoPyn1qnpb3fV/cn65Xq0azi0PAc3GXMbgfUlnyqh/gEn9UfgiLSfpAreXiShp3RjcF+fuSZMTrd6ynS4NDrfEeWC5Jc28jh4lPSCWV2brr8z+cuMS7fM/nJyi3D3DVRxJdIqKmDWtBD5HHbDfBfSMVLTsf2ETG6IdMJ8RnB+peL/BdcGUV4qAW5fLF5q9Sv8AdhZ+FKirgpfK6uR4wxuchx3AOO5u687nmbW6vU/8ekRXXjjuD5atvEtzoazsIrcx85GSNTe00gDHrW9HA22W+y07zl9dH5XI492SGj3AopDVVdBwNfo3nD6ugic7PMh0wP2IJW1vxjwnZq6MaZLU0UE+BjzckscffhX82r5Ex1nwbeOuGLk+zWS8W6KSopBC5spjOHNkznUUtuqquptkEtTHrcaYSve7cyb4yU/0nEFXV/BbLbqWCaRjqiIzPhBcWxD0sDmky8SCsY7sI30tOKZjGA7OLR4etRryZ7PNYmChK3Q7b0e9RTOuM56c1F2x5eXaMlu1dAubV0bk8kFdQcKwFWG/Jd2nPJKZ3qiDwXdAOfl0f/IVvVHN1qM/vMA/9NV6h3/U+6f7dF/yFdqog3Wp8GQ/+2lq6b/SGMjvW+p/euOT7l0y/vTOV0JzyVmIgc1VGy7Mcsa9m+CWqp6XhS9TyU/bEVw8wOGfzYS9xbUWu8U1Vd7xc6V13qZnSCJ9ZNG6mZ0jaG+bj2Il8F9VTzcNcQWuORsc4ljne95ABaWgDGd+aR/hB4aZTgVEAY7nksdn+9cP+3q8f0VOD7uLVxNS3CjDb3LDKZI6AySlge0ZEh2wQM7LnxvxBQ8S3C63agtEdsgnMWuOEnDpOT3DPQpk+DTgxzIX8SR3Qxz0oJEUYHnAjGN+iQq5oj4afG0DGsOz3AHl6100n5Obm+oZcMniE+EbEx2oH53VL1fj8omj6UbUxW4gBpHJWs5KmanCLBuMY6IRTPOM46ItG7PVRk4gxjWsPXHNCqx7XQE6cAFEi4iMk9UNm86mcNZ9yABVeS3SeaDcO78Q3Vo54Y72IzU+mgljPZ8X1zeQdTsKpEMn2c2jHMuRCME5w4bKmAwjIVqHTt53rU2oS9pwcoFUgyPllByAdIR+fVFGJC7IPVB9AZSnbLi4lKCzfN6BwPcUwcIlvxBSHPMJfvYPkbh3hyO8FkO4epT3BU/B+mTBwD3rWTZuNJ2W7nENAwucj3nH1qYcXOx7lX1+lt0XV/XwXKTABIPRMCCHY4vkceTmbJoo3jW07pVIP5VfzCmek6LZKYmS6Gea1cZHOOMs5rMbHFmC7dbSh22/JLpi5eQPJaluN9CF2yQmCnONi0D6kXvLcRTA9WbIXaWk26mIO+AnYY6U46c0SBO/gqFMw5AxuEUazIyPallrR5e4ZzhDaprn5yMY5IxK0BmAhs4d396UE3iEAUOemtv2pntcuaNuO5K/EYcKF4I2a4EpjtAJo4iOoH2Kn4WDDFI4swugOc5HLGVygicRkO2VhrdOvKmYOrJW6MakqXw5pj3BzSR7U21jXuxiQ7/ohKN8BEMmeW32pqskVY49m32K9TjBcCVVp2h1HC7vRCniDnuLTnIRLYXIHgDOdlQqJdb8luAFeiaWsGRzdhUJox52/NZjQmteSzGOqA2d2t1S07Htyj9Zj60v2UEVNU08xNunZ+myldlzQRsEQ1eCHUvpZ70S056JQq1jnGPJSfxCP2DIOuMpyrG5ix3JQv4BopMfQW1ZJxtbw6y0zmnPmg+zCvg55INw9JrsNNvn5JoRuJgJxrCyWwy3B056AKpLs4HorpaR027lwnaBASefRKfQKoec464Qau3G3cjdRpD8oLW7c0+EkVtJabPR6uYi39gRikLRyGd+qX7K8utVN63NR2lDhzWSI8CMmPeqNS/EecbK1JkYz0VOqB04wlaBVm4cTyS2Dov9Ieh1Jlq2nQ4dUt1A03uiP6RHtwnqWxxhDXNa480SgY0YyhkAIc0Y2RJpxyRjRUBpYQ04ICG1bAWOxlEYmgAl5xsh9SHCNx6ApT6Wp26WboFwv5vFFyj6aGvR+fLmYwl2wns+NKlv04PvVq+pTn2fgQ7ku7XnuVdoI5KwMd6g1puRl26oVRwx2FekyGkBDJnFzJPqW4AC4gmJwPcVZ4fObVDjpzWlYwFjs9yxw6f8lsHXLh7cp2GqIkwjPPK7ue51PjkVxi/N58V0k2hOOiTGhVdgRuy3mlyubkvA7ky1oyzdLdYTrcU1WWdeHnaqEDqHOHtTLAN8aUr8OftU+ErgU0QOy/ZEiBBgA5+P2rSQYdqPLdbx7gE8gtZj5mOu6Q2h9UcxtOEsXndjsJjqWv7EbFL13b8nIU9S2WuCZGG1s1N7/qKe4TqaA3cLzjgt7hRNaeWXL0e3tLmADdFm1dZWhgac8hlCqtwc0uxsiNSXb7bA4QmuP7Hww77JdMTr9ypz3VDEbp3Dzt+5Br7gsp8dZ2YRmmb6Sb8KN0RaNO6uShxGAcFD6fI04RDILNRPRLpi/WgnzT70uV3zky1vpuPRL1wDXAnkqUJYncMjPFOR+mvWYmgta7ovKOFgTxPt+mvU6ZxMTQm5BVcDHA4a4grEuS7JJ5feugedWrGy5zEA4PNQaHvDQ/khlU1p5K/K460OnJTAMuAwHEcikWHr607Vz8swkiH710UTsMAA0lsI5AvafWtScXHf6H3qwxn+T7Z4zPXCQAXLf6GfrQm7ZUIaei15LbKULE+9rp/FzyPqQVstRBeDLDUSQPzvJG7QQe8I3LvbKMDme0wqlso7bVcRNZcpmxRlwySStPU3Wqldd7fJDWXx0PkzA9kbpfNcXY1k5OBjI5JPuw7CrlbT1b54WZ0uz+K9Qudp4HgtMQZXMfJpdkx1ZeXOJO2NPLYLza6wWuN7vJng6ufnnH2KdVr4q2Ej4zwnCplxBpy5rQdTdLiMHrnfwCTbC0fGvNNlXjssaVS0anE4W7hPO6WTM7iO7UcFDZp5j6U7z09JXq1g1E55oZKmrjNlWkc50gcfanHgW9S2GufV00EUssjdOqUej1O3XKTXp24C4er+IaiantmgyRN7UtkeRkZx0W29NrL0Kn4xvd0nitlLbaASRxlsRe94MLG7uBPXKUeJLve6aQG5UtOCS5vpdR9ybKrgW+WzFRT3WlZUaBIwMkfk5OBgkY38UhXmwXfyiXyuqjmczf03Hdx26LnrMKTpNq5GzyawzSe4I3afOhjDuY9yD1tLLRydnPs7uCJ2hx0Rro/EP16lbr5wvSWCCjqrcaipYwyPl7BvnnPoc848eaC3O8WB0DjBY5XiY58+IeaTzAx3LjFYL1UQMlgtVVJG+PU1wiOCHZxv7CutVV8R2uyRWuWzOaGSdoyWSEhwBOea5vDo0jXWa2yvd5PSvh9qAj02opVUtUHu7SB+57kK5PHguqsIWNdlJLHAc082viSntFplpDa2TGeXXI7WRgDu22J6pEsjsEgppgs1yuUMr6CjkqGxadZZ83PLKleBScSq4hqKyOWWkscLHxvc6VwJIwemCgL7hWxvLH21ocOYV59Ffre6WGKDQ6ceewkHKDTQXt8z3Fx3KSFpmRWsqGm1RvHLzkn1DXR1LmPGl2eSabiRHRxRdCNkrVDi6qkD/POrmVaqNlaNdsHR7VxjVjPmJiC3DN3jsd68tmGsBhAHccJml43ul7qbXS0UgpY2lzpSBnW5w0uP9XZedVLiW6jzRSwvNLPFI7fVy8FK9I+zt4eSfT0LiKMPpuKHRtxDTUdPEAOQJOcIFwc6gktF4td5lbHHPGwhzttJbu0jvTfUUj3/AAWcW3R7MvrapjGn9BpxlK/EnCEpsdNeKNrtL6KKR49Y3UaWjPLqtEz5h14N4mmsE5gkdNGyb82/IxjrkeKvPd8b8Q3GCJoLHQOfG1vzAfmrzSO5zxxx00nyrY/zZd80r3L4KbC1zJKyofFLJWaWnrpA2S81IrGjjt3h5D2L45ZonsLSHEYx3LkAXcui9O4k4LqmcQXV8dOwRxVZZHGDuARq39yQa6hmoqhwMLgw9cKnFyRaMlx83HNZUgCujNjhZDHYJ2wOuoK42kfHbhXS6Wwl5jDj1cBkgexV2HP1lVZ5vNd2bHBXMhZz5+Vgx2nAPB90/wBuj/5Fs92btVA9WRY/s1iYf9Troenlsf8AyFSTa8TZ6xRH/wBNLV1X+sNtvO8VnK5E45rdpB5JnI7ZC6xqurMeDyWHx6HwNwH+UViut5PEElrfFO2n0aGuDwGZGclD+I+Erba6dxuXwgRF3Vvkhdn3OVLh6lu1fw7dqKiilZD28bnOY87EtwlziLhO+QOppKilneyf0DpJDvaVxZ83qV8U16L8GfFVJSPNpt1KKx0mc1E8enYczgJP+EK5Wi73q8VVih7KjY+JjsDDZHjm5o6ZT3w9wlJwpwRUXaNpfWywmOIP83tZHDZrAdyvHq6PsuF44WMMQD2uka7m45VuOPk5ub0HXFxHEcZ/impmtw+Tali5EflDH/JMCaLdu1oHVdNnJUz0wyz1olCh8GOzaQdkVpYah7Z3MjIEDO0k/RbkDP1hQlRYfjsR53PkqMrSIZMjvTBLZbgexh0NZJVR9pG17gC4dx3QZzQ6J4KzRhblBc/J/wAbJftjtHGVS083UxwPUUxVXmHASvROxxyCeRpnhWr5JJ5ZIdOM7q1C556BU48OGRhXqcv5YGSpGa1Ej3wyM8Cqk/mxYV6QDSXYOCcZx1VOpGGgHqMjuwlaVruCafSee6K8CuzZI2nohtzwWZPirnAzwLS1ud9RH1qn4WPZwkXF52yukj2u5NXOV404GO9TNis441eOVzl0iMkjkFs+XYHUN1XmeeycOq1hHlOOKh4xkfWm2iwTgBKVVtxTAR1aQmqgyH5KezIMMcZxnHNay7c1sxoaxoOPeudRn69PtUzF67kuY/l6JCD2eV/xdTjG+yMXUHQ71FBLOz9gQ78ufvVCyaqZ7teehRaIuLNkLphkNPRF6d0ejGemUrWdQdnflzQ6dwDtJO6MO5ZcxrQ4Z3QuoYCdQA9yUEziUnyCoONhhMFiIfbICNygfE7T8WTkcsborw2wm2U5Dvmqn4zPJmgf5ukc12Bzqz1XKmaC3I5rq/SDgFTMpVL/AD9WPUEpXoOfQzOxy3TbVYMuBy/uSzd8/F1QNO+6apZXLfM59BFv3Y9yLwnQcB2+EAtjv2BD6m/YjcBy4E9QiWwIg+Y3b/8AVRnAJwOasMD5I/Swq9QQJtkGBq5h8PegNsGLhWgfvo+sI3XN3xpKA21x+M60fpNP1JiGimPo+CKROeRknZCYMjkETiPm6eqQa51RGgpPvu9DL+qQm2q2ZulK7jNG/PcU1RI9wm8usFNn6DQmeHTrzhKnB5J4ZpiOYCaogUW9th3fjAPeqk35nA3Vo+iR3KrLhzcckhgesafmsQOvz9EJhqvW5AK8FPEll1sZAt7Gn5r3D60zUrO0GQ0pXshHYSt7pnD60x0s8jW4CJZHkQqQI/T81UJy4jJKu1Ehl9Iat+qqTgluEhsA6tgGrJSrVuIuVE88hOM+1M9U4kvB6hKt0Ja+J4+bKwqtS2PEO7wAiMI1Ed5HNCaWUlrXAc0VpzhzSdsdyVsC2jLMEk7KjVkgPaW7ZRCFznNe7o0IXUvc7V5w3SmLtQ84yAla0vLeOMO2LocJnqfNJB2CUaJxZx5T/pRkK1CS9LaQeSs6P0SqMTxgnOwVkSvIyCpYZlzGnv8Aeh07mBhA6q9q2dtsOQQ2cjGUAKqwNDh1K5cO70rh0ErvtWaouOcdFy4cLvJ5x1bK5MX9N8LPk8Z32XZ2Czb2qvA/IyOSsB2Y8gbJDYF1xw3B2SzWHJIHVMlYMjJz7Uu1LcOymqWycOkCmqc9J3fYmilLS/YpS4ddmWrjPITA+8Jtp26XgjkUSyBRjWhhHctJ3BnIZXVozj6/cubm7DCQ+KE+gxYBOyWbtvC/CYpc6XDG6A3KMdlICU9S2VeDf2rjqHPyvSrSQwZPLHVeZ8GnEUuej3L0igdqdg8iEWbVcqR8o442JKBVzGmnEmnGRsEcq5C3mPnIFWy5YG480fgkMUL3jRR/y7EapSDnHX8EE4h82OlI6TsRiiOcYT/hNHqZnoqx2O3Z6lrSNyGkch+C2kcQ/PRIcv1zTqA7TcoFXghm/RMVe5nbtGnkl64bxuI6KtC2JvCZd+U2f0Xlep0pIYB1C8s4S/7R5/QevUaYkJuRlRFxAbgHqpVQOhhppHSMd2o1Y6s9ayxucZAXGraXDcnIbgKDQyQgybdyoTglXngiTdUqggckwBawc0lQgjPrTtWb4x1SXH871rpr6SsP502i1O6iWQqo4h1xB741ccB8UWsfpPKo/wCnNPQR4S6R3JyoscljJ71gXXg+RULcb/KIJVN/y2WlrX4cOaY3tHZUI/XS9Vf5+k9YWx5PA9I1jKNmk5PecJeqNOvI5JglY00hAznol6oGOaaIhtliwuIumU41GHR5Pck2x/5yTnKAYsBZb2ILFbhCJkYrgM4QebnhbDFWRMnDFXV0ZkfSVU1OXt0F0RwcZylqRH7DszdNb0NN1xv96qY+znutU8NYAPlMdc7bdEo1tdWve5z6yY5znf3I9MARk9Alms6qcVgTaYDKiWSV2XyFx7yjFnzoZ4IHKjlmI0NKpPiC69TtvwiXq02WltcFJSupqeMMwQcu3dnr4pavXGl2qIWU7IaaFgaAQxpPTHMlcntZo5peuDcvyDspRWFO8qFbc6md2XkD2IM7Z/tVyYKk/wBNXqSfJntLsPAHNOVt4gudkpqhluqOw7cjX5udWOSSLUflm79Ewy/m8qVo1kTivceILlPIZXSta/oezGUEdcq4vJEv1LtVg9yH5WRWDdpMN2LNFNsliqAFW8jlrcmS5kSR055YG6WJjqlJPXdNUWcGLvkaFwYurfQ9qYjjPvFnoESt9Sx0lOx+GkEKrFSzVThTQRmSR5w3HUrhVUdRba90FQ3EkfQotlvDo4/Hl9OWqGiv3weyWumAZC+Hs3frHr70E4erYJuF2cPXB4bWUMclO6J484tHonxVD4L79R0vDVXFVztjeCHNDjzKTvhAuvxhfopre4x1DQ8Pew6cj5uSO9eZFJm3V6U2iK6Uqqit8ZukpqMPhl0QQaT8pl25J5AeC9t4CvNrslHR3BtU2K3sGXamg42yvLfyekpbb5LVS6rhVPYXQxYmMO/pPLc49XNBYbVdn1MFABO9k0hiY1p2cQcEYXZesWjJlz0iYnw9FHwlXO78cwXi5WyJtrZI1lVFC3DXDcas+or2mp4E4cvlO2enIljeMtfEQ5p9RC+ZpoquzySWipINNOHMyf3LPM+xX7Px7xXwR2lLw/fHmjm/NNnhDg4csgHOFL+fb0a2x7ejcT8D0VlcWW5rXVJ30Mh1u/Bec8R3iGk4XtHCTG5qaSomq6t2ATqecBoI7gg904w4sdUyQ1F3ndI7zi9pxnxB7kFo2yz1JmleS4nJcd3OPeVWnHNPbn5OSsx4GtQHVbhaOA9vetmkJ3Nq1I8ngq6DG/l0X/IVrK5pu0jgduxiH/AtXEu4MuunfFbET/VK5vbireSdzEwj+rlJHh1W+rs7SeRCke3Na6WHqtm9fBM5nXOV3hIVZpB5LvEcc0DXp/waXAU/D18B1hgqYgTkfRyqvHdwbe6GW7VNRXVMr6p4ibDcWxRU8I9FhiOPeEW+C6wUl34S4gfJORM2rjJjBwAAzvSZ8InC8VM5s1Kx+CS58mdQcemy4f8Ab1aeaO3BvFtNbL1TVlwsVRfJWA6DPXulbFnqByafFL/FJo5Ka7Mo7YbdDFU6WRai76yvSPg74RMfB09wlqjpqI3RuZBgOA6LzG9yuktNa+VrmPfK5zg52cHKrxz8nNz+oLNzOOIIyfoNTPaXA4z0Svdf8/Q/qt+xMto9S6ruOpmpXn0XbDGc9Eepap0EFYwMEjp4DCQCfNblpz48jzQq1Sx01Y18sAla5pDc7lp79+aZheGNppBFSdi2pj0SiNwbg/onTkdfeueZVqIRcS1E09PLPSwS9hHoaHBwBPfnORtsluaRscbiYzjfcbhHbTfH28keQQv3Azrdg6eeD1JQy8XBtw8w0TI3foSE49nL3rGlOsldI7OMJXY7s+NKU59OJzfamqoaNvFKFU4RcYWxxOAcq9E7HqB5DDnoiEDi2TcHPQ96p0PZyyxxSSNjjcRlzh0TXBScOOo36LoXVYA7N2l2ARz6KMyaPIjUX2ztpeJKaKAytr5S6B3k+MgMwMfR3S9xHVRVxo+x1SCCnZG6QMEetw3JDR96J00fCrYZnV5qRUCX5J+k7DRtkDuK1rn8Jtpn+T0U/anUWvmYTpycNyM7kJT482urNcGY/OHgteDJMUDmA+c2V+3tRLiaSkkj/YcDoo8H0j4+CDcGZImHTtnqv4n+nsOYTgHJxnGESpKmjFqqmVIaJH1FO6MiLUS1p+U94W1iorXVumNzuraLS5gaCCe0GfO5csBFKm28Jm3iWjvrhVSs1RtqCRoP6WB9imdwu934crr7cqptKXR1FBohMbNLO16nHTp7ikZ5JLg7bYHfZMlFSWWQPNyryA9gZGGMc0NceecDkPeuFfDwxLSTyUtbOybszoEjSQXA+ruWsx5dWEDiamJ/STZbi17gM7pPuZ08R0x6HKcbLQ1dVKTFF6O/ok6j3J7FqcLdSRz26SR53bUwwgkjAa7mSfBE7xYaGC43OmpzIGwQidj3NPmH5wf3HuHNCY7TV01LKZqhuI3sY4Fzml+fRcMjdEHcNTy2yOsFbHGZQx2jmc6sdTsRz6qWqY8+ueXFwAOPEYQGyjNAzB5c/emriO3xUDXGnrY64DV5zWeOPtSdY3u8hI7nOB9eVWPKdjrSbsaO5HaWmkNulqmveWxyRsLWNBJ1c/sQOzUlTcXEU0ZeWkNLuQGeW5TM+1XajoTNI0NiOHubESfOb1+1JMmhfq7TE2a6hslYYrexhDnU4Oh+N2uSpO8BoBeMlMcNrv8AXw1skLqgNdjt263gzuIyOQ844Q+5cN3GmpJayWaIxsbqJbqOfZjIWNx55xM7NoqQOjUR4ZkPxXTgHk1C+JD/AJKqh3sXbhiU/FsPqVc8EPlLhseRv7FcZR1c8lOIoSe2eY484Ae4cxv60LpZtcQBOCTgb9UapbpDTRW2J1KHtpZnzuD3n5QnAA8MEKOqBNVR1MMsglhczs5exdn5r9OcJTuzM0VQ0Hc5wm6prHS0M1NIxspkqfKXPLiS46eRwla5DTDJrBdsRstiWWcrW5vxbBvvoCPU/wA3wS/ZXabdTkgEFuOfcj8GSQ1pGTtzWyWPI/b7fV1Ip2Q05cahzmRZIAcRzGSqFdbamBk1S+ECKCTspHa2+a7OMc0Qt1yazyGE07ZvI5nS7yF3aF2MbdMYQ6puczqGto3HVNNN2s0pd15+aOQ+9Zp8LdeXa8570t252m71jTsTp+xMNc7tuXXZLlP5vElUzvawhUjynPg3wZPQe9EAWtbqyBjnnohcWcZJACaJrjTxUd7bQ1MLGTPZ2UbYSRz85wOOnd4pJbEAtWAWHG+RkY32/wABKN23o3Y7l6BxFcxX1mqKoM8QiZC17miLLgBk+8lIly0upHgdM9E1G2gT4Gk1cNMDue+Pem6ItPI59aQ+BpT8QiP6Lng+BynOF7mjJW29sjyuO+cuL2OxnUMd+f8AHesufJqwxocX+aN+ZRKtqKSM3mOjNNJTkxthiaMk5xq09dsKZ8LNSG74ycdwQKvY0DcYTXfqihkq4jROwwsy7S0jf2hK9zcCzzd/WmgtlKxPzHU5Po1G/tamqlYw8ifckyySYqK+MnlKwn2hN1NKPmu7uoW2LUUkaBz29apVTWH83KDy69/JGad1JFPN5VI1rH08oGsE+fo80DHXK6/GVC6exwVVRTdlDFqqHdicjWTlmAMkhoIB5JD5JDqfTcemErXvAgaevaMP1puqC10r3RbM1ODAdsDOyT76SKdx6At+1UqWxwpyBBGRyRWnka70W8kGoHh9HHvnKKxEMBOQMpZ8CB6IlzZMAlo57Yx/jCCynU1zg3Zp39+U426ekiNNUubTFgoS6eN7D5zxnb17oRc/i/8AJ+h8lmiNSM9owHzu8+7ol0xNuETAMjkkkPEfHVI4nAIx9Sdq57XNaA4b5zukOvPZ8XUTh9JXonL1CPGgbetW4tRZtpQ+F+WbHor1Ox2jqpSozp80twcnfYIdUx6YxqGM8k5Wy22mWuphV6WtqLc2V2uYebMXYcdzyCBXmK3R2i3y0hhfJIcSASec7I87UDy3WabCfU4Gcqtww4OFW0nftCfqVutwOfPBQ/hvIrKxg+l9ydKfZziY4NwB1V6JsnZiNzeZwqUDWu5DPtTRQQUYNqkmjp3QzOlZMZZcDLXdcbhT05PrWgNAJGT0S5VAJ4uJtpsjqhjOxqmVGkMG5IJyfqKSat4c4tjw4jnhPBbQHcOnFZW56SMKcIC4loCSbC/Tf62F2wc1rgnemBLm4W2gtRaLU5upoJGcZwszPibT5Dt/Urdr7GS6UkFSWdgZmaxq04BPeirKaxi0Qy1EzG1Da7Mj9Y1BnaY06f1d8qWqEyTSS4Z3yl65OGiTfmmu+R0lPdqllNIyRgy4FrgQM8x7O9J1eSWOz1VKlsq8Gka52O+m5em25pMjABnOcLy3hB4bVVTSdw8r1Kga7OWaiSMtwi7awt10bna9Qx52ketAaxmXPaBkAZON9l6FSx2rERqIIwH0bfTfjDu/17JNvT6dlDSMiEfaNjIkMbcbauR79gkNjzviFwMdM0HczsRmh296A31wPkm/7sxHqV+2QNiU/wCJmWgdph08/FdZcF2BMwnC40zC1uNW+cDwR/4mb5ZcoTOddENxo2l9f9ynqmEG54FS7Ls6Tul6vPyL/O5g4Tferf2FPBVtfqLzu3HJJteQYiO4EFVpJLFXhN2OId+rXBeqR7acLyjhY44hb/OXq9MQeW2Qn5C1kShcHkA7YXOpOVrASOfNbtp5Kl7mRY1NjMhBI5DmoHDJ3Rg4J87uwhk53wjstsmkkpBFNHI6q1aAAdsc8oLK0AYft4pmSA1ztDDnYjkk2IjfxKbbvh4JZC2ANY1pDHE8hz3ShCF019JWMp/zTaz/ACiHj9t/zFflIbZ7X460Obk1ZI6N+9LhHcnPJTpnostGThQAl2kBYBabzWUXqel6rGL9J7Ew1GzaMfov+5AKve+vx4LatGpjiHZLtUT0TDNvTh3Q8kvVKc7pZCfjJPLjlmQNgEi2Yj4y9adskwnxSW9iC3X+mg8vpZRev/OY6oPKcJqslUeUfsfoJfemCw7twOaafMMH5j8m7xCVqok80z1QcI8gJaqgEtWWCZUbs28TQEDlRy0bMZjxT29MMpA0ecEEuJA5I4ASzJQS4MOM42U6gCmKoP2er0yoynz1WrdH7Y75Zu/QJlcdUO6V7X+eb7E06T2GcKcl0DrHuKF5KK1Y3whmnwRDRmucRFGD0BylyX00bqHmWNp5g5QSX01tTS4sXYeh7VyYuvzPatKZeDrja7Ze6eouERc1ge4YPzzyKD8U3Bt54iq7jAzTDqABxshcrDI7Q0bN+cnPgqxU96tN4ieQKhgBiaehS/We0uqkTaMgo0dznpIXxAag/kmRnD1XLwW7iJ1bGA6cB0ZPnkY2d7EsmhqRFNKYzohcGOOORPIL0hnDYg4Q7bV27nANFPC4Fp1N1A6s9OqS+R5hXj2fErHwb3GaoJo45zET+5swHSuPNxdzKY+KLbV8PXimutTQx1TmNdIImyAH0slpDTkZ968S7C62qp8oa2WnkZ6MkZwW+rC90+C22229cNVs1wnMszQC4zuL3SOPUFc/LWK/KF+O2z1kHdeuHuOaGgslwoZrXeo2SPdVyThscxccuyD4cke4w+DS1XDhO0X7hmpc6lqaZrh2+GljR6RJ9fQboVcYqOzcUGmllYJCxzoS0DzH/N6dVi7sbVUdJ2pgmOgsYKgO7OMn52gHHsUe0+MV6xO68ploZ5TqIMkETTGybG0jR1HeukTAwZYPeML2axccR3yZnDnE8VJWTOeaY0jqdkbYByBjI5pM+EXh+2cOcVMo7Q6Z0UkAmd2nzXHYt9S64vM/Z53Jx/8ACef1luwrlqPeujFVzrUeDwZd8dayL7CtZxprN/3iM/8AAsxOA4Nuzc7isiP1FbVYArB408X/ACKTqt9XMFbNdnVhaLMadzOzNua7sIVddGlDXqfwdcKcW3/hG81Vhu9HQ0zaprZI5w5vaEM3ORnvC4cV8I8U2q3dpcOKLSaf+Me4faFX4cvd0s/AEraGofG2aukDtPXDGpW4umvlzibVVzqp0I5Gbk05x6ua4rZ3epT6mjgLjKpion2GjgM8jyWxys2B96UeKX0knxtHSDTHE9jHkbgyj0tPfkp9+C3hKop7U7iauLPIKeN0rySAGjvyvN6kwy8FVUgGlwla4dSAX7Z9itxx8nNzTsFy6H/L0HiGfYma0Pd3jdLF12vlM7ppb9iP2fI05K6bw5KnWnaNcRHL+5M9C6jgt0PlEDZXsqsvbnd7Mckp0rnYjODhFA+Ts2s2wBjH3rmmFIky1lVa209zZTGEx/JRxs7Dcu/dHjbbl9aGXuelkqqdtOY8x07WVHYjDNfU96Htc9zSCBn1dFwkfgOYBjv2QYNrwGkBvRIV4fp4lthHPIH1p3rZMv3KRb0QOI7YTyD2/wDMr0TsfqIkBzcjA5Z3R63MbLcKWKSRzGyTNjcRjbKAQebqRamkcMvZuQ4OaeuQozBqml9roY7NW1xqpZKmkk7J8QcQQQ/Tp5b5G+yrV1qoDU3ePtjEaKM6IpJNbnvHM5x0QiSaTdmp3nEOcc+l1z68qpIc6g6R0hOd3Hn6zzSH0CvODR7IbwW4aqhvUTORK7b0ZQngzaqqh1EpJ9yr+J75egv8/oNsjnzRaktIrTbBLVGnFwMztoxkaDjSzPMkoXgYB710NRO3yfMrv2MXGLHzMnJx3KZ16tsraelljiqHyVYrnUerzWxOA5uDvDqgF6oW2y71Nu7XtfJzjWBscLtNJJJGyFz3dixxc1hdqALvSPtQ2eWSWRz5XF73nLnOWgkXVum/0jumrHtTPb+0bI3spHxFhyC043xz580s30htyo3/AMcmKg1EA6909iQeLdablc5aeMSZbLF2zO0lJyzVpAPjnZYlslSaOB0BglfUTGnZTgeeyRp84OOMbHqNlztt2qqSWnfHMGSU0YjicOnnasketavrqpsVO3t9qbV2XQjUcuJPUnvU8U0r3immo6memIaHscWO0Hl3pX4f8+lkb1EzshMt5qZaqvlnlOp0ri53RKdhe4OqGt6TOyq1jwlJ6tFTUQh0cVQ+IPcCSzw5JwoxeJqeGGGsm0TslLMybODeZSTSEBwLUx0lznp30z2BvyDn539Nrju3wU5PC7JR1cNGZW1IjayoMYjZMWuZINs7HbKC3KGoo62pp5pnMdG8xPGskAjbA70SqLjM+nDRgyiqdUOfpHnuPehdxrnVdVPUv2kmkMjsDABJ6LDaTb+C+3VIwM6HLpwk3XbISPorS9kCgqM9WOx7lODJP8lREnkN1f8Aym9atV0sdNn/ACI+TLdLtTx53LB8Dspa7pRW3la4anJODUHO4fnPrCCUjms5ZKaqGttcFypBPDC6I0TGTENJxK055Ede9QUhRdxAckU1tp49QyMnO2MA+tJV/qRPRiMwtj0nYs5u9adRcIQy2F+Xspy50g0jPnH0d8ZwEg3ggRFvUnb3rYhllCzkOtdOBpOC4HbxTdaZrWynLqyGSSftNRLWNwAPakrhyTNuAcd2vcD70zUzcY+tbPgtTE2e3YEVNAXB0rnBxGg4cNm7Z5O3VmsvtM2NsQtUeY+zz6GlxaMbjHLdWaa227tbi173RdhEJWBx6FmenM56IVV01LJcqSIxFmuifK/5TkSwkfYEuKFu63B1wDHvjDHN28xjWj6kilxbxVLp/eh9qcKkYbgd2Umu24pee+LZPVKz0K2WplVTtmdVRNc7UQ10jW+rme9Eaajtr66mpH17hSu0vlcQMtPUZGw0+tLdtaJqmGKTDGSPDdhnGU1UtrgfbRV9s6R7Z2wvp2AB5y7SGjxP/wCpLHhdvFHwfR0Z03GaumMfniGUgufq7iAAMLzniFlF5TIKJ2qA8g55cfrAT7X2eBsV5kgFWIqB4jY4tBaXZ5PIXnly0uBLRsByIT0LZpwR51om6YmePrTpGxzWY5pK4Hla2mrIj0qHbJ7hw4A9Ctv7FTB2XDgo2nygiUR68SOfvt52cD0s9yG1XxP8bPliLhBqZpa3UA0fOzk59ykELZqymgLSO1kaxztXQ7ZXd1sgbbZqoSSSTwTiF8ezc5dgN926mpoPXycPmRhjp3kNGC7s98erVhK1w2LgeSdbhbaYR3Z8TJ9NIRpOvkTzz34SfczsTj/GE1SWL9nLvjG5N66Y3J9s9CyrBfLUCnYMecS37OaQbQ4Nv1wYT6UUePHBTjT6dhknKa8Fqa6+goqWmp5IrnFM8sJePS7J+OW3f3reqouGYomll0nkILSQQSDy2yB4lVIqFslDVzds5roIhIG8g4F2DlXq2x0dJUtY2qnqqbyKSrbJG5mGtYcNdy+cpraXrhBw21wdSzVRcRkMeTnVn1LzXiEAUc+OgB+teiXe3tp6KimEczXVIeXh7Ttg7brz++MLqOp2+YfqVKJWGrNLqo4d+77E7WulsuhktZWlrnD0IHYx53iO5IXD7tVtgd6kzwt1OOwBPIYCywqbpqWyhrHU1eHMwGyYB1Enu6e9C5H2eGkiFRE+Wp88vfjGRq5e5E7ZYn1U8cEcwJkgjqGjAOdW3XHJD6q2U7p7e/tKjNTI9snyY3wcFw8FMxSuz6IuYKRssZbn0wD1Xn99IjvtDIOYfv70/XKJzWl2RmM6fWkDifzK6ledsO+9dFCWeh02c4zthPtDwi5zMVN5pqcu0aQMHVlme/ovPqJxIyeWAjHnAZc4kDkS7cepRk0C11sL7e9jjWU8kTgTrcWDJz6Pmk4XKrs1lpm6pbqAGt0nTpdh+M423KsN4crZX3CKMQk0eC/TISXDsu02GNhjry6c1QmtdNLU08EVbG6Wop3Tx6Yy3fGzVivgs3uGlhqwKGbyhmjng5ygVlcWXisa3vH2IlWuOoEYaRuhlkIN8qwPnNDgqOeXptksVZWwQzveyGN/MvBb9RVplja68+R1tbSxxslAMweMbsyHDpjKX6XOQMAsG4Dsn70x0lqbP5IO0bG2dr3NdpySGu06fWp4rEqldZrLBOTJemygxu81vpZxsf8AHck67U9DFHKaeqMkhJ23P2gJmraERtJlPpVbonhrNtuZaeZ9iUr7TuprlUQF2HMdjbCapbF22EN4nkA5uh+9PdISXsI5FIVF5vFQ8YTj2J8oiPM8fqTXJU3/ABNReSsmfcw4OYJHRsezJHXG+xz05rhNRWxlcYW1mKTtMNeHB5Lcc9th6iFXgpPLKt0DHshd2T3kac6tLc+/uVqKyE0tvqmVGGVzmsBhZrMZLc7jbkOfcpKBtbQWiNoEdyjc55w7UTz93JI9bHhpB87HNOFRb8WyavLmug8pNOxwbnP6SVriA2InqcqlC2BOFwRcKsD6eF7LaLbTvyZrpFG4AkDWOnJePcLgG6VoHPtcheoWtjZrhTNl9CSRg27jzRf22DFSUttmicK+raDlrm4yfO3833FArlDY2+Y2oLyG+ZsdvN6+3KZI7bAbQ+eSqLiyXs8aRnnpx6/Hkle80tP+z3QOfimxkOAHP0uSQ7znihlNH5L5K7tdMzc5CKW6OSoqYYYnAdo7SC7YBA76781o835ZnP1oxTnZgbth2cjoqZ4Sei0HDpdEGPucYnLc9nhuc+9aVcFXFcNAqX+fvK7WMv5+KDWyjfU0c9UGsAiDdfnHOHctvBF6mz1EMtG2pdDD5U0tjc5ztuW3h6Q5KOKAF2oql8LYnVzcN3Hnju9aRK4/JyHuymu629zYKmYujfHDII3EDO/elCvcBDN7VakEsWOF9+IY/wCd9i9ShcW6V5bwuQOIISfFeqwNBBJ6ck/IWq7AJHzMYxpc6Q4aBvlXxQXenmMsdFM0vY5gDox5wcN8b7+xVKQy09ZHUU8gY6N3mgjON0QrLzdKyMSYjkYXiIOELQATyaNtlBQH8vrRUwSsLtdMNI0NAAGrkUHna75zTjB5olIL1TTSOY39jNOJ2ljfk+vfv7FVq6qqdG+J+kavS83GVrSncyDHMR3JQgIxlN1xBEUw7xslCAEMXTX0hYxT72i1AfpqhFvK89QAr0v+arX/AD1Qh2leTyICE1qP013iZl2SOq4QgukwN1eibh2k80oWagA+S46B/wByXqk/5dd7ExSj9rHppf8Ad+CXKn/PrvYtoaB2UNFHHnuKXKlMU/5hgS7UgjmmiTS3sw1XNoAzhOb26YeaTLHKG3TLhhPT3MdBlu6W4gq14ImcTyyUFmR24k63bIFKmqJVXFMFgIS69MNh5ZTfiZgqSOxStVHKZK3IiICWalLUSGyozZ5Dobsgsowi9oHmRnont6Emxv5lBrmSHYDtkUYXdig1w1F+TyU4AHOqEvpq/OqEvpqkeAN2wjtYz6k15/YyU7X+cj9SaRkU+EksCKvd2ULwUSq8obgohq4HfJMB8UMmwJMK9qHZtOVQnHypdkYB33RHgzhGuuPNx4rixd+mUxVy2ugY2sdNjIp3mPP087Kvbr3W26slngeWmX0g3ZcOzMrmxAHXI4RgDxTxX/B+bbXRx1lY1oZGDMTybn5ueR9YSWtFfbq44mfRONz1WyopBGNVTM2Qu1HbCOcP1b7ZWRQTPPks2Mv1nDdsHAQK8UbaermdDEYoWTPYHc9x0VigzW0nkwd8ozllF42qlLTFsl7JeuEYKvhepudtlc98YyWNGV5Tw/xRW8OGqgic5pIw0dy9E+DLjBtBPNYr1L5ko0RvJ5HHIpA43oIKTiyopoSwgH5jgfsXPx7M9ZX5Pr2gKuF4r7lXCtqHvdM0+kD1HIq9VcRXCrp+zyS/bzWnJCv8EcMR8R1k0lS6TyekbmUR7Oe0jAA7ivUODvg84S7WnuddW1s9VRyOiqYI3tY2NzeQ7z9/TKa1qV8SSK3mNh4s9srXxSa3x1DH6w7OHg5zz5r0jg51nvnCXEFDe3MnuxYJI6mpJ1t0DYD1lNHFXDFr4gvlVFSPkbcQ3UyMua3W3uaR19a8euVqmoLjJTVBkhqIMg4OHAHvPX2IraLpWrPH7cZNOMsOVrGcnC1aA1uGlZjG2XblWci8xv8A1Ru56eVRfYVtWgiriz86mhI/qqN/7G3Yf+KhP1Fb1/7apx3UkGf6qm67R8YV+S2YuedslRjk+OXFgLZu/JcgV0jWNesfBpPRO4ar6SvgbMYqprogeTdTQN/crnH1/inpLhSwXOltkNE5rIIjQduax2MueXjlvyCG/BxYJrlwxfq4OLIaeeFj35wD5uSPH2Jb4rqOIbGZaaiuZbTynUWBrXZPr3wuGY+b1OPzQd4D43EV2oKDiW/uls0D+1fbo6DQ2ocOTXZ5t8Ep8afE8lTf38PSF9sbVNDXuGAC45IxzwOiJ8CWqrvIqqi7dtWUsf5xuvSTnlggbFLFwqI5OHrq9sEMBlqGuEMIOiNo5Buea6KT8nNz+C3e/NutN+oxMFsOMYS/fdrpTE/Qaj1rkzyC6L+nJU6Ub3FrAEXaGsOCUBoH+jui+vW7OcDChh4XGHzdeRlU5Gh73E7LsXgRaQd1xfIwZy1ZDQGu0BxPQJC4hfpuNHL9Fw39qeq4tOcDmkPiUFstM47DP3q3GWz0OieJw8k4BRiEFrPM2S/bHEMGevJHoXHRhTt4bVce0as+C5TsYM4xt4Lo57TyPNc5vNAPMdVM2ly6kGlcOqCcKP0XGtaOevKMXUh0ThnCBcLu/wAuVg6ZCr+FejxucWNyuw35rjCMxghdBkc1PDa5S4GPR3Q2QIhOCM7DwVCQ/egaSeIG4no3Hn2yO29x83wQTiIjtaQ9O2H2I7bxnkqT6KYqQtcM43XaoyGbLSkDRpzsrE4a5n0FI2lW6Pc2TPRKljdiorADuJSSmq8eljqlGyEeXVzepkV6x4JJ2o3FGoGscMoJRbDJRqnODg8lGTLGD87v+5Dpm8/BEiQBnOQh8+5cAhulm+NHkUrepY77EP4NkcKRkZ5HkiF1z2MnXDHfYhHBbswx5PondX/yV6NRGTq5FC57WNyBq5//AKh9E3WCTtj8UVk7MgEHl4KGGUXPJe5rn+a07pXvLn4Jxy5JrfG3XIdPpct0q3mRzhpc0Z9a2GWkG4efpp5QeQmdn3ptpJi7ok+ygiSojHLtifYm+hjccbc1ssqKMqHNySS7c4OTy5bqprc2UyzOLzjGM+CugEuAAbgrhUtILgGt/wABIpoHVPcNOW+HsShU+ZxOM/vac61ow09El1v/AGmYe9ieqcmqne6ORmj5pDs+IRmJ8oAc2Ugh/aZGztXf60Fh5Z6o5CGCPcJZEOVRJL2Lw6WQhwy4ayA495HVK1eSWOATTUsd2ThjmlWpa9ocXBNUWUeEXllZXtHoiYZ9q9BppDoaEgcHBpvV1id0e1wT/TDn4cltxVdDnNkbK12HNOoeBVUveXuy5znOcHOy44O/P1hdtbR81aaW4z1U1NU6qUthLMEk5Ocnrz9ftS7XzOc3GExVDgOmUvVrMtJ6Jqkkv21xHE0oPN1OT7inWiIwDzwkqgH/AFqb+lTvH1pzovNIA3BT3ZUaZNI3VE1ztMg0u9WcrjNLKC0mSR5DOzJd9HOcY7vBW2Rt7Br+q4TMyCdRUjAtdUuI0EvLGgaQ450+rdKN4kPkc23Njk2V7Q3n1CVLu3NPIBy0H7FWpbLPDcg+K4AT0TfA4ZB64SRw07Ntgx0CeIGgjPRZZsGSkuc0cLdR+UY0xRuGxaMbfWhlTWVWGtEh8zZh1nzW5yQF3jgPZ+zKq1DDjOEmGLVykc5jh1Ls/WkTisjNO7xKe69ju5IvFbcU0LsciVbjJY9Urh5Iwt3JaMe5FYZBKwahjIQKzuMtDC48tA+xHoWhrB4JJ9ionNcq19TPUCUMdUwthl7MadTQMY92yoyXK4OkMz61+tzOyLwAPM7h3exYLj5qqyA9ljBzukOAXEnOG80Lsx0X53jEPtRWrGp5J6ITa9uKAw8jGQPYqQQ8QykHACLivqWMpw2TBpSXReBO5+tCYIgX81ea3OM9eanhoV6iol0AGR7tJLmavmE8yEsXFzpJ3Svdqc52SSmaqYACTsEtV2BzTVLYuRnTxTAR86J4TvRSg4wc4SM0hvE1CXbAtcE8W5nLAxlPaGQPw1MkL+0j2eNTM94Iwtm1tRCwNjmexsD3Oja04HnDDveuTYXH3rk/rnqpYfVKSWSOMxB3yRcHaMnmBscIDc3nQjcgJ5oFc9mOJTVZIPwzIfjisx9Jep0L9DWyN9MYI8CF5TwwM3yqHeQvVKPALR06rbe2VFHTyyQu+ULQ5+ojxQe6P0QF4eS08z9P1ou9oa3A5bper3OdC1juQSYppDvWT2fjKw/WjVMQgt6IDogefaNRil7+/wDBP+JG+2TOit8sQO0zWtd3jB6IjJdaow0rotANJkRAjOPHfrsEIod6IEcwushdHJgeip4oDVtbNFSSUsbh2b35kJG7kmXE4p5T0wUz3A51Y70qXI5o5v1SVWhbl/hUA36DP+Nl6rRuy1gPtXlXCv8An6Bepw7BpbyATcpaiTHtHJw5robi+mpH0zGjUahk7XgejpB6e1V2gjnnn3LEzHte0yxubqbqGeo71A+s3W8sqW1LvIhG6fQGkOPmNYMae4570NqJhPJrLRpwNvYr1FHTSXWljr3Ypy4te7Gw22+tCKyKSGWSn1glhLS4citbsly4+cZANxulCL0cJwqh6epJ8X3rqr6RsPy/5qtf89UIyNZHgFdnOLVbP56oRA9s4dwWJr1L+eyr7B52VXhZpaDjchWWbc0rNWZQNFN+o9LFR/nyQJnkILKbwa77UsVOBfn5IGTjcgLa+DwPvY407XEHCXKsgHB2PPcYTjb5rT8W1guIbqdDmAhxOp/dtnHtSxeXwOrf2NF2bOzYMg43A3RWdVtCja/NuXrT2Hk0mdOAEh20j4yavUbbw5erjZm1VHb5Z4ScMe0jA87T377/AOMI5C1jSbW0daYY6p1HP2E50xSCNxbIe4HG6XJjvjqF6zX37jC2RWvhJ9pj7W1VolgYYwXOJ5Mcc4HvXnN5oLk25TyVNvdTmRxfpA2G/LZFJbNQGRMlhA0JbkCYrESG4Ocqk+ksHK1zDHscpXqhhzm9W8070NLa6yu7K4V7aaPQ7cnHnY2HvSzeaOgp6akmo6xs75BmUE+i5TiTTWS5Mi9o/Ms8EHlOQSOiJ2l+Imgqs+iSbIyHRYCEXDAO/fhE4JWiEOLSATgFdHWqnq7RPVS3OKKWOYMEJO5a7qpaaK6SKgb4VGQ+ei90pRR1s1OHiQN5PBQeQeeqx5ZMDFtcGvjJOE37dikuhz8mm2KTVCN+fLKS/gBtY093IZKG4JCLzNjlnDZ3iJjnaST0b3qnLSU7JXNbOCAdkabqpZzE0BaVHmyTQ6WPOrGwWSQ2Nhyut5p6mjvElPVwOpZQGkt5bOALT7QQgfgWzddvmLjEu3zExGBO6FzC1uC1+rPXmnK11lNxHdqZlRNU1dwqJQxsLiBGB+k8nkkxscUme1k04Xe2mqY9slCHFwIy1uxIU71iY2XVx2mvox8Y2aqswZRPqoauIlzzLE8vBkzg9O9JtPPJSzCeA6Xc8L2Ntkiq7LBcm0NTR2qkax1XJWjDpNZ0u09wHNJfGvBf5N1/bUVaK63vAMc7Rg4PL1JOK8TGSry0ndh0Fw4ampIJpe27ZtM50gbHgOmHoDP3oLaqGpvt5pqKAyS1tTJobJqzkoLG7EmnVtleh8JCKGOGoqrVLWPdIHhzZCzGOXLcexNbOKNgUmb+Hp/wVWF0nBUtfpDH1Fe/tCPnBuwHqHNJl0qy/j3iJ1iuPZ1bJi2CI5DKkN9LPTV3KmePLxwvRXey2+jZQU1XO6andqLvJQebW96VuE6tkXG9nnqgTFLMBISdRfnmTnkVCvH2mbL2t1yFyo4n4isN8pZa2nMdRTnW1r/nEdc+Kq3LiKq4jkNZWsDZWxMhaQMEtaOZ7yV9B8WfB7S8QcMSTNaDLC0hkjMF8ZHQd6+b56byaodBjzmEgjxTcVq2jx7c3PExPlqDhbMyueQV0YruRfaR+SN4b1FRCT7is1zs1cZHIUkA/wCFas34WvY/joPsK51hcZWHoaaDHuSOu31hpzbhbABaDZdE2uVuN+S6xlcTtyXWNYMem8D3Pi6HhK5Wnhnh6W4xzVMU1TIxurGGbRjuaep5ofxF+U9yrGw3XhKelc3m2Kmdtv3hEPg741qeGuG75RQU7X+UzxPdI4Hlo5bFD+MfhLvVyon0lA99K2T03xuOcetcNvu9Xj8VM3BF2paOwXKkiljjmcBiJ4wTp9a8u4utjbO6poWzCoj0xztIO7WuGcEd6O/BxZX1lU+7V1M+ogpw53nuPn/4wlm4zT3O0Vt3r3l9VVSh7nF2cDOA0DuVuKMlzc5dv/8AnGld0LGo7aG+ignEDcVVC48jE0hHbOR5q67fVyQaqKPx5om3UBkjYqhSEANJOyvdodBGPUoHhYdC76SrytJ6qwwlwzk8lykStAawJI4pBxTnuzlPdZjdI3FO8cLhyyrcfstjhb34hhJ5mNh+pH6ZzjjJSvZn9pQ0khOzoo/qCZ6fbOfHCS8eW1X+zzpOfFcKhxDMdVbaRpAz0wqlTyyp40tXLPZvPel/h1xZf6kD52MJguW8DvUUu2QhvEMo/Qyqx6xj06lkJhGByXckc1TpziHZWcHRyU2uM5LueyGyE7ohM7KGyEk4RDNJnETiHUpPSYZ9yP22Xw5pc4jJPZY/fgj9vBw09FT8BmpXEloG+O9Wat+pji3lhVaAZm3xjPerVa3zXBvIKWNKV0c50+4SpaXabtWjqJMpuuQGrV1SZbXYvlcDzJGF0V9Ek+UJcWYIR2FjiAcbJfofRBzsEfppBow4klc8mh3dGQzBz7lQmcGuJOR7ERkZEQCHy7+KH1TQBnL/AHoaWbqR2MniwgIDwY/ERGeRIKO3Vg7F2/Qpd4OcMTNzuHbroj6l16XQ1ZAc08yi7j8j+c85L9Kzzs52KPhjCzfkOigaHF7iTgO5ZSnc2F0x87kms05MjgDvv1S5coNDS4bkogSBWnIqqgAfPTXQTnzdkq2ou8vqWafODgcesJlogW4ytllR1jxvvtjIC4VD2F4IDcHxWRl3hssStBxg5x3hIcGujy1waOQSXXHTxFTuOwLU6XEZfkpJuQJv1N6k9SWN1OQWM9mUUgeQ4N5hBqIlzWgovCRgHqVlmw7zOcWeklmvyWuBdjJTPK3zOSWa9p7u9bUWBeFpOy4qrWE41gFeiUzhjOV5hZXuZxhOB85px716JSYLNgeaa7Krpe/GQdlv2gHzlnsQ04ByFzc3AyQFI6nUuyglYcxOCNThB6uOMMdnKaClmF+jiimdnZ0T2+1O1GRtvySNJ5vENtd0Lntz7E5UbynsyvowMmxGWk+pQHMfneK4MDnDUBtjms5dpI6hTw4HcnuyB4Jfr3h0L8j5pH1JhuTDrzjYpbrR8kR13VKks48L5Ntix0/FPlO9obgnc968/wCFnEW5gP0iE903nNadiPFbePLKmSGo+Ty4YyEOrqnDSGDOOa6+c+JoxnCH1GppIAO+VNQFq5S44ISTxWM0TCOj05VWwyeaTuJvOoBjo7JVuP2Sxs4acH2WlJO5YExtewMwW80ncLzE2alaDuG4TdFnbbOFO3iRVkyYzkepD6lzhJgOfj1ohIwgZIVaWMFuTzUzg1UANWUDoDp4kicdstcAjta3AcSUuxjTf6VwO2SFWCPQ6R2XgnkeSItcw8moRSg6Y3Z2ROI45+KRrjW47JzepSncHeKaalrjzBSrcAQSCFtRYuVXm3u3OHeW+1P9uLTpwV57cXabpbn/ADRMN/Yna2SHbwVLetLBpfjsdXaAPzyVGR2fYt9OX6iTpPvWjxzUdMovcAcZQW7SAxODd0Ulzryg1w0hh2zlPAkG4adpv9SPUvUaV483fqvKbGSziGcDqBhenUpOIz0RZlTDJpMPPfCW7n5rSO5HaoBnnAdM4S5dXnzkpyJenEzR5+m0fWj1KQQ1o55S7fXYmjweczftR6lJwCOY/BPPiCQa6J37D2VmQtkdqccbZwqdv8ylwdytp3HVjGDjvUjhNyY1ur1A+1Jd0IFHPg/NKa7pKQ1zOqTLq5wo589yvUlgbhk4vsBHResUbg6Jp+lyXlHC+De4SV6nSvY2Ux6djyRysqJl2BkjbIatKmoe/R2hz2Y0jVv5ueSy7dmB9JVZiXEjvUDMVMb4WyiQanB24PUd6GykuBBOSXZJ7+9Gp2RzNt9RO9xhkf2cjh6QIQKoJbnw5pgBXIadWnxSdEnC4HZ5PJJ0XLK6a+krDc5/yVbvAvBXKhYJKmQHphbSHVa6EDfD35WbZvVzeoLCCZADcDrsFs0EkjuWxcBnI5ej4LmxpwTnclKxYfsyAeD/ALUPt1dbKHiGo+MaB9XFJ5rg1+nT4tV+Uj9j+LX/AGpYqMm9y43yUVPV6VeOJLJcKGsFBZeyNd2TpRIWHsnj0tG2wckG41UcgMYhAAGDsnyPiG0Q8NGjntRnq/JY4hJpaAXhxy49eWEg3ishq5p3Mp+yLjthFIVsF0JAuLSOQXsXDfE/FkrbZYLVfJ4Hyv8AJomuI0tGc4xg+9eQW9oNftunagfNTvFRTyOhla7W2RvpNPeE940tTVc4+PTcLTdJrzG6Wpi7WnmfghuhucO83cgdV51dbrfTDFJWzmVsudLwOeDurdxudxcIojXz9nHqYxuo4ja70gB4pcqppnhjJJnviiB7Nn0cpK1PNg+RPHAVDZ6url+O7h5NSMZyB857jyx3Y6pHemGxegBnJHe0H1qlo8JxL0q+2bhKGidJT3uOpc2kdlkUxJ7dh25j0SPakV9FYDTNe6sJnBcMYwD68pyazhA2xouMjoqk0Uhc6PUflmvOnr1bhJdzZYXGZ0HajMQDA4cndVGIU0rVsbWkhh2Vy2eg1D5h45V+2eg0dVb8Ql61w7wCy4Wemrqi+09IJ265WFzC5rdXMDPd0S9d+FWUN+NFLcaR0HaBvbseDlg+cqNKI+xY92Mt2AA2RW+cM26kdUNF3YQyo7B/ouJGOYwVHFazH4Srlb6enLtFYybUMl2UvyemjVxgig/NTGXzschyQSX0sq9UpFaD9zT7w7aYbvWOgqKyOkgjYZHylwzgdy8/oHZ7PCb6PdvJvogE45nqUlwK3rhihomZlu8Uzeze4OY4HzhyB9aTxS0ZAL6uMOPPYpgfbaOqo+0lqhDJ2zo9GRp5bFCfILf/AA9v1JcW0Cc7MIx0R3jOOaDi6oglrvjCRrIAZyds9m3HuQE7RYPNZq2zMrHdux7XyBriHnfGNvsCriSrErGg+T6te6rxrrvr5+agqvM0EAnPimbgyRvxiXvOlrBnCWptmbrNJVy0jw6J2M81lo2PC/HbrPl9S0Nzor/wdc6SZ5dH5PKPOIIwGZzj1pApqOK4/BFQ3KYa5IzJSzBx6RnY7+BQHhe+tt/BPEMtcZvl4xDTuEbtLnnbSDjCE2zie42/he52ivppJKO5Fz6d+DiOYY1EeC468Vo12zyQWamjpoWkh2HiTfu0r0j4Ob7R081PRVTNTRr3ce/kvLpO0nc9oDnHdxwCdlpTzz004kje4Ob3FdFuObVyUK36zsPoj4QeFbULNDdwGMic8RP0kO3PcvFr9aanh691Fqke1k9DMBlrjgEHPcisPwgcUVVrt9mMjJYoZmvAewHXvtzRSv4U4s4ivM90MFNW1FefKiY6huASd27nmO5SrWeP2fk+fmHo/BHwkW+pjhmqKwMqJ2ZmppHYBk6uHTBXkfGklFNxxdpLbgU3beYW8v8AGUv11orrfVBk9PJSyM20EYI9q0aBG0tLiS45c7qnpxxE7CXJyTMdZdAV2ZtzVfIOfBdWknkq45hOLH5MXzxmg+9c6sHVT/7NCfqWYXf9Wb0P42A/apVHXJThu+mkhz7lL9ddvpDjzXTmtWsd3fWt2sP0wncjJORlbMKmoBmOqy147lhnrPwc0lvqeCr2ySASVHllPG0ydxacrfjy1W5lIyCh4ZqpqSme6nkucUrQJJBzboJGG+KofBvBXy8M36shaTFDLA4kHrg4Qfiu81lNSmmrbDHWESF0c0peC0HcgtBwVxW+71eONod+BbxPUWccL2GwVFHNWl0Ir6mdjYqdjvSfgHLnacgBeV8Y8P3HhuSus1axmqie2Nrozr7Rp3a73KxwfaGcSXyCqq4KaiiMrWl0cZaxufAeCG35z30dzkqHPfM+o1Eudq3Bw0A55AK1Ps5eePBd4jDg+2k/vA/5kXtBxpyhHErsm2jO7YN/6xRO0uBDSDsuq31chwpxljRncK/Hqd0Ko0pGMolHJjk4KB4WYwdIHnb8lrO3HPbkuscrR3eauVS7UMu5JWgFYfS8SkvicfsWE9x3TpWJP4lwaNmOjt1bj9ksN2A/5FoXdOzATLTyHGXJX4fmBsNFjo0g/wBZM0DstwAlv7bUTe/ABDTvhcJXEs3XUSAtGRyWkrcsAHVTMXqs5ieHczq+3ZLNrJHErwOZiTPWjSXA7ZylW2u08U5dt8mR7VSCzL0+ke4xYyruoiPOULo3+YiJJMHsUzK0mNvFUJsB+Vcmdo043VKo2OEAicQk5jH8aExW+UFjQEucRkhrCekgJRm25OndVzwXTXQaNQ2OytVEjSSCDkobSvc2RWqgOLdWvdSMX7l2bjgHJSVQuxxBVNPNOFbkvzgJNpduJKjPVXp6JJ7oJB2PNHGHCX6J3yPJH4AQcHdSk1VoSZjJJ9SpVUzizYdyJFrHRYxgoVUDzMbZ9aRoBcjqhd6ilbhF4bWVLScbpjuTsROB7ilPhxxbX1GF0R6I9So5NWnG+yMxP8x2Slu3yABpJR/QOzGkHfJUJPDeN+l7jpJKBXeQasNGyMuc8PdqOcpbuDy9+UQyQO1yOF4qsuxkMPsTbS470l25ubxUgH9yH2popHO239XgmlkeDD6JwOa4yTRhm7t1YY1zoNZAyVRq8D5gSGCbnLvgHvSfcXf5doz0IKZq5pLskpTupc27UZ6A4VKwWTdSOaACDsEZp5G+bnGyXKAvdSjbclGqcNdzyEtmx5FZnER5JCV66TPId6YJXOdFjqlys2znxRVtitbHaOMgc82uC9LpJQG4AXltOSziqBw6khejW5zgATuE92VHgSRlcpSNJGQsAvfHkBcZozvuN1E6vMQQCORQ2uLdLgiMoOg/UgVe44cdWyfClmqcBerYc7dsfrCdKTB3SHcHltXQyDm2ZO9I4tPZnYd6pZlZMtMGuiwOf1KYb5243VWBzi3AOF0wAcbqRwy6uxpwEqXEhsP6SZ7mc4ylG5ucW4wnqSytww4iic3qJCF6BRvJgHmheecMu8ydnzhMdk7Ucrg3B5LeRlTPTygM5ZVKscSSWkYCkMwazcrjVTNfqcG48FLDAlWCfYk3iIE2957uacqrJ1eKUeIBm2zYV+NlhLg92q1x56Ej2p7gJPIhIHB5zZmnq2Q5TtSlx5FLePIqvTtDWb7bKhKPMV1zi9mHKjOQDjScKJwev2Y5KrXObd6Qnb5U+7CaLgQWuCVn7XSlJ5B+FWqb0OjPaQs6ImTjkgtESGtAOwRRjjjJ3UzQzUkDOSUo3J4L3DJ3TPWP9LxShcS7tk1RYt3R/wCyqRx5CVqeLbq7uqQ7tkPp89JGlPdumxzVb+iwZm7sGN1pJgc1pTyBzPMOFmRxdzGFzmU5mBvPZALoGiPIR2sfqOOSA3PJhwngSXrMf+srx4BepUoBbGBz715Tajp4mJHVgXqdHUeht0TXLHgZndrh845dpwl+4jMDieaLySNLEv3GYmF2CkMRr5vPC3r2zPtTHSjfB5pYuri6qgc7l2zPtTRTP88HHPkqW9Fg00BZ2WHNUqWNdLnONlXppXBmAFJ5TrUVAK6giTGN0nXsgUkwHUJvu1S8u1DCS708GkkIOwC6Ke07SGcMkC7wkr1KnAcyPTu4Lyvh3a6whenUoMenfKzkZUWjOefetJHNa4kloA7yto3+AUkZH53bRy7NzHhoA1Z6557KB28OqeyVtMxpL4/2UzpjfdAqjDw0t3DhklG7LXQUN1hkrna6QgxzjrodzCEXNsEFZVQ0svawxyFsb2jIkb0I8EwLVy2Y4HnhKEPoJtub2vDnNORhKUJGn1rpr6SsMY/ybSeL5B9SzbNqyfPcFrqAt1EM/PefZhb27Hlkv6oWEE37qM2UdssBJrHSYEmmA3JY/wC1LcoAvjwe9MNQ4slpCdhpeNvWlx5Lr653TKap4Mbg0wZJ6Jbq/wA45MTs+S5S7Vem49Cng8q9A4tr0+0rg6kyBvhIFGR5dlO1Bk0ZwUXZANXk68eKDTozcN5chBpgVlWSpvR6wkhAHI/Yk1mD9UdTMZz03+1LNSA045lMtYAG6hySxUuzJgc0sAMmV21n0fBUp9sq3bCE8wWTZTYMWANih1dGGucQBuNsknHgiNHns2lU7jp70mDS7Pg9T3IfKr8xVGVPWGx5XrdzjCcqSPEeQUk0TtL2Y70828h0WMpbsUq6Ma/ScG8+Q5oPhv0frRu57ckEykxuqDjljcIlxBL2t7l87UxjGR5/VHNCGu8wDuXepkc6qfI7cuO5VGq0a6rlGuuUFcJ92KsCrropJvNjaXEAnbwVfyacEAxOGeRxsmic9niJk38BVQn4ntNqubzPbW1OvyRxJjkkLfNG3UlBbtJUw3CWkqXuaYJ5cxZOlp1YIaqVLUzW6qbLHlskbw9jm7aHDk4eKZmtouL+MbZQWuiFspHtjicJH63PIHnvce87pHTHmMW+B6WSHy6rlhHYyQuYxzhkau/1LjfrLBIIblaYDFR1pA0DfsJvnNHh3L1PjOG0cOQMoqB0etseS0eixvd4oHwdafyj4Su/DrHATyDymB3VsrWnGMeIK4/62mXZ/KOuSVBwNc7bQmtu9JJCZGuLCMh7Mctl7dBw/wAN1thppeFQ2COKnjZIwOILJOurfId4nZbUl+sHFHCVtqqi5wQ6oOzmjnkALJA3S7UOe53XmL5n3Hi992poo66k8pFNJA6RzW1WgDLnacc1G02nzY9YiI8K/wAJF4o7jU2+mZNHUV9J2nlcrDkEk+ZnHMjwXnbzl2V6H8Idgtdqfb7hZ6I0kVQCHxPOS1wOTv127152SF3cMxNfDzOXYsy353iu8artK7sITorsLv8Aq7eW9S6E/auk7pYJYCyXOqki6eC5Qg/EN3P8l9661vp0n+yQhTdVvrDgCe9bN0rQLdqdyuh3Uatck9VuErceg8A8VDh6yXuknYJGVUkOY3ZAGnJ5+pbcYcWWW+0bYtHZP7wR+KvfBpxhR8M8O3l1Zboax8tQ10TXMB0O7PGcEclji74WBUWsQ22xUEUrhntBTNP3LitHzetx+KDHwem2VXB1VQl8fbPP5wYyw9F5LeKapobZWUlX57hOMkHJ556Jg4Apq2/Xxs1dXPjje4mR3IEDnsNkA4huNTd4rncptEMdRUN7KGMY7NoOGjKrx18y5eefBc4k9Oi8YB/zFXbW5wY3HVUeJPSt56dh96u2rdkfiF2W+rkONK6TRjBRKN+OenkhNMSOY+tEoyH8y0LnPC7A55AJA35reZwLAAd1xje1rN3DmsSSNHMpTBdYeaTOIS51Ht3ptqHl+fFKvEI00e3ercftOyxw5MTa4WDkC4fWm+kfnkUl8Kgut7j0a8gJupz2XLdZfxIqOAtDNytXuaA042C4sfluCtJHHQp4pgXWgvbkJOido4mBHUHCb6uXDAAOaTpPM4khx1zhPVOz0y3uaY9zzV7tNtOdkGt8hFK3PpYV2Qub8361OTQ6OIdjPQqhUOLn7b7rrrd3Yz3qm9xD/X9SGk/ibaPJ6OCK2t5yB1CE8T7wPI5AjKv2ckwB55nkrT4gn6baVzS8Eldp3l7McuaHUznq1I4gZPJROCVpIOCkljiOJJfFPVwYC/ISGNuJXg9c4V6eiSeqGRpiwG7o9TyOIyXbpctx8xqO07sc1KfBqiPaOczljdDaguHUK+ZSGYB+pCqkOHMpWgdwOpjko2VxZdJ2j/G6aa7UI3HCUrScX1zT87K6Kx4Tl6TRYy0atkyQTOEbQRk4Slb5C3T1HcjkMzsZUJg8StSy4fuUv1rsAk+iM5CKVMoc7OcILVuDmkZ5oiBIJa3hvEDmuOA+I/UU3R6WFoBSRAXR8QxdNUbwmyne57QTzCazIMsVR8m0dFVq5SeQz6lpFJhgyucrg30T7khge4OwcFKN3di4UrumtNly85xI6JSvIxLTE8w9UoWTRb5PNaMbI6wYzp6JZtz/AEfFMcBecZPNJLarT3fJ5S7XkDr3pgm86HuS3cQBzd3ogWKRdo4mpiOWtei0DhkjOwXm1W7Re6V+fnhP1JLjHgfeqX9MiTVGXiPScZ7lxlcBjJ5rkyZxAI9I9VioeHhmk6cc1EyrNNhunTugVcdTHAcyis487OdkFqnHAPemYVLy4MkpXA7CUEp9pXgjJG689vOTE1x5NcE7UEupjX583bf1qto8Egx0pzyVtwAGeqo0zsDIK6Plk7+ShigZcnb4z3pYuQb3pjrntL92pXuLiDjqq1ZYP4bdpqKlp59rnHgnyiaHMweeV5zY5C26VLfFeh29xOMdVvIWsjUeC3SBuuVQGtZ5zO9YiyHZJWtS9xYcHCkcIqnkcxhKt9ANunA7spoqt+W/rSved6GcD6JVaFs6cEPzRVMbjs14I9qfKQrzjgyTTFV79WJ/o5NfokBHJ7FRbU3GeiH1LwBkhWtXmIbM/LcOUcUDq7BBI6pSqji4U7hy7ZM1U9xbgpUqyW1EBdsBKCq1Tk/ULijEJDmc0ApJQORRqGRobgtU5NDNaCRkOPuSncMGVxHJM1XOdBGEs122rK2rJKt5/a7ZO5w+1OtvBLQRyPJJN43oDjod/em+1TEwxHva0j1KtvRYkz0jMNwSu0vmnA3ValkBxg8ua6OfqdknZQPCpU7jPVA7l+b9qM1D2jmUFuJyzbdNAktW3zeJPO28xek0TjpaegC8xpHFvEeT9Bek2+UOh3x1T3LAzI6MQZPPCW65xLXNHJE55XCIA9yCVcoAcc7KcGKl0/Ow+EzM+9M9EDtq2wlK5vJmjP8AHM+1NNHI5/TG6pb0WDNTgEZC0qtn5HJaUjz6X1LjNMDnJ5qRgav35pQvA/YEp70z3CYfNOUqXh/+TpG53VuP2Swfw/td4Sei9Roo9eMnoV5XYc/GsfiV6fRSaeYW8gqMRxgHBKsVRoiYm0tPLEWj5Uufq1nvHcuDHZfkFcHyv1u87moHVqxgcw4djPf4lXPImXK2UtTR00UMsb46apMtQGduTyLQcYG25VKodkaRjKp1dQ6eKKOZ/aNhaGsDxnAGcZ8d02M0u3cCOKQD5uwx1SlD6ATNdpC6CQDbPI+KWYj5i6K+k7CTnfsOijz53n7Kxbf25N+qFyfHpoqGRwwTqXW2ft2f9ULCCj91rnK3JXNqXGNawu/Yn6rz9aAf98O9aYKwgeSnp2Tv+ZAOd5IW1NBknboospaqevgmWrI8hxjdLVUCNXinqaVajwaxO1DIBSOACRqUkVmybaB8jaNzc5DvqWXlseVStxrz0QWcozWILMFlWSou2RyzOxyQJ+yPWUZ5J7FkbrHHsUtzellMlY3VFgc0vTtWVGhdR1Vm2/eqs6tW1OyTXStPYt35KlcGDGcbIjSgCDKq17Rpx1SMLMoVGVEZxjOdsodLsmqaFikIDxlNtsnJdpBSfTkaspntjsS6xz7lli6u3IoJhGbkcoNkJGhLVeuDKeG4OZSTOnhGMPcMHl1CotK7znMhd1OPsTmcI10XKNdUFNvwf2+K58TupZmeYaWV2MZ3xsu934XltTKmGqkZHT5/Y7nuxlLFru9wscxrbZUmnqMkagM+aea9hfaKa8cPW678W3SpqoqinDh2W5a88g0Dmc9Fz8vaJ38d3BkxkvLHcK3WcUHZUjXGsZ2kJzgae9xPL2qnLQXThm7R1DmOilp3jO4OM8uS+jLDZ6aW10EjoYxTvPYUo1ecwDfDhzwkL4SKysvFwfTz2+nhraxzHOEbOz0RxN23OAC5TpzTa3X8WtxxEbAJwnV/ll8IFCyqpXVFPGDPPGT6YaOW/TK9Dtkdt4R4rtsDKoSvkL5JXMBIaee/huV5/wAA+WcFcasF4o3QumpQ5zZRjLHDI9SYq7iahffK+tryRSsicHCFm4aeTVDmidyq3HaOu2U/hg4ZoqK7V1yoQymc6djXRwjDC5wzkJAoeIKilc2nl82MPLg4dCcZP1LnX8U3i626mtdZUdtTU79bHO9MnpqPVCZGiRuHHfvXZTjia5Zx35st8Xr3G9/oK74L7RAZmy3CorGO1Dm1gZhx8MryXI71xjY4Dz3udjkCcgDwW+SVWtIrGQhe/addgMLdhK1XRmFuQkvxEfEF3HX5H71pO5xfT6ulNFj3LEJPxJePVCf+I/itqjAfSk8nUsZHq3U3TP1aDZdAueVu0hM5mw2W+T3rlkrfOUpnpfwYWmkuNHfKitj7VkAjAHXUQcfYiHHPD/CNusvZwmqmr4X6aiSlp3SQMOM9mXgYyqHwZVzqfh7iZ7hpa10JPhs5VOI+IKSK11dPUyXinqJKkzOipJdMMgxgagR6S4rfd6vH9DBwpc7NdODZeGLDba+pvlVA+GnZFDoaHHnI+R2MAe9eU3q23G0UFXbLnSTU9TTTNbKyRpBBRngyqraq/wBJBY6+psjnvEYk8qcWvz9LA2CocTXW8Xg3GsvVe6vqmyiJsjuWhhwB4+srp482XLzeixxGQ7yAD5sO/huiFnikc2ENaSuNwo46u40sbn9mHRed11bq/T2k0bGyMriWjqIR+KvPrHGdKayXKcZjpwRn98b+KOU/Ct6fzhaPXUM/FecuuLaenwy5N1d3Y4+9ZZfqqM4bWU4PhG8KOSrEvTW8IcQObhsDSf8AaGfiqtRwlfiMmijA/wBpZ+KRYuLK+L0bhE7+Y9XGcW1M7sSGn9Ze4fclyW9oEKuxXCnGZodP89p+wpP4mp5YqM9owtzyR+S+vPnmGMn+WB/+Ko3B1xvNK8SfF7SM4zUt/FPTwnM6FcJkC2ygkfne/wAE27N8EvcJwx2+KWOvjiw5+RmRvLHrTb+UFrpo+wZbu0/Vja4e/OVt/MiJdY2tcAQ7IKkjGBmC8A+JVig4n8rY8Wzhp9T2TQ5/yUbcD2uCsv4n4jfVeTU3B9VJL9GKmafsykyVO0FSpDCSA8eCVZItfE1KG5JJwvQ6qo4uklLJuEbrE8DOkUBLvcBlJ7KS63C8w1Fvs9ZWyxHLmRU7yW+4LalnJM1HFI2Joc13uV1sEzwS5x2Q+PiW92nAfLURvHzRAXH6xhXIfhLvEgLY6ed5ONmw5+xqTJN4dDA/AJGR4qrPDIyUBxAJVh3wmz6Mdm7+yH4IbU/CRSzuJLw0jkNI/BbkjwXOJoiKCbzTq2VmztPkcZx0CF33iGO508rGhjiccjhX+HponU7A+XUP0SrT9Uv03UTGvGQQfautTTOjdjfHirttmszWYmpKp/rqgPsVyomsUbdbLQH/AKL6o5UFSdWxuJwA49OSQnAt4oAOOZ65XolyqrcWOfHQsiaRkNZKdl546SD8o2zBpZF34JV6J2OVv2Y0EHPqR6HGMoJbZ6UBpOqT24+1NNHLaIvOqdbuexlAUpg0S0DZCARnfwVKqiB6pubdOFGxlxs0I7j5WcoLVXPhx3oWwn/eEuSYlV5PYyeakiicW8QjHV2E+Xast74JNEhbnlggj6kiUQ18Qx6N/OyumvpI/wBI14DSBy8UajPm6eqHUFNJKzcYTZR8OV9TF2onooxjm+oaPvUMk8YCzvyMgITO3ONuZTbUcOVEbcOultz4VIP2IXUWhzW6nXChA6fLhDZJEzNPEVEGj0g8fUmKkADcakDrWaOJLZ8szeQtJDh1CZ6ekjyA13Pr0TSVYaSGbyLM2nuXaClilZgSZPqXWa1zmPtGQTlneY3D7QpmLdUdWfFK18BL4COXaYTvW0E7BkxSj1sKULtDvEHAjEoO4wnr4LIjbiQQDzCYqeTluhtNTsxmPBKLU9Nnr9aJbV3Lxpw44CXq9kZ59ExOg1s/Ot/rBA7hSua4tcHNJ6OBCUWIt2IbXQyDkHNT7QjUAeh3CROIIuxLCOeQn206TRxucR6OeataNqWBSJ7xjPQKTSFjfO2UiZrOBI1x9YWZ4XA4cfeFBQPfIOoKFzEFhz0RaSFwOCSD3YQ6WIhhBac+pNsFySdeYz5G53TKbbWGmigcXbGNpS/fYjHbZNTSMeCYLRH/AJMpic4MLVa3opipnjQRnku7zz8VXpo2txqcBnxVs00jmamjUB3KGHAbg4MGRuQlyr892SmS5xOaXAjB9aX6pmg4cCPYmrMMkvWo6bzUgcyn23SOGnPRIdsa4cQTNLTk529qeqEYxkjflum5GVgcY/Od1WnlJYQOatwxPcHaWg57lyfRzdQR7FI+AVRrAySgFyy6jm8Rsmu4UMjW47N4P6pS9cYdNI8O2OFShLAvCD9NRUxk+kGkJ9ph2fQpB4QGb5Kw8iw/UvSIKcnmT7k3IKuxlOjCpT4PJyIPZEThrlXdSsGdTuXtUT4BVJJS5dw1rYnDnqBTjVQ08Wcys9pCUb0WFgDDnBCpUkmeijJa1waSEXa945hV7UGmkhJGARvtlXi1nQg+1Tk0KtUXEZHJAqwl33pgqA0Rai5oHicIFVMJ1bZ9S2MhhVuzf8nyHuzlMloBNBTvB/cW/Ygl4jLbdOCMFHuH8OtVJk+lEMK0+alGYHluMHnzVqQuHIrWCIHkrjaYSHDd1BTAaqyRkFC53FzN0wVlO5rPQIx3hBJ2tDcHOfUmhmSVaeM/lGwdS3ZejW2n+SxvyXn9MD+U0BxsQcL1O2sAjJy3GO9NYsB1bkM2KAVb3OJAGyabpEGxBzcY36pVqGDGdWR4FJEwaS1cyA+HPWVv2pspMAAhKt1YddOMc5WfammmaGjS52Cnt6LArA7zCGuVWfzjh71cpabPJw960r6IxvzuAFM+SXZw1wcS7ola7n9hv8UzSsIY7Ofd0S3d2HyN+3o81eidlGw/51h9a9Jpst5rzexDN2gA716jTRaxktOB3DKzkFViIuHM81iV3nZB5rrCwnGAVxla4Na4tOAoqKc8jgMnmhsz3kZROpbtlCpMlmBj3pieQS5/mXJci9AplubHGncQNsJaiHmFWr6TkwVrA22Ww94cVytn7dn9QW9eXfF9qb3MJWlrP7MmPqQUTK5h2Oa6u2XApWMVzsMpQf3o/ahDGB18IBHMddkUuHKkP8Xj61pYJOHob051+Fa+DbzaV4afrW1PAhVsJj0gJeqoyRkBej1U/wAHtV+0HXWH/aJWP+5JF3FDHUubBUZae7JRWZNNQGlYRW7jCcaFpfTeawn2JUt1TQUtzE0tO2rjPzXkt+xepWjjbgulg0S8CUNQf0ql4W2gVwlVsZbzaR7EGqIn6dWh2PUvSrvxTwLN6PBkFNjurHlJl2r+H6iLFJQvpjv+6F/2ojx+NmIkqSA9yYOHwPnHHrQOfsnglrnYHgvQeB+FKS6DNRf4qDP0oC5PaSdVOpb5p3O6XJyScYPuXr904AtkTtEfGFJL4iF4+5IV04ZFK7MN1ppx4ZCSLN6kqoVi3kN5nC2qrfOxjn+aWt5nK1tlP2hw1wPtVNLMacqEaoNODnbouNwZjm0+5OHD3BcddRB8nEttpcjZj3O/BbX7gryJoc7iW2SBwyAx5J9yn2b0l5VVxuHNp9yETJouVvMGczsfj6JKWJ2OHMYz3qkFxtAQmK3OInAIIBS9TRlztIG69F4c4JuFzla51yt1EB+/yhv/ACkrLN6yG3AZGdsetB9BXp91+DeqpqaKT8qLPUBw5CY/gkw8P1mT+y6T+1Kl2g3SxLau83p+5cGg4yu8oPaewKrHBuxwV0ytPnZW3NBWpDnMcxoy49E7/B7w1ceMK00Db8LbHSMfLA57iflWjIAb09aSH9o1utmz+9d7dXV9tqGXChndDJESHPaepGOXVFvlC9LRU8VNxuFuuDKnySphulA7tqomb5CducZxnb2ItY4H8T3258SXN8dXI0OnfCX7bbhoGeXdhA+Hro7im9zUF5roqGKSmdmVw9DTv7cpkFqtl2qqGistc+J873ulmgiJEbQMDPflcfJHX09HjmLEOrnvFRcn3bsZXPf54ABeGtzsM77YQuqudbVGaJ+QJXNbIRvy5L3Snn4v4dtht9s4WpfKJaVxfVAF5jYNi7SR4ovLbOB7TwdBRRXSluLqzEMjHU4mkcCMuJI9Ej3rK8sROyXkpPXw+bGhrWhxPM4Uyu1fHDBXVEcJ1xte7Rt0zgKvkFdkefLzZ8OwIWgysArOcrSO+Seq6sznGN1XGVajeSMjmllq5CP8h3k/owj/AIlKv/QP9hj/APkswg/k/eD0+R/5lKrdtA7p5DH9rkjqmPi4rcELnk4ytmpnK6LZq55Pet27pZbj1f4K7/ZbLYOKIrrHE+So7Dsmy/PxqWePKuwXe2gUs8Al063Rxt5e1WPgko+EZ7FxG7iqjp6oRdjJEyVpOBgg4PrVPjB3wX2y2MqLbZe2nLsNZ5Q7dvjgrjt93q8X0W/g7s/D8lrn7eMeVsY57N8DUF5jfKKpo6eeGrhfCWvdIYyMHd2QifBdbPFXS1NM51IXagGQ/NHXmuXFN2N+fcamGnNNBSHsmPLi4yDvKpx72lz80eNLUR8qukJe4NxGAN+qNVlRBDGYYdQA65QVjBDXwP0Ma0tyCTjZFaikEzg/tIcnmGvGF144ghzjI/Vnf9UKwylY4Zzur7eH7pND2tPA2Rn6L2592cqrqfC8tkABHiCsyTOctMGjLdKogaJfNG/fzV98mpmAVxiilknwI8oyWLbSCzzgfcFuCXAEDB6jP9y69kdONDs+orZlLN9F/wDVKXCuIiA+Y33krHZaXHzMjv1EKz2Un0CtBCTzA+tYFR7eWANgANuXj4rdjnxPzG4xn6TSWn2EKwYZDywtDGTyGVoQVt0a9z2VtQHE51do4HPrysw1t0hndNDXzwvd6T45nNLvXgrXS36LfeV07MDm1GS1ydNUZ19tKXd5kJK70d2u1BL2lDda6lf3xykfYVxJZ9IFc8Z+l70ZLBxvGvGHXie4D+kH4LWPiziOKbtRcRM/vmpon+/LUI0eC1wD0W63RE32vlqRNViirO9tRRxOb9TQs1F9uNRGYiygijD9YZFQxt9mcIdj9H/hKmx7/cUYNWZrnWS9nmKlGj6EAZq9eF1bcoHnTX2G21bO7Ekf1h2VRDc9D7lnSs6jZXLjWUdc79i2CG2xadPZQzzP378ucqT6W1vc18dlEUg+f5RIfqW4c0fNHvKjsu+Y0fzkR4EzqQMoYmMDqAvwd9NU9n2BdJZKZ7ceSVLfVVk/cuQ35fUs4zzyhjk8UL26W09fGP8AaifuXRkNsPpPug9To/wUy8dCsB57ygJLRWuWbBqrr2Xm7vbG936XULnNZrI2uMtNcrmGjk98Eer6nLpqI/dVsCDzyt7N1zET2Mwy61ef5Jo+9TsptIDuIaoDuEOftctsM7ys6e9wQNbmkp2DNPxVM4H98oXt+wlbU5rpK00bOI6aOnHKoqIpBq9YAJVYlwJAj26blQAhuHHWfF2Asbq822xR3GGSTiu1yCN2oO7OfGO70Fdl4guLJjHTTUL2jk/Lw33EIIAQ7Jdkd3RQgF+SzGPcUYzTA3i/iyBpcy5UJH8sB9yuVPwgcYTU2Hyw9p9IVbfs5JReS5ukaQOuACtOzBOSXerIRkG0xflLxFXOAnaCD/41g+9Bq340rZhEymzIXAtDpmd/flV+zaRpcAe44Wct87McZPTzVmQzRWnuF2pI9LrPL72/ijdPxRfqQA/E9YMt1jDAdu9JmhrvmtPsWSxpaAGAYOeZ5ImIlsTj0J/wm36KHSLVVx+Jpx+CWq/i253CXtKiCte7+TI+5BW9oG4EhB9ZA+1Y1TfvzveVnWBqhdDV3OFojo53SD5rYnE/YmuzXaOjpmwvop5ZGtALRA8428Ag8ctZF50VbJE/6THuaftXdldc6Z75IrpVxPd86KdzfvVJ9YXTVBxu2lkBFukcPGiP4KzUfCVOH9lBRStdnkKQ5+xIpr7gXaTcKvP+0P8AxWDWVbXdp8YVJk+l2zvxSdIP2k3zfCDfHOdKbdUva3m7yUjH/CqbOILndvzNFcJ/N1fJ07pMDv2byS4a2uLNAr6otPMGZ+D6/OUjrayn1eTVlVTZZo+RqHtyPonB5LesF7S63o3irpJIm2utId1NM7v9SzbrreqKjjY+z1bwxgb+Yd+C5eWVr43B9ZUZP8c7vUNXXEbV9Vv08ok/FbrNMdBxxcKfT2NDPH/u2fuTEz4V7zDTufJRVDYyMaxSYHvIXmwfUN5Pk9khXdldcIY9DK6qAz0ndj6yl6QbsM3P4SuJKmoIcZ2HuMIH/wAUuvvlyqpdbonuHcIsqxLW1j365aqaR3e6V2VrHU1sb9TKqdhyD5szvxW9YHaVO3zVIv8ANVmhlGlmst7M509+MZTQOMDBpL6csxz1QEfaEJnul3qKl1TLdKt8z29mX9qWnT3bHktam6XSsp/Jqu5Vs8OdQbJUudg+tbMayJw4w/CQ2L83SzuPeyL+5Ym+FF8nOglbg49Hn9SR21Vez83WTM9UzlyMlSdOqqmON/SS9Ib2k1VvGs9Yx0uuZukYPP8ABAKm5mojIDXOdjmWriJ67Q5vllRh235134rHbTjlUSf1imiMLNtDrE+S23d9TUQSRsLSMlhXoMHF1sAB8jiw3+Lck6SoqZRiWolf461p2szSQ2V2D4/3ItG+xFseiR8YcNRwGXRG4jvpytG8b8PP19lBn6Wml1afXhefdpPoLO0dg/pH8VtDXXCBkrYK+qh7QaXFj/SHil6Q3vJtk4nss7v27I5/0TRg/YlS+11NUuc2mLqguPSMjH1LVtTWtl7RtfUMI5FrzssNr6tsvaNqJQd/nlbFYgdpN1r4ooqWghY9hbJgbGFHIOO20P5jyeM/7KHfavMJJ6iSTU+omJ8Hnb61k1lX+/zn+kOVnWB2l6hU/ClJPHpmqmH1UzfwQKp42M1O50dVK2EdWQAD34SQ59Qf3WX+0K3bNU9g+EVVQGHYMEhwt6wbtLrcb1LXskiiie8no2PKK2i/wUFDS09RTuiMTMO1xkYPuQdlTWske6Osnj1fQlcPvUmra+qfmqq5584z2khdnZN+YTXokPG1uYMunp9PcIMrb/pGoYHZZM0eqnXmTXvYcAkDwCwXSO+eff8A3JOkN7y9En+EOiq2OEtSWk/xX9yBVnFEMn5mZzv6L+5LQ1fvh9wWWmU/PPsP9y3rA7S3ir3T3ymke3EbM/MI+5emUXFEETezkbC1nhEF5rgjBL3ZC0cJXelKUTGiLTD02u4qp5QGwyQloz80Jdm4qMTdMRGf1QlLXVM/MyPb6yFwEtVryXvI9azoO8rlXdfKaqH5NuntWuPsKcYr9ao3a3Nhee7KRGyTaiA7AzkFc8S/vn1LZrEjXqEPFdracCnpm/qswtqniyznOltO/I+cvMhHKHZDx7lt2Ur/AM5Nq9gWdIb3k21F+tkrSDTUbT4JRutTTyUsrWP1E8sFavp3fSb/AFQox88cbmNLd/OyWDmmiMZPlSscscV2jdK4YB3IXrFt4i4TdE5lRTOJI+bUYXnMc9XG7Ux0We/sgsR9tFyMftjCLRojw9bpuIeBo/z0Jd/va7tvXALnapJKgn6PlTV4/wBvp/cYj/RhcnTR9n2YpoP1tG6XpBuz1u4XbhN7PkJnM9U7SlusrbNI3VBU6R4kJFjDw3AiZvz80bIvTNIkE0sNO52efZD7EdR2ZvU8BpXNglY84zs5LERGhO0cFE2GqM1DSzfJnGRjf3pFJ0tw1UqTDLcG4o7dnpCfsVa1/tmY92FauTh8XWwg7mD7lVte806wgo/OMqtM7BAHVd5JcMxhU53Ye3PRKMdK8jRSfqH/AJku1ADq5xLCAEfq946Un6B/5kElANZJz5pqwZyETXc3PHtXYQQ6POaS71q0zs+4Lp2EKbwHKM24VDZTbfM+eztj5/4LRjKHtnHyNwj6N7Uq0II+761s2CH6H1rNYGyR0j/RZOzv8/K5+TQH0g9G9EHcFgxxn5v1I7MCmQ0rWEEPJ6b8ldpqytpGkUlfPD3YcCu/Yx/RWgYB0Cxutzcrm+XVUXOrcPB/9yoSS1TuVXOfWQrj2NWNA7kN1TkjkkhLDJJ53pDbBUpR5KMsaSVa9iw57ejVrNG6LiKWnp2N8rqGSDmWxtI+tZqOIJay2OkmvThVxnDITSNw5vdqS6duRK09Yz3eC3Bsu01wrJ9Wucb9zQqksXlGe1qD4Yas8lzx4rQzTwU8TsvleT61fp7tc6T9rVmn+YEPyfBa5IRPlou/iK/VETY314AbywwKj5XcT/pf/CuAcOhWNRR1huy5AjThd5SC8EdWtIVdXayMxdnkYzEwhDFNbNWq2agqPJ0K7biKR8U1RD29PL8mWjfY9R4ofM7EeUb4ep7hco30VO1miE6y0jdFvWr8UbLldbQ6zX6SleRUww6TrB/Os7/d0XofBfwg2K01cxrLaKOmcXiKGIazGCM8zzSvfKeGmpqYxUkzK0s01cspyJHdCO7ZAoKVtPUR1c8RqKc6s4OOY7lCZi/t1xWaS9/uHENT8JE9PT8K1osduo45YamtrJhB5S94B0DJ5bJAfcYqGOoq4a6ihgoohSl9KAx0+B9E7kn6RAQWlq7ZIaOibJUGliPaynmDJj0u5CeLKapguEVQ+AQwVI7aBgIDizxXPXji1sVvaa00DqZzUVk0unQ17i4Y8SuA2WN1ld8eHmT5b5WzVot2rSuq7REjmuAXRhKzALQ+dw3esfxH/MVipH7FtnjRtz/WcpSEfk5ex1+Q/wCZZqt6S2f7G37XKX7jqt9VX5uFu1a5WWpnK3wt2LTK3jKwx64A4cn4jhvLI6w0rIYYgcEecSSivGHwdUlp4eZW1t8o6Sd7GyQ0s0wEhb1OnmPaq3waVUtJQ36UU7pAWwhxBxj0lpxPxBDcjczcq+lhdM9rtE9CJpAAMAMd0XFb7vU4/wD5i3BrODbZwnWVFbc6V9wfGWQQRPDnySEbADqvO+J6GaxCss0uGzQu+VGCDnOfb7FctF7pqeuoqiy1U3ldPI1rJaijhLQOhaB1WnF9yu/EVRc7rdX9oW6I2yFgaX4OCccx7Vfjj5Shy/Up8REhlucHHU6E5x68BAQAOTsez+9H+IXB0dswP3A/al9dsOHW7ZHt81riB35OVO1k31Pe7PXUtFENdO3m/fX+9dGVtVGzs2TvDPWq6iCrYulxH+mSe9dG3q6jnXS+9UFEAU/KG8fww/1Qs/lFd/4Yf6gQpRbkAYPElz/fGH+iH4qR8R18XolvuQdTCMgDo4puA5wUzv6NZbxPOOdBTH2FAVEZAMMvE8kpyaKBngwLI4lYP+7o/wCsUuqLOoMY4kpvnWxo9TytxxNSj/u0/wBoUsqI6wDP+UlF/AJP7VRnEFu/dKSb+a4JYWMlL1gGs362H5k4/mj8Vv8AG9m+lP8A1GpSWulvcjpAOIutlPKpn/s1ZbV2B3K8afXTu/BJHLksDI5EI6QDyJLAOV9g/sn/AILfyi0/67g9x/BIeT3n6ljfuH1LOkA/l1Af+/KT3lYJohzulF7/AO5ISgx1COkA+djG70a6iP8ATLdsDv32L+uF5/t4j2rYH/G63rAPraCof6LCfaFPJJ/oH3pEE849GaRvqcVkzzH91f8A1ijrAPTqSo/e3+8LQUtY7lA/3FJPlNWOUzj/ADiugrq5vKsm/rlZ0BwdTVIk7PsXl3cBlc3QTadXZvx+qUsR3e6Qy9pDcahju8vyureIL01wLblNjuys6SDJ5POznC9nrCwYpm+nDI39ZpCBu4q4hf6V0ld62t/BRvFfEDfQuUjP1QPvR0lujOpo5uA9ZwtSWt5uaPWQh35ZcRA/t8v/AJSNh+5Zbxlfm85aaT9alj/+qOksEs/RAPtWcHuQ53F9xPOltrv9xjC6DjSsGf8AJNo/8mPxR1bq4D+gsZ8D7lU/LSr/ANSWf/yv964flTP/AKsof6r/AP7I6jRTW36CwSwfnHgfWhn5TD/VFN/aP/Fbs4lpG+lYYD/TvR1li3qZr9IZ9awI8nBK4flTSl2fiKJo7mzuH3LT8oqHOfiMf+af+C3rLdXmhn0T7lvpa3rlBxxCwf8Adrf7UrV3EDzyoofeVnVgz5vetmsD2lxeGgIL+UEv8DhWTxA4gAUMQA73FZ1A23R812PauZ37kGPEU45UsHuKn5RTfwKD603WW6MkA81hxd0P1IL8fP8A4HD7ys/H8n8Bp/8Ai/FZ1YM6X/RPuWuD3FCPygm/gkHuK6R8TVMf+iUrv5h/FHUCWnxU0+CGflLUdaaE+xcfjp38Eh+tGAWyf3xvvW2/72UI+PXfwCn+tT48d/BI/wCsVvWWYLYOcYOfUphx+YUE+OZteexb7yuwvzh/ocf9YrOowV7J/cfctcO+gfchnx/J/AKb3FbC/n/V1N9a3rIwQyB1WuWfSCHG+SfwWD+otvj+X+B0/wDVWY1eL/0T7lu1+rkwn2IX8dn/AFfT/X+K2lvz5OVBTM9WVvWQJav0Vq12TjCGfHbv4FF7yurL7G1+X2yF4/lH/is6yF5oJOAFBkO0tAJ9apm/Ql2Raacfz3LkbzC6fJoAyH97bIftR1AicrYMHcfchvx23/VtP9az8et/1dD/AFn/AP2W9ZZgkGMxnC7taG8wEJZfmNbj4uYf6Z/4rEd+iZ6VvD/6U/gs6jBotB+atSwYzkY9aGO4jgd/3TGP6Vyn5Rx6MfFkef5Z6zqMFPJwPnLTyMYzqQqTiEyejQws/nFY/KDzf2kzPfqKOsjF91O8cguQaAcbKoL7nnB9a4/GserPko963GigLe9dSMIP8b/xShu+f3JGAWLSeQKmhv0ghAurf4OP6xWPjUfvR9/96Mbow1zfD3rm5/8AGBDhdKf+DH3rYXWA843+4LMkauAZ6j3qCMHkuEd4pGc6dx9y2N8pRypnf1R+KMlgiyA+C7xu80DqEMZebf8APimPsH4rs292oc21P1I6gcE0T7bUQGnAzsHdUiSskimfDI3TIw4cO5MUvEVqFJLFT26btXYxM9+/uS5JUPqZXzSnU+R2XFbEYYxXA5t1rA/eCudq/PzfzVafGJqK1t5nsHH3BaUsYjrpmjkA1Km7SbgEclVqDl+y7lxJwOSry+dUYCUOtUR2NN+p/wDJAaiRrayXfmj1WAIqYfofelesc7yyRUrDdX2VVOOZcFYjq7eYXZqpu0P6OyAYHipjHIqnWGj3xhTfS+1btuNKOcgS9n9ELP8Ajks6wzDF5dS/v49y18spf39L2/cz3KYb3I6wMMPltN/CG/Ws+VU37+PrS5pH+AFnA7gjrAwyOqqY8qlq6kUzGxudVxkSej5w/wABK381q2cdWxzvzOAs6wMH3VcLOTwVwNYzoQg2x5hTPrW9YAx5RH++fasdtF9MIRn1rGT3n3o6wBUvYfnBY206sjHrQzLu8qanadO+EYMXHSeK0J/SVYl3epv3oxq0MfSXTA+kqOXd6mT9JbgW1aqMu7HMnaYiafq5KqiFbS9i2keDkSwMl/u+pIFDK2aufM46roNkFZMcboZcu9EZb4rrZL1cLHX+WW2URy6cEPGoFVpiOyIAxndV4xmUNHM8k3uMlSnifBrN1vtwuba10PlMkg0uhx5rh3KrNTV0EMVZNAWwP5xZ5+pEIOwFxFOaOaSaoLBCY5NOk53R6Lhu8OfTxVomLmsMhgIxIG55hpXJNuvp6EUmfMq3D9ynhmnYJhRRPDX+TyEBkgbyAdjwSvxFfKq/3Z1wq3hz9DY2gbBrR0A6IhxJPSNY+mpXeVMa8sa6TYtDO4Dv3SsQDzcqcdf9OfmvM/GHQKLDVlVc2tluzZaLYLZY6ZyurSuI2XRpWAWpBnh6+Y+jCf8AjWKjPk1tPfSN+1yzRf8AZ++j+LiP/GsTkGjtmOlIAf6zlP8AXVP1V1uFot85WuVtlbM25rRbZygz0v4Lbza7dScRUl1e1rKoQuYXnGw1Z+0IZxjbrTURvkoCA5vecko78FfCdk4gpb5Lf698DIIYzAKd4bu7qcqvxlwhwJYLa6eG/wBfNK7kwGPf6lxTH/selxz8FLg21Wio4fqaftT5e92Y5C0DQl26NrouE62OsI82UjW/znbP6rTg6oqPjrVQtOno2U8kT4vu8dy+OoaeGMGmMcb5dGgOcHZcWj8Van2lHm+pDv35u2+EJ+1A0dv4IitzjyMJ+1Al2x6cKKKKIbqKKKIYiiimEBFMKYWVuhjCyoojQxhTCyojQxhTCyojQxhTCyojQxhTCyosDGFMLKiAixhZUQGMKYWVEBjCmFlRAYwphZUQGMKYWVEBFFFEBjCmFlRaGMKYWVEBjCmFlRAYwphZURoYwosrGEaEUUwosCKKKYWhFFFFgZUUUWhhRTCmEBFMKYWVgYwphZUQGMKLKwgIoootCYUWVMBYGMKYWVFoYwphZUWBjCmFlRaGMKYWVFga5KyphTCAiimFMLQnnKLKwjQixkrKiAiiiiwIooogIooogIooogIoootDGSsqYUQEwO9ZysKICZXSMLnzOOq6s25rJbpxo/Oht+f4LIQubdq+fHc1WKANdHbQDk+RyKl2mm4TBx32+xRI6A4GSqrDqqNXQK07GnCqwjz3e1KFusA00w66PvSpWbVkgKa6sftY9NGfrSvXtxXSqlAqqKKKumRRRRYEUUUQEUUUQEUUUQEUUUQEUUUQEUUUQEUUUQEUUUQFtXJ5JJGRNe70IwxvgN/xVPCtTfuR6OYMJcCoNnrpzXP566NWFc5vQWkLc1UI8V0m9FdrRTeVXeCE962ZyJVpG2MtTT1D6VlTBIWOhaZA5mxDhywvROGbfHxVwDNfrgHVl87d8UdRJUFjnaR6O3TGyAmhFPZahzX6wKdztx4K/wDBTc5GWG4Wtzi3sahlVG4AHSHeacLzt7UmXqepiHklcx3lU0bgY3NkdkE8iFXR3i6nFNxbcoiNbO2Lxj5wIygWF6FJ+Lzb+LS2C2ysKISbrZq1WzVshut2hc8rqzdYBWi/zFfB1MMWP665yk+R2/8A2b/5OC2os/FF5HUwx/8AOtZAfIrcehp9v67lN02+rmtgcLVRa5m+croAMZXIbLq3duEGNHBtDWVTbxDQCQtbDFq0ux87ZXr/APB/xM+zOutTSkUzQC0uG2/cTzPgrfwX1nkLr45wYQ6GEZc7rr/uRriq6x8TUVzmrW0c1RA6OnpmSVr4HUrG8y3HmuB7zuuKZ/8AY9Pjj/1rXwY8CQO4YuF3rHmF8TcmWUYbGzvJ/wAFeY3p0UNvucL3aZZZnk5G/p/Xsu9tmdR6YP2PcyHjVCayUsdn6Q2B9SnGV+pOIrxcKimtLLc1sbAY4jloeNiRlXpHylz8v1KvEG9LbSP3p3/MgCOX45pLcO6N4+tA12VcSKKKICKKKICLOVhRAZyosLOUBFFFEBFFMqICKKKZQEUUUQEUUUQEUUUQEUUUQEUUyplARRTKiAiiimUBFFM5UQEUUyogIooogIplTKwgM5UWFnKAiiiiAimVMrCAzlYwos5QGFnKwogIooogM5UWFnKAmVFhZQEUUUQEUUUQEWFnKwgIooogM5UWFlARRRRARRRRARRRRARRRRATKmVhRAZUUUzhATKwoogIooogIooogIooogIooogIooogIooogMrCzlYQEUUUQEYCZNuq7DbmtYca2+tbO54QDjbQ7/JuBypZVTkH+WJe4hqJ2R7B5Hq3xQTEetDQM3OQnlhiiV2fj3KrB6TirT+viuMDSM5CUO9X6EA/ivvS1duz+NZexHye32JkqAT2Gf3v70rV5xXyY3wqUbHlWUUUVGoooogIooogIooogIooogIooogIooogIooogIooogIooogLiK3SJjae2OZ8+iY4/rb/AIIUEXugPkVoOD51G0Db9JyQQDY89dGrU7P3WzUMxrL6CK8JBnx8HPPmsa5xKEyAliuWSUwVkrwcEwuRbzVbjnzr2LilkdNYWNicIxLRuOfAjZLvwbuDLtSMz8nW0csJPe9h1D6lR4kvYruE7SQ/5R1I2F4zy081y4CqnsqaEdKOvjfq/RkGhwXHFMpOu/ttoVOPY423uGpYcGoh1y/ouBwQEnpu45c5lwFK4bRySed4k7pRXTw+aw4ueMs2UUUVMQbBbA4Wi2WBuusZXJdI0AToz/k27/yDP+dbSb221/7OfqeVpRkfF92HUwN/510f/my2H/w7v+cqbomdqr5JWVgDCzzWudsurFyXaNBnp3wWVnD9PT36G8sjMkrIOzzkfPOftQ7jmw2maSSpttWJw/cMjGQ3w8QiPwTcE2zjCe9uuNwnoxSU8bo/J8HcyeKJcV/B7w/YqUVEfHjtB+a6NjvsK4bfd6nHPwJHAnA1ZfhVSQ1EMBYMgnvQCnpC6muVG4a6wEhrM7ueCmbhC/vtV1kprJNUV0byAS+IR/YSq/wgR09BxXWUlE8NngiElR2XJkjt9BPeArUme0oc0fEjXz9q289NL/tCCHbnsj17b+wbeP0H/d+CHW+2y18pZDLHHj6biPsC7o9a4FL2FYymRvCNa4ZdXULfXK4fct/yMrjyuNvP9OfwWdqtwsqcuo96Y38H3FoyKqix/LLg7ha4gZMtLt/Go7QMA8FRF2cN3SaSRlHC2qdHjUIXDb3rJ4W4jH/c9V7GFbsDJB1ES+Ib4G6viqqx/JOXMWe7nlbKp3qhcUbAyVJTKum03UDJtlWMfxDvwXM224t9KgqR64nfgjYGSqrOQrPxdcOtFOPXGQubqSpb6VNKP5h/BGwMcsrCy5j2enG5vraQtfehjZRRTkgJlTKy5jmAF7HNB6lpC1Q3GcqZWCMO0nGfWse9aMb4WFjfvHvWcjvHvQxhRQedyI96mCOYx61gRZysYPcVN+4+5aGVhTcdfrWMjvQ3GWrOVgYHMj3qAE8t/UgYizkLABIz9qmXdw94QMZyplYU9oQxFFMKDflj3oCKc1DtzUGyMDOVFjl0Wc+v3LAwosZWeXUe9NgRRQjDtJxn1qHbmsCKLGR3rbbuPuKG4wose9ZwShiKKHbGeqm3ePegIsrGMd3vWcgdUNTKmVgAnkse1DG2VFgbnHVZ643z6kCGFFBk8gfcpgnkChuIophTHPcbeIWQyUWMlZUAzywfagM5UWMLKAmVMrB25ke9RAZUysgEkgAkhYLXN9IafXstbiZUysYPdn1brOl3d70DGFFMHuUwT0KGM5WDusHbmskYJyRt4rAiiiiAiiiiAiimFFoRRTCiG4iiiiGIooosCKLCytwIooohuIooosY6Qj5Vo65W7/TK1h/bDStnnD3IB0s4/afhQy5VIA+XTH9FhV22ZzSBm/7AflVmjNZPj6LR9SiVHjKwAByW2ceksYOcJQ3nBPZeDB9qUq7evm9abpv3P9QfalGt3r5sb5O2FWjaq6imFN+4+5UMiixlZ9oQzJRRY6ZWeSBCKYWFPaPehuMqLAIPJTbvCAyosHbmVkAnkChiKLGR3qdENxlRQDIyMY8ThY27x70BnCixv4KI8MyWVFFhHgLnNGrmT8XWd2H4FGCN/wBNwQUbJgu8g+J7DpbzoTn2SuUxAA/01sNlq701sgI/GhbW1uKhzi7AMTsLlISGJ54K4Vo7hSVF3rWiop6cgvpzLoEgz6JcfuRaYiqvFGzhKL3OphCX6mRF4ZvzCZuAqsNvxgkwG1LcDwcDkIdXW+BtfUi3UbpomMfICD6APIn9VUbXJLQXKnqGnGiZoz4dUl47U8L1nrbyYfhBIHFc0YO2on3pRTXx60P4jMwOQ8BwPeEqLeH6wlzzt2crK1WyriDK2Wq2SB0BC6MK4jZdGoAjR70d0x/B2/8AOu7/APNVtPTsHD/1D+K40X7Uug/8MD/xLu/ezW0/xb//AHFN0f5V1gbKZPepzWoY2W7XY5lahbZ8AgYfOA7ffbobuLNUmlPksZk88t/dF04m+D3ieHh742qoy+lJ0teHZaTnGxXb4O6mWijv0lOzYUkeogk4+URPia53ji+iuUxp66eCkYzyIU1wbBHTsaOXZE+dn6XNcdvu9Pj+jT4K+F2tt0t1bKGywh0jw5vmxNbzLjyA9a8yuk4rJ7ncGuMnbzvk1HmQTgHxR7hq61dvucFNcZqu4W50jRNb6atANR3NeBzb4LrxhW2C5VN8qbFQzW6HRE6enkx8nNqIc1uOQ8FSn2R5fqRr3ITSUAA3DHZXPh4xtqJDIC4eC2vX5mj/AFCtbC0umkwM4C7P8uE+26OwSNInuFVH3Yp2uRqG38LT+jxHOz9ah/vSxQw6fRKMU8GncsBXJMLxLtWUdkjZiHiCUn/ZCgtQ2lijPZ1Yfn+LP4K9UsafRGEInb5mBthbHksuHDxmmr7j5PURQHzcmV+jO3gmyKK8n0JqZ3+8gfaUiWjL6+vAJGkjkAUbihL+TtPNPbwInDxTjicQEsdbJAOeqrb+KyPytPowW4fydSwfaUmR0g7MgMYAR3rfyId4HsUvJ+0f8N0zOLHMPbyUUee6tYfsKC1QuQOH1FM71TlDTRRRs2DevIYVaRgb5rt8dyYvaGlWahzczEEeDh+Kv2xtwdRU5p2ucXczrH3lLtbvFgOKs0EeaOm1nI09CQt84w3xyXiGXspKJsr+5xYUW7G8f/w1F/ZMSi2MuZu5+rv7Qq22NxGdb+Xel2T+B18FwlGWcMxMH6TGqlLbL21uo0VOB4PjQsMmLiDPIQM83H8VxroywaS8ges/ijz/ANZsF7jF7mNp43PMZPpNaRj6klpj4jJLIS8l5J5lLi7K/VI+tbbZ4o5JLLFN3kMcPsCjTw470eGmn1Pcr1m4p4ht9lgpaC4uipjyYWtOPbhNFP8ACfxvCPk7hTAdxo4/wXLN7QfKlKJtkP5vhnP6oc77lfb5K4ZHBrceMLx9yYf+k7jY+hc4ov5KmjZ9yrT/AAg8c1DMScSVhPg5o+5Z2szIApKOqk9DhNw/3Z/4IO42915fTXa24xHlrXt0H3I5WcTcSTfnr7Xv/wB4c37EDt92q4eKjWSFtVN2POqb2o+tPEyzwuii4PPo23V6pCVDScFjnbZP66Y4uOL3B+ZprSz/AHCP8Fl3Hd+dyprQf/5dGk/pY2QV3N4Q/wBUH2OK7A8Nt/M2F7/U0lMY+EHiwejLbmeq3Qn/AOKknwhcZz87uyD/AGemZF/yhb3sOtQF/kGcM4ULT+lC4fcqsrwRltiZEP8AZyEfk404ve7MnENU/wBo/BC6zifiKqixPdpzjuwPuR3szIL9Jw7RXKN1XJVyxEuI0aB+Kujgu09b3Iz+iCxbq+k+LyyptjJ5BI49trIdz7kUgu1hj9Lhcyeusf8Agn7yVSPA1nYMycQkD+Tb+Kpz8MWKnODcqh59QTJFe+Ho2Yk4JpZfXVSLUXaziXXHwhb2+HaSH7Uv9LGyC0OHrK7lJU+9cHWW0YyyeT+0TfNxFb/m8F2Jn9G/8UHrb+97cR2q2s/3cfit72ZkF6LhqWvbrt9TFp7pHkfYFZHAt4cMtqaIjwl/uV2wC3TOlNfXy0bQ4j5GLWjcNFYJpMO4jqIGd5pSfsK3+klLQ4Cuw9Ktt49c/wDcoeBrgOdyt/8A5hOlPZOEH/tni6sd+rQO/FWfyf8Ag3HpcW3cf/y8fij+km6kD8jZm+neaAf0h/BcHcLMj9O60x9hXoU9B8GEMGW3niCtf+hTxx/elWuZYGzSeQ+XCMej2ukfYVv9JHULpaC1iZ1LLEagN5ubt9mVcdQ8Lt9Kmqj63kfcqtsuNTb7pPJb5eyBHzmB32pnh454mZyrIpP5SBh+5LNrQzIC46Lgg+l5f/aBdWUHAR9GCrd6nFHGcf8AFX8KpP8AyMX4KH4R+MWehcIm/q0sY+5L2sbIApqLg0fte1Vjv13OH3Kk6isr/RtTx/WH3Jin+EnjqX85xBI71RRj/wCKpy8fcYSfnb9K71RMH3Le1mZAHUfF7ZIqV9v0R9XOGHIh+TfC+cCsrG+stQKvuddc6pktdVOmkJ2JATMJIpmtL6WH+qmm0wIYbwTw65uo3isYPFrVa/6PeGncuJ5f7Jqt09ZRwx9n8S0zx3vJKtsrrd//AA7Q/wDEl/pZTIA5/g+4fiGY+JJXD/Zx+KqHguy9LrUvx+iAmh90ssLsfkpb3D9d65T3iztDieG6SMfoPd96P6WHSpbpoqOJjqKmp4J4mnVoniDt+/VzVyGjtTh51lo8/wAmfxQejqBLcpnNboGOQ9aYaaYt6A7LZtJIhTNvtIyX2Om27y4fetTY7Kedmj/mzPP3plpK+CHLnWqkqM/vjSu0l4opN3cMW1n8mxw+9L3k+Emay2IejQzb/wDiD+C4y2W2UwmIoagjGxMpH3JsmrrVv/1agGO6okQC9y0LaB7qSmkhcQfSkLgqVtMktBJoYopqnQ9hLe5HIbDa5nYFZUQnxAQqzv7Ou16dQwmmlunZy5fQU0nrYmtaYIqjg6hcAfjfSHcvkCV1ZwEyQt7G+051cswuP2BMTbzapGU/b8N0zuy56JXDKvUN84WjDRW8KyS6esVc9v3Kf9LHyCU/gC5tOGXCgccZ3kcP/iqT+D7nDnVUUZx/H4Xp83EPAMjtX5P32AaSPNuQf9rUAqLnw2/X5K67wZ5ansct/pJcgjw2ueiu9JAJIpDLy0nP2p3+L7tF+csMVR6qcP8A+XKSZp9d9jeHlwj9ElgCYKWuq6UZpaqaH+TeW/YVt5lmrzrdRhmuu4SETe8QSRj7FxNr4MmaTJR1NLIPmxVGftRSj4y4no49MPEFd6nyFzfrRCP4Qr/IAKltvqx1E9Ex317KXex8gq/k9wXIM+XXCL1Fj1Sn4bsAGae/TY/TpR+Kd5uNTUsxU8L8PzHxotH2FU6i/wDDEjMT8EUkZ/8AC1Ukab+lmeCO7h2gJxFfI3HxhIQ66UVLQiJsdRrefSGAnR83Cs4yKW4Uh/Qe2T7UlXZ8Jrz5O55jHLtAMq1baUNUUUVBiKKKIDp2M3Z9p2Ty3v0nC5nbnj3p24QeHQTQOBmHQAZCYXTUbf8AuuM+qEH7lGeWKyrTjmYeUah3qeb3r1Rr7RISHWmnyOfyQW7YeHi7IsdJ/UKP71P/ACeX01JPWS9lSxOlf9Fo3XMwytLsxuGnntyXrsdNw7DP2rbNEwt9B0Zc1wPeq0tbbjUvqfIYe3dzk0Hf2YSxzwX+Ty2OCSV+iNup2cY8VZfZ7pGcPt1SP6J34K3XzibiCWURtjaJM6WbL0e3XC4Pt7Z6epiDncmmTH2prcmMrTXk/kFYeVHN/Zn8FiSkqYvztNMz9aMheywTX2qOIomSf0rB966ubfPn0EEv8o5h+9T/APyf/wCK/wAYeIdm/wCisuhlYC50bgAcEkbL1i5eWRDEtlpI/ERtP2FJV7r5pYX6n+k8bBgDfcq05eyduPCyoooqoO8ADp2gc8hYk9Ny2pP23H+sB7VrJ6bvWgHe1v0upiB6VveqcRJq5z6ldtmkuiAO7bc8hUYjiqnHqUNK6OOnplQbuyFiQqMIHNYG8w/N/qtS6KaOpuDxI5zT+gMpilI+T/VYlts00FwdJEQw55J6yao5+StDp1eU1pHhTOP3Km+zW6P90qc/px4Rmj4n4ibFht2mG2ncDkqNTcLhPN201SXu7knay+QputduAzpk96pS0tK0Z7MolJVTBmC/B9SGzyvLNk0TJTJaKSgfSiSeyRTg9UT+LbGQSOHfR57uQazyTC3MDZ3Db2Im81TY3aamTf8ASSzaYPEQ4TU3D55WXH84oa+msjf9DK6zuqPnyOch0r3jmVsWkjk80TeVI33ozT2rhl0YkqKeoDTyLZs/Yl6U4T5SX+601DFDE6EMHUwtKy1pg1YiQh1l4YO4fUe2TCqzWSxj0HTH2pol4ivEjPOkgPqgahEt1uDvnRD+iCXvY3WAM2q3dA5cjb7fp/MOz60Rlq52/ugHqaFQdNLnGoJ4tZOaxDnTUNumrtE0bo4tvze/NX5bHZG+jWVPuCpUMpbc45HN+hlqdZr1mDBtdET/ACay17QetYkmy2uzN/dqn6lydb7Z0mn+pMM9Yx/Ohph/MVKWUHlBF7lveWdQh1HQDpIuXk9L9Fytvmf9FuVz7Q932rdJkB/NHbs1zbLw+SNjQvx/bOQIbJivReOH+G3dPIpB/wCu5OSC8/0/YtsrRxHaexbYQXWsgJYjnCF0oqDiOndd4DU0A/OU4Ozu7bOOaBvzoXKOCdrY5WNOl5LWu7yiY2FeOZifBiul+lqLzPLQgUscmpgZGOcZ7wh5IbaHxOYWyOla+NxGA4cjg8uauU1kb8Ry3eouDGOhl7HyYj5QjvTxwj2tfRU9uktFHcaambLJAZWndhOZG578KVrRX06ax2l5/d651f5JI46n9npd4FDE88ccKxWxkVzt0cUdukf2bg12sRuIyNzvySMq8c7Xwjyx58otlqtk6DK25rVbNSBsujVzC6NQBGh3p7mBz8l+9dyR8SWwdQyT/nXG3jMVyx/BfvW4JNmt5H0ZB/xqbp/y4rLVjkshag2ys5PetFtlDNetfA9Q2y51t+orqdMTqCI6w8sGdedylnjKhtzYqya3EgPcG7OOAzu9SN/BZw6eJxfqSO/vtMsVI1zCGgteNW4Kl/8Ag9pLPanTVHGsTnHm0xZH2rkt93pcf0Vfgy4NiuNG2+vqwJoJwezb5pIBBznCTb3h7bpND+YM78PHz/lDue8pk4Jv01DPPR0T+3idlgDts7c9kO4ybRw3K50NukBhi0h7WjzRLuXAe9NWZ7Jc3ipNvX5ij/UK68NtzLMR3LW9DFBQO72uBXXhj05z02Xb/lwwcqJgRmGMhuNYQmj5ZRmJjSuVaFGoj9LZBZmnzkdqCBqz1QSbOXDvW1ZYFsGDcrjlMMTcckv8P4NyuGDzP3pkhGU9irETRox1XTl83quTMj0t8ruQ7AOdipYdo5p0O1dVQlaC9xHJEZD5uEPecZytZgLVsOlwxvgq9Qx/sCmPTQFUq/3Q9MFXbeSbbTY+gE34UVgaCzfuVyNmWYAVOH0PYr8BcOqTDY5mMCQ47lQrYy7mUTIPaYVGvaRBnG+UAjcRtxHTk97ktJo4m2hph4uSuuyv1JJ2tY1W2n8QiLAEPs3nWymLdwAizMdy5rFZaG9yx8n+9FdQ0Dmsl2fmpdaF1IKEwMxfhvzhOEaqW56IRFtfoc9YiAnqwZEbScDmrMMIb6QWkQaRkc1aY56QNOwYsmNg5RrftPBbYARplJ0YAye5DZG+a4d6LT7MwENlGDj1rSh9uZqpXDG+twV9kPiq1swIX+Ez8oixqJajYB1C7FsQ5LIyPnLU/wA1brVOoDR6OyFzjPJFKlg71Tm0u8ER5Kr0DPMm0/TRCOLxVe3M82oHc9X2N3x1WS3XWOGPuPvW8kTT0K3jC6P1HuWDQqaMA4HJUJWA5wUWmahcgLjjktjyyVCnaRcpWEdAjDI2oZC3/LLx3tBRaNp7k9i47MjatnU+2chdYw0DK1lcXMxyS6ZRkiYqMjMc1fkJVCYptYHFvy0W3zsJyhjHZtSgfz0X66eKZmSMeiix6rcdPq6jdWWQforpBCDjB5K6wDuUVAKqp26s4QurixCRnmmiqgAzkcuaB3Bg04C2GSWLXGPjSrGdgMJlgYe5L9rb/lSt/WwmqnBOMN5p5FVuKIaPYsuh81gzy5qxCzLMYUkYRzCmbQSqaG55pevZIoHepMlWM8kt30gUDs9yrT2S0ly1AmYnuG6OxDL9kHtDcukI7kegDQ/dNdLRBkWWYAXYU+OixEQeStHbmpNC6vDR2YHtQvv8ETq3Av2KHOGzj0Tx5AHC4vuYJ5BNFMGluClajGqvymumAAz0TXC02Fp5LZtGW9F1iAKs6B9J2ynrQ2SJo5FUZ2Z6ojLsh0xRHlkqkx0ckuziWWqOGk+pHql22VRt0j/K84HtVq+I1tY2VFtDXPGW0c7vVG78Fn4vuH8BqP7J34L021z3Ps8wVQH60uPtCN+VX7/WLP8AzASTzw6Y4Xi3kNb/AAOf+zK7stFwkGWUE/tjI+5etF90bzrGj+mQ2srK9zMOnJ9T8LI59E8MQU+HX1NJPMxgdDKzm3lhNjLrdWehWye0BLFkL5bzX63l56l3MplEanyrcceHSG6XXU8+V8/0G/grLbzdWfukZ/mD8FyigaOasSRN6NXMdwn4gvb+dWG/0bfwQie6V4LgJG5P6ARWqjazogtQwdoqViGWJVU9wuk3Tz070gDqCBucHHMAJHrP85zj9NPNECKWAdcD7F1ciPHHmXZkA1ZBI9RIXZ1NkZD3e8/irEcY962eAGYHNcXlbAGrjczm8n2kpcu/5gHvfsmev3JASzeQRBCDzLsrq4UOT0CKKKYyutyLlA0G4U4PIyBcpN5H+srrRu019ORyEgJXF/pOPiVmg9W2TSI2Na0D4tdv+CGxkeWVHs+xEbfHGNPn/mrcQPHLvwQ2P9uVHsUCur9+Swtnc8LVAdpsfJ/qM+1K7/27IPFNE2/Z4+gxK7/2/J609TQN0jMs2W0jADg810oRlixN6eeiWZUD6gc1Rl9Aq/OqE3oOWwyTFZm5oI/Ujb2jQg9lB+L49uYRmTZinZaoTKSc5Quox3IxM0A4QqoC2pJ8A82QnWKNrqWMjfLQfqSVUfOTzSjNFAehib9i27aww6PBwRsuE8LRyCvZcTgqtOEmqYCTxZ6qi4EOyUUmxjKGyp6ynZrSDNwjA/RTTJGM46JVonYuTM/optelu2qjLG0c1SfhEJ0OyDnJRAUJxh+y4rrOcvXLBTJqSZb2P+rPCzuhpJf/APIclpMl6e08J8LAHOiCcO8Pl3fiqkLTh566ZXN2Q9bIKjvzbkbpSBSWGncRpL3ynbnvhBHDzHBX4HPNXa48+gwY9pWz4hbja3txjuMg1bPJkOO8px4d+EF9psdut0FKxpo3ykytxl4e3BCSbwe0uR8G4PsVyj4crqm0U92hfD5PPW+RN886teM+7CnNYmvlWJmLeFy4cQSS2Gqt0xLxLO2ZpJ2BG3JLi711DUUpYJiCH50+OOa4ZTcdYivhPktMz5RbLXK2VEWVkLC2CQMg4XULjhdWoApbPzNyHXyQ/assI+JaAdR2n/OudtJ7O4+NI4fWsMcDaKMZ3Ha/8ynjo34od1BsootQZUUU5oYaOD6mrp3XM0cr4pJKPB0/R1oVeqG9SwGonhqJadxcA54JaDjOCeh26pt+DSeGC71sk0Yex1CcBwxnEgymy83E3zh+otksN5NLQN7SMW3RvM5zi90gO5GCAFx2n5vU44+BZ+DfgypraKS5SvZDDFmZ0kjy0MYOpS1xA6hmbc6qhb8jUTyOiOcnHRGbReK22R0ltuBus9AZg99EJGaJgOTXBpzjwQnjessc/Edwk4cpZKO37P7BwA0Odza3B5BUp9kObzUp3p4NuoQOmpWOGMYnKrXgf5Poj3grpw44tZL44XXPirjg90gaYwe/ki8LSOfRDKCNnkZmc6TQNwdJ5psbb6NmddTjNcaYeaOX0ua5NXrUtVzHAAgbHluglRs0O7013OnbCxwdUZLMY0jvS3doPJ6gwg5aORTVlloL3DW9xrie9NcAaMZ6JT4X86urvWm6DcgY5qlyRC3FGxzS7DcD9ILrJGGxk5bgDIORhFKm3R0sdTJH20sTGM0Fg9FxBOXDnjYolPY6cPjBdWY8v8mcdJ2j287GMZ3Ch2U6lGRjMZycbcx3qhM0EZwcepH6qihEFX2UTqnsWtDdDxhu2dR7whl0phTVfZsY6Nv6SbWTGF2saOzkPgVetjGm202PoBUqwjspR4FXbSQbbSkctATZ4JgtC0aCM8geivRREcwt4aURtjdJPHh7C8kNJ2zjoEWbbYRQduar5P5P9zHz+STVIgFMZE5Bdjkh1wLjDs4c8JtuFidQSyiWta+KNok1xxh2QfRcMcggV6o20g09tqOlj9x3+pZrJh5vxOPk6Y92pK6aeKPzMHrclZd1fqlJ1sJPxTCe7OUYDQOqCWF2bQwddWExwUddL2XZ0U57bPZkRk68cyO8eK5uT2yIatZnmVvo3wiNNYrzVODae1VL3FjpAA35rXaXH2HZdGWa6SMge23TYqCzsicAP1Alp36YB35DqpmyS7UN9aCkAX6mx9BwThX2a5UtNNUz0wZDBJ2T3do04d3c9+fMbJRmwL5Snph6eklmBtjdPJWWgrg1E6e3V07IXw0NTI2d5iic2MkSPHNo7z4JNGKrWeCyQTyCKMsd8knEEdmq3SkvAZoOcsxq92QubbVcDAyYW+pLJNGg6D52okNwOu4I9azYN1kHm36IbNyz1TTVWK808dZJNaaiMURAqC4Y7Mnlkc0tTNG/gqROsnwoW4YhqM9JXIix34ofbyD5UzulKO2eiiuV5oqCoqm0jKmZsUkztgwdVlpZEK+l2ceOPXy/EKFhP7m7lnlyT2zgy2UtayiuFzrWTSyTGPTTsI7KPVjU4OxqOnoURPANmmlghZc61rnUENc9pYzzy87sac88d6Tsp0l5PUagM6Xe5UXr0V3C9mNTHA+S5PnNJ5S5+lrYXuwDoY4DfmF57I3S8tPMc1Ssp2jEtxOakddWVfYcPz0Q+3u+UqRjqjVuoprjX09BT6e0mfoaXHZvrWWZGyzGDttzW7m/pDv5pkj4QqYZzBUXa3xSunfHGx5e0ytZ6T2gt5Bd4uBLrUup2wVVJI6emjrSBry2JxADiMb4yNm5KXVOkkecgNz0Qx4OvHVOk3CVRJ5N/lOh7aoi7bsGl3aRtxkFwx1HdySfIMSFx5N5JqyWaqMRHx04/oIqwoRF/nh36iMNbjmqSVZZnQtX5XRhYGAFzQXDIycZHf6tuahdGAS5wDRtnpyzjPqU9bkqEu3ND5t+SK1JiBwXt6Hn38vtQyRpzjBBzjBCaJ1kwouBE0X8plPdIzSzc4ykV/55h7nhP9BA+UtjYCXHoFtpNUVpQSAQNj16q6Y9Iy8LNNSS+TiRsTiwhxacd3NXpbZXRamPo5WujDXPztgEEjn3gFQVwKrG+n4fWl2qGpOE9sq9Ej2U0uns+185zfRxnPNJ1TnGe5NUsgFqbmurSOfaYTVSjGM9Er2j9v1n8smqn0nONwOZHJPaRUWgZgZK0mbgOPTOAu1O5srPkzq9XqH4hYqCzswc88YGNyT4JD4XKrbmljiHIoXA803VDc4zjfluEo8SEeTP8eSrx+07A9lBxKemyORA6soVZWfIPJ5ZRiLBOAtvKUQIwO8FYkcMZXCHQ0ZL292AQSrEmCwgaTjnuFLYP1kGnyX7qpN5tPI7phXJWZdkZ9ypVnm0UhHJPUoNawDVuJ5JqpxlrQEsWpvypPRNtDFPUzxwUsLp5XbBkY1E+oBNdq3CG7eKsHYFx5ELEMT+zZI+CZrJAXMd2TsOAIGxx3kLEksRZo1jV3LnNkh02QhsxKIzPY44D2nO/pD/AB1Q2VVqSVCpIEe/RU7UCajJ5ZXerd5jlpZhqerT9VKR5O9BEC3GPeizaTIzgKhbm5x44R1kY0YyuGXdAPPT6eeEMqmN7yjVZtzQmqGRkckVnWWBOHGk3u4gjcc/em1rQeXj9iVuHdr9cwf8bpyijGnI5YVeWfIp6bRxlwyBzXeSMAkEYLeaKWqzS11G6pjcWBuRpaNRJAyVel4WnMzsVTumMw+h36u5cuq4TK/zZtJQioDdfPoj94pKikr5Ip4nMeDjS7mgU7fO1dMK1E7ECt3uk5H0yE/UbfkYvAD7Eg1Izc5gOZlOF6HSNIhZt0H2Lq5ZxHj86uw7Y1A7c9jssycicEAc8hMFkpbFUUE7rlII6k6tDTJjV5u31rartdhMjWxXWnDcAPd2+Q3Pd3rg7OnCFWkaz48kt3/ZlOB4poukbI6x0YcHtYcAt6pVv53px1wSuzh9ufljwCLIOFhRdbiWaUnyqN3TUtHn0lvS7TR+tc3758VgONI/HZ4b6VAM/wBZVo/23UnpsFYpnfmvN/0Fn/OuEe00+fpD7FHCuz/SytAsyHPJYCwO8oPmeDG5Ss8g10hHeUzzPPL9FiWXDFZJnbzsbp49aaphoNmLWYHOMLNER2QdkYK3kwX7HuU1sDJ9uaoT7NciNTjOOvqQ6o9FyevksmizPAoIsjoicrss2Qe0uxb4M7ZGBlGI2kwZdsc4UrK1UKgjXnohVRsi84aRkZPsQipIW1ktgeo5OPRPVH+0KYdexYkeowY3J8pA0W6lOd+xamv6FWcHVlcJ1ZyM4z/jGVWnI39eFJUImBDSChsqJVB5+CHS7HHVUriVtaUgHxm0eLftTY9KdHtdWeJbj3pyezf1LLtoHz7oeYscyUUmZkZwh8zC3m4+5LEmyAqYDXlccqxUAKqqQlMKiZbs1p4R4aI+dDUB/wCl8slsI/cSXcIWEZ3a6pYP64P3qqZef6WVssSDHPqsoY2d87xV2lGblBj5jGqpENXpdxRi0wtEEs8g3Aa0evV+CW/iFuKNkLnIfcZC87ecnXhKsY/hm3UErgAy69sfNH70kmVrmV79s+kjHCY7apZBqIDX9oPXpwkv9FqR81niqSnDY4WHMjXPlI08g7lhKaZuKXdnXNGnaSFgBSym4vNYS5/ui3Wi2yrINsrZaLYJA3WwWmV0QBG3bsrx18lefrXGMn4upP6T7V1tu3l3jSO+0LlER5BS/wA/7Ui/+XTKmVjOVFuIN8qA4WuVlYHpnwVWh19uldTdq1nYULzl+2B2gXLjvh6osrZamhuc7YpTh/ZuLA8+K2+Cml4rqbnVx8JOhiklpnxzTTt+TYNQ2JCceJOCfhMqrC6O4XezSUrdyDK0EH+quK33erx/R5TwRaai414qe2LjGM5JJKB3KJsc9SzPnNLs56uBwmzg+40div01LXYqQGkdrBkj3HC7/CPZLPaaujq7ZVsmmrYHSVFNnenfnYn1qlJnuhyx8Xnl4P8Ak2h8Mrtw63Mbz3rhdv8ANdG7purHDn5ly7LfVwx4PNvlnZFjt5MO9JurYpkguNwAJdWTOy4Pdlw3d1PJLlE3LNgjsTR2eegXLi1ZlTrJqhwcTM7fbc9ANvcl+pcXv1vOohHK52G4CXqh2Gud0TVgWkF4V/b1cf8AHNOFODqae5J3CO9XWk8jjHvTnTuxzC3kZUSjnqT2gbUyjtmgSHtD54B5HbxK2qKqfAa6qkGt2onUd/8AGAuTAcEjorEXk5yKiHtT8w/RUvBtUJS/Q9pkcM+acdW8sFDJ3OdJuSfEojMSQ4hDZSDy9JaJnQqqBMUhPLSSiFnb/kql8WBUaofsWQ/oEIhZjm00ZH0AqfhTFBV1EcbWRFuGx9kAWtxp577IuLpXGi8mEg0/J/MbnzRt7kBgIPJFToHI9ylMGiWJa6vEjnuq5BqYIyBjGkdPUhVznqalrXTzk4YG7tB5IpOzIaQPWhVcP2LnqFsQ3Xn3FBBjgA55KVkz8TA6YD03Swuyn1Rk3cPuzbCBzD0+UV9pYWUlNOyqkhjikhle3Q14Y/no8fWvPuHHZoXgc2v3THAQeYXPyexEnS38UUNE2GN9JVStjp56YvMrNRbJJq6tK4u4pkFvttCylJjt4aI3SS6jjQ5jm8uRDspe0g9B7lvpAUesN7S61lypnUFRb6a3mCmkl7VgM5eWnA7wk6o2udITzy4e1MMwGMpeqiPjKkP8aQq1ZMjjCU6W7imlpLPaKGammmdRPlcZAGNMYewtOjbPcd8+tJjSFcawJcEGy08S262yUruxrJmwOqcueWFzhK1rQeWM7ElbM4tZS2q3W6CkkfHQ1LZ4nyPGsee4lpON9iD+slUMGjC1dvy70vWD9pFnXu3Nt13t8VHWPjrnsLJZp2ue0NGBk6d9+5J8+d0RkdjkP8ZVCXfkmgk+Q63/AJ+rHUSA+9GqOeehq46qlmdBLG7W17MAg+CD24fsut/WaiWAeq2zNMEHEl+hja2G+VbNEplbl+fOPN31nZcp+JOIJIWRSXmsLWNDWDtSNIHLB7kKYG+K2kaTyCXIb2lh15vQpoqY3Wp7GEYhj7Z2mPvx7ggT+Z3znqiMrSOYQx+QcJ6wWZ1mgz29SPUi9FOKSthqxHHO+F+oNnbqb7tkIotqqpHU6USYMotAiThHxlc5HNlnpaGaWKZ80Tnw5cwPHnMB7iuzeOrvE2m7CloIpaaJkLJW051FrSMA78tuSVImHBOV0w798akw/aV93FlbGKctobcZaeJ0ImNKNcjD0cSTyStUv1Tvlw0FxJwFcqG45IdI36RTVLMqMW13JPLQi2olCmf51/mIo0EnCpYuvS6y9WuppZm26509DUfF0cBlFM57HludbA0t2Lu/l4og+92VkUTfyipiYLkast7GXRKzQBpxjvBXmMIIaRkZO/qXZ7CW7vG23ojdR6wr3kx1vENJUxS+TXA0MDamN/YOh1OnjbpwNWNtOD60m8QVUNVep6mmlEsTz5mGacDoMFaVDRnUHY6YH3IfL47p61LMqb/Tb4vC9Etcvk87KkgnwGPvXnb9nMz0cE/2v5Slbnmi8ChohqoTSRAxzg9i6IgS7HI2KKyXt8kk5jpZMzxsY8SSNLTpa4AYDRyyEGiYBDHlWWQxZ1aNvWVHrC+sy3ZpeZTTPMskBgkd2x87YDIGNkl1z2Na4ae9MtYGj0DnCWq5moOJ5J6ksAWbzqyrcOXbJ6tFVFTMf25c5rnNyGs3wDv4bpHsYImq/wCWTZTnJ9I57012VP8Abr1DC75a7PkOJ29sYSNnBmnYd2krDrlbH00dMJI2VDIjEKp0GRs0Br8fSxqHtS1C0dnn/Gy4Vbg5uA3SR7lLFfDhep6QW+jFNUMdKAe0bpIwfcvOOJXEU+/enKr0FuHDn70kcRuJjaDzyujjjyjZzs21ET0JTvYa22U9HFTVM8cTn1JkLuwLuy8zSCfpDO+El2kYoBnqisTdbs8hlFyQ9PobnR1dkqZJrxaH1rqN8ep8DWapDL6W7O5Wa0WCreG261WuaqMD3GF9Q2OPtAWtd52RtpbqHrK81ia7IBIO++fBdJsOZu35pG+6j1V7wt8SUdLSstr6Wmha2WHVKY5A/Lz6icBKFc4igeDzKIS92nAB+aeeULurtNIQOqtSE5cLQ3bKe+GbnDabi6smjMuGOa2NrQQ/I31E7j1jdJNobhgz15JggBRdkPQaPiC3a4/8q1rIBFCwUr48xwkPYXacbnIaeau3S/WaobdGVdUK4VVQ6WJ3ZuLo2HQDH53TGoexIMbM89lrOwdCR/cpdYU7GG7RUFU2+TSMtEkvybIW02GtYwZ5Z5nkvP5duauyANbgNxg76evch9Q5UrCdpCrg7EZI6rpYxl+Qq1wd8njqrthAPvVbfVTj9n23BoDSeQRUuI5IVbxmLA5opj5PX80rht7dtdUq3B5HoEIk3Zui9ZGBnJ5IQ85aQN8HSfWsoy+g1hOOILn4/ineEjssdyRbOdPE1waOv4p0gLi1w64Veb2KejZZqG3vtrKiW4mEklzmNm0kDVj7FanpLM+JlWZ5JYDoy19YQTnvHM4x1Q97OHzLRuZ2MkUm8xYD5rdI25d6ITDgsUskgcdbvOacv83kDke0riXK18igbVslge57TBGXB0mvziPRzzyl2QAu0lMF6FraYxbJO03dnY7dx36pflGJM9F0URu88fvdX56zH7V6PAPkmBvM/gvNxh11I/jl6TTNc10YaNRyA0d5XVz+EeH9N9sn4fp7ZCLi0yVYzqidEeruhx3LStdw8aaKphEDH+Zqikgk7sO5dy7T11Wytpa02eaOOmD3adBOsO79uizV8QvELoDZX6TgkF2znZOrfHLYrgdTz+59iKhopZA5pY1x2PPCUL+c1EIHMM3Tjd5g6UFtMINyNu7/APEl3w5rgOoYF38Ll5Z8BSiii6nGsU355ngtSs020zVhywHSm0d/+gs0/wBZU2bzzjrqA+pWKcN0l2rYUMf1lV4yPKZj07QfYpMbuUChUCVjpNjVnwYglFFROvH7OkLIO08/HVG5uePBn2JZJaayTUwP87qnj1hqvT4LVww229pBcnmZjcvYXbFwI5bdQUMqaS1iWVrKwmJrSGnVuDrx3dyIUvC1FFZIK2K6CSSWidUlmpuzvNwOfrVSuscFPJNHDUdo4N14y36OT9a5cduF2opqQgkVW4zn2IFUfm3FFbhAYiQHNdlCqn8yQuqjnsbuE2UVRU08VxBNO2OQkDbfTt9a9FFq4JfFie6SQFjKd488nXkfKA4HReWWogUsbjnOkcvDkm2wWeS+3DyBtSynHZudqIHToua9VaOV3o7PTSPFNX6mantbv+lslSpjiHzgmavszqfPy/aZiZIPMG+SlmrowP3T601GWB6sNDHYTnbxqtlMXH9xakmoOWOyne3YNqpv5IfYqX9Fr7ehw8A0VQWGG/B3ykcTpOzAbE4xayHe3ZCrnwVBRwNLrwxxw0u8weadWDnfxS26eQh7BI/snODnx6yA8gYyceCO3HgysoooRNXwN8o052c7XraT9oC5ZXjyV6iysZI+IXBhY30XbecgtVQRQwyStrGuezmO9Fqqw1ADSakZxqO+w36JZkGHEk6s81aidmtJ/nSI/q/an620fxpcoaFkgilk5OdyC8/pCPjKLw0fanVr3wTMljyHMzgg+Ca5aDsvBleymc8VNMQ2JsmcnBDkDr7G+mOHTtcf0c9+FYZ8YV8sVJTznOns2hziGkDkq1Zaq4DMlS0kfpHvyoRq2wXKihbhv7IHnclR8nH02KxWUk0bXSF+odEPye8+9dEIzEKgTFX6DwVYyCNbJqoOb1b5zSMhLjU11j4j8GloYI2dq6uqA6THnuw1mMn2qyEFWbfThRYl205WUMdIyBIwdCcFMNvewWd7tt5CfwS204OTyxkLEddLHT9iDtqJS2r2W47xX22qHvc9rwMl2ftRvg05vjYxuXHAHsS+Zi4sAGdj9qOcMl0N+NSwAdk4Fw7t8LLx8FeO23EeM4dNTT7ecGFp9YKUcYT5xqzNe8gjS2Vw9h5JEO6zgn4l54+WsLKws81dzMhbharPNLgbLoFzW7VgEbd/pv8Asj1xh/zfTO6ZeF2tv+m+NI9c4C34sphnfU8pF/8ALLStsrQbLOUyDbK25rRRpSyDtwVfrzbTV0dhnqYqiVrpJTG7zSzbbHrW/E1x4qr6I0E5qjHGCZXDIBVj4Kbgyh4iucp0OkdQvDQ4ZwdbfuT9xDxEY7BW0NtmnpY+xE09RHbxUmqmfza/PotHTC4r+OR6vF9Hn3wacG3S7yS1cFOSwHEYdjf3oBxDRMj40v8ATCZz+zklYHncuDeSLWTii/WSPySQ1sVLUjD4qcMg1DqC7ct9ircW3q2Xu/VFZarGLa/ycsnjY8va4gYzvg7q1Pujyz8Sfd2O+JaI42OrC78OA9i7wWLs8fk/b2ddT3fUtuHSBC/1rqnzVwHmgLtHNG4y7sXbIJQ+gEb5ROAXMrAZW6gHFwwEAqtoXZ8UfrpHlwaeXVL9Z+Yeeg1ZTV9iwHwi4Coq29cA/WnaDc4HNI3CZArKnPVoH1p7psYz1W8nsVEI/RcO9bvBGMBSEDGSuz9HeoNDJPRcEMePPKMPDfO8codNEA/mmAPW+bSSAc8H7Fcse9npcfQCp1/5iQ9wd9is2F2bNSn9BU/yyDBSvwOXQomzSRktONlRphmDOndFmRkHGdtlOWqVW6ZrMt6oZVlxicDyRmrjHZMGeZKDVfmwvz15IgEDicjsYB4uSumfif0IB1BKWF209JyZeGn4pqgY5OaUz07/AASrw24dlUjO+yZ6dRvHkCrXAjOFHbLRhGnC2ezPVQCpU7NwEt15xV0pHMTJkn35pcujdMlOeomblPVmj8LgeYV1hB96oQcs9FeiBWNdchTA71OzP0lrp8VmjVapGOSoSDHNE5R3odN6kAKo3BtxrG8sliJtfnkEJp/861Q/VRWMHuTWgq4wBbudjmFrGCBkrEhBS6FOoe7l1QqX0sojU5L8hDpRhPVmNaMgVswzzxhE43IPSuxcXg88BFojvhZYCURGnC3Mh8fcFzi35Ld0ZxnKRofUHPJUJir8wKHzDKerMUGkfGv8xF493ZCDj/On8zKMN25J7MWo8rq/ZnNc4mbZW0no4UzKE+k9EPlJV+cEIfKmgqpJvI0fpBP9CQxrQ3kQkF4+Wj/WH2r0KjZljB3IupQwwu1RMB6K5E92cbYVFgIYAOrVcjYcZypYsoVrNTi0HBKX62NzYHOLsAJlqW+dnrulu5nXSSN5FbUti5ZSBNVZ6zlNdK8dyUrPntak905TVTAjGeqa7KjkJ2x0XKqAETnHbK6Q8srSuacBrhkFTbherCO/kkniTm0dU4VZdlwSXxGSZGAdV0cZLLNA3FBF4jZFYAENoceRQt6gIrTtzyS3LC9E0LFSNLcLeMELjWFym0KkdvhCLucU4HUopL6WUIvDvk429cq9CrdqGGM8EwQ6vo80FtrQ1gB2RuHUdKy7BFjR71wqDhWWA7eCqVRA5qZwuZyHTkHkVcmKHSnCepQu4EasdVf4f31+B3Qu4OzNsivDoJE2O9WvHxV4/b1Lh22U1VCyWqqXRN87WMgZ281MjrJa2B0Utz0n5rg9p7TnywdvbhI9HvEGOyQeSYbVQR3GodCZ2wtAyC7Bz7+5eXar0KytS22xNfIySokzmQfntmlg7/ElKF2p6Cn7LyBwfrbqfpJOCjN4o6Sjgo2wVZlfLT9o/A2a770s1I04z5+BjzltIZcBtH/aqu9qeKcZ1Y/xske0b8VVw67p5pOWcc10cxOM3QXOzRU8TPI3ZEemTTE3Dth4+C1lrOHTFhtLMJtWoydk3D8EHB38EDDDo5NXbH0srk6rq90rI6mB7BEGk6STpA5Dfl4pXqXb4CPVQzG496X5vRyeefuVqI3efwgOvIA3Jm2969LpZnskjkaAHMeHD3rzWk3vURHLtf8A5L0qnbk4C6OdHi/Th+V1WJHuFDARINMgD3jWM7DnthU7txLUVUHYuoKZgbnBaTy87b60LLcc1Xqt856rix0TIHXzvqH+ft5znf1j+CTr1k3I+DWhNlR+cSjeHZubxnljK7+FzcoeoooulyO8H55q1K2p95mrUrJB5pKQut9ZVtaSIaOAYzy1OQ2P89N+v9yu0stRFDPTxv8AkpaWEyjvw7ZUY/z0/wCv9ykyXUrLSsOUalY3mJ1j1N+xLX+lyfrplnPnt9n2JaG9W/HVyevo1TvQWa6OpAfJvNeCzSHjzfrXCe23GEOk7AnXHrBMg9DlnmrdBxHd4adgbVB2JHSHzB1HJcKi5Vz2Oaaj0Y+zG3ze5c+S6u0AddG+MZkJyhVUfMRSqmkmxr35/ahNURoXRVG0mC2bUsY64TFQ01TVFzKYuD2xPkJa7GGjmly2n9jsPTATBSVU1KyYwyFjpIzG7HVp5hRvB6S3r7Nc4aqSmqJN43CJxD9gOmEtVrJBzB96M3G63CsnmdUVGovcHZ5ckAqXvd6TyisNtOhNQSGO8U72w5tVNj97ASPU7sTtav8ANVKemgKlvRa+1o7asojWUnEkjY3OfUvbyae05YOBj3oc7fl3bohV8UXZ7GtLoW6TkYZ+iG/dlc9oXiS5cKK4xemxw83HpFA52uYSHjCLVVyrpfTqHf4CD1DnPeTzBPVUpCd8coCG3Fh/V+1Orz9SSYtq4HoNP2p2Ls5wOaa7KNXTVEWHwFzZmZLSzptuqdXJWntA58nXOx3wicFYaKpMoYHjQ5uD6lyrb2+VzzFAGAl3N3epeVNKdWZw7J1FqqohV1Mj24OAqHmqsJSotTfVvZ/0XWiPs/P+MKkh/wDNjSiEz1Tw/wCDy2wNOTFXVH/FGw/crSlUrzfNWVmbHm+1Y5oKh3Z7MKrhW/mKqngMtOlwJRi0yOMFxmi81xDSP62UGcidqqBHDVsIxqasv9VuOckwcQ1Yq43TNOrymBspOORCUso3UXF0tlo43RNAjjdEXDrnkganxR18G5rb5RZGywsqrnbLLVhZGyA2W7Vot2pAI23Y1Q76V64Qg+QUx6DWu1u3kqf9meuMOTbIT3F+Ui/+W6mVMrVNCDfKjVhZCJD0H4K7dHdeIbjTzVZhIoXuBY3fOpuyJcY2u+2WGompq6ekgkIaBE8jLR0cgvwYW3iO6cU1MHDTI3VApH6+0mEQAyO9N3EnCvwj/Fr4ro+hMcZ850lU04+tcF//AKPV4p+BH4FsT7s6pq6l/amEZLJSTqQqtfovF1aSH7Pa0gdUf4RukFiu8tFO6CpD24LmOLgFOLbfavjBlztNYx3l7HmSl5Fh+l6lSsz3R5foRLqT8SUf1e5duHh8i7xKr3M/5EolZ4f2h3712T9XDh6tu7QDzKNfMJ70HoAGtY8cxzCM4PYB2DgjOVyyeNCa3eRLtaCKWYk/STDV9m6TAel+5ebSTjrpJT08y2xf4VJ8sl8QnqmcScdUhcLuHlsgPUbJ6pGZbkE5TcnstRdrnNbjwXUAHmVz0ju6LoARjIxk4UMPCnI3TzKp1GdWeivzMa4gAnJOn2/4CHSEFmCN1sAGr/2tN6nLrw+f8iUh6aVzuG1JMTyLSu3Dzf8AINIf0fvV/wDLI9mekPyWMn3otE/Ty7kFpxhmxRuENyADkluQoSbFWreQzJ+ahVRh0O6KVjHOgBaMjJBQypbqj08jsioeecTggxD1pZTRxTs+P2pWXbT0lI9w475aoZ3gEJrpyEocOk+WvH6CbaZR5GaJRlbucVzjWzuRPccFQa4zpdvWzY3DpK0pimce5Lt7/MtPQPanqzBunOY8hX2eCoUm8G3UIjG1K1vlYzhZ0O+iVgkatO+fUsGSrzEqhM9yIzDPJDqgEDJWwAOnd/lypHe1pRuJ47kCgIF/mB6sCLRlypaCijHZbgBc3hawFxxjry3XaVpDiMHbntspSYPnblDZgAiU2dGvI0+tDKhhHVPUs+FSDa6nP0UWj2dlB48/Gv8AM+9FmElbYovBgLq/GnGQq8DtXL1ru4MwTnkMndTMoTYCGSnHNEp+WehOEMqTr8E9QHDe6bfvaMMQZu11GfoIzHlPYq7CfMxut3gLnCuj1OTKFRgIZIr9Tq7lSe1PHlipJ+djP6Y+1ehUJOM+peeyHL4/1x9q9DoQDAD1ICLqUgfg+U5+oIiQ1rPMPchlGARnU7CJxtYxhw8OwMlS8LKdWxoaSXbDKVLjnsX+xNdbp7F23elW4lvkpOdyipLAVma0vqjn93cmqlaHafBKdlZltQ/POd2E00L9Bwd012VHImaBhvPmuFc7OcE7LqxxxnBJzjkq1XJnVtzUzlqqYdROeaTOIf2xCOpTpUu8eqSuIDmthaOY5rp40rLtFtEwHuCL0qGQtwxuETp9lOxI8irWADJVCsOURyOyz0QireUhg6U4QO6O1SRjO6NzIDXb17GLopCY7QBGYDjT4IRQIzC1JeWiIIHVUawhXPOxndDKtxHNJBw2cgIfNurk7s8lQldgZVKk0HrSHTbFGeHCMTIBUO1SuI5I7w4d5R34wq3+q3H7em2u11VdTMngDSBnmeg5o/Fw3VzO1xVVPIdcbPM1jd4yDy6hL1mhu09MW0MhDATu1w2yOm6YoaDiam2jq3MOGjSyrBOWjDRjOdl5VnoVcK3heuic1hnhcM6M6iMeO4SdcKeaLHaRObnlsmmttd9BcTPrbGwNdpnBx3e1Ld0gqoHMbUy9oXDPMpqSyxVtHm8XVwPUOT3RvcWDlskKgJbxhWeOU7W9+W4PNdHMTjHWBujB5rYjfC5NJK7O9PPRcqoRXEMjx1GUuVTsMOOnNH64k6ie9L1WMMl9qrT2lcjUG93h/lPvXplIDqyvMbfn43gP8Zlem0hycLp5kuIQz9JVKnllWjuqdS7zcdVxQvIFUY1pNupDrpOQm+pd8okyuOq4zn9LC9Dhc3LKsoooujHK70355q0O63ptpm/46LRZgOcJPyv+xxD61Ti/OVP6/wByuM83tc/waH7VTh/O1A/T+5Q0rqVlu/JYcpGcc1gZqPTb6m/Yl1n7acempMM/pZ8G/Yl5n553rTx4NUxUmexWalxGcdVmlHyPrC1qUiodIUNqfQRGVDqn0E9S2H7b+02eICNM9Bx6INbTinib3I0wHsT4qVvZ6hcriXuPRD6jdE5m4znqhk5W1ATUfm062U6rRSgb4bhJVR6GOqbLC8i1wBPaPDK+xVUqnKt6t8ZVCqcSMqK0hs4A5qhIQrtS7KoPVao2c2EeWexv2p3CRGE+WewfanppBjyDuluanpzn2Gem6GSkIpU+hjqhMxSwfQ+pwVUz4K3OqWrxVUplSBwjr3u/I6mb1FbJ/wC21AfvTR2Ubvg0imDflW3ZzD6jA0/cU8kr6LUxzox4qNW0rCGNfjzcuGVqEFZOzN1UyrUnoKongMlZjkfHnHzhuosYRPk0eHZ07nQtiHogrGVoAtkYyZ1ss81hZahjZZysKIDdbhaLcJAIW0/KVI76aT7FxgIFsjHUvcF1tv56fxp5PsXGHegix0keSlxf/LZRQKJsQbZWQtFsDhZIN/wfVlbRcQ1MluMvlL6J4Aa7Bzkbq7xXVcYVdJNT1xqNDBl5J5qfBXNFBxhUSyNG1K/Gd+o/BejcSXWevtE1rtLJIGdl2tRNT0gqXVUh5A/RA8Fwcs5yPT4o+Dzn4NuFKqvq31r6VlQxhIcxxI5c9+vsS1xA+A8R3Wanc18YdIyIjOA0HGBhHbXc+I7HK2jlmq7fBOHDMUbWSkHoASscZw8GiYu4TfVQtZEWVNBUxgmJ7R6QcPpFWr9tS5frhKuQ/wAh0bumSFYsP5rC4XI/9XqT9fH1LvYfQPrXTP1cZ5oXDs9Od99vYvQaVlkkvN67fsRCWkU2H+Y09470n0Mdn09s6dzHYbLpLXcwcY9yNxPsIq6psrJPJd+xwM4PzT+K45XrgFX9h8VxPaGeUOJBGdwOpSfc3HyeoPTSU4XV9pZNKIInSAgvc52RnPzcJLursUVQTywrcZLAvDAHl7z3DdegUUzQzBHNef8ADH7dlHeE60rSMZPJNyeyVH4yCMk7acq7BHRmnZPUMa8tq2RuYH+c6PTkjHrHNV7RFRVJcLhVNpQGAjV87ff6kSraazxQOZT1DXz5Y4SCY6dOCc408/BQ1aHK4R2ki4inMeGta6MgnL3BgGW/zs80qznztJ3KZ44LA6FxmuDnve14YPOZ6s4H2IDc4qKKRpo5xM17fOAc4438QOiyBPkvXIg0UjRzwVY4dI+IKQddP3qrcH4geSNi0ke5Z4ckJslPv6I+9dP+Uv02QA6OSbqGrpIRSmSJshbJKJOXmtOzfcl+zUPlfZh1ZHA3bUHuB5oxQ2uGWtfFU1EMTRqw4O2Jz1XLZWGL86ifb6x1OAwCsBiZ10Fn4pTnLgztSCOSdrnbaBsE7n3VmrIIbkHcOwfUle70tNBbu0gqWSHzfk9WSmrIeZ8TkEMOd8pWKZ+J+bAlgrup9UBfh92m4OB283CbqQlJtndpuQx1CdLfHPUzCGnj1yH5uQPtUOVkQMU1NUTRPmY3Uxj2NIyM6nctuqMP4avLamelLIO0p6c1R+UPnsGdRb34wVWoKW8eQVNup6LBqWsqHO1t1MbGcktOdkx09Rxdc3TXKO0wNkkgFvZLJiMwMDS46WuI5gnOVz9pP0kiTN1M1gHT3pbu5zSajy1BPV24bvFttrauqhjjY7ThgnDn+cMt80E8wkS8ftF46gjKpXyWfAzRPHZNGeiKRHl4pdopXGNpHUJgoIamsnbDSxte/kdT2tAHeS4gD2rJ8NwSgt89XTCWmhEgM7Kb0sHW4ZAwd91bn4evEM9bBJTAuo4fKZn6jp7Po4Hl7Oa7to79R2CWPyFkETHx10j3TxiWMsGBkasjmjUN44vv89yfTQt7C5xGnlhc5rAGhuppw7BwAM58UmqYRZmhvpbIVWbNx4ozdaGuoOy8tdE3tOWmRrse4lAahx67p4SkCjOOIX+LNkZj+o9UCLtPEPrjwmG1wxVlxpqeoqG08UjgHvlOlrW9ypYojboWTV1LE9ge180bXDUPOBIynabh+wx2Hip0zpWVltrexp2ufglpdiMD5rsjVn1qg3h/hU0b5I+KofKhG2SEOyG9pvqa7zc9ByXantXB0ttkkqeKZROx7tDhqjbUZLcHGCcgF+/IqGrVqBcc2yltl+8loadsMbqaJ7oO0bIYnEbguaSC71FJdRknA5+tekVdv4AjYIobi2qqQZC+WSSQNaNWGv2afPDNscklX2O0isb8Ulxg0YIdnOcp6yS0F5n+dW+LDj3oxTgE4PNBCSLtCB9EozQRPqquOKPd8rg1ozjc8lS3omGKyW83K9UdA4FjauaOAuHMBxxyTJBwlJPwnXXaOsBqaWtbS6MANBL9DdQ559mFetHwd3JkzaiC/wBNS1sRfIyNrd8sdhrgc9SNlrX8G8XwVMlrM0nY1E7JyXzNj7d5Oe0a0uy7ST6lz6tWulHiyxv4fvE1rL3Pa0Mc2RzS0yAjng7jfvCUpgdWkYJ8CvU7vwhc7hWPrbpxBPU1Mp+TmnAcZWD0SMu29q87v1uFpu9TbxOH9icNcCCHe0KlZJaML/K6s8WbIzEQeSCn/OsX6qMQ+bzVZSEYtujie4Akn1DqrtXb7hA+pZNbamE0rQ6fVE7EYO4LjjYLja6eWepgkdRV00Eb2ueII3F4A3IBxgHG6cK3i2zj49fT0NyZDXQtFIypkyWkR9mQ/PpsxuMKEyvFdef1tNV0srYqylkp3uaHgSt05aeR36IRI7xTlxPdW3WKhbSW2qhfAwiZ0znOL3uxlw29EdBySbVQVFPJ2c8EkT8Z0vaQfrVKyS0YpvI7SMfpj7V6LQEdk0Z3wvOXbzR46vC9Ct7CCwMy4nkAtuahmooTLUxxasazgDuTLTUMjrdHWF+Q9/ZmMNBPqS7SQ1kQhmhieyQedkYHRGaWsnjdEyJ2gxyCQNz6L+/+5c8rRAXeacw18tO3ztOchJVxb8kRnYFP9wpbhM985pXz6ubuQ96QbqCGPx0/FUqSwTY25imA/fnH60xUjXF+Mc0tWBx7Oc/xjj9abaGGpeGzthcYznzvUtvLKmWgtVxrJ6anp4gXzRGYE9W5xn3oBcI5jE2VzCxjnOaHd5bzTLRXWvtVRQvgpWNlipzTRtLCS4FxcCR3oLcnXGWjjjkopdLJJZQ4ROPpOx3YSKYUKl2UmXl2q6Rg805VeuN7mPYWubzBCSrnh95jHVdXG57DcGCxoCJUsUkjg2Nhe4jIDRk4/wABDYQdg0ZJTNZBW0FyZWS2urkYxj2kMiIwXMIaOW/NRvLKww5kraJshifoccB2k4JxnHr8OaE1Q3xpcDnTuCN092rie3Ulm4ft9VFKG0FUJ5ZGxgmKME6SATu7U7Jzjkk/iivpa3iKuqLd2j4JJC5pOGnHiB9iSJUmsRGl+ZyCVZDrqcdMIzLvyQVoEl0ce5dVEDHRBG6SGSpmihgbrkmeGMaObieQQm2Qy1Mwhp2GSQ/NamqjorlZKmmutfa5BBTVEZIkOkFw84DPeRvso3k8QnxfXfF81YKKU08Epge8DIDwcEeO/cgFxhqaaofT1UToJYzhzJPNI96cYuI7pS8N1dDTUcuqrnbVCoLCeyHaatLRj6QAJJ+b4pc4wvLb3fpquC2vpacxsZHG7LiAORc49Sk08xhZkKoTO80hXHkofO7AJPRXr5RB37vdhHuHd3ux0wgB3cT3o9w2QJJGnnsq2j4rcft6TZblXW5gbR1PZt8WA5R6XiS9yelUsZ52rLIGB3vwlWkIc0Nzgjmi4a88yvLtD0KulXdblKx2qse70fRw3UR1PigVVI+VrQ6YuLRjLkRk9AoW8F5cGgFbSC2krUJzxfU4TvSjT6KRacmPjCpHLmniicHM3O6vzF4xljsq08HB2VeLBGQ088cwiccUEluqJXanPY7DT0JxnHfyXLq+Fqsb5rg7ZLdacRzE9xTLVnW1zn5aPUla4O+SnB7ircftG5MtY1XWD9dek0fp56Lzezb3WDH0l6TRtPcr86fEI4GM42VKqLDqwefLbmrmTpPeOaxcYI2Waiq2Me10mrIcCMjoW9644WkqT4MiSKs5rpiOrzhOcpy84SVUEOq3kctZ+1ehwuTlc1FFF0ud3p/zzVoulN50zcf42WmEoN2XeVOj6GniVeE/Lz/rqwN68noKaNVoN5Zz01rnK6u25qBR+/JQLNDWreG9ejfsQCMkzHHejVbknA5jT9iCwg9t7VSDVMdMT2TQpUbe1a0pJaAOYWalwJABGynqv4HS8soZU50IlMRpwhtT6CrUtjBbz8jGjcZzEQOiC28fIRnojUX5t3io29nqo1KEzovU4OcdOaETgkZwtq0KqU0WLJt0I7uaVqkpmsLsUDPBUt6LX2M487KqVTDo3CtB2eRVaqPmkDmFBSQecA8lSkCuybgkdFRlJCrUllZh/Zh9X3p2iJMTXDlhIzc+V56Yz9ad6ck0sZ8PuWXFJYqC48kMl25onMhU5B5deSnCilUEBD8q9UBx5KhhV1GVXu8E3MLP+iUtz8qLzy/3dKWE4xBh+B6VwPni8tJGOhgTlgqzF3kce/znH6ly5rEjz2bG9MkrLStKkh8xVFZkPmKvhPAZUUUQ3WVstVshjZZBwsKIDdTCxlbZQGy3aVphbNSAQtgJnlA5+TyfYq9Of2APBz1atX7ceO+CTH9VVKfag3+k4e1Yv/luDhbZWi2RqDOVtpWimSiQ9A+C6ibWcSzxiRondTvDATgZ9qYuKOE71aqSrqqe+sY44BbTSOZqA5pX+C+1Xa7cZCmstbBR1ggkc11QMswF6FfOAeMYqSfyzi20mMFwzrdvnn06Lg5Y+b1OGfg8x4M4fq79eO1nrnCVnJ73F5Hq5oXeqR9BfLvGAWiJ72vDubzzwSrtDcpeHeI5WUVVT1p+e6DUA73hEuOp6CRkNQJQ66VkIqKuNvojLfNPrVKzPZHl+pKuAH5O0h/jfuXWwg9nlcq//s1THulz9S72DeLHVdc/VxvRLTTQzR1Er3ODqeLtIg0ekdWMbpmNqom0dpmY+ad9Q7SY43gEEjp/elKmADQ1ri0OZpO3tRjD2hskcrmvYctOfRXJMKwH3ajpfKK8UjnvihJEJcdyB3nkke8gi3znPRNlwIGWB7iHY1N5BKd6OLdOFWhLBfC/7fk/VTvTnCSOF/2/J6k7QJ+SPLKi0Q81oHJvIkA7Jmp7TbhWVNLNUGHFMydpc4EEFmXZ8cpai1BmCF1EYI+ULnZAB87fYYXOrEiApaGast0HkxdLNH8s3yjGo9Mn5uEq1LgDg525edqRJ/pucA1vXkhs7WtcS53uREDQi5kmlJA5MOVpw1vZIj03+1bXAgUkozuWlc+Gj/kKMfpH7V0/5SONBj5zu/kE2Utl7ScsdMwjs45MnODqGSlK3NHznYTNT1cok1NO+gMz4AYAXLMarEtqi0CoipWxTDMwJcHNDdIG+5HpJTro3RPc14LZQcEE8k0VEsgjjkDnNbG0hpzySxXveGudKe0e4Zc48y7PNFRLz3if02pZTNxPu9uEsrvr9UV20nTcYyU9UFTPRzOfTzOjc8YLtIJSFbzivYU7wnzsqPJAg7UdbxPXtpKenmicKozNjxG3I/fGnAyRuikdZxjbLZUtZfB20FZ5KaQya5XSuGG4JGCCOhKUqK7VVNFQmDSw0Uzp4tTcnUcbZ7tt1bl4guUrCDK3tH1nl7pdA1dr0Oe4dFz4r2bX2S9UV3q6avuTpahh+WcxxLJCG4BB7h4JFvAPkcxThdrnWXasNXcHh8pGBoaGgDoAAlG6jNFODzIVKJWl1twJp4yBsQmS21lRbqgT0UgY/kcsBBHdg5ylu1yk0cW3RHIRgZ6ItAiTZSycV3iopKSN7JZZ6cua+RrS1zGv31bZJ1b4O6tUtRxZHBTPhuTBNVVhpm0zJAZGPA0kOJGA3Hig1Ffq6iqLZNSlsbrc1zIvN9LU7JLu9SnvVdTvoXxiEPo55ahjjGMve/nqOdwpYprW9V12dPJbrnUPmdA8sOrGMjxwlaoGOaPXauqLnVyVVSWmWTBdpGBkcsezZAasp4JaS1JtxC3xai8WQckah9Fzs9EGlOOIY89yLx5VbkMtjpYKltybOGkxW+aWPU4NzIOXNN8dt4UbJw1VMhpp2zQSzVbKiV+zGM3LsH0y7kEgQk6gR3YOfnFWcfJEYAaTn8feoYeLYtXPyP8AI22ujoKKKqqKid5kjOJuzGzQ7u9qU5QAMN96J1G53eSDnIwMeH1obMmrDLToY7a7wE9xRSBzg4PY7S5pBafUhcn+dYD4FE4Fa0eCmS2UDqqjulcXysfbqQTNaAdjrAwTz65TtLwha4Ltbm1lxr6ymqKGWqE0OkOj0/OOecZ9iQYJ5WRyxxzSMbM3RKAfzgyDg+GytCtrA3T5XMGdh5NpEp/NfQH6PgubFonEu1voYbFaq2BtY2asDnuZUgYIbsHM7xlLUzRjJyTyznBRWrnlMTIXTyysY3RGJHZ7Nuc4HcM596FVBOM9E9YTtOhJ/wA6xeoovTEDnugpJ+NYT4FGINlWxD5Scd35tZ2tHRUwc1okdHDEQ15EenJ9TVcqblcLvFQMi4Oo3yVjTDA7siRVNH7m0uPm8uaUbRVw0Fa+eSAygwyQ4Dsem3GfYj8XFjY7XYaGpt3lDLVK6Z3ygYZXYIZyGwbnkoYtqpd73dpopKmWx00DGyyU5k7M4DtsM59OiUbrcJrpW+V1DI2SaWjzAQNkerOIO24Xms01L2j5ap05lLzpGo6idPf05pVlT1JaVPH7IiHUPC9Gt8r4JI5IwMs7150CPKmHprH2r0SkAPJbdtJNNPcrl5rw4FrW6XYaNuns5o1FU3ieZ5DH69GtwEYGB9L1oJbaptPSVY0Bz6gNwDyBDwd/cj017E0+o0+5pnRZ1EZcTuThRx0aH3K83lsInfVyMEm58wBp36Du8UgXI6mS/wCOqe73WCrgo2mBrXws0lwzuO4DuXn9wLi2Ro5hPSE7BVg3hlx1e7HvTzbrpURMji7KIsJxoLMpG4fIEAJ5a3Z96dbXoZXU8jt42SMc7PcDumvDKyN/HNUyqhqxJGZoQzmMgBvJaXnii5VUJLn00WGOjJjGNidWn+9XILjTusclK7Dah9Tlkmn0Gl+rUdvZhD7vW09TPdp5JWua5hZAdGHOd34Awp4rpEuNR5XUyTyRhjj9Ek/akuu3vjB3c021gxqwlKoBdf8AHVdXG5rD8D+zmEzB5wxsnO2cTX9jYIoqcvc8vZG6MPa+QY3bkO+bvv4pJiTTY7uLdW2ufybWKJ8peC7861/MeChYVkw26+NtdHVzu4R7SA6YnvAewSv1Z0ybHWc7YQLii/0l2M7ZbNLRSF+tjcNBb4HzRv4q1VXplTQOhkkq4XVVx8rqjHJnS0HYRjoQlviC4G6Xiori1zGySEhudwz5oS1hS0+MAZCBzKEUnn3F5RKd2M56Ibb/ADqpzhuuqviHOa7fVVVK8yU8pjlxgPBxt7k5Ul04prqSnp21UlXBNUCnYw4cXvA1A775x19iSaYFMVFc56aKjiawaKap8pa9pIdq04x9S57K1k4C+cZ2u21sElLTyw21wNSZWscWEuLi8b+cHZG7cpWufFleZTT3Kxxt7NjexhcXNEeOWR1wpe+Iam5OuMk9HTtmr52PlfHkYiaNomj6P4ITxHeG3q6isip3QDshGQ+TWfWiI01pA7lUtqqySoEbYtfzW8hsgtUQGOyeaITEITWO8zC6KQgoI1w8Samb9XKCozw7+2pR+h96e31W4/sfKE+cD380aads6kEojjTlGW+lhebZ31aTgiNxAQxpDHE88onOcwu3O/ihrsYJ6BFWWJ5IHGVRjr+CdreC6drBuXpGiy/jKUnv+5PNCcObJ6JbjGOavzF4zhFYaxlB2wAI0a8ZGfUt47bWzwyhsojjbIHBgcPO8z0kMgpql5pezie9sxcyEBx9Ic+q7tt9U01z9PZmjx2jXSjqMeb3j1LhX1Qvtr+LqNzm1McwH0RlIdxceznPrTZd6eWBkTpAdMoyAXZBA9SUrl+ZqPb9i6uKPKV/RVtGfjWHHQr1S0Ujqs47RrOXNwHNeW2ME3WPK9MtkRmljha0B8r2tA8ScKvOlxGCSzvYx73zMa0Rsdu4fKDOCPeqVys5NAx5r4jiMnQ47ZzjA7/YrLbXUz0NZPGGOZTOI9IjAG/s3Qa7QOiZEBMyQSRggNz5ozyOfuXHDoLFUzsnu1HHNJEm8zyO8n6041UjtL3HfHP3JNJ89x716XC4uZhTmooNlfXOs0ryJhgf4wtFmm/PY/xyWoWA2Any146imj+pcaf05/11Y2FfL408aqRPAdMc/PUMK7uWmoNGScKag7kcqvVOLWeb1SxAa1UhMriPD7EMh3mPrVyR415Phn3KpT47bbvVog1TRZ4IqmupaWZ/ZxvPnPHQLvcLWxj60skb8i7v5fiqVMxxgYWEtJzpI645qVAcQSXO7nfpHOFCZX/AqcEIbUEdmiM53x1CGVHoY6q1EpMlsINIwHmjkWNGEBth+Rb4o7ECeQzvhRspVzNI2ZtS57tIiZ5viUFuLI2NYGOJy3zvFEatzyw6XaWnZx8UIqc76jnb3IrJp8A1SmKxOPkIHsS7UpgsO9Jp65Vbek6+x9oxzWjYBUVUcRk0B7sZK6KtJ6Y0uw4Hp0OVz6t7c6y3RRNrgJBmA7b+kl2ZEZzL52suOrGrxQ6cEDJGyrWSWU2/tjHXSnOmcTRx+pJg2q8/o5TlSAmkhx9ELbso3nd4Ko2nZP22p2nRyVudrhzHNDnahq84jOxUlcVLhCxvZaH5yMoXhX6kPJcHA+CH6296pCUwrJqgd/8A0vqY8+b8Zxt/9InP1FKmU0U7Wn4Maxwd5wusWB64XqkpQXpIsUjJSPNL3MB/x61xarMzs2+NufMExJHhgfgqw2WsdA0E4PLBVNW8/YVUTwEUUUQGVtla5UQHRRRRAZWy1WyA2ytmrRbhIBS0AGv2/eJP+VU4v2gPGZwCuWYgV5B5mGQf8Kpxf5vYe6d32JdX/wAunmrGVhRNiDOVlarZZINHBb6+G/CW16u3EThlp33TXcuGeOrxRSxxU887WlznaTjAO+fal/4N7g6g4wppGgDWx7S0jO4Gcr1Gu4pqa+WG1xnsqaOGR0rIa40ZllcfNcXY6DpyXn8s5d6nDHwec/B9wJV3e+S0tS400zTjSG7hVuMqOmg4tvsdLUdqaYMibI1upr8Ddw8EOfNX0d1bH8eSMLnZLYqmSQ4z1c3miHE98r7lUwRup6WmjpKIAR07MBvcD3lXj7Jcv1J9dvwzTgfTAVjh8HR61XrC38mGb79sNKtcPeg1dM+nEfaNurSjABMWEJouTT0RMuIYuWTwAXDUZth1wlO9k+QT+pNddIe2O3IpTvZAoJd+arx+2WD+F9q6XPcnanOo4CSeGN69+OoTtR48oDc809/bKjDN/pLcRg8vuW0LQ4ZG67ENb1XNJ1F7Se02QyrjxK4ZRdxHn780Mqi1znEHmtBcuhLYZM7eYtOG3E2mMD6TvtW952gkz9Arhw4cWpmPpuXT/kh2ogXDOcckz0rQW5G4SzbyC3ZM9GWthOTy5+9c0nhrUg+QHbkTn1JZuXo49RTNJKHU8g6JRuUmf8dFlWyReJSO0CWkwcRuzJgJfXdX6ou1IS2sj9ad6Q55pFpzirYTyynikIxnvU+QaKRAk4HJWg0LjAAFYAI5rmDlMPk89Uu3TenlH6KZJWnRyS7cR8jL4tKevtkudpdmiiPcEehfqZgJetBHkLAmGlLDyP1LZ9iFphK6b9Assz9FZIA5qbXCU4QmrJCLS4KE1gO62Gz5LFQcX+Nx5YRiMoLVH/LEPijMSrYorC7HtVtx209FXjaBpyu5GVLAoz5HNDX7jJROo87kqL2jSW9VtQCvJ+Mqb2orAhUu1xps+KJwk5x1VbemaMQuXbB71yp4weqs9k/6KgZRqDnkh1QRox1ROZp7kKqU9WA+f8pQe1GISc46oM7a5Q+1GYd356KlvRV+Nbkk81rEu2kBSMGVCHynCK1IaUMmAT1Kp/u0fi8fan6he7DT70gj89D4vC9CoWeY0Y3W2VqYKbJY0BEQMta4b7IfS7YyihwyNg0bqCoZUuBaS5wwM9UpV582V3em25tLIy5nVJlW97opA4pqFsG2HPkQPe5x+tOdETpaDvhKFhH7AafE/anGhAJwFt2VE9Iact6jGO4IXX6RCcjGTv8A3Ixpwg1yPyeOqSDSU615OcJXYQ/iAk9OaZqvzQSUsU/nX6bTvhdNP1Kw7GCOaLUeChbN+SJ0W3NRkkOtSdLcINUuzyRiq3GRyQWo2OCtq0LqjhrieSqWluZCRyK7VjvknBa2cHTq6K8RkFMtM1FGHzMYQ6nGETYABlc8mhWqwN/FBp3Y5IxVkIHMQtrDJUZnFCqx2UTmIQmqIJwOa6KDHBGOHjitkB+h96DotYCBcH56swE1vStPZ9pdi0FMUFDVSik7Nuo1Wrstx0OD6t+9LVMflB4Jnpa6aAUZbE3FDnHmd7s7ry7O6qrVU8gtYq9QMRcW+ORzCBSvIjcUerjN8XxUxY4Rwl0jcD0nO70uTO+QJ8cLaCxXgOOL3k96eqM+bjvSJHtxa8FPFFluM9F0c0eicQ/S1j2eTdm0t8mkc8YcfnFEam41NRNXSy9i01TmufpH0fmjuCDwN2ccHdWCBhxOVxYuF3WqfUxwRFjIo4AQwDJwe9Jtzf8AJVA8Cmut54Sfcw4R1DiNsFdXFHlK8+AOx/51iXpFtkdHLHKPTY8OB9RyvObAAbpGSvSKFoKbnlPiFBXVjKWugZLobWfncdfV7d0HudQ+XDpWg6A1oxtsETcBv4oNcN2EdSuWseV5kuVhAglceW6T023I6aOTHclJelxeIcXLPlFFFOaqg7037Yz/AI5LULamOJf8dy1CJ8A1nPl8g/iI1SYR8r4uKuhr/jKbDTtTsBQtjsa/W5Swq5GRkjuXGq3Y0DvWYnZe7B5rnOc6cd5WBXmOeX+NlWpvz2V3kI/x6lwpfzmE5qnaguLIoLeGwjNN22vYedqPT1KvXVMMjXARgZlMn18lTpzpZstKlu2cqGL/AIoVbmulcW8iUKnRGY5Q6fp4q1UpMNs/MxpntjmR1tNJL6DJWPcO8A7pXtv5hhR+JxLSOQ6FRurVfrq6hkjrI+wa1r64yx+b8wvzv7EqXCSJ3bdm3GTkIhVuO3sygdU4jKysC0hVSjdgcRCgdSjlh3ix4q9vqSvsxZ2yrnb0kUNvkLWF8cj+1H0hnZUgCWbArlOW9mBoGobrlWaXCooj5b5P85wdHtzQO5OY6fVH6CszdOW/ND5SRz3VawSylkeU/wAxOdC7NFAf0AkvB8q/o8Jvt51UEOPohNdlFntdNUC8a2Aj7VxqJ4v2ToizrdqZ4brpK3bPVUXn0lJTXConYXOOk7xY9qCfzVfmOFT1eCpCcqOUzUoJ+DquYHjQLpASzw7KRRRUSLso+S0Z21fctVFFrGVWUUTwEUUUQEWVFEB0UUUQGVsoogMrcKKJAI2j/OTfGOQf8K5RgfFjT/Hn/lUUSfq/+WqiiidBFsooskPQPghfbP8ApCi+NSwxClmwXHA1adt0y8a8O2mcPkoqpz355sIaFFFwcsfN6fDPwKPweWS0y8QVQvEghbBH5rQfSd3LhxTCyj4su1JT7xtflh7xpyc+xRRV/wBJcv0Cn2+nf8FFXc3E9rDcoYWbbEOZITv6wqPD4IY1RRdU+nGfqEkkDor0hcGYKii5ZUgErvScUo3w/sB/iVFFXj9ssocLn9nn1JuPaNglMOXPwcYUUTcnstROyeU9lonDht1KKPB71FFA6uXjzvNQqYuCiiAXrsS6GYno0rlw27NvAHIPIUUXT/kh2tztDcDf/wDUfppy2Xs3swTy8FFFzSeGanzGP3wPD1JUuOcA96iiKixEv+82yAqKLtr9UsbR/nWnxTlSPOhuO5RRJyMGIZnDorjJSRkjZRRcpnKWR+jGd0EuH5l/iCooqVksh9nefJQ3qEzUrsbgbKKIsIXg8/SUDieaiimZzk5ZQusOdSii0FSt82705HX8UaiCiivb0UXB2aegXTVsD0KiiiZxl04zlD3ka1FEQUEqTi40xPLVhFYQA9RRVt6KM0zh3q04kch9aiigZSnIQepKiieoB3/5yg9qMwDGMqKKlvRV6Ikc12c4d6iikZQqDtlDZSoonqxVziaHPR4z716DQy5DThRRbc9TDTkFXu2lk06tsBRRRWVK06hg5xuEmXIdmyRRRbUtlHh8j4uZ4k4Tdb8h+Sootuyow52BlBa86gT0CiiWGyU67dhStbzm4TyHnlRRdFfUylYxQhEaUnqooolh3qMCPdAqojVlRRbVsgVcfMdnqrFpbiLCiitM5BTJAiQ9BRRQMpVZCCSlRRNVgZOcnCFzuzJsoouioc0Ssh03AZ7lFFtvSlfZ+pwXjPI/3J3gv0UM9c4xh7KmBrR5g81wZpB+9RReVZ31Se8UTnRtfSEMFN5O7HUf46pAqyGwac75yoonoy8llrgOLnHO2r7k9Uu7cjkoor8xeMbgLtGOq6kDQoouNcCrNm56pPusv7FqDjbCii6uL2jyegWwbXJmei9HoXADJKiiOcnF60QlO2QgteQooo19rSU7o/FI8dUsqKL0OP04eT2ig2UUVEnan/OLAUURYHKrhZRV9yZDUsma2KFrXsOQSUvgnzvWVFFNmO1O5xetZju0KKLP1jnVMMLtLhuq9L+dz0UUT/h6mGH0VpUkaMdQoooq/gVKqFR08FFFSqcmC2/tdoR6HdmyiijZSkqlWEEqgOiiiaosEVKM2A+Yooq2+pa+zMx7tGNsqvOoouZcImKozKKKtUbKZ/bmOulNlrIFDCD3KKIu2izOR80ofIoopR5UDKgc1SwooqwnL//Z';

  let state = createEmptyState();
  let view = { name: 'home', areaId: null, subjectId: null, tab: 'karteikarten', folderId: 'all' };
  let navHistory = [];
  let calDate = new Date();
  let selectedDateStr = todayIso();
  let eventTypeFilter = 'Alle';
  let cdInterval = null;

  // Karteikarten-Abfragemodus State
  let quizActive = false;
  let quizQueue = [];
  let quizIndex = 0;
  let quizFlipped = false;
  let quizStats = { perfect: 0, unsure: 0, again: 0 };
  let quizFilter = 'all'; // all | open
  let quizShuffle = false;

  function todayIso() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }
  function createEmptyState() {
    return {
      updatedAt: Date.now(),
      customAreas: [],
      customSubjects: [],
      events: [],
      todos: [],
      meta: {},
      data: {}, // { [subjectId]: { karteikarten:[], schemata:[], definitionen:[], streits:[], folders:[], files:[], notebooks:[] } }
      settings: {
        applePencilMode: true,
        widthSlots: [1.5, 3.0, 5.5],
        defaultFont: 'Bubblegum Sans',
        customFonts: [],
        savedColors: ['#232A24', '#4F6E57', '#A87C7A', '#6B859E', '#3A5FCD', '#C0392B', '#E7D36C']
      }
    };
  }
  function allAreas() { return [...window.RL_AREAS, ...(state.customAreas || [])]; }
  function allSubjects() { return [...window.RL_SUBJECTS, ...(state.customSubjects || [])]; }
  function getArea(id) { return allAreas().find((a) => a.id === id); }
  function getSubject(id) { return allSubjects().find((s) => s.id === id); }
  const COVER_THEMES = [
    { id: 'salbei', label: 'Salbei' },
    { id: 'tannengrun', label: 'Tannengrün' },
    { id: 'leinen', label: 'Hafer-Leinen' },
    { id: 'terrakotta', label: 'Altrosa' },
    { id: 'schiefer', label: 'Schieferblau' }
  ];

  function defaultCoverForSubject(id) {
    const sub = getSubject(id);
    if (!sub) return 'salbei';
    if (sub.areaId === 'strafrecht') return 'terrakotta';
    if (sub.areaId === 'oeffentliches') return 'schiefer';
    if (sub.areaId === 'schwerpunkt') return 'leinen';
    return 'salbei';
  }

  function ensureSubjectData(id) {
    const sub = getSubject(id);
    if (!state.data[id]) {
      state.data[id] = {
        karteikarten: [], schemata: [], definitionen: [], streits: [],
        folders: [{ id: 'f_default', name: 'Allgemein' }],
        files: [],
        notebooks: [{
          id: 'nb_' + id,
          title: sub ? sub.title : 'Notizbuch',
          cover: defaultCoverForSubject(id),
          pages: [{ id: 'p_1', template: 'liniert_karo', size: 'a4_p', strokes: [], texts: [] }]
        }]
      };
    }
    return state.data[id];
  }
  function findBgbAtSubjectId() {
    const found = allSubjects().find((s) => {
      const t = (s.title || '').toLowerCase().trim();
      return t === 'bgb at' || t.includes('bgb at') || t.includes('bgb allgemeiner teil');
    });
    return found ? found.id : 'bgb_at';
  }

  function seedBgbAtContent() {
    if (!state.meta) state.meta = {};
    if (state.meta.seededBgbAtV1) return false;
    const bgbId = findBgbAtSubjectId();
    const d = ensureSubjectData(bgbId);
    let changed = false;
    ['schemata', 'definitionen', 'streits'].forEach((key) => {
      const existing = d[key] || [];
      const existingIds = new Set(existing.map((x) => x.id));
      const existingTitles = new Set(existing.map((x) => (x.title || '').trim().toLowerCase()));
      for (const item of BGB_AT_SEED[key]) {
        if (!existingIds.has(item.id) && !existingTitles.has(item.title.trim().toLowerCase())) {
          existing.push({ ...item });
          changed = true;
        }
      }
      d[key] = existing;
    });
    state.meta.seededBgbAtV1 = true;
    return changed;
  }

  function save() { window.RLSync.saveStateDebounced(state, 700); }
  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  function navigate(next, push = true) {
    if (push) navHistory.push({ ...view });
    view = { ...view, ...next };
    quizActive = false;
    quizFlipped = false;
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
  function goBack() {
    if (navHistory.length) {
      view = navHistory.pop();
      quizActive = false;
      quizFlipped = false;
      render();
    } else {
      navigate({ name: 'home', areaId: null, subjectId: null }, false);
    }
  }

  function renderHeaderControls() {
    document.getElementById('backBtn').classList.toggle('hidden', view.name === 'home');
  }

  /* --- Countdown (only visible when at least one upcoming event exists) --- */
  function renderCountdownHtml() {
    const now = Date.now();
    const upcoming = (state.events || [])
      .filter((ev) => new Date(`${ev.date}T00:00:00`).getTime() + 86400000 > now)
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(0, 4);
    if (!upcoming.length) return '';
    return `<div class="countdown-strip" id="countdownStrip">${upcoming.map((ev) => {
      const target = new Date(`${ev.date}T00:00:00`).getTime();
      const ref = ev.scopeType === 'subject' ? getSubject(ev.scopeId)?.title : getArea(ev.scopeId)?.title;
      return `<div class="countdown-card">
        <span class="cd-badge">${esc(ev.type || 'Klausur')}</span>
        <div class="cd-title">${esc(ev.title)}</div>
        <div class="cd-meta">${esc(ev.date)}${ref ? ' · ' + esc(ref) : ''}</div>
        <div class="cd-timer" data-target="${target}">${formatRemaining(target - now)}</div>
      </div>`;
    }).join('')}</div>`;
  }
  function formatRemaining(ms) {
    const s = Math.max(0, Math.floor(ms / 1000));
    const d = Math.floor(s / 86400);
    const h = Math.floor((s % 86400) / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    return `${d}T ${String(h).padStart(2, '0')}h ${String(m).padStart(2, '0')}m ${String(sec).padStart(2, '0')}s`;
  }
  function startCountdownTick() {
    clearInterval(cdInterval);
    cdInterval = setInterval(() => {
      document.querySelectorAll('.cd-timer[data-target]').forEach((el) => {
        el.textContent = formatRemaining(Number(el.dataset.target) - Date.now());
      });
    }, 1000);
  }

  /* --- Home View --- */
  function renderHome() {
    const main = document.getElementById('appMain');
    const areas = allAreas();
    const year = calDate.getFullYear();
    const month = calDate.getMonth();
    const firstDay = (new Date(year, month, 1).getDay() + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const monthName = calDate.toLocaleDateString('de-DE', { month: 'long', year: 'numeric' });
    const todayPretty = new Date().toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    const filteredEvents = (state.events || []).filter((e) => eventTypeFilter === 'Alle' || e.type === eventTypeFilter);

    let calCells = '';
    for (let i = 0; i < firstDay; i++) calCells += `<div class="cal-day empty"></div>`;
    for (let d = 1; d <= daysInMonth; d++) {
      const iso = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const evs = filteredEvents.filter((e) => e.date === iso);
      const cls = `cal-day${iso === todayIso() ? ' today' : ''}${iso === selectedDateStr ? ' selected' : ''}`;
      calCells += `<div class="${cls}" data-date="${iso}">
        <span class="cal-day-num">${d}</span>
        <div class="cal-dots">${evs.map(() => `<span class="cal-dot"></span>`).join('')}</div>
      </div>`;
    }

    const dayEvents = filteredEvents.filter((e) => e.date === selectedDateStr);
    const openTodos = (state.todos || []).filter((t) => !t.done).length;
    const roman = ['I', 'II', 'III', 'IV', 'V', 'VI'];

    main.innerHTML = `
      <figure class="home-photo-banner">
        <img src="${HERO_IMG_DATA}" alt="Bibliothek" class="home-photo-img">
        <figcaption class="home-photo-meta">
          <span>${esc(todayPretty)}</span>
        </figcaption>
      </figure>

      ${renderCountdownHtml()}

      <div class="section-label">Rechtsgebiete</div>
      <div class="areas-grid">
        ${areas.map((a, idx) => {
          const cnt = allSubjects().filter((s) => s.areaId === a.id).length;
          return `<button class="area-card" data-area="${esc(a.id)}" style="--card-bg:${a.bg};--card-ink:${a.text};--card-border:${a.border}">
            <div class="area-card-top">
              <span class="area-roman">${roman[idx] || idx + 1}</span>
              <span class="area-arrow">→</span>
            </div>
            <div class="area-card-title">${esc(a.title)}</div>
            <div class="area-card-sub">${esc(a.subtitle)}</div>
            <div class="area-card-foot">${cnt} Teilgebiete</div>
          </button>`;
        }).join('')}
      </div>

      <div class="section-label">Planung & Tagesfokus</div>
      <div class="dash-grid">
        <section class="panel">
          <div class="panel-head">
            <div>
              <div class="panel-kicker">Examenskalender</div>
              <h2>${esc(monthName)}</h2>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
              <select id="eventFilterSel" class="pill-btn">
                <option value="Alle">Alle Terminarten</option>
                ${EVENT_TYPES.map((t) => `<option value="${t}" ${eventTypeFilter === t ? 'selected' : ''}>${t}</option>`).join('')}
              </select>
              <button class="pill-btn cal-nav-btn" id="calPrev" aria-label="Vorheriger Monat">‹</button>
              <button class="pill-btn cal-nav-btn" id="calNext" aria-label="Nächster Monat">›</button>
              <button class="primary-btn" id="addEventBtn">+ Termin</button>
            </div>
          </div>
          <div class="cal-weekdays"><div>Mo</div><div>Di</div><div>Mi</div><div>Do</div><div>Fr</div><div>Sa</div><div>So</div></div>
          <div class="cal-days">${calCells}</div>
          <div class="cal-day-detail">
            <div class="cal-detail-head">Termine am ${esc(selectedDateStr)}</div>
            ${dayEvents.length ? dayEvents.map((e) => `
              <div class="event-row">
                <div><strong>${esc(e.title)}</strong> <span class="cd-badge" style="margin:0 0 0 6px">${esc(e.type)}</span></div>
                <button class="ghost-btn" data-del-ev="${esc(e.id)}">Löschen</button>
              </div>`).join('') : '<div class="empty-note">Keine Termine an diesem Tag.</div>'}
          </div>
        </section>

        <section class="panel">
          <div class="panel-head">
            <div>
              <div class="panel-kicker">Aufgaben</div>
              <h2>Lern-To-Do-Liste</h2>
            </div>
            <span class="count-pill">${openTodos} offen</span>
          </div>
          <form class="todo-form" id="todoForm">
            <input id="todoInput" placeholder="Neue Lernaufgabe eintragen…" required>
            <button class="primary-btn" type="submit">+</button>
          </form>
          <div class="todo-list">
            ${(state.todos || []).length ? state.todos.map((t) => `
              <div class="todo-row ${t.done ? 'done' : ''}">
                <input type="checkbox" data-toggle-todo="${esc(t.id)}" ${t.done ? 'checked' : ''}>
                <span style="flex:1">${esc(t.title)}</span>
                <button class="icon-del-btn" data-del-todo="${esc(t.id)}" aria-label="Aufgabe löschen">×</button>
              </div>`).join('') : '<div class="empty-note">Noch keine Aufgaben eingetragen.</div>'}
          </div>
        </section>
      </div>
    `;

    main.querySelectorAll('[data-area]').forEach((b) => {
      b.onclick = () => navigate({ name: 'area', areaId: b.dataset.area });
    });
    main.querySelectorAll('[data-date]').forEach((c) => {
      c.onclick = () => { selectedDateStr = c.dataset.date; render(); };
    });
    document.getElementById('calPrev').onclick = () => { calDate.setMonth(calDate.getMonth() - 1); render(); };
    document.getElementById('calNext').onclick = () => { calDate.setMonth(calDate.getMonth() + 1); render(); };
    document.getElementById('eventFilterSel').onchange = (e) => { eventTypeFilter = e.target.value; render(); };
    document.getElementById('addEventBtn').onclick = () => openEventModal(selectedDateStr);
    main.querySelectorAll('[data-del-ev]').forEach((b) => {
      b.onclick = () => { state.events = state.events.filter((e) => e.id !== b.dataset.delEv); save(); render(); };
    });
    document.getElementById('todoForm').onsubmit = (e) => {
      e.preventDefault();
      const val = document.getElementById('todoInput').value.trim();
      if (!val) return;
      state.todos.unshift({ id: 'td_' + Date.now(), title: val, done: false });
      save(); render();
    };
    main.querySelectorAll('[data-toggle-todo]').forEach((cb) => {
      cb.onchange = () => {
        const t = state.todos.find((x) => x.id === cb.dataset.toggleTodo);
        if (t) { t.done = cb.checked; save(); render(); }
      };
    });
    main.querySelectorAll('[data-del-todo]').forEach((b) => {
      b.onclick = () => { state.todos = state.todos.filter((t) => t.id !== b.dataset.delTodo); save(); render(); };
    });
    startCountdownTick();
  }

  /* --- Area View (Subfields — komplett ohne unnötige Zähl-Beschreibungen) --- */
  function renderArea() {
    const area = getArea(view.areaId);
    const subs = allSubjects().filter((s) => s.areaId === view.areaId);

    const main = document.getElementById('appMain');
    main.innerHTML = `
      <div class="breadcrumb"><button id="bcHome">Startseite</button> <span>/</span> <span>${esc(area.title)}</span></div>
      <div class="page-head page-head-ruled">
        <div>
          <div class="panel-kicker">Rechtsgebiet</div>
          <h1>${esc(area.title)}</h1>
          <div class="page-sub">${esc(area.subtitle)}</div>
        </div>
        <button class="primary-btn" id="addCustomSubjectBtn">+ Eigenes Rechtsgebiet hinzufügen</button>
      </div>
      <div class="subjects-grid">
        ${subs.map((s, idx) => `
          <div class="subject-card" data-sub="${esc(s.id)}">
            <div class="subject-card-top">
              <span class="subject-index">${String(idx + 1).padStart(2, '0')}</span>
              <span class="subject-arrow">→</span>
            </div>
            <h3>${esc(s.title)}</h3>
            <div class="subject-desc">${esc(s.desc)}</div>
          </div>
        `).join('')}
      </div>
    `;
    document.getElementById('bcHome').onclick = () => navigate({ name: 'home' });
    document.getElementById('addCustomSubjectBtn').onclick = () => {
      const title = prompt('Name des neuen Rechtsgebiets / Schwerpunkts:');
      if (!title) return;
      const desc = prompt('Kurze Beschreibung / §§-Normen (optional):') || 'Eigenes Rechtsgebiet';
      state.customSubjects.push({ id: 'cs_' + Date.now(), areaId: view.areaId, title, desc });
      save(); render();
    };
    main.querySelectorAll('[data-sub]').forEach((el) => {
      el.onclick = () => navigate({ name: 'subject', subjectId: el.dataset.sub, tab: 'karteikarten' });
    });
  }

  /* --- Subject View (6 Workspaces) --- */
  const WS_ICONS = {
    karteikarten: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2.5"/><line x1="2" y1="10" x2="22" y2="10"/></svg>',
    schemata: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/></svg>',
    definitionen: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    streits: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18"/><path d="M5 7h14"/><path d="M3 14l2-7 2 7a2 2 0 0 1-4 0z"/><path d="M17 14l2-7 2 7a2 2 0 0 1-4 0z"/></svg>',
    dateien: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>',
    notizbuch: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/></svg>'
  };

  function renderSubject() {
    const sub = getSubject(view.subjectId);
    const area = getArea(sub.areaId);
    const d = ensureSubjectData(sub.id);
    const tabs = [
      { id: 'karteikarten', label: 'Karteikarten', count: d.karteikarten.length },
      { id: 'schemata', label: 'Schemata', count: d.schemata.length },
      { id: 'definitionen', label: 'Definitionen', count: d.definitionen.length },
      { id: 'streits', label: 'Probleme / Meinungsstreits', count: d.streits.length },
      { id: 'dateien', label: 'Dateien & Ordner', count: d.files.length },
      { id: 'notizbuch', label: 'Notizbuch', count: d.notebooks.length }
    ];

    const main = document.getElementById('appMain');
    main.innerHTML = `
      <div class="breadcrumb">
        <button id="bcHome">Startseite</button> <span>/</span>
        <button id="bcArea">${esc(area.title)}</button> <span>/</span>
        <span>${esc(sub.title)}</span>
      </div>
      <div class="page-head page-head-ruled">
        <div>
          <div class="panel-kicker">${esc(area.title)}</div>
          <h1>${esc(sub.title)}</h1>
          <div class="page-sub">${esc(sub.desc)}</div>
        </div>
      </div>
      <div class="ws-grid">
        ${tabs.map((t) => `<button class="ws-card ${view.tab === t.id ? 'active' : ''}" data-tab="${t.id}">
          <div class="ws-card-top">
            <span class="ws-icon">${WS_ICONS[t.id] || ''}</span>
            <span class="ws-count">${t.count}</span>
          </div>
          <h4>${esc(t.label)}</h4>
        </button>`).join('')}
      </div>
      <div class="panel" id="wsContent"></div>
    `;
    document.getElementById('bcHome').onclick = () => navigate({ name: 'home' });
    document.getElementById('bcArea').onclick = () => navigate({ name: 'area', areaId: area.id });
    main.querySelectorAll('[data-tab]').forEach((b) => {
      b.onclick = () => navigate({ name: 'subject', subjectId: sub.id, tab: b.dataset.tab }, false);
    });

    const box = document.getElementById('wsContent');
    if (view.tab === 'karteikarten') renderFlashcardsTab(box, d);
    else if (view.tab === 'schemata' || view.tab === 'definitionen' || view.tab === 'streits') renderEntriesTab(box, d, view.tab);
    else if (view.tab === 'dateien') renderFilesTab(box, d);
    else if (view.tab === 'notizbuch') renderNotebooksTab(box, d);
  }

  /* --- Karteikarten: Übersicht & dedizierter Abfragemodus (Vorder- & Rückseite 100 % zuverlässig) --- */
  function startQuiz(d, modeFilter = 'all', shuffle = false) {
    quizFilter = modeFilter;
    quizShuffle = shuffle;
    let pool = [...d.karteikarten];
    if (modeFilter === 'open') {
      pool = pool.filter((c) => c.status !== 'perfect');
    }
    if (!pool.length) {
      alert(modeFilter === 'open' ? 'Alle Karteikarten sind bereits als „Perfekt gelernt“ markiert!' : 'Bitte lege zuerst mindestens eine Karteikarte an.');
      return;
    }
    if (shuffle) {
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
    }
    quizQueue = pool.map((c) => c.id);
    quizIndex = 0;
    quizFlipped = false;
    quizStats = { perfect: 0, unsure: 0, again: 0 };
    quizActive = true;
    render();
  }

  function statusLabel(st) {
    if (st === 'perfect') return 'Perfekt gelernt';
    if (st === 'unsure') return 'Unsicher';
    if (st === 'again') return 'Nochmal üben';
    return 'Neu';
  }

  function renderFlashcardsTab(box, d) {
    const cards = d.karteikarten;
    const openCount = cards.filter((c) => c.status !== 'perfect').length;

    if (quizActive) {
      const done = quizIndex >= quizQueue.length;
      if (done) {
        box.innerHTML = `
          <div class="panel-head">
            <div>
              <div class="panel-kicker">Abfragemodus</div>
              <h2>Runde abgeschlossen</h2>
            </div>
            <button class="ghost-btn" id="exitQuizBtn">Zur Übersicht</button>
          </div>
          <div class="quiz-summary">
            <div class="quiz-summary-grid">
              <div class="qs-box ok"><strong>${quizStats.perfect}</strong><span>Perfekt gelernt</span></div>
              <div class="qs-box mid"><strong>${quizStats.unsure}</strong><span>Unsicher</span></div>
              <div class="qs-box warn"><strong>${quizStats.again}</strong><span>Wiederholt</span></div>
            </div>
            <div class="study-controls" style="margin-top:22px">
              <button class="primary-btn" id="restartQuizBtn">Neue Abfragerunde</button>
              <button class="pill-btn" id="restartOpenBtn">Nur offene Karten (${openCount})</button>
              <button class="ghost-btn" id="backToListBtn">Alle Karteikarten</button>
            </div>
          </div>
        `;
        document.getElementById('exitQuizBtn').onclick = () => { quizActive = false; render(); };
        document.getElementById('backToListBtn').onclick = () => { quizActive = false; render(); };
        document.getElementById('restartQuizBtn').onclick = () => startQuiz(d, 'all', quizShuffle);
        document.getElementById('restartOpenBtn').onclick = () => startQuiz(d, 'open', quizShuffle);
        return;
      }

      const cardId = quizQueue[quizIndex];
      const card = cards.find((c) => c.id === cardId);
      if (!card) {
        quizIndex++;
        render();
        return;
      }
      const pct = Math.round(((quizIndex + 1) / quizQueue.length) * 100);
      const imgSide = card.imageSide || 'front'; // kompatibel mit bestehenden Karten

      box.innerHTML = `
        <div class="panel-head">
          <div>
            <div class="panel-kicker">Abfragemodus · Karte ${quizIndex + 1} von ${quizQueue.length}</div>
            <h2>Aktive Abfrage</h2>
          </div>
          <div style="display:flex;gap:8px;align-items:center">
            <button class="ghost-btn" id="exitQuizBtn">Beenden</button>
          </div>
        </div>
        <div class="quiz-progress"><div class="quiz-progress-fill" style="width:${pct}%"></div></div>

        <div class="study-stage">
          <div class="fc-card ${quizFlipped ? 'is-back' : 'is-front'}" id="quizCard" role="button" tabindex="0" aria-label="Karteikarte umdrehen">
            ${!quizFlipped ? `
              <div class="fc-side fc-front">
                <div class="fc-side-tag">Vorderseite · Frage</div>
                <div class="fc-front-text">${esc(card.front)}</div>
                ${card.image && imgSide === 'front' ? `<img class="entry-img fc-img" src="${card.image}" alt="Vorderseite">` : ''}
                <div class="fc-hint">Tippe auf die Karte oder unten auf „Umdrehen“</div>
              </div>
            ` : `
              <div class="fc-side fc-back">
                <div class="fc-side-tag fc-tag-back">Rückseite · Antwort</div>
                <div class="fc-back-q">${esc(card.front)}</div>
                <div class="fc-divider"></div>
                <div class="fc-back-text">${esc(card.back || '—')}</div>
                ${card.image && imgSide === 'back' ? `<img class="entry-img fc-img" src="${card.image}" alt="Rückseite">` : ''}
              </div>
            `}
          </div>

          <div class="study-controls">
            <button class="ghost-btn" id="quizPrevBtn" ${quizIndex === 0 ? 'disabled' : ''}>‹ Zurück</button>
            <button class="pill-btn" id="quizFlipBtn">${quizFlipped ? '↺ Vorderseite zeigen' : '↺ Antwort aufdecken'}</button>
            <button class="ghost-btn" id="quizNextBtn">Überspringen ›</button>
          </div>

          ${quizFlipped ? `
            <div class="quiz-rate-row">
              <button class="rate-btn rate-again" data-rate="again">Nicht gewusst <span>(kommt nochmal)</span></button>
              <button class="rate-btn rate-unsure" data-rate="unsure">Unsicher</button>
              <button class="rate-btn rate-perfect" data-rate="perfect">Perfekt gelernt</button>
            </div>
          ` : ''}
        </div>
      `;

      document.getElementById('exitQuizBtn').onclick = () => { quizActive = false; render(); };
      const toggleFlip = () => { quizFlipped = !quizFlipped; render(); };
      document.getElementById('quizCard').onclick = toggleFlip;
      document.getElementById('quizFlipBtn').onclick = toggleFlip;
      document.getElementById('quizPrevBtn').onclick = () => {
        if (quizIndex > 0) { quizIndex--; quizFlipped = false; render(); }
      };
      document.getElementById('quizNextBtn').onclick = () => {
        quizIndex++; quizFlipped = false; render();
      };
      box.querySelectorAll('[data-rate]').forEach((b) => {
        b.onclick = () => {
          const r = b.dataset.rate;
          card.status = r;
          quizStats[r] = (quizStats[r] || 0) + 1;
          if (r === 'again') {
            // Karte am Ende dieser Abfragerunde erneut einreihen
            quizQueue.push(card.id);
          }
          quizIndex++;
          quizFlipped = false;
          save();
          render();
        };
      });
      return;
    }

    // Standard-Ansicht: Karten-Übersicht + Start-Buttons für den Abfragemodus
    box.innerHTML = `
      <div class="panel-head">
        <div>
          <div class="panel-kicker">Karteikasten</div>
          <h2>Karteikarten (${cards.length})</h2>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          ${cards.length ? `
            <button class="primary-btn" id="startQuizAllBtn">▶ Abfragemodus starten</button>
            <button class="pill-btn" id="startQuizShuffleBtn">🔀 Gemischt abfragen</button>
            ${openCount > 0 && openCount < cards.length ? `<button class="pill-btn" id="startQuizOpenBtn">Nur offene (${openCount})</button>` : ''}
          ` : ''}
          <button class="${cards.length ? 'pill-btn' : 'primary-btn'}" id="newCardBtn">+ Karteikarte</button>
        </div>
      </div>

      ${cards.length ? `
        <div class="flashcard-overview-grid">
          ${cards.map((c) => `
            <div class="fc-list-card">
              <div class="fc-list-head">
                <span class="status-pill st-${esc(c.status || 'neu')}">${esc(statusLabel(c.status))}</span>
                <div style="display:flex;gap:6px">
                  <button class="ghost-btn btn-xs" data-edit-card="${esc(c.id)}">Bearbeiten</button>
                  <button class="ghost-btn btn-xs" data-del-card="${esc(c.id)}">Löschen</button>
                </div>
              </div>
              <div class="fc-list-split">
                <div class="fc-list-col">
                  <div class="fc-col-label">Vorderseite</div>
                  <div class="fc-col-front">${esc(c.front)}</div>
                </div>
                <div class="fc-list-col fc-list-col-back">
                  <div class="fc-col-label">Rückseite</div>
                  <div class="fc-col-back">${esc(c.back || '—')}</div>
                </div>
              </div>
              ${c.image ? `<img class="entry-img" src="${c.image}" alt="Kartenbild">` : ''}
            </div>
          `).join('')}
        </div>
      ` : '<div class="empty-state"><p>Noch keine Karteikarten in diesem Rechtsgebiet angelegt.</p><p class="empty-sub">Erstelle eine neue Karteikarte oder übernimm Seiten direkt aus dem Notizbuch.</p></div>'}
    `;

    document.getElementById('newCardBtn').onclick = () => openEntryModal('karteikarten', d);
    const btnAll = document.getElementById('startQuizAllBtn');
    const btnShuf = document.getElementById('startQuizShuffleBtn');
    const btnOpen = document.getElementById('startQuizOpenBtn');
    if (btnAll) btnAll.onclick = () => startQuiz(d, 'all', false);
    if (btnShuf) btnShuf.onclick = () => startQuiz(d, 'all', true);
    if (btnOpen) btnOpen.onclick = () => startQuiz(d, 'open', true);

    box.querySelectorAll('[data-edit-card]').forEach((b) => {
      b.onclick = () => {
        const card = cards.find((x) => x.id === b.dataset.editCard);
        if (card) openEntryModal('karteikarten', d, card);
      };
    });
    box.querySelectorAll('[data-del-card]').forEach((b) => {
      b.onclick = () => {
        d.karteikarten = d.karteikarten.filter((x) => x.id !== b.dataset.delCard);
        save(); render();
      };
    });
  }

  function renderEntriesTab(box, d, tab) {
    const label = tab === 'schemata' ? 'Schema' : tab === 'definitionen' ? 'Definition' : 'Problem / Meinungsstreit';
    const list = d[tab];
    box.innerHTML = `
      <div class="panel-head">
        <div>
          <div class="panel-kicker">Sammlung</div>
          <h2>${label} (${list.length})</h2>
        </div>
        <button class="primary-btn" id="addEntryBtn">+ ${label}</button>
      </div>
      <div class="entry-list">
        ${list.length ? list.map((e) => `<div class="entry-card">
          <div class="entry-head"><h4>${esc(e.title)}</h4></div>
          ${e.body ? `<div class="entry-body">${esc(e.body)}</div>` : ''}
          ${e.image ? `<img class="entry-img" src="${e.image}" alt="${esc(e.title)}">` : ''}
          <div class="entry-actions">
            <button class="pill-btn" data-edit-entry="${esc(e.id)}">Bearbeiten</button>
            <button class="pill-btn" data-to-card="${esc(e.id)}">→ Als Karteikarte</button>
            <button class="ghost-btn" data-del-entry="${esc(e.id)}">Löschen</button>
          </div>
        </div>`).join('') : `<div class="empty-state"><p>Noch keine Einträge unter „${label}“ angelegt.</p></div>`}
      </div>
    `;
    document.getElementById('addEntryBtn').onclick = () => openEntryModal(tab, d);
    box.querySelectorAll('[data-edit-entry]').forEach((b) => {
      b.onclick = () => {
        const item = list.find((x) => x.id === b.dataset.editEntry);
        if (item) openEntryModal(tab, d, item);
      };
    });
    box.querySelectorAll('[data-to-card]').forEach((b) => {
      b.onclick = () => {
        const item = list.find((x) => x.id === b.dataset.toCard);
        if (!item) return;
        d.karteikarten.push({
          id: 'kk_' + Date.now(),
          front: `${label}: ${item.title}`,
          back: item.body || 'Siehe Abbildung auf der Rückseite.',
          image: item.image || null,
          imageSide: 'back',
          status: 'neu'
        });
        save(); alert('Als Karteikarte übernommen.');
        render();
      };
    });
    box.querySelectorAll('[data-del-entry]').forEach((b) => {
      b.onclick = () => { d[tab] = list.filter((x) => x.id !== b.dataset.delEntry); save(); render(); };
    });
  }

  function renderFilesTab(box, d) {
    const files = d.files.filter((f) => view.folderId === 'all' || f.folderId === view.folderId);
    box.innerHTML = `
      <div class="panel-head">
        <div>
          <div class="panel-kicker">Ablage</div>
          <h2>Dateien & Ordner</h2>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="pill-btn" id="newFolderBtn">+ Ordner</button>
          <label class="primary-btn" style="cursor:pointer">+ Datei hochladen<input type="file" id="fileUploadInput" hidden></label>
        </div>
      </div>
      <div class="folder-strip">
        <button class="folder-chip ${view.folderId === 'all' ? 'active' : ''}" data-fid="all">Alle</button>
        ${d.folders.map((f) => `<button class="folder-chip ${view.folderId === f.id ? 'active' : ''}" data-fid="${esc(f.id)}">${esc(f.name)}</button>`).join('')}
      </div>
      <div class="entry-list">
        ${files.length ? files.map((f) => `<div class="entry-card">
          <div class="entry-head"><h4>${esc(f.name)}</h4><span class="cd-badge">${esc(f.type || 'Datei')}</span></div>
          <div class="entry-actions">
            <button class="pill-btn" data-edit-file="${esc(f.id)}">Mit Stift bearbeiten</button>
            <button class="ghost-btn" data-del-file="${esc(f.id)}">Löschen</button>
          </div>
        </div>`).join('') : '<div class="empty-state"><p>Noch keine Dateien in diesem Ordner.</p></div>'}
      </div>
    `;
    box.querySelectorAll('[data-fid]').forEach((b) => {
      b.onclick = () => { view.folderId = b.dataset.fid; render(); };
    });
    document.getElementById('newFolderBtn').onclick = () => {
      const name = prompt('Name des neuen Ordners:');
      if (!name) return;
      d.folders.push({ id: 'f_' + Date.now(), name });
      save(); render();
    };
    document.getElementById('fileUploadInput').onchange = (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const r = new FileReader();
      r.onload = () => {
        d.files.push({
          id: 'fl_' + Date.now(),
          folderId: view.folderId === 'all' ? d.folders[0].id : view.folderId,
          name: file.name, type: file.type, dataUrl: r.result
        });
        save(); render();
      };
      r.readAsDataURL(file);
    };
    box.querySelectorAll('[data-edit-file]').forEach((b) => {
      b.onclick = () => {
        const f = d.files.find((x) => x.id === b.dataset.editFile);
        if (!f) return;
        const nb = {
          id: 'nb_file_' + Date.now(),
          title: f.name,
          pages: [{ id: 'p_1', template: 'blanko', size: 'a4_p', strokes: [], texts: [] }]
        };
        d.notebooks.push(nb);
        save();
        openNotebook(nb, d);
      };
    });
    box.querySelectorAll('[data-del-file]').forEach((b) => {
      b.onclick = () => { d.files = d.files.filter((x) => x.id !== b.dataset.delFile); save(); render(); };
    });
  }

  function openNotebookMetaModal(d, existing = null) {
    const sub = getSubject(view.subjectId);
    const modal = document.getElementById('genericModal');
    let chosenCover = existing?.cover || defaultCoverForSubject(view.subjectId);
    const initialTitle = existing ? (existing.title === 'Hauptnotizbuch' && sub ? sub.title : existing.title) : '';

    const renderModal = () => {
      modal.innerHTML = `<div class="modal-card">
        <h3>${existing ? 'Notizbuch anpassen' : 'Neues Notizbuch'}</h3>
        <div class="field">
          <label>Titel auf dem Umschlag</label>
          <input id="nbMetaTitle" value="${esc(initialTitle)}" placeholder="z. B. ${esc(sub ? sub.title + ' – Vorlesung' : 'Mein Notizbuch')}">
        </div>
        <div class="field">
          <label>Umschlagfarbe</label>
          <div class="cover-picker-row">
            ${COVER_THEMES.map((c) => `
              <button type="button" class="cover-swatch cover-swatch-${c.id} ${chosenCover === c.id ? 'active' : ''}" data-pick-cover="${c.id}" title="${c.label}">
                <span>${c.label}</span>
              </button>
            `).join('')}
          </div>
        </div>
        <div class="modal-actions">
          <button class="ghost-btn" id="nbMetaCancel">Abbrechen</button>
          <button class="primary-btn" id="nbMetaSave">Speichern</button>
        </div>
      </div>`;

      modal.querySelectorAll('[data-pick-cover]').forEach((b) => {
        b.onclick = () => {
          const curVal = document.getElementById('nbMetaTitle')?.value || '';
          chosenCover = b.dataset.pickCover;
          renderModal();
          const inp = document.getElementById('nbMetaTitle');
          if (inp) inp.value = curVal;
        };
      });
      document.getElementById('nbMetaCancel').onclick = () => modal.classList.add('hidden');
      document.getElementById('nbMetaSave').onclick = () => {
        const title = document.getElementById('nbMetaTitle').value.trim() || (sub ? sub.title : 'Notizbuch');
        if (existing) {
          existing.title = title;
          existing.cover = chosenCover;
        } else {
          d.notebooks.push({
            id: 'nb_' + Date.now(),
            title,
            cover: chosenCover,
            pages: [{ id: 'p_1', template: 'liniert_karo', size: 'a4_p', strokes: [], texts: [] }]
          });
        }
        save();
        modal.classList.add('hidden');
        render();
      };
    };

    modal.classList.remove('hidden');
    renderModal();
  }

  function renderNotebooksTab(box, d) {
    const sub = getSubject(view.subjectId);
    const area = sub ? getArea(sub.areaId) : null;

    box.innerHTML = `
      <div class="panel-head">
        <div>
          <div class="panel-kicker">Handschrift · Tippe auf einen Umschlag zum Öffnen</div>
          <h2>Notizbücher</h2>
        </div>
        <button class="primary-btn" id="newNbBtn">+ Neues Notizbuch</button>
      </div>
      <div class="nb-shelf-grid">
        ${d.notebooks.map((nb, idx) => {
          const displayTitle = (nb.title === 'Hauptnotizbuch' && sub) ? sub.title : (nb.title || (sub ? sub.title : 'Notizbuch'));
          const cover = nb.cover || COVER_THEMES[idx % COVER_THEMES.length].id || defaultCoverForSubject(view.subjectId);
          const pageCount = nb.pages?.length || 1;
          return `
            <div class="nb-book-item">
              <div class="nb-book-cover nb-cover-${esc(cover)}" data-open-nb="${esc(nb.id)}" role="button" tabindex="0" aria-label="${esc(displayTitle)} öffnen">
                <div class="nb-book-spine"></div>
                <div class="nb-book-band"></div>
                <div class="nb-book-actions">
                  <button type="button" class="nb-book-act-btn" data-edit-nb="${esc(nb.id)}" title="Titel & Umschlag ändern" aria-label="Bearbeiten">✎</button>
                  ${d.notebooks.length > 1 ? `<button type="button" class="nb-book-act-btn nb-book-del" data-del-nb="${esc(nb.id)}" title="Notizbuch löschen" aria-label="Löschen">×</button>` : ''}
                </div>
                <div class="nb-book-plate">
                  <div class="nb-book-kicker">${esc(area ? area.title : 'Ratio Legis')}</div>
                  <div class="nb-book-title">${esc(displayTitle)}</div>
                  <div class="nb-book-rule"></div>
                  <div class="nb-book-pages">${pageCount} ${pageCount === 1 ? 'Seite' : 'Seiten'}</div>
                </div>
                <div class="nb-book-seal">§</div>
              </div>
              <div class="nb-book-caption">${esc(displayTitle)}</div>
            </div>
          `;
        }).join('')}

        <button class="nb-book-new" id="newNbCoverBtn" type="button">
          <span class="nb-book-new-plus">+</span>
          <span>Neues Notizbuch</span>
        </button>
      </div>
    `;

    document.getElementById('newNbBtn').onclick = () => openNotebookMetaModal(d);
    document.getElementById('newNbCoverBtn').onclick = () => openNotebookMetaModal(d);

    box.querySelectorAll('[data-open-nb]').forEach((el) => {
      el.onclick = () => {
        const nb = d.notebooks.find((x) => x.id === el.dataset.openNb);
        if (nb) {
          if (nb.title === 'Hauptnotizbuch' && sub) nb.title = sub.title;
          openNotebook(nb, d);
        }
      };
    });
    box.querySelectorAll('[data-edit-nb]').forEach((b) => {
      b.onclick = (ev) => {
        ev.stopPropagation();
        const nb = d.notebooks.find((x) => x.id === b.dataset.editNb);
        if (nb) openNotebookMetaModal(d, nb);
      };
    });
    box.querySelectorAll('[data-del-nb]').forEach((b) => {
      b.onclick = (ev) => {
        ev.stopPropagation();
        if (d.notebooks.length <= 1) return;
        d.notebooks = d.notebooks.filter((x) => x.id !== b.dataset.delNb);
        save(); render();
      };
    });
  }

  function openNotebook(nb, d) {
    window.RLNotebook.open(nb, state.settings, {
      onSave: () => save(),
      onSaveSettings: (s) => { state.settings = { ...state.settings, ...s }; save(); },
      onClose: () => render(),
      onExportImage: (dataUrl) => openNotebookExportModal(dataUrl, d)
    });
  }

  /* --- Universeller Notizbuch-Export (Karteikarte, Schema, Definition, Streit) --- */
  function openNotebookExportModal(dataUrl, d) {
    const modal = document.getElementById('genericModal');
    let targetType = 'karteikarten';
    let imgSide = 'back';

    const renderModal = () => {
      const isCard = targetType === 'karteikarten';
      const titleLabel = isCard ? 'Vorderseite (Frage)' : targetType === 'schemata' ? 'Titel des Schemas' : targetType === 'definitionen' ? 'Begriff / Definition' : 'Problem / Meinungsstreit';
      const bodyLabel = isCard ? 'Rückseite (Antwort, optional zum Bild)' : 'Ergänzende Notiz / Stichpunkte (optional)';

      modal.innerHTML = `<div class="modal-card">
        <h3>Aus Notizbuch übernehmen</h3>
        <div class="export-preview-box">
          <img src="${dataUrl}" alt="Vorschau">
        </div>
        <div class="field">
          <label>Speichern als</label>
          <div class="export-type-grid">
            <button type="button" class="nb-shape-opt ${targetType === 'karteikarten' ? 'active' : ''}" data-exp-type="karteikarten">Karteikarte</button>
            <button type="button" class="nb-shape-opt ${targetType === 'schemata' ? 'active' : ''}" data-exp-type="schemata">Schema</button>
            <button type="button" class="nb-shape-opt ${targetType === 'definitionen' ? 'active' : ''}" data-exp-type="definitionen">Definition</button>
            <button type="button" class="nb-shape-opt ${targetType === 'streits' ? 'active' : ''}" data-exp-type="streits">Meinungsstreit</button>
          </div>
        </div>
        ${isCard ? `
          <div class="field">
            <label>Notizbuch-Bild platzieren auf</label>
            <div class="gn-seg" style="margin-bottom:0">
              <button type="button" class="gn-seg-btn ${imgSide === 'front' ? 'active' : ''}" data-img-side="front">Vorderseite</button>
              <button type="button" class="gn-seg-btn ${imgSide === 'back' ? 'active' : ''}" data-img-side="back">Rückseite</button>
            </div>
          </div>
        ` : ''}
        <div class="field"><label>${titleLabel}</label><input id="expTitle" placeholder="z. B. Prüfungsschema § 823 I BGB"></div>
        <div class="field"><label>${bodyLabel}</label><textarea id="expBody" rows="3" placeholder="Optionaler Text…"></textarea></div>
        <div class="modal-actions">
          <button class="ghost-btn" id="expCancel">Abbrechen</button>
          <button class="primary-btn" id="expSave">Speichern</button>
        </div>
      </div>`;

      modal.querySelectorAll('[data-exp-type]').forEach((b) => {
        b.onclick = () => {
          const prevTitle = document.getElementById('expTitle')?.value || '';
          const prevBody = document.getElementById('expBody')?.value || '';
          targetType = b.dataset.expType;
          renderModal();
          const tIn = document.getElementById('expTitle');
          const bIn = document.getElementById('expBody');
          if (tIn) tIn.value = prevTitle;
          if (bIn) bIn.value = prevBody;
        };
      });
      modal.querySelectorAll('[data-img-side]').forEach((b) => {
        b.onclick = () => {
          const prevTitle = document.getElementById('expTitle')?.value || '';
          const prevBody = document.getElementById('expBody')?.value || '';
          imgSide = b.dataset.imgSide;
          renderModal();
          const tIn = document.getElementById('expTitle');
          const bIn = document.getElementById('expBody');
          if (tIn) tIn.value = prevTitle;
          if (bIn) bIn.value = prevBody;
        };
      });
      document.getElementById('expCancel').onclick = () => modal.classList.add('hidden');
      document.getElementById('expSave').onclick = () => {
        const title = document.getElementById('expTitle').value.trim() || 'Notizbuch-Ausschnitt';
        const body = document.getElementById('expBody').value.trim();
        if (targetType === 'karteikarten') {
          d.karteikarten.push({
            id: 'kk_' + Date.now(),
            front: title,
            back: body,
            image: dataUrl,
            imageSide: imgSide,
            status: 'neu'
          });
        } else {
          d[targetType].push({
            id: 'en_' + Date.now(),
            title,
            body,
            image: dataUrl
          });
        }
        save();
        modal.classList.add('hidden');
      };
    };

    modal.classList.remove('hidden');
    renderModal();
  }

  /* --- Modals --- */
  function openEventModal(dateStr) {
    const modal = document.getElementById('genericModal');
    const areaOpts = allAreas().map((a) => `<option value="area:${esc(a.id)}">Obergebiet: ${esc(a.title)}</option>`).join('');
    const subOpts = allSubjects().map((s) => `<option value="subject:${esc(s.id)}">${esc(s.title)}</option>`).join('');
    modal.innerHTML = `<div class="modal-card">
      <h3>Neuer Termin</h3>
      <div class="field"><label>Titel</label><input id="evTitle" placeholder="z. B. Große Übung Zivilrecht"></div>
      <div class="field"><label>Datum</label><input id="evDate" type="date" value="${esc(dateStr)}"></div>
      <div class="field"><label>Terminart</label><select id="evType">${EVENT_TYPES.map((t) => `<option value="${t}">${t}</option>`).join('')}</select></div>
      <div class="field"><label>Zuordnung</label><select id="evScope"><option value="">Ohne Zuordnung / Allgemein</option>${areaOpts}${subOpts}</select></div>
      <div class="modal-actions">
        <button class="ghost-btn" id="evCancel">Abbrechen</button>
        <button class="primary-btn" id="evSave">Speichern</button>
      </div>
    </div>`;
    modal.classList.remove('hidden');
    document.getElementById('evCancel').onclick = () => modal.classList.add('hidden');
    document.getElementById('evSave').onclick = () => {
      const title = document.getElementById('evTitle').value.trim();
      if (!title) return;
      const scopeRaw = document.getElementById('evScope').value;
      const [scopeType, scopeId] = scopeRaw ? scopeRaw.split(':') : ['', ''];
      state.events.push({ id: 'ev_' + Date.now(), title, date: document.getElementById('evDate').value, type: document.getElementById('evType').value, scopeType, scopeId });
      save(); modal.classList.add('hidden'); render();
    };
  }

  function openEntryModal(tab, d, existing = null) {
    const isCard = tab === 'karteikarten';
    const modal = document.getElementById('genericModal');
    modal.innerHTML = `<div class="modal-card">
      <h3>${existing ? (isCard ? 'Karteikarte bearbeiten' : 'Eintrag bearbeiten') : (isCard ? 'Neue Karteikarte' : 'Neuer Eintrag')}</h3>
      <div class="field"><label>${isCard ? 'Vorderseite (Frage)' : 'Titel'}</label><input id="enTitle" value="${esc(existing ? (isCard ? existing.front : existing.title) : '')}"></div>
      <div class="field"><label>${isCard ? 'Rückseite (Antwort)' : 'Inhalt / Prüfungsaufbau'}</label><textarea id="enBody" rows="6">${esc(existing ? (isCard ? existing.back : existing.body) : '')}</textarea></div>
      <div class="modal-actions">
        <button class="ghost-btn" id="enCancel">Abbrechen</button>
        <button class="primary-btn" id="enSave">Speichern</button>
      </div>
    </div>`;
    modal.classList.remove('hidden');
    document.getElementById('enCancel').onclick = () => modal.classList.add('hidden');
    document.getElementById('enSave').onclick = () => {
      const t = document.getElementById('enTitle').value.trim();
      const b = document.getElementById('enBody').value.trim();
      if (!t) return;
      if (existing) {
        if (isCard) { existing.front = t; existing.back = b; }
        else { existing.title = t; existing.body = b; }
      } else {
        if (isCard) d.karteikarten.push({ id: 'kk_' + Date.now(), front: t, back: b, status: 'neu' });
        else d[tab].push({ id: 'en_' + Date.now(), title: t, body: b });
      }
      save(); modal.classList.add('hidden'); render();
    };
  }

  function openSyncModal() {
    const cfg = window.RLSync.getConfig() || { url: '', anonKey: '', syncKey: '' };
    const modal = document.getElementById('genericModal');
    modal.innerHTML = `<div class="modal-card">
      <h3>Automatischer Cloud-Sync (Supabase)</h3>
      <div class="field"><label>Project URL</label><input id="sbUrl" value="${esc(cfg.url)}" placeholder="https://xxx.supabase.co"></div>
      <div class="field"><label>Anon Key</label><input id="sbKey" value="${esc(cfg.anonKey)}" placeholder="eyJ..."></div>
      <div class="field"><label>Persönlicher Sync-Schlüssel</label>
        <div style="display:flex;gap:6px">
          <input id="sbSync" value="${esc(cfg.syncKey)}" placeholder="mein-geheimer-schluessel">
          <button class="pill-btn" id="sbRandBtn">Zufall</button>
        </div>
      </div>
      <div class="sql-box">${esc(window.RLSync.SQL_SNIPPET)}</div>
      <div class="modal-actions">
        <button class="ghost-btn" id="sbCopySql">SQL kopieren</button>
        <button class="ghost-btn" id="sbDisconnect">Trennen</button>
        <button class="ghost-btn" id="sbClose">Schließen</button>
        <button class="primary-btn" id="sbSave">Speichern & Sync</button>
      </div>
    </div>`;
    modal.classList.remove('hidden');
    document.getElementById('sbRandBtn').onclick = () => { document.getElementById('sbSync').value = 'rl-' + Math.random().toString(36).slice(2, 12); };
    document.getElementById('sbCopySql').onclick = () => navigator.clipboard?.writeText(window.RLSync.SQL_SNIPPET);
    document.getElementById('sbDisconnect').onclick = () => { window.RLSync.setConfig(null); modal.classList.add('hidden'); window.RLSync.startAutoSync(() => state, () => {}, () => false); };
    document.getElementById('sbClose').onclick = () => modal.classList.add('hidden');
    document.getElementById('sbSave').onclick = async () => {
      window.RLSync.setConfig({
        url: document.getElementById('sbUrl').value.trim(),
        anonKey: document.getElementById('sbKey').value.trim(),
        syncKey: document.getElementById('sbSync').value.trim()
      });
      modal.classList.add('hidden');
      await window.RLSync.pushToCloud(state);
      window.RLSync.startAutoSync(() => state, (remote) => { state = remote; render(); }, () => window.RLNotebook.isBusy());
    };
  }

  function render() {
    renderHeaderControls();
    if (view.name === 'home') renderHome();
    else if (view.name === 'area') renderArea();
    else if (view.name === 'subject') renderSubject();
  }

  function bindGlobalUI() {
    document.getElementById('brandHomeBtn').onclick = () => navigate({ name: 'home' });
    document.getElementById('backBtn').onclick = goBack;
    document.getElementById('exportBtn').onclick = () => window.RLSync.exportBackup(state);
    document.getElementById('importInput').onchange = async (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      try {
        const parsed = await window.RLSync.importBackup(f);
        if (parsed && parsed.data) { state = parsed; window.RLSync.saveStateNow(state); render(); }
      } catch { alert('Ungültige Backup-Datei.'); }
    };
    document.getElementById('syncBtn').onclick = openSyncModal;
    window.RLSync.onStatus((kind, label) => {
      const btn = document.getElementById('syncBtn');
      btn.textContent = label;
      btn.className = 'pill-btn sync-pill ' + (kind === 'ok' ? 'ok' : kind === 'err' ? 'err' : '');
    });

    const search = document.getElementById('globalSearch');
    const dd = document.getElementById('searchDropdown');
    search.oninput = () => {
      const q = search.value.trim().toLowerCase();
      if (!q) { dd.classList.add('hidden'); return; }
      const hits = allSubjects().filter((s) => s.title.toLowerCase().includes(q) || s.desc.toLowerCase().includes(q)).slice(0, 10);
      dd.innerHTML = hits.length ? hits.map((s) => `<div class="search-item" data-hit="${esc(s.id)}"><strong>${esc(s.title)}</strong><div style="font-size:12px;color:var(--muted)">${esc(s.desc)}</div></div>`).join('') : '<div class="search-item">Keine Treffer</div>';
      dd.classList.remove('hidden');
      dd.querySelectorAll('[data-hit]').forEach((el) => {
        el.onclick = () => { dd.classList.add('hidden'); search.value = ''; navigate({ name: 'subject', subjectId: el.dataset.hit, tab: 'karteikarten' }); };
      });
    };
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.search-wrap')) dd.classList.add('hidden');
    });
  }

  async function init() {
    bindGlobalUI();
    seedBgbAtContent();
    render();
    const loaded = await window.RLSync.loadState();
    if (loaded) {
      state = { ...createEmptyState(), ...loaded };
      const added = seedBgbAtContent();
      if (added) window.RLSync.saveStateNow(state);
      render();
    } else {
      window.RLSync.saveStateNow(state);
    }
    document.getElementById('storagePill').textContent = await window.RLSync.getStorageLabel();
    window.RLSync.startAutoSync(
      () => state,
      (remote) => { state = { ...createEmptyState(), ...remote }; render(); },
      () => window.RLNotebook.isBusy()
    );
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
