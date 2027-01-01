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
      "body": "I. Angebot (§ 145 BGB)\n  1. Objektiver Tatbestand (Rechtsbindungswille nach objektivem Empfängerhorizont, §§ 133, 157 BGB)\n    a) Ausdrückliche oder konkludente Willensäußerung (Schweigen grundsätzlich kein Erklärungswert)\n    b) Abgrenzung zur bloßen invitatio ad offerendum (z. B. Schaufenster, Website)\n    c) Abgrenzung zum reinen Gefälligkeitsverhältnis (fehlender Rechtsbindungswille auf Primärebene)\n  2. Subjektiver Tatbestand\n    a) Handlungswille (fehlt bei Reflexen, Schlaf, vis absoluta → keine WE)\n    b) Erklärungsbewusstsein (potenzielles Erklärungsbewusstsein nach h.M. ausreichend; sonst Anfechtung analog § 119 I BGB)\n    c) Geschäftswille (für Wirksamkeit entbehrlich; bei Fehlen ggf. Anfechtung nach § 119 I BGB)\n  3. Wirksamwerden der Willenserklärung\n    a) Abgabe (willentliches Entlassen in den Rechtsverkehr)\n    b) Zugang (§ 130 I 1 BGB bei empfangsbedürftigen WE; kein vorheriger oder gleichzeitiger Widerruf, § 130 I 2 BGB)\n\nII. Annahme (§ 147 BGB)\n  1. Tatbestand und Wirksamwerden der Annahmeerklärung\n    a) Abgabe und Zugang\n    b) Ausnahme: Entbehrlichkeit des Zugangs (§§ 151, 152 BGB)\n  2. Rechtzeitigkeit der Annahme (§ 147 I, II BGB)\n  3. Inhaltliche Übereinstimmung von Angebot und Annahme\n    a) Auslegung nach objektivem Empfängerhorizont (§§ 133, 157 BGB)\n    b) Vorrang des übereinstimmend Gewollten (falsa demonstratio non nocet)\n    c) Kein offener Dissens (§ 154 BGB → im Zweifel kein Vertrag) oder versteckter Dissens (§ 155 BGB → im Zweifel wirksam)",
      "source": "§§ 145–155, 130, 133, 157 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 1 (S. 3–15)"
    },
    {
      "id": "bgb_at_sc_02",
      "title": "Abgabe und Zugang von Willenserklärungen (§ 130 BGB)",
      "body": "I. Nicht empfangsbedürftige Willenserklärung (z. B. Testament, § 2247 BGB)\n  1. Wirksamwerden allein durch Abgabe (bloße Formulierung ausreichend)\n\nII. Empfangsbedürftige Willenserklärung (§ 130 I BGB)\n  1. Abgabe\n    a) Willentliches Entlassen der Erklärung in den Rechtsverkehr, sodass unter normalen Umständen mit dem Zugang beim Empfänger zu rechnen ist\n  2. Zugang\n    a) Unter Anwesenden (inkl. Telefon / unmittelbarer Dialog, § 147 I 2 BGB)\n      aa) Eingeschränkte Vernehmungstheorie: Erklärender darf nach den Umständen damit rechnen, dass der Empfänger die Erklärung richtig und vollständig verstanden hat\n    b) Unter Abwesenden (z. B. Brief, E-Mail)\n      aa) Gelangen in den Machtbereich des Empfängers\n      bb) Möglichkeit der Kenntnisnahme unter normalen Umständen (Urlaub unbeachtlich; im Geschäftsverkehr E-Mail während Geschäftszeit sofort, auch im Spam-Ordner)\n    c) Einschaltung von Boten\n      aa) Empfangsbote (geeignet und bestimmt): Zugang, sobald mit Weitergabe zu rechnen ist; Risiko der Falschübermittlung trägt der Empfänger\n      bb) Erklärungsbote (nicht geeignet/bestimmt): Risiko der Falschübermittlung trägt der Erklärende (ggf. Anfechtung nach § 120 BGB)\n    d) Zugang gegenüber Geschäftsunfähigen: Zugang beim gesetzlichen Vertreter (§ 131 I BGB)\n  3. Kein vorheriger oder gleichzeitiger Widerruf (§ 130 I 2 BGB)\n  4. Ausnahmen (Entbehrlichkeit des Zugangs der Annahme)\n    a) Nach Verkehrssitte nicht zu erwarten oder Verzicht des Antragenden (§ 151 BGB; Annahme selbst bleibt erforderlich)\n    b) Notarielle Beurkundung (§ 152 BGB)",
      "source": "§§ 130, 131, 147, 151, 152 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 1 (S. 12–15)"
    },
    {
      "id": "bgb_at_sc_03",
      "title": "Geschäftsfähigkeit und Minderjährigenrecht (§§ 104–110 BGB)",
      "body": "I. Geschäftsunfähigkeit (§ 104 BGB)\n  1. Voraussetzungen\n    a) Noch nicht vollendetes 7. Lebensjahr (§ 104 Nr. 1 BGB) oder\n    b) Dauerhafte krankhafte Störung der Geistestätigkeit (§ 104 Nr. 2 BGB; Ausnahme: lucidum intervallum)\n  2. Rechtsfolge: Nichtigkeit der Willenserklärung (§ 105 I BGB)\n    a) Ausnahme: Geschäfte des täglichen Lebens Volljähriger mit geringwertigen Mitteln (§ 105a BGB)\n    b) Gesetzliche Vertretung durch Eltern (§§ 1626, 1629 BGB) oder Betreuer (§§ 1896 ff. BGB)\n\nII. Beschränkte Geschäftsfähigkeit (§§ 2, 106 BGB: 7 bis unter 18 Jahre)\n  1. Strenge Trennung nach dem Abstraktionsprinzip (schuldrechtliches Verpflichtungsgeschäft vs. dingliches Verfügungsgeschäft)\n  2. Einwilligungsfreie Geschäfte (§ 107 BGB) → sofort wirksam\n    a) Lediglich rechtlich vorteilhaftes Geschäft (rein rechtliche, keine wirtschaftliche Betrachtung)\n    b) Rechtlich neutrales Geschäft (weder rechtlicher Vorteil noch Nachteil, z. B. Übereignung fremder Sache)\n  3. Rechtlich nachteilhafte Geschäfte: Vorherige Zustimmung (Einwilligung, § 183 S. 1 BGB) der gesetzlichen Vertreter\n    a) Ausdrückliche oder pauschale Einwilligung (§ 107 BGB)\n    b) Konkludente Einwilligung: „Taschengeldparagraph“ (§ 110 BGB)\n      aa) Überlassung von Mitteln zu diesem Zweck oder zur freien Verfügung\n      bb) Vollständiges Bewirken der Leistung (§ 362 I BGB; keine Raten- oder Kreditgeschäfte)\n      cc) Zustimmung der Eltern nicht unter jedem denkbaren Gesichtspunkt ausgeschlossen\n  4. Fehlen einer Einwilligung: Schwebende Unwirksamkeit (§ 108 I BGB)\n    a) Genehmigung (nachträgliche Zustimmung, § 184 I BGB) → wirksam ex tunc\n    b) Verweigerung der Genehmigung → endgültig unwirksam\n    c) Befreiung des Vertragspartners: Aufforderung zur Erklärung (§ 108 II BGB) oder Widerruf bei Unkenntnis der Minderjährigkeit (§ 109 BGB)",
      "source": "§§ 104–110, 183, 184 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 2 (S. 16–21)"
    },
    {
      "id": "bgb_at_sc_04",
      "title": "Wirksame Stellvertretung (§ 164 I BGB)",
      "body": "I. Zulässigkeit der Stellvertretung\n  1. Grundsätzlich bei jedem Rechtsgeschäft zulässig (auch bei Auflassung, § 925 I BGB)\n  2. Ausnahme: Höchstpersönliche Rechtsgeschäfte (z. B. Eheschließung § 1311 I 1 BGB, Testament § 2064 BGB)\n\nII. Eigene Willenserklärung des Vertreters\n  1. Abgrenzung zum Boten nach äußerem Auftreten (eigener Entscheidungsspielraum aus Sicht des Dritten)\n  2. Mindestens beschränkte Geschäftsfähigkeit des Vertreters (§ 165 BGB)\n\nIII. Handeln in fremdem Namen (Offenkundigkeitsprinzip, § 164 I 1 BGB)\n  1. Ausdrücklich oder konkludent aus den Umständen (§ 164 I 2 BGB, z. B. unternehmensbezogenes Geschäft)\n  2. Ausnahme: Verdeckte Stellvertretung („Geschäft für den, den es angeht“ bei Bargeschäften des täglichen Lebens; nicht bei Kredit-/Ratengeschäften)\n  3. Rechtsfolge bei fehlender Offenlegung: Eigengeschäft des Vertreters; keine Irrtumsanfechtung (§ 164 II BGB)\n\nIV. Vertretungsmacht\n  1. Gesetzliche Vertretungsmacht (z. B. Eltern §§ 1626, 1629 BGB; Notvertretungsrecht Ehegatten § 1358 BGB)\n  2. Rechtsgeschäftliche Vertretungsmacht (Vollmacht, § 166 II BGB – abstrakt vom Innenverhältnis)\n    a) Erteilung\n      aa) Innenvollmacht (§ 167 I Alt. 1 BGB)\n      bb) Außenvollmacht (§ 167 I Alt. 2 BGB)\n      cc) Kundgemachte Innenvollmacht (§ 171 BGB) oder Vorlage einer Vollmachtsurkunde im Original / notarielle Ausfertigung (§ 172 BGB; keine Kopien)\n    b) Form: Grundsätzlich formfrei (§ 167 II BGB); Ausnahme: teleologische Reduktion bei unwiderruflicher Bindung an formbedürftiges Geschäft (z. B. Grundstückskauf, § 311b BGB)\n    c) Umfang (Spezial-, General-, Gesamtvertretung, Prokura §§ 48 ff. HGB) und kein Erlöschen (§ 168 BGB)\n  3. Rechtsscheinsvollmacht (subsidiär zu echter Vollmacht!)\n    a) Duldungsvollmacht\n    b) Anscheinsvollmacht\n    c) Gesetzliche Rechtsscheinsvollmacht (z. B. Ladenangestellter, § 56 HGB)\n\nV. Kein Ausschluss oder Missbrauch der Vertretungsmacht\n  1. Kein Missbrauch der Vertretungsmacht (Kollusion → § 138 I BGB; Evidenz → §§ 177 ff. BGB analog)\n  2. Kein Verstoß gegen das Verbot des Insichgeschäfts (§ 181 BGB)",
      "source": "§§ 164–172, 181 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 2 (S. 21–27)"
    },
    {
      "id": "bgb_at_sc_05",
      "title": "Duldungs- und Anscheinsvollmacht (Rechtsscheinsvollmachten)",
      "body": "I. Subsidiarität\n  1. Zuvor ablehnen: Keine ausdrückliche und keine konkludente Vollmachtserteilung (§ 167 I BGB)\n\nII. Duldungsvollmacht\n  1. Auftreten einer Person als Vertreter ohne Vertretungsmacht\n  2. Kenntnis des „Vertretenen“ und Unterlassen des Einschreitens trotz Möglichkeit\n  3. Schutzwürdiges Vertrauen des Geschäftsgegners nach Treu und Glauben mit Rücksicht auf die Verkehrssitte (§§ 133, 157 BGB) – keine Kenntnis vom Fehlen der Vollmacht\n\nIII. Anscheinsvollmacht\n  1. Wiederholtes Auftreten als Vertreter („gewisse Häufigkeit oder Dauer“; einmalige unbefugte Nutzung eines eBay-Accounts genügt nicht)\n  2. Keine Kenntnis des „Vertretenen“, aber Fahrlässigkeit (hätte es bei pflichtgemäßer Sorgfalt erkennen und verhindern können)\n  3. Schutzwürdiges Vertrauen des Geschäftsgegners nach Treu und Glauben auf eine Bevollmächtigung\n\nIV. Rechtsfolge\n  1. Vertretener wird nach h.M. so behandelt, als habe er eine wirksame Vollmacht erteilt",
      "source": "§§ 167, 171, 172 BGB analog; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 3 (S. 28–29)"
    },
    {
      "id": "bgb_at_sc_06",
      "title": "Insichgeschäft (§ 181 BGB)",
      "body": "I. Tatbestand des § 181 BGB\n  1. Selbstkontrahieren: Vertreter schließt im Namen des Vertretenen ein Rechtsgeschäft mit sich selbst (§ 181 Alt. 1 BGB) oder\n  2. Mehrvertretung: Vertreter schließt ein Rechtsgeschäft als Vertreter beider Parteien (§ 181 Alt. 2 BGB)\n\nII. Ausnahmen vom Verbot des § 181 BGB\n  1. Gestattung durch den Vertretenen („ein anderes gestattet“, z. B. Befreiung im GmbH-Gesellschaftsvertrag)\n  2. Ausschließliche Erfüllung einer bestehenden Verbindlichkeit\n  3. Lediglich rechtlich vorteilhaftes Geschäft für den Vertretenen (teleologische Reduktion des § 181 BGB)\n    a) Bei Schenkung von Eltern an minderjährige Kinder: § 181 BGB über §§ 1629 II, 1824 II BGB\n    b) Achtung bei Grundstücksschenkung: Rechtlicher Nachteil möglich (z. B. Vermietung § 535 I 2 BGB, WEG-Pflichten) → dann Vertretung ausgeschlossen, Ergänzungspfleger (§ 1809 BGB) erforderlich\n\nIII. Rechtsfolge bei Verstoß\n  1. Schwebende Unwirksamkeit des Rechtsgeschäfts (§ 177 I BGB analog; Genehmigung durch Vertretenen möglich)",
      "source": "§ 181 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 3 (S. 30–31)"
    },
    {
      "id": "bgb_at_sc_07",
      "title": "Haftung des Vertreters ohne Vertretungsmacht (§ 179 BGB)",
      "body": "I. Handeln als Vertreter ohne Vertretungsmacht\n  1. Abgabe einer eigenen Willenserklärung in fremdem Namen\n  2. Fehlen wirksamer Vertretungsmacht (auch keine Rechtsscheinsvollmacht)\n\nII. Verweigerung der Genehmigung durch den Vertretenen (§ 177 I BGB)\n\nIII. Kein Haftungsausschluss (§ 179 III BGB)\n  1. Keine Kenntnis oder fahrlässige Unkenntnis des Geschäftsgegners vom Mangel der Vertretungsmacht (§ 179 III 1 BGB)\n  2. Keine beschränkte Geschäftsfähigkeit des Vertreters ohne Zustimmung des gesetzlichen Vertreters (§ 179 III 2 BGB)\n\nIV. Umfang der Haftung (direkte Anspruchsgrundlage: § 179 BGB, kein Vertrag!)\n  1. Vertreter kannte den Mangel der Vertretungsmacht: Nach Wahl des Geschäftsgegners Erfüllung oder Schadensersatz (§ 179 I BGB)\n  2. Vertreter kannte den Mangel nicht: Ersatz des Vertrauensschadens, begrenzt durch das Erfüllungsinteresse (§ 179 II BGB)",
      "source": "§§ 177, 179 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 3 (S. 29–30)"
    },
    {
      "id": "bgb_at_sc_08",
      "title": "Anfechtung von Willenserklärungen (§ 142 I BGB)",
      "body": "I. Einordnung in der Klausur\n  1. Rechtsvernichtende Einwendung (Prüfungspunkt: „Anspruch erloschen“ bzw. bei § 812 BGB „ohne Rechtsgrund“)\n  2. Vorrang der Auslegung (§§ 133, 157 BGB): „Auslegung vor Anfechtung“\n\nII. Zulässigkeit / Anwendbarkeit der Anfechtung\n  1. Kein Ausschluss durch vorrangige Sonderregeln (insb. Kaufgewährleistungsrecht §§ 434 ff. BGB verdrängt § 119 II BGB ab Gefahrübergang; nicht jedoch § 123 I BGB)\n\nIII. Anfechtungsgrund\n  1. Irrtumsanfechtung (§ 119 BGB)\n    a) Inhaltsirrtum (§ 119 I Alt. 1 BGB): Gewolltes erklärt, aber Irrtum über dessen Bedeutung\n    b) Erklärungsirrtum (§ 119 I Alt. 2 BGB): Verschreiben, Versprechen, Vergreifen\n    c) Eigenschaftsirrtum (§ 119 II BGB): Irrtum über verkehrswesentliche Eigenschaft einer Person oder Sache (nicht der bloße Wert!)\n  2. Falschübermittlung (§ 120 BGB)\n    a) Unbewusst falsche Übermittlung durch einen Erklärungsboten (bei bewusster Falschübermittlung: §§ 177 ff. BGB analog)\n  3. Arglistige Täuschung (§ 123 I Alt. 1 BGB)\n    a) Täuschung über Tatsachen (bei Unterlassen: Aufklärungspflicht erforderlich, z. B. § 242 BGB)\n    b) Arglist (bedingter Vorsatz / Behauptung „ins Blaue hinein“ genügt)\n    c) Widerrechtlichkeit (fehlt z. B. bei unzulässigen Fragen im Bewerbungsgespräch)\n    d) Kausalität für die Abgabe der Willenserklärung\n    e) Bei Täuschung durch Dritte: Kenntnis oder Kennenmüssen des Erklärungsempfängers (§ 123 II 1 BGB; kein „Dritter“ ist, wer im Lager des Empfängers steht)\n  4. Widerrechtliche Drohung (§ 123 I Alt. 2 BGB)\n    a) Inaussichtstellen eines Übels, auf dessen Eintritt der Drohende Einfluss zu haben vorgibt\n    b) Widerrechtlichkeit (Mittel, Zweck oder Mittel-Zweck-Relation)\n    c) Kausalität\n  5. Abgrenzung zu unbeachtlichen Irrtümern\n    a) Bloßer Motivirrtum (unbeachtlich)\n    b) Verdeckter oder offener Kalkulationsirrtum (kein Anfechtungsrecht; beim offenen ggf. Auslegung oder Perplexität)\n\nIV. Anfechtungserklärung (§ 143 I BGB)\n  1. Ausdrücklich oder konkludent (Auslegung nach §§ 133, 157 BGB)\n  2. Gegenüber dem richtigen Anfechtungsgegner (§ 143 II BGB: bei Verträgen der Vertragspartner)\n\nV. Einhaltung der Anfechtungsfrist\n  1. Bei §§ 119, 120 BGB: Unverzüglich, d. h. ohne schuldhaftes Zögern (§ 121 BGB)\n  2. Bei § 123 BGB: Ein Jahr ab Entdeckung der Täuschung bzw. Wegfall der Zwangslage (§ 124 BGB)\n\nVI. Kein Ausschluss der Anfechtung\n  1. Keine Bestätigung des anfechtbaren Rechtsgeschäfts (§ 144 BGB)\n\nVII. Rechtsfolgen\n  1. Nichtigkeit ex tunc (§ 142 I BGB; Ausnahme: ex nunc bei in Vollzug gesetzten Arbeits- und Gesellschaftsverträgen)\n  2. Abstraktionsprinzip beachten (schuldrechtliches und dingliches Geschäft getrennt prüfen; Durchschlagen regelmäßig nur bei § 123 I BGB)\n  3. Rückabwicklung über §§ 812 ff. BGB (und bei dinglicher Nichtigkeit § 985 BGB)\n  4. Schadensersatz auf das negative Interesse (§ 122 I BGB; nicht bei § 123 BGB!)",
      "source": "§§ 119–124, 142–144 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 3 (S. 32–40)"
    },
    {
      "id": "bgb_at_sc_09",
      "title": "Formvorschriften und Formverstoß (§§ 125 ff. BGB)",
      "body": "I. Formbedürftigkeit des Rechtsgeschäfts\n  1. Grundsatz: Formfreiheit\n  2. Gesetzliche Formvorschrift (Funktionen: Beweis-, Warn- oder Beratungsfunktion)\n    a) Schriftform (§ 126 I BGB: eigenhändige Unterschrift; Scan/Stempel genügt nicht)\n    b) Elektronische Form (§ 126a BGB: qualifizierte elektronische Signatur, ersetzt Schriftform nach § 126 III BGB)\n    c) Textform (§ 126b BGB: lesbare Erklärung ohne Unterschrift, z. B. E-Mail)\n    d) Notarielle Beurkundung (§§ 127a, 128 BGB; ersetzbar durch gerichtlichen Vergleich, § 127a BGB)\n    e) Notarielle Beglaubigung (§ 129 BGB: bestätigt nur die Identität des Unterzeichners, nicht den Inhalt)\n\nII. Rechtsfolge eines Formverstoßes\n  1. Grundsätzlich Nichtigkeit des Rechtsgeschäfts (§ 125 S. 1 BGB stets mitzitieren!)\n\nIII. Ausnahmen von der Nichtigkeit\n  1. Gesetzliche Sonderfolge (z. B. § 550 BGB: Mietvertrag gilt auf unbestimmte Zeit geschlossen)\n  2. Heilung des Formmangels durch Erfüllung\n    a) Schenkungsversprechen: Bewirken der Leistung (§ 518 II BGB)\n    b) Grundstückskaufvertrag (§ 311b I 1 BGB): Auflassung und Eintragung im Grundbuch (§ 311b I 2 BGB; keine Rückwirkung, wichtig für Auflassungsvormerkung!)",
      "source": "§§ 125–129, 311b, 518 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 4 (S. 42–44)"
    },
    {
      "id": "bgb_at_sc_10",
      "title": "Prüfung von Allgemeinen Geschäftsbedingungen (§§ 305 ff. BGB)",
      "body": "I. Vorliegen von AGB (§ 305 I BGB)\n  1. Vorformulierte Vertragsbedingungen für eine Vielzahl von Verträgen\n  2. Einseitiges Stellen durch den Verwender bei Vertragsschluss (nicht im Einzelnen ausgehandelt)\n\nII. Sachlicher und persönlicher Anwendungsbereich (§ 310 BGB)\n  1. Kein Ausschluss nach § 310 IV S. 1 BGB (Erb-, Familien-, Gesellschaftsrecht)\n  2. Bei Arbeitsverträgen: Besonderheiten des Arbeitsrechts beachten (§ 310 IV S. 2 BGB)\n  3. Gegenüber Unternehmern (§ 310 I BGB): Keine Anwendung von § 305 II, III BGB sowie §§ 308, 309 BGB\n\nIII. Wirksame Einbeziehung in den Vertrag\n  1. Voraussetzungen des § 305 II BGB (bei Verbrauchern)\n    a) Deutlicher Hinweis des Verwenders bei Vertragsschluss\n    b) Möglichkeit zumutbarer Kenntnisnahme durch die andere Partei\n    c) Einverständnis der anderen Partei\n  2. Keine überraschende Klausel (§ 305c I BGB)\n  3. Kein Vorrang einer Individualabrede (§ 305b BGB)\n\nIV. Auslegung der Klausel\n  1. Unklarheitenregel: Zweifel gehen zulasten des Verwenders (§ 305c II BGB)\n\nV. Inhaltskontrolle (§§ 307–309 BGB – stets vom Speziellen zum Allgemeinen!)\n  1. Spezielle Klauselverbote ohne Wertungsmöglichkeit (§ 309 BGB – nicht ggü. Unternehmern)\n  2. Spezielle Klauselverbote mit Wertungsmöglichkeit (§ 308 BGB – nicht ggü. Unternehmern)\n  3. Generalklausel (§ 307 I, II BGB): Unangemessene Benachteiligung entgegen Treu und Glauben (insb. Abweichung von wesentlichen Grundgedanken des Gesetzes, § 307 II Nr. 1 BGB)\n\nVI. Rechtsfolgen bei Unwirksamkeit (§ 306 BGB)\n  1. Verbot der geltungserhaltenden Reduktion (Klausel fällt vollständig weg)\n  2. Ersatz der unwirksamen Klausel durch gesetzliche Vorschriften (§ 306 II BGB)\n  3. Vertrag bleibt im Übrigen wirksam (§ 306 I BGB)",
      "source": "§§ 305–310 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 4 (S. 44–48)"
    },
    {
      "id": "bgb_at_sc_11",
      "title": "Verjährung von Ansprüchen (§§ 194 ff. BGB)",
      "body": "I. Verjährbarer Anspruch (§ 194 I BGB)\n  1. Recht, von einem anderen ein Tun oder Unterlassen zu verlangen\n  2. Abgrenzung: Gestaltungsrechte (z. B. Rücktritt) verjähren nicht, sind aber nach § 218 BGB unwirksam, wenn der parallele Nacherfüllungsanspruch verjährt ist\n\nII. Verjährungsfrist und Verjährungsbeginn\n  1. Regelmäßige Verjährungsfrist: 3 Jahre (§ 195 BGB)\n    a) Beginn: Mit dem Schluss des Jahres, in dem der Anspruch entstanden ist und der Gläubiger Kenntnis (oder grob fahrlässige Unkenntnis) erlangt hat (§ 199 I BGB)\n  2. Besondere Verjährungsfristen\n    a) 30 Jahre: Verletzung von Leben, Körper, Gesundheit, sexueller Selbstbestimmung (§ 197 I Nr. 1 BGB; Hemmung bis 21. LJ § 208 BGB), dingliche Herausgabeansprüche wie § 985 BGB (§ 197 I Nr. 2 BGB), titulierte Ansprüche (§ 197 I Nr. 3, 4 BGB; Ausnahme wiederkehrende Leistungen: 3 Jahre, § 197 II BGB)\n    b) Kurze Sonderfristen: z. B. Kaufrecht 2 Jahre ab Ablieferung (§ 438 I Nr. 3, II BGB), Werkrecht (§ 634a BGB), Miete/Leihe (§§ 548, 606 BGB)\n\nIII. Keine Hemmung der Verjährung\n  1. Schwebende Verhandlungen (§ 203 BGB)\n  2. Klageerhebung (§ 204 I Nr. 1 BGB; Rückwirkung der Zustellung nach § 167 ZPO beachten)\n  3. Zustellung eines Mahnbescheids (§ 204 I Nr. 3 BGB)\n\nIV. Rechtsfolge (Prüfungspunkt: „Anspruch durchsetzbar“)\n  1. Dauerhafte (peremptorische) Einrede: Leistungsverweigerungsrecht des Schuldners (§ 214 I BGB)\n  2. Anspruch bleibt erfüllbar; dennoch Geleistetes nicht rückforderbar (§ 214 II BGB)\n  3. Aufrechnung (§ 215 BGB) und dingliche Sicherheiten (§ 216 BGB) bleiben unberührt",
      "source": "§§ 194–218 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 4 (S. 50–53)"
    }
  ],
  "definitionen": [
    {
      "id": "bgb_at_def_01",
      "title": "Willenserklärung",
      "body": "Die auf einen Rechtserfolg gerichtete Willensäußerung. Sie besteht aus einem objektiven (äußeren) und einem subjektiven (inneren) Tatbestand.",
      "source": "vor § 116 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 1 (S. 4)"
    },
    {
      "id": "bgb_at_def_02",
      "title": "Objektiver und subjektiver Tatbestand einer Willenserklärung",
      "body": "Objektiver Tatbestand ist das, was als Erklärung des eigenen Willens nach außen erkennbar dringt. Subjektiver Tatbestand ist das, was der Erklärende innerlich tatsächlich sagen wollte (Handlungswille, Erklärungsbewusstsein, Geschäftswille).",
      "source": "vor § 116 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 1 (S. 4–6)"
    },
    {
      "id": "bgb_at_def_03",
      "title": "Konkludentes Verhalten",
      "body": "Ein Verhalten, das aus den Gesamtumständen einen Erklärungswillen erkennen lässt, ohne dass dieser ausdrücklich geäußert wird (z. B. Kopfnicken, Parken auf einem gebührenpflichtigen Parkplatz).",
      "source": "§§ 133, 157 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 1 (S. 4–5)"
    },
    {
      "id": "bgb_at_def_04",
      "title": "Invitatio ad offerendum",
      "body": "Einladung zum Angebot: Jemand präsentiert eine Ware dem Publikum zu einem bestimmten Preis, behält sich für den konkreten Fall aber ersichtlich noch vor, ob er mit einem Interessenten tatsächlich einen Vertrag schließen will (kein Rechtsbindungswille; z. B. Schaufensterauslage, Website-Angebot).",
      "source": "§ 145 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 1 (S. 5)"
    },
    {
      "id": "bgb_at_def_05",
      "title": "Handlungswille",
      "body": "Das Bewusstsein des Erklärenden, überhaupt eine willentliche Handlung vorzunehmen. Fehlt bei Reflexen, Handlungen im Schlaf oder unter unüberwindbarem Zwang.",
      "source": "vor § 116 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 1 (S. 6)"
    },
    {
      "id": "bgb_at_def_06",
      "title": "Erklärungsbewusstsein / Rechtsbindungswille",
      "body": "Das Bewusstsein des Erklärenden, durch seine Handlung überhaupt irgendetwas rechtlich Erhebliches zu erklären.",
      "source": "vor § 116 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 1 (S. 6–7)"
    },
    {
      "id": "bgb_at_def_07",
      "title": "Geschäftswille",
      "body": "Der auf einen ganz bestimmten rechtlichen Erfolg gerichtete Wille des Erklärenden. Fehlt er oder ist er fehlerhaft, bleibt die Willenserklärung wirksam, ist aber i.d.R. nach § 119 I BGB anfechtbar.",
      "source": "vor § 116 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 1 (S. 7)"
    },
    {
      "id": "bgb_at_def_08",
      "title": "Auslegung nach dem objektiven Empfängerhorizont (§§ 133, 157 BGB)",
      "body": "Eine Willenserklärung gilt so, wie sie von einer verständigen Person in der Rolle des Erklärungsempfängers unter Berücksichtigung aller Umstände bei Abgabe der Erklärung verstanden werden musste.",
      "source": "§§ 133, 157 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 1 (S. 9)"
    },
    {
      "id": "bgb_at_def_09",
      "title": "Falsa demonstratio non nocet",
      "body": "Bezeichnen beide Parteien den Vertragsgegenstand übereinstimmend falsch, meinen aber tatsächlich dasselbe, schadet die Falschbezeichnung nicht; es gilt das übereinstimmend Gewollte (grundsätzlich auch bei formbedürftigen Geschäften).",
      "source": "§§ 133, 157 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 1 (S. 10)"
    },
    {
      "id": "bgb_at_def_10",
      "title": "Dissens – offener (§ 154 BGB) und versteckter (§ 155 BGB)",
      "body": "Mangelnde Einigung der Parteien über einen zu regelnden Vertragspunkt. Beim offenen Dissens (§ 154 BGB) ist den Parteien die fehlende Einigung bewusst (im Zweifel kein Vertrag); beim versteckten Dissens (§ 155 BGB) übersehen sie den Punkt (im Zweifel wirksam, Ergänzung durch Auslegung).",
      "source": "§§ 154, 155 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 1 (S. 11)"
    },
    {
      "id": "bgb_at_def_11",
      "title": "Abgabe einer Willenserklärung",
      "body": "Eine empfangsbedürftige Willenserklärung ist abgegeben, wenn sie vom Erklärenden willentlich so in den Rechtsverkehr entlassen wird, dass sie den Empfänger unter normalen Umständen erreicht. Bei nicht empfangsbedürftigen WE genügt die bloße Formulierung.",
      "source": "§ 130 Abs. 1 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 1 (S. 12)"
    },
    {
      "id": "bgb_at_def_12",
      "title": "Zugang unter Abwesenden (§ 130 I BGB)",
      "body": "Eine Willenserklärung unter Abwesenden geht zu, sobald sie derart in den Machtbereich des Empfängers gelangt, dass unter normalen Umständen mit dessen Kenntnisnahme zu rechnen ist.",
      "source": "§ 130 Abs. 1 S. 1 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 1 (S. 12–13)"
    },
    {
      "id": "bgb_at_def_13",
      "title": "Zugang unter Anwesenden / Eingeschränkte Vernehmungstheorie (§ 147 I 2 BGB)",
      "body": "Eine Willenserklärung unter Anwesenden (auch per Telefon oder unmittelbarem Dialog) geht zu, wenn der Erklärende nach den Umständen des Einzelfalls damit rechnen konnte und durfte, dass der Empfänger sie richtig und vollständig verstanden hat.",
      "source": "§ 147 Abs. 1 S. 2 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 1 (S. 13)"
    },
    {
      "id": "bgb_at_def_14",
      "title": "Rechtsfähigkeit vs. Geschäftsfähigkeit (§§ 1, 2, 106 BGB)",
      "body": "Rechtsfähigkeit ist die Fähigkeit, selbst Träger von Rechten und Pflichten zu sein (beginnt mit der Geburt, § 1 BGB). Geschäftsfähigkeit ist die Fähigkeit, selbst durch Willenserklärungen Rechtsfolgen herbeizuführen und Rechtsgeschäfte voll wirksam vorzunehmen (ab Vollendung des 18. Lebensjahres).",
      "source": "§§ 1, 2, 104, 106 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 2 (S. 16)"
    },
    {
      "id": "bgb_at_def_15",
      "title": "Lucidum intervallum (§ 104 Nr. 2 BGB)",
      "body": "Ein „lichter Augenblick“ einer ansonsten geisteskranken Person, in dem sie im Zeitpunkt des Geschäfts voll einsichtsfähig ist; ihre Willenserklärung ist dann wirksam.",
      "source": "§ 104 Nr. 2 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 2 (S. 16–17)"
    },
    {
      "id": "bgb_at_def_16",
      "title": "Einwilligung (§ 183 S. 1 BGB) und Genehmigung (§ 184 I BGB)",
      "body": "Einwilligung ist die vorherige Zustimmung (§ 183 S. 1 BGB). Genehmigung ist die nachträgliche Zustimmung (§ 184 I BGB), die das schwebend unwirksame Geschäft rückwirkend wirksam macht.",
      "source": "§§ 183 S. 1, 184 Abs. 1 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 2 (S. 18–19)"
    },
    {
      "id": "bgb_at_def_17",
      "title": "Lediglich rechtlich vorteilhaftes / neutrales Geschäft (§ 107 BGB)",
      "body": "Ein Geschäft ist rechtlich lediglich vorteilhaft, wenn dem Minderjährigen daraus ausschließlich rechtliche Vorteile und keinerlei rechtliche Verpflichtungen oder Rechtsverluste entstehen (wirtschaftliche Günstigkeit ist unbeachtlich). Rechtlich neutrale Geschäfte bringen weder rechtliche Vor- noch Nachteile und fallen ebenfalls unter § 107 BGB.",
      "source": "§ 107 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 2 (S. 17–18)"
    },
    {
      "id": "bgb_at_def_18",
      "title": "Stellvertreter vs. Bote (§ 164 I BGB)",
      "body": "Der Stellvertreter gibt eine eigene Willenserklärung ab und hat nach dem äußeren Auftreten einen eigenen Entscheidungsspielraum. Der Bote überbringt lediglich eine fremde Willenserklärung.",
      "source": "§ 164 Abs. 1 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 2 (S. 22)"
    },
    {
      "id": "bgb_at_def_19",
      "title": "Empfangsbote vs. Erklärungsbote",
      "body": "Empfangsbote ist, wer geeignet und vom Empfänger bestimmt ist, Erklärungen entgegenzunehmen und weiterzuleiten (Übermittlungsrisiko beim Empfänger). Erklärungsbote ist eine vom Erklärenden eingeschaltete oder vom Empfänger nicht bestimmte/geeignete Person (Übermittlungsrisiko beim Erklärenden, ggf. § 120 BGB).",
      "source": "§§ 130, 120 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 1 & 2 (S. 13–14, 22)"
    },
    {
      "id": "bgb_at_def_20",
      "title": "Offenkundigkeitsprinzip (§ 164 I BGB) & Geschäft für den, den es angeht",
      "body": "Offenkundigkeitsprinzip: Der Vertreter muss ausdrücklich oder konkludent offenlegen, dass er in fremdem Namen handelt; sonst wird er selbst verpflichtet (§ 164 II BGB). Ausnahme („Geschäft für den, den es angeht“ / verdeckte Stellvertretung): Bei Bargeschäften des täglichen Lebens, bei denen dem Vertragspartner die Person des Käufers gleichgültig ist.",
      "source": "§ 164 Abs. 1, 2 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 2 (S. 23)"
    },
    {
      "id": "bgb_at_def_21",
      "title": "Vollmacht (§ 166 II BGB) – Innen-, Außen- und kundgemachte Innenvollmacht",
      "body": "Vollmacht ist die durch einseitiges Rechtsgeschäft erteilte Vertretungsmacht (Außenverhältnis / rechtliches Können, abstrakt vom Grundgeschäft / Innenverhältnis / rechtliches Dürfen). Innenvollmacht: gegenüber dem Vertreter (§ 167 I Alt. 1); Außenvollmacht: gegenüber dem Dritten (§ 167 I Alt. 2); kundgemachte Innenvollmacht: Mitteilung der intern erteilten Vollmacht an den Dritten (§ 171 BGB).",
      "source": "§§ 166 Abs. 2, 167 Abs. 1, 171 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 2 (S. 24–25)"
    },
    {
      "id": "bgb_at_def_22",
      "title": "Teleologische Reduktion",
      "body": "Einschränkende Auslegung einer Norm entgegen ihrem zu weit geratenen Wortlaut, um Fälle auszunehmen, die nach Sinn und Zweck (telos) der Vorschrift nicht erfasst sein sollen (z. B. bei § 167 II BGB oder § 181 BGB).",
      "source": "Methodenlehre (u. a. §§ 167 Abs. 2, 181 BGB); Repetitorium Hofmann, Skript BGB AT, Lerneinheit 2 & 3 (S. 25, 31)"
    },
    {
      "id": "bgb_at_def_23",
      "title": "Kollusion (Missbrauch der Vertretungsmacht)",
      "body": "Bewusstes und gewolltes Zusammenwirken zwischen Vertreter und Geschäftsgegner zum Nachteil des Vertretenen. Rechtsfolge: Nichtigkeit des Geschäfts wegen Sittenwidrigkeit nach § 138 I BGB.",
      "source": "§ 138 Abs. 1 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 2 (S. 26–27)"
    },
    {
      "id": "bgb_at_def_24",
      "title": "Duldungsvollmacht und Anscheinsvollmacht",
      "body": "Duldungsvollmacht: Der Vertretene weiß, dass ein anderer ohne Vollmacht als sein Vertreter auftritt, und schreitet trotz Möglichkeit nicht ein; der gutgläubige Dritte darf auf Bevollmächtigung vertrauen. Anscheinsvollmacht: Der Vertretene weiß nichts vom wiederholten Auftreten, hätte es aber bei pflichtgemäßer Sorgfalt erkennen und verhindern können.",
      "source": "§§ 167, 171, 172 BGB analog; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 3 (S. 28–29)"
    },
    {
      "id": "bgb_at_def_25",
      "title": "Insichgeschäft – Selbstkontrahieren und Mehrvertretung (§ 181 BGB)",
      "body": "Selbstkontrahieren liegt vor, wenn der Vertreter im Namen des Vertretenen ein Rechtsgeschäft mit sich selbst schließt. Mehrvertretung liegt vor, wenn er ein Geschäft im Namen des Vertretenen mit sich als Vertreter eines Dritten abschließt.",
      "source": "§ 181 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 3 (S. 30–31)"
    },
    {
      "id": "bgb_at_def_26",
      "title": "Geheimer Vorbehalt (§ 116), Scheingeschäft (§ 117) und Scherzgeschäft (§ 118 BGB)",
      "body": "Geheimer Vorbehalt (§ 116 BGB): Erklärender will das Erklärte innerlich nicht (wirksam, außer Empfänger kennt den Vorbehalt, § 116 S. 2). Scheingeschäft (§ 117 I BGB): Einverständliche Abgabe nur zum Schein (nichtig; verdecktes Geschäft gilt nach § 117 II BGB). Scherzgeschäft (§ 118 BGB): Nicht ernstlich gemeinte WE in der Erwartung, der Mangel werde erkannt (nichtig).",
      "source": "§§ 116, 117, 118 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 3 (S. 31–32)"
    },
    {
      "id": "bgb_at_def_27",
      "title": "Inhaltsirrtum (§ 119 I Alt. 1) und Erklärungsirrtum (§ 119 I Alt. 2 BGB)",
      "body": "Inhaltsirrtum: Der Erklärende erklärt zwar das, was er erklären wollte, irrt sich aber über die rechtliche oder tatsächliche Bedeutung des Erklärten. Erklärungsirrtum: Gewolltes und Erklärtes fallen auseinander (Verschreiben, Versprechen, Vergreifen).",
      "source": "§ 119 Abs. 1 Alt. 1 & 2 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 3 (S. 33–34)"
    },
    {
      "id": "bgb_at_def_28",
      "title": "Verkehrswesentliche Eigenschaft (§ 119 II BGB)",
      "body": "Eigenschaften einer Sache sind alle wertbildenden Faktoren (nicht der bloße Wert selbst). Verkehrswesentlich sind sie, wenn sie für den Wert oder die Verwendbarkeit der Sache nach der Verkehrsanschauung unmittelbar von Bedeutung sind.",
      "source": "§ 119 Abs. 2 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 3 (S. 34–35)"
    },
    {
      "id": "bgb_at_def_29",
      "title": "Täuschung und Arglist (§ 123 I Alt. 1 BGB)",
      "body": "Täuschung ist jede Einwirkung auf das intellektuelle Vorstellungsbild eines anderen mit dem Ziel, eine Fehlvorstellung über Tatsachen hervorzurufen (durch Unterlassen nur bei Aufklärungspflicht). Arglist erfordert Vorsatz, wobei bedingter Vorsatz („Behauptung ins Blaue hinein“) ausreicht.",
      "source": "§ 123 Abs. 1 Alt. 1 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 3 (S. 36–37)"
    },
    {
      "id": "bgb_at_def_30",
      "title": "Drohung und Widerrechtlichkeit (§ 123 I Alt. 2 BGB)",
      "body": "Drohung ist das ausdrückliche oder konkludente Inaussichtstellen eines Übels, auf dessen Eintritt der Drohende Einfluss zu haben vorgibt. Widerrechtlich ist sie, wenn Mittel, Zweck oder die Relation von Mittel und Zweck außer Verhältnis stehen.",
      "source": "§ 123 Abs. 1 Alt. 2 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 3 (S. 37)"
    },
    {
      "id": "bgb_at_def_31",
      "title": "Motivirrtum, Kalkulationsirrtum und Perplexität",
      "body": "Motivirrtum ist ein bloßer Irrtum im Beweggrund (unbeachtlich). Beim Kalkulationsirrtum irrt der Erklärende über Grundlagen seiner Preisberechnung (verdeckt: unbeachtlich; offen: ggf. Auslegung). Perplexität liegt vor, wenn eine Erklärung in sich so widersprüchlich ist, dass gar nichts als erklärt gilt.",
      "source": "§ 119 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 3 (S. 38)"
    },
    {
      "id": "bgb_at_def_32",
      "title": "Unverzüglich (§ 121 BGB) und Ex-tunc-Wirkung (§ 142 I BGB)",
      "body": "Unverzüglich bedeutet „ohne schuldhaftes Zögern“ (§ 121 I 1 BGB). Ex-tunc-Wirkung (§ 142 I BGB) bedeutet rückwirkende Nichtigkeit des Rechtsgeschäfts von Anfang an (im Gegensatz zur ex-nunc-Wirkung nur für die Zukunft).",
      "source": "§§ 121 Abs. 1 S. 1, 142 Abs. 1 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 3 (S. 38–39)"
    },
    {
      "id": "bgb_at_def_33",
      "title": "Vertrauensschaden (negatives Interesse, § 122 I) vs. Erfüllungsschaden (positives Interesse)",
      "body": "Beim Vertrauensschaden (negatives Interesse) ist der Berechtigte so zu stellen, als hätte er von dem angefochtenen Geschäft nie etwas gehört (z. B. Verpackungs- oder Versandkosten). Beim Erfüllungsschaden (positives Interesse) wäre er so zu stellen, wie bei ordnungsgemäßer Erfüllung (inkl. entgangenem Gewinn).",
      "source": "§ 122 Abs. 1 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 3 (S. 39–40)"
    },
    {
      "id": "bgb_at_def_34",
      "title": "Sittenwidrigkeit (§ 138 I BGB)",
      "body": "Ein Rechtsgeschäft verstößt gegen die guten Sitten, wenn es gegen das Anstandsgefühl aller billig und gerecht Denkenden verstößt (u. a. verfassungskonforme Auslegung, z. B. im Lichte der Grundrechte).",
      "source": "§ 138 Abs. 1 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 4 (S. 41–42)"
    },
    {
      "id": "bgb_at_def_35",
      "title": "Allgemeine Geschäftsbedingungen (AGB, § 305 I BGB) & Verbot der geltungserhaltenden Reduktion",
      "body": "AGB sind alle für eine Vielzahl von Verträgen vorformulierten Vertragsbedingungen, die eine Vertragspartei (Verwender) der anderen bei Vertragsschluss einseitig stellt. Verbot der geltungserhaltenden Reduktion: Eine unwirksame AGB-Klausel darf nicht auf ein gerade noch zulässiges Maß reduziert werden, sondern fällt ganz weg (§ 306 II BGB).",
      "source": "§§ 305 Abs. 1, 306 Abs. 2 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 4 (S. 44–47)"
    },
    {
      "id": "bgb_at_def_36",
      "title": "Anspruch (§ 194 I BGB), peremptorische und dilatorische Einrede",
      "body": "Anspruch ist das Recht, von einem anderen ein Tun oder Unterlassen zu verlangen (§ 194 I BGB). Eine peremptorische Einrede wirkt dauerhaft (z. B. Verjährung, § 214 I BGB), eine dilatorische Einrede nur vorübergehend (z. B. Zurückbehaltungsrecht).",
      "source": "§§ 194 Abs. 1, 214 Abs. 1 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 4 (S. 50–51)"
    },
    {
      "id": "bgb_at_def_37",
      "title": "Culpa post contractum finitum",
      "body": "Schuldhafte Verletzung nachvertraglicher Schutz- und Rücksichtnahmepflichten nach Vertragsabwicklung (§§ 280 I, 241 II BGB, z. B. bei rechtswidriger Schmähkritik in einer eBay-Bewertung).",
      "source": "§§ 280 Abs. 1, 241 Abs. 2 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 4 (S. 50)"
    }
  ],
  "streits": [
    {
      "id": "bgb_at_st_01",
      "title": "Fehlendes Erklärungsbewusstsein („Trierer Weinversteigerung“)",
      "body": "Problem: Kommt eine Willenserklärung zustande, wenn jemand mit Handlungswillen handelt, aber ohne das Bewusstsein, überhaupt etwas rechtlich Erhebliches zu erklären (z. B. Winken auf einer Versteigerung)?\n\n1. Willenstheorie:\nOhne Erklärungsbewusstsein liegt keine Willenserklärung vor. Der vermeintliche Empfänger erhält jedoch bei Fahrlässigkeit des Handelnden einen Schadensersatzanspruch analog § 122 I BGB.\n\n2. Erklärungstheorie (h.M.):\nEine Willenserklärung liegt trotz fehlenden Erklärungsbewusstseins vor, wenn der Erklärende bei Anwendung der im Verkehr erforderlichen Sorgfalt hätte erkennen können, dass sein Verhalten als Willenserklärung verstanden wird (potenzielles Erklärungsbewusstsein). Zum Ausgleich darf er analog § 119 I BGB anfechten (mit Schadensersatzpflicht nach § 122 I BGB).\n\nArgument für h.M.: Gerechterer Ausgleich zwischen Verkehrs-/Empfängerschutz und Privatautonomie; im Ergebnis nähern sich beide Ansichten stark an.",
      "source": "vor § 116, § 119 Abs. 1 BGB analog; BGHZ 91, 324; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 1 (S. 7–8)"
    },
    {
      "id": "bgb_at_st_02",
      "title": "Haftungsmilderung beim Gefälligkeitsverhältnis",
      "body": "Problem: Besteht bei einem Gefälligkeitsverhältnis mit schuldrechtlicher Haftung auf Sekundärebene (§ 280 I BGB) für den Gefälligen eine Haftungsmilderung auf grobe Fahrlässigkeit?\n\n1. Mindermeinung:\nAnaloge Anwendung der Haftungsmilderungen für unentgeltliche Verträge (§§ 521, 599, 690 BGB), da der Gefällige uneigennützig handelt.\n\n2. Herrschende Meinung (h.M.):\nKeine pauschale Haftungsmilderung. Das dem Gefälligkeitsverhältnis am nächsten stehende Auftragsrecht (§§ 662 ff. BGB) kennt ebenfalls keine Haftungsmilderung.",
      "source": "§§ 241 Abs. 2, 280 Abs. 1, 662 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 1 (S. 6)"
    },
    {
      "id": "bgb_at_st_03",
      "title": "Zugang und Abgrenzung Anwesende/Abwesende bei modernen Kommunikationsformen (Messenger, E-Mail)",
      "body": "Problem: Wie sind Erklärungen über Messengerdienste (WhatsApp u. Ä.) und E-Mail in § 130 I BGB bzw. § 147 I 2 BGB einzuordnen, und wirkt das Löschen einer Nachricht als Widerruf nach § 130 I 2 BGB?\n\n1. Messengerdienste:\nNoch nicht abschließend geklärt; nach der Wertung des § 147 I 2 BGB kommt es nicht auf räumliche Anwesenheit, sondern auf den „unmittelbaren Dialog“ an (im Live-Chat wie unter Anwesenden).\n\n2. E-Mail:\nWird wie eine Erklärung unter Abwesenden behandelt (Zugang, wenn unter gewöhnlichen Umständen mit Kenntnisnahme zu rechnen ist; im Geschäftsverkehr laut BGH sofort innerhalb der Geschäftszeit; auch im Spam-Ordner zugegangen).\n\n3. Löschen einer Textnachricht:\nNach Sinn und Zweck des § 130 I 2 BGB müsste ein Widerruf durch Löschen zumindest so lange möglich sein, wie der Empfänger noch keine Kenntnis genommen hat.",
      "source": "§§ 130 Abs. 1, 147 Abs. 1 S. 2 BGB; BGH NJW 2023, 51; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 1 (S. 13–15)"
    },
    {
      "id": "bgb_at_st_04",
      "title": "Rechtsnatur der Duldungsvollmacht",
      "body": "Problem: Handelt es sich bei der Duldungsvollmacht um eine echte (konkludent erteilte) Vollmacht oder um einen bloßen Rechtsscheinstatbestand?\n\n1. Mindermeinung:\nKonkludent erteilte, echte Vollmacht (Willenserklärung durch bewusstes Gewährenlassen). Folge: Anfechtbarkeit nach §§ 119 ff. BGB wäre grundsätzlich möglich.\n\n2. Herrschende Meinung (h.M.):\nReiner Rechtsscheinstatbestand. Folge: Da ein Rechtsschein keine Willenserklärung ist, kann die Duldungsvollmacht nicht nach §§ 119 ff. BGB angefochten werden.",
      "source": "§§ 167, 171, 172 BGB analog; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 3 (S. 28)"
    },
    {
      "id": "bgb_at_st_05",
      "title": "Rechtsfolgen der Anscheinsvollmacht",
      "body": "Problem: Führt die Anscheinsvollmacht zu einem wirksamen Vertragsschluss (Erfüllungshaftung) oder nur zu einem Schadensersatzanspruch?\n\n1. Mindermeinung:\nNur Haftung auf Schadensersatz aus c.i.c. (§§ 241 II, 311 II BGB), da im BGB durch bloße Fahrlässigkeit kein Vertrag zustande kommen dürfe.\n\n2. Herrschende Meinung (h.M.):\nDer „Vertretene“ muss sich so behandeln lassen, als habe er eine wirksame Vollmacht erteilt (Erfüllungshaftung). Argument: In der Praxis lässt sich die Kenntnis des Vertretenen (für die Duldungsvollmacht) kaum beweisen; die Anscheinsvollmacht beugt Beweisschwierigkeiten vor.",
      "source": "§§ 167, 171, 172 BGB analog; BGHZ 86, 273; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 3 (S. 28–29)"
    },
    {
      "id": "bgb_at_st_06",
      "title": "Anfechtung der bereits gebrauchten Innenvollmacht",
      "body": "Problem: Ficht der Vertretene eine bereits gebrauchte Innenvollmacht an (§ 119 I, § 142 I BGB), wird der Vertreter rückwirkend zum Vertreter ohne Vertretungsmacht (§ 179 II BGB). Wer trägt das Insolvenzrisiko des Vertreters, und wer ist Anfechtungsgegner?\n\n1. Schadensersatz / Insolvenzrisiko:\nOhne Korrektur müsste der Geschäftsgegner sich an den Vertreter (§ 179 II BGB) halten und dieser an den Vertretenen (§ 122 I BGB) – der Geschäftsgegner trüge das Insolvenzrisiko des Vertreters. Die h.M. gewährt daher ausnahmsweise einen Direktanspruch des Geschäftsgegners gegen den Vertretenen aus § 122 I BGB analog, weil dieser den Irrtum verursacht hat.\n\n2. Anfechtungsgegner (§ 143 BGB):\nUmstritten; ein Teil der Literatur lässt bei bereits gebrauchter Innenvollmacht die direkte Anfechtung gegenüber dem Geschäftsgegner zu (gleiches gilt analog für die kundgemachte Innenvollmacht als rechtsgeschäftsähnliche Handlung, § 171 BGB).",
      "source": "§§ 119, 122, 142, 143, 179 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 2 & 3 (S. 25–26, 39)"
    },
    {
      "id": "bgb_at_st_07",
      "title": "Missbrauch der Vertretungsmacht (Außen- vs. Innenverhältnis)",
      "body": "Problem: Wie wirkt es sich auf den Vertrag aus, wenn der Vertreter im Außenverhältnis von seiner Vollmacht gedeckt handelt, aber gegen interne Weisungen verstößt?\n\n1. Grundsatz (Normalfall):\nRechtliches Können geht vor rechtlichem Dürfen. Der Vertrag ist wirksam; der Vertretene hat nur interne Schadensersatzansprüche gegen den Vertreter (§§ 665, 280 I BGB).\n\n2. Kollusion:\nArbeiten Vertreter und Geschäftsgegner bewusst zum Nachteil des Vertretenen zusammen, ist das Geschäft wegen Sittenwidrigkeit nach § 138 I BGB nichtig.\n\n3. Evidenz:\nDrängt sich der Missbrauch dem Geschäftsgegner geradezu auf (Evidenz), greifen §§ 177 ff. BGB analog: Der Vertrag ist schwebend unwirksam; ohne Genehmigung haftet der Vertreter nach § 179 BGB.",
      "source": "§§ 138 Abs. 1, 177 ff., 242 BGB; BGHZ 113, 315; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 2 (S. 26–27)"
    },
    {
      "id": "bgb_at_st_08",
      "title": "Konkurrenz zwischen Eigenschaftsirrtum (§ 119 II BGB) und Kaufgewährleistung (§§ 434 ff. BGB)",
      "body": "Problem: Kann ein Käufer oder Verkäufer den Kaufvertrag nach § 119 II BGB anfechten, wenn die fehlende verkehrswesentliche Eigenschaft zugleich einen Sachmangel darstellt?\n\n1. Käufer-Anfechtung:\nAb Gefahrübergang sind §§ 434 ff. BGB als Spezialregelung vorrangig; § 119 II BGB ist ausgeschlossen (Ausnahme nach h.M.: vor Übergabe/Gefahrübergang).\n\n2. Verkäufer-Anfechtung:\nAusgeschlossen, wenn der Verkäufer sich dadurch seiner Gewährleistungspflicht entziehen will; zulässig hingegen, wenn die Sache wertvoller ist als gedacht (z. B. unentdecktes Bach-Autograph).\n\n3. Abgrenzung zu § 123 I BGB:\nBei arglistiger Täuschung bleibt die Anfechtung neben §§ 434 ff. BGB stets anwendbar.",
      "source": "§§ 119 Abs. 2, 434 ff. BGB; BGHZ 34, 32; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 3 (S. 35)"
    },
    {
      "id": "bgb_at_st_09",
      "title": "Bewusste Falschübermittlung durch einen Erklärungsboten",
      "body": "Problem: Ist § 120 BGB anwendbar, wenn der vom Erklärenden eingesetzte Erklärungsbote die Willenserklärung absichtlich (bewusst) falsch übermittelt?\n\n1. Lösung:\n§ 120 BGB erfasst nur die unbewusst unrichtige Übermittlung. Bei bewusster Falschübermittlung (Sabotage) gelten §§ 177 ff. BGB analog: Der Erklärende muss nicht anfechten, sondern kann entscheiden, ob er genehmigt (§ 177 I analog); sonst haftet der Bote persönlich nach § 179 I BGB analog.",
      "source": "§§ 120, 177 ff. BGB analog; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 3 (S. 35–36)"
    },
    {
      "id": "bgb_at_st_10",
      "title": "Bereicherungsrechtliche Anspruchsgrundlage nach wirksamer Anfechtung",
      "body": "Problem: Erfolgt die Rückabwicklung eines wirksam angefochtenen Vertrages nach § 812 I 1 Alt. 1 BGB oder nach § 812 I 2 Alt. 1 BGB?\n\n1. Ansicht 1 (§ 812 I 1 Alt. 1 BGB):\nWegen der ex-tunc-Wirkung des § 142 I BGB war die Vermögensverschiebung von Anfang an ohne Rechtsgrund.\n\n2. Ansicht 2 (§ 812 I 2 Alt. 1 BGB):\nBis zur Anfechtung bestand zunächst ein wirksamer Vertrag, sodass der rechtliche Grund erst später weggefallen ist.\n\nKlausurhinweis: Der Streit kann regelmäßig dahinstehen, da die Rechtsfolgen in beiden Fällen identisch sind.",
      "source": "§§ 142 Abs. 1, 812 Abs. 1 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 3 (S. 39)"
    },
    {
      "id": "bgb_at_st_11",
      "title": "Verhältnis von Wucher (§ 138 II BGB) und wucherähnlichem Rechtsgeschäft (§ 138 I BGB)",
      "body": "Problem: Nach welchem Absatz des § 138 BGB sind wucherische Geschäfte zu lösen?\n\n1. Systematik:\n§ 138 II BGB ist grundsätzlich vorrangig, setzt aber subjektiv vorsätzliches Handeln („unter Ausbeutung…“) voraus, das in der Praxis schwer nachweisbar ist.\n\n2. Praxis / Klausurlösung:\n§ 138 II BGB kurz anprüfen und bei fehlendem Nachweis des subjektiven Elements ablehnen; anschließend das wucherähnliche Rechtsgeschäft über § 138 I BGB (Sittenwidrigkeit) lösen.",
      "source": "§ 138 Abs. 1, Abs. 2 BGB; BGHZ 146, 298; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 4 (S. 42)"
    },
    {
      "id": "bgb_at_st_12",
      "title": "Sich widersprechende AGB („Battle of Forms“)",
      "body": "Problem: Beide Vertragsparteien verweisen auf ihre jeweiligen AGB, die sich in einzelnen Punkten widersprechen, führen den Vertrag aber dennoch durch. Welche Regelungen gelten?\n\nEinigkeit: §§ 154, 155 BGB (Dissens) greifen nicht, da die Parteien den Vertrag offensichtlich durchführen wollen.\n\n1. Theorie des letzten Wortes (frühere Ansicht):\nEs gelten die zuletzt eingeführten AGB (§ 150 II BGB als neues Angebot, konkludente Annahme durch Lieferung). Gegenargument: Zufallsabhängig und provoziert ständiges „Nachschießen“ eigener AGB.\n\n2. Herrschende Meinung (Kongruenzgeltung / § 306 BGB analog):\nDie sich widersprechenden Klauseln heben sich gegenseitig auf; an ihre Stelle tritt analog § 306 II BGB das dispositive Gesetzesrecht. Im Übrigen bleibt der Vertrag analog § 306 I BGB wirksam.\n\n3. Sonderfall Eigentumsvorbehalt auf Lieferschein:\nAuf dinglicher Ebene (§ 929 S. 1 BGB) kann der Verkäufer einseitig von der unbedingten Übereignung abrücken; nimmt der Käufer die Ware rügelos an, akzeptiert er den Eigentumsvorbehalt konkludent.",
      "source": "§§ 150 Abs. 2, 305 ff., 306 BGB analog; BGHZ 61, 282; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 4 (S. 47–48)"
    },
    {
      "id": "bgb_at_st_13",
      "title": "Vertragsschluss bei Online-Auktionen (eBay)",
      "body": "Problem: Wie kommt ein Vertrag auf eBay zustande, und welche Grenzen gelten bei Schnäppchen- oder Abbruchjägern?\n\n1. Rechtsnatur des Einstellens:\nKein Vertragsschluss nach § 156 BGB (kein Zuschlag) und keine bloße invitatio ad offerendum. Nach h.M. verbindliches Angebot ad incertas personas (§ 145 BGB) an den Höchstbietenden bei Auktionsende (a.A.: vorweggenommene Annahme – praktisch kein Unterschied). Die eBay-AGB wirken als Auslegungshilfe (§§ 133, 157 BGB).\n\n2. Extrem niedriger Preis / Schnäppchenjäger & Abbruchjäger:\nEin Verkauf weit unter Wert (z. B. Pkw für 1 €) ist grundsätzlich nicht sittenwidrig (§ 138 BGB) und kein Spiel/Wette (§ 762 BGB). Ausnahme (BGH): Bei gezielter Schädigungsabsicht eines „Abbruchjägers“ kann ausnahmsweise § 242 BGB entgegenstehen.\n\n3. Manipulationen & Account-Missbrauch:\nEigengebote des Verkäufers sind wegen Konfusion unwirksam; Strohmanngebote ggf. nach § 117 BGB nichtig (zudem § 123 BGB & c.i.c.). Einmalige unbefugte Nutzung eines fremden Accounts begründet keine Anscheinsvollmacht; es gilt aber die sekundäre Darlegungslast des Account-Inhabers.",
      "source": "§§ 145, 156, 242 BGB; BGHZ 149, 129; BGH NJW 2016, 3654; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 4 (S. 48–50)"
    },
    {
      "id": "bgb_at_st_14",
      "title": "Durchschlagen kurzer vertraglicher Verjährungsfristen auf Deliktsansprüche (§§ 823 ff. BGB)",
      "body": "Problem: Erfasst eine kurze vertragliche Verjährungsfrist auch konkurrierende deliktische Schadensersatzansprüche aus §§ 823 ff. BGB?\n\n1. Miete und Leihe (§§ 548, 606 BGB):\nDurchschlagen wird bejaht, da neben dem vertraglichen Anspruch wegen Beschädigung der Sache praktisch immer ein Deliktsanspruch besteht und die kurze Verjährung sonst leerliefe.\n\n2. Kauf- und Werkvertragsrecht (§§ 438, 634a BGB):\nDurchschlagen wird nach h.M. verneint, da vertraglicher Mängelanspruch und deliktisches Integritätsinteresse unterschiedliche Schutzrichtungen haben.",
      "source": "§§ 195, 438, 548, 606, 634a, 823 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 4 (S. 52–53)"
    }
  ]
};

  const SCHULDRECHT_AT_SEED = {
  "schemata": [
    {
      "id": "sr_at_sc_04",
      "title": "Aufrechnung (§§ 387 ff. BGB)",
      "body": "I. Einordnung in der Klausur\n  1. Rechtsvernichtende Einwendung (Prüfungspunkt: „Anspruch erloschen“) und Gestaltungsrecht (keine Anspruchsgrundlage!)\n\nII. Aufrechnungslage (§ 387 BGB)\n  1. Gegenseitigkeit der Forderungen: Aufrechnender ist Gläubiger der Aktiv-/Gegenforderung und Schuldner der Passiv-/Hauptforderung\n    a) Gesetzliche Ausnahmen: Beschlagnahme (§ 392 BGB), Abtretung (§ 406 BGB), Abtretungsanzeige (§ 409 BGB), Mietvertragsübergang (§ 566d BGB), Ablösungsrecht (§ 268 II BGB)\n    b) Vertragliche Ausnahme: Konzernverrechnungsklausel (in AGB umstritten)\n  2. Gleichartigkeit der Forderungsgegenstände: Z. B. Geldschulden (Höhe muss nicht deckungsgleich sein, vgl. § 389 BGB „soweit“)\n  3. Durchsetzbarkeit (Wirksamkeit, Fälligkeit und Einredefreiheit) der Aktiv-/Gegenforderung (§ 390 BGB)\n    a) Ausnahme zu § 390 BGB bei Zurückbehaltungsrecht (§ 273/§ 320 BGB), das gerade die Passivforderung sichert\n    b) Ausnahme bei Verjährung: § 215 BGB, wenn Aufrechnungslage vor Verjährungseintritt bestand\n  4. Wirksamkeit und Erfüllbarkeit der Passiv-/Hauptforderung (§ 271 II BGB): Fälligkeit und Einredefreiheit nicht erforderlich\n\nIII. Aufrechnungserklärung (§ 388 BGB)\n  1. Einseitige, empfangsbedürftige Willenserklärung (§ 388 S. 1 BGB; bei Minderjährigen Einwilligung nötig, §§ 107, 111 BGB)\n  2. Bedingungs- und Befristungsfeindlichkeit (§ 388 S. 2 BGB)\n    a) Ausnahme: Prozessuale Hilfs-/Eventualaufrechnung zulässig (bloße innerprozessuale Rechtsbedingung)\n\nIV. Kein Ausschluss der Aufrechnung (Aufrechnungsverbote)\n  1. Vertraglicher Ausschluss: Z. B. Abrede (in AGB Grenze § 309 Nr. 3 BGB), vereinbarter Leistungsort/Leistungszeit (§ 391 II BGB) oder aus Treu und Glauben (§ 242 BGB)\n  2. Gesetzliche Ausschlüsse\n    a) Gegen Forderung aus vorsätzlicher unerlaubter Handlung (§ 393 BGB – Verhinderung sanktionsloser Privatrache)\n    b) Gegen unpfändbare Forderung (§ 394 BGB i.V.m. §§ 850 ff. ZPO; Ausnahme über § 242 BGB bei vorsätzlichem Delikt aus demselben Lebensverhältnis)\n    c) Fehlende Kassenidentität bei öffentlich-rechtlichen Körperschaften (§ 395 BGB)\n\nV. Rechtsfolgen (§ 389 BGB)\n  1. Erlöschen beider Forderungen, soweit sie sich decken, mit ex-tunc-Wirkung auf den Zeitpunkt der erstmaligen Aufrechnungslage (Verzugszinsen entfallen rückwirkend)\n  2. Bei Forderungsmehrheit: Bestimmungsrecht des Aufrechnenden mit Widerspruchsrecht des Gegners (§ 396 I BGB → dann § 366 II BGB)",
      "source": "§§ 387–396 BGB; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), B. IV. (S. 30–38)"
    },
    {
      "id": "sr_at_sc_14",
      "title": "Aufwendungsersatz wegen anfänglicher Unmöglichkeit (§ 311a Abs. 2 S. 1 Alt. 2 i.V.m. § 284 BGB)",
      "body": "I. Wirksames vertragliches Schuldverhältnis\n  1. Wirksamer Vertragsschluss (nicht nichtig wegen § 311a I BGB)\n\nII. Anfängliches Leistungshindernis (§ 275 I–III BGB)\n  1. Ausschluss der Leistungspflicht nach § 275 I BGB oder zulässige Einrede nach § 275 II, III BGB\n  2. Vorliegen des Leistungshindernisses bereits bei Vertragsschluss (maßgeblich: Zeitpunkt des Vertragsschlusses)\n\nIII. Kenntnis oder zu vertretende Unkenntnis des Schuldners (§ 311a II 2 BGB)\n  1. Vermutung der Kenntnis bzw. des Vertretenmüssens der Unkenntnis (Beweislast beim Schuldner)\n  2. Maßstab: § 276 BGB (Vorsatz, Fahrlässigkeit, ggf. Garantieübernahme) und § 278 BGB\n\nIV. Vergebliche Aufwendungen (§ 284 BGB)\n  1. Freiwillige Vermögensopfer im Vertrauen auf den Erhalt der Leistung\n  2. Kausalität: Im Vertrauen auf den Erhalt der Leistung getätigt (nicht vor Vertragsschluss)\n  3. Billigkeitskontrolle: Gläubiger durfte die Aufwendungen billigerweise machen (Verhältnismäßigkeit)\n  4. Vergeblichkeit: Zweck der Aufwendungen wurde infolge der Unmöglichkeit verfehlt (Ausnahme: Zweck wäre auch ohne Pflichtverletzung nicht erreicht worden)\n\nV. Rechtsfolge\n  1. Ersatz der vergeblichen Aufwendungen anstelle (nicht neben!) des Schadensersatzes statt der Leistung\n  2. Berücksichtigung eines Mitverschuldens (§ 254 BGB)",
      "source": "§§ 311a Abs. 2 S. 1 Alt. 2, 284 BGB; Looschelders, Schuldrecht AT, § 29; Grüneberg, BGB, § 311a & § 284"
    },
    {
      "id": "sr_at_sc_15",
      "title": "Aufwendungsersatzanspruch (§ 284 BGB)",
      "body": "I. Voraussetzungen eines Anspruchs auf Schadensersatz statt der Leistung\n  1. Vollständiges Vorliegen der Voraussetzungen der §§ 280 I, III, 281, 282, 283 BGB oder § 311a II BGB\n    a) Schuldverhältnis und Pflichtverletzung bzw. anfängliches Leistungshindernis\n    b) Zusätzliche Voraussetzungen des jeweiligen Tatbestands (z. B. erfolglose Fristsetzung nach § 281 I BGB)\n    c) Vertretenmüssen (§ 280 I 2 bzw. § 311a II 2 BGB)\n\nII. Vergebliche Aufwendungen\n  1. Aufwendungen: Freiwillige Vermögensopfer (Abgrenzung zum unfreiwilligen Schaden)\n  2. Im Vertrauen auf den Erhalt der Leistung gemacht (zeitlich nach Vertragsschluss)\n  3. Billigerweise durfte der Gläubiger sie machen (keine offensichtlich unvernünftigen Luxusaufwendungen)\n  4. Vergeblichkeit infolge der Pflichtverletzung (auch nicht ohnehin fehlgeschlagen, § 284 Hs. 2 BGB)\n\nIII. Rechtsfolge\n  1. Ersatz der Aufwendungen „anstelle“ des Schadensersatzes statt der Leistung (Alternativität; keine Kombination mit § 281/§ 283 BGB)\n  2. Kombination mit Schadensersatz neben der Leistung (§ 280 I) und Rücktritt (§ 325 BGB) bleibt möglich\n  3. Ggf. Kürzung wegen Mitverschuldens (§ 254 BGB) und Vorteilsausgleichung (z. B. Gebrauchsvorteile)",
      "source": "§ 284 BGB; Looschelders, Schuldrecht AT, § 30; Grüneberg, BGB, § 284"
    },
    {
      "id": "sr_at_sc_10",
      "title": "Befreiende Schuldübernahme (§§ 414, 415 BGB)",
      "body": "I. Abgrenzung zu verwandten Rechtsinstituten\n  1. Vertragsübernahme (§ 311 I BGB oder gesetzlich §§ 566, 613a BGB): Übergang des gesamten Schuldverhältnisses i.w.S. (Dreiparteienvertrag)\n  2. Erfüllungsübernahme (§ 329 BGB): Nur Innenverhältnis Schuldner–Übernehmer; kein Anspruch des Gläubigers\n  3. Schuldbeitritt (§ 311 I BGB): Neuer Schuldner tritt neben den Altschuldner (Gesamtschuld, formfrei außer § 492 BGB; Abgrenzung zur Bürgschaft § 765 BGB durch Auslegung – Indiz: eigenes wirtschaftliches Interesse)\n\nII. Zustandekommen der befreienden Schuldübernahme (Verfügungsgeschäft, abstrakt vom Kausalgeschäft)\n  1. Variante 1: Vertrag zwischen Gläubiger und Übernehmer (§ 414 BGB)\n    a) Einigung (§§ 145 ff. BGB); Mitwirkung des Altschuldners nicht erforderlich\n    b) Grundsätzlich formfrei (Ausnahme bei Schutzzweck einer Formvorschrift, z. B. § 311b I BGB)\n  2. Variante 2: Vertrag zwischen Schuldner und Übernehmer (§ 415 BGB)\n    a) Übernahmevertrag zwischen Altschuldner und Übernehmer (h.M.: Verfügungstheorie → Verfügung eines Nichtberechtigten nach § 185 BGB)\n    b) Mitteilung an den Gläubiger (§ 415 I 2 BGB)\n    c) Zustimmung des Gläubigers: Genehmigung (§ 415 I 1, § 184 I BGB – ex tunc) oder Einwilligung (§ 183 BGB); strenge Anforderungen, bloßes Schweigen genügt nicht (Ausnahme: 6-Monats-Fiktion bei Hypothekenschuld, § 416 I 2 BGB)\n    d) Bei Verweigerung oder Fristablauf (§ 415 II BGB): Ex-tunc-Nichtigkeit; im Zweifel Umdeutung in Erfüllungsübernahme (§ 415 III 2 BGB)\n\nIII. Rechtsfolgen\n  1. Befreiender Schuldnerwechsel: Übernehmer tritt in die konkrete Schuld ein; Altschuldner wird frei (Gestaltungsrechte verbleiben beim Altschuldner)\n  2. Einwendungen des Übernehmers\n    a) Aus Verhältnis Gläubiger–Altschuldner: Bleiben erhalten (§ 417 I 1 BGB; keine Einrede der Anfechtbarkeit; keine Aufrechnung mit Forderung des Altschuldners, § 417 I 2 BGB)\n    b) Aus Kausalverhältnis Altschuldner–Übernehmer: Ausgeschlossen (§ 417 II BGB – Abstraktionsprinzip; Ausnahme: Geschäftseinheit § 139 BGB oder Fehleridentität)\n    c) Mängel des Übernahmevertrags selbst: Grundsätzlich beachtlich (Sonderproblem: arglistige Täuschung nach § 123 I vs. II BGB)\n  3. Sicherungsrechte (§ 418 BGB)\n    a) Akzessorische Sicherheiten (Bürgschaft, Pfandrecht) erlöschen (§ 418 I 1 BGB; Hypothek wird Eigentümergrundschuld, § 418 I 2 BGB), außer vorherige Einwilligung des Sicherungsgebers (§ 418 I 3 BGB – Genehmigung genügt nicht)\n    b) Nicht-akzessorische Sicherheiten: § 418 I BGB analog → schuldrechtlicher Freigabeanspruch",
      "source": "§§ 414–418 BGB; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), E. I.–III. (S. 89–99)"
    },
    {
      "id": "sr_at_sc_16",
      "title": "Culpa in contrahendo (§§ 280 Abs. 1, 311 Abs. 2, 241 Abs. 2 BGB)",
      "body": "I. Vorvertragliches Schuldverhältnis (§ 311 II BGB)\n  1. Aufnahme von Vertragsverhandlungen (§ 311 II Nr. 1 BGB)\n  2. Anbahnung eines Vertrages mit Einwirkungsmöglichkeit auf Rechte, Rechtsgüter und Interessen (§ 311 II Nr. 2 BGB – z. B. Betreten eines Geschäftsraums)\n  3. Ähnliche geschäftliche Kontakte (§ 311 II Nr. 3 BGB)\n  4. Ggf. Einbeziehung Dritter\n    a) Als Berechtigter: Vertrag mit Schutzwirkung zugunsten Dritter (z. B. begleitendes Kind im Supermarkt)\n    b) Als Verpflichteter (§ 311 III BGB): Eigenes wirtschaftliches Interesse oder Inanspruchnahme besonderen persönlichen Vertrauens (z. B. Sachwalterhaftung)\n\nII. Pflichtverletzung (§ 241 II BGB)\n  1. Verletzung von Schutz- und Obhutspflichten (z. B. Verkehrssicherungspflicht im Laden)\n  2. Verletzung von Aufklärungs- und Informationspflichten (z. B. Verschweigen wesentlicher Umstände)\n  3. Abbruch von Vertragsverhandlungen ohne triftigen Grund (nur bei sicherer Aussicht auf Vertragsschluss und besonderem Vertrauenstatbestand)\n  4. Herbeiführen eines unwirksamen oder für den anderen Teil nachteiligen Vertrages\n\nIII. Vertretenmüssen (§ 280 I 2, §§ 276, 278 BGB)\n  1. Wird vermutet (§ 280 I 2 BGB); Zurechnung von Erfüllungsgehilfen ohne Exkulpationsmöglichkeit (§ 278 BGB)\n\nIV. Kausaler Schaden (§§ 249 ff. BGB)\n  1. Grundsätzlich Ersatz des negativen Interesses (Vertrauensschaden: Stellung wie ohne Pflichtverletzung, ggf. Vertragsaufhebung nach § 249 I BGB)\n  2. Ggf. Mitverschulden (§ 254 BGB)\n\nV. Kein Vorrang spezieller Regelungen\n  1. Verhältnis zu §§ 434 ff. BGB (Vorrang des Kaufgewährleistungsrechts ab Gefahrübergang bei fahrlässigen Falschangaben über die Beschaffenheit; nicht bei Arglist)\n  2. Verhältnis zu § 123 BGB (c.i.c. nach h.M. neben § 123 BGB anwendbar)",
      "source": "§§ 280 Abs. 1, 311 Abs. 2, 3, 241 Abs. 2 BGB; Looschelders, Schuldrecht AT, § 8; Grüneberg, BGB, § 311"
    },
    {
      "id": "sr_at_sc_13",
      "title": "Drittschadensliquidation (DSL)",
      "body": "I. Grundvoraussetzungen (Dreischritt)\n  1. Anspruchsinhaber hat einen Anspruch (vertraglich oder deliktisch), aber keinen eigenen Schaden\n  2. Dritter hat einen Schaden, aber keinen eigenen (vertraglichen bzw. gleichwertigen) Anspruch\n  3. Zufällige Schadensverlagerung aus Sicht des Schädigers\n    a) Abgrenzung zur typischen Schadensverlagerung (z. B. Stromkabelfälle, normale Verkaufskette Hersteller–Händler–Kunde → keine DSL!)\n    b) Keine Haftungserweiterung für den Schädiger, sondern bloße Schadensverlagerung\n\nII. Anerkannte Fallgruppen der zufälligen Schadensverlagerung\n  1. Mittelbare Stellvertretung und Treuhand (Rechtsträgerschaft für fremde Rechnung): Z. B. Kommission, Spedition, Inkassozession (sowohl vertraglich als auch deliktisch nach § 823 I BGB)\n  2. Obligatorische Gefahrentlastung bei Übereignungspflichten\n    a) Versendungskauf (§ 447 BGB – außerhalb des Verbrauchsgüterkaufs § 475 II BGB; im HGB-Frachtrecht weitgehend verdrängt durch § 421 I 2, 3 HGB, relevant bei privatem Transport & Delikt)\n    b) Vermächtnis, Schenkung und Annahmeverzug des Gläubigers (§ 326 II 1 Alt. 2 BGB – v. a. bei deliktischer Zerstörung vor Übereignung)\n  3. Obhut für fremde Sachen: Vertragsgläubiger gibt fremde Sache (als bloßer Besitzer) in Obhut des Schädigers (z. B. Einlagerung, Reparatur, Charter – ermöglicht Nutzung der günstigeren Vertragshaftung §§ 278, 280 I 2 BGB)\n\nIII. Rechtsfolge\n  1. Schaden des Dritten wird zur Anspruchsgrundlage des Anspruchsinhabers gezogen (Liquidierung des Drittschadens)\n  2. Im Innenverhältnis: Anspruch des Dritten gegen den Anspruchsinhaber auf Abtretung des Ersatzanspruchs (§ 285 BGB analog / Auftrag) oder Herausgabe des erlangten Ersatzbetrags (§ 667 BGB)",
      "source": "Gewohnheitsrecht / §§ 280, 823, 447 BGB; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), F. III. (S. 119–129)"
    },
    {
      "id": "sr_at_sc_11",
      "title": "Echter Vertrag zugunsten Dritter (§§ 328 ff. BGB)",
      "body": "I. Wirksames Deckungsverhältnis zwischen Schuldner (Versprechendem) und Versprechensempfänger\n  1. Kein eigenständiger Vertragstyp, sondern Abrede innerhalb eines Vertrags (Form richtet sich nach Deckungsverhältnis)\n  2. Abgrenzung zum unechten Vertrag zugunsten Dritter (§ 328 II, §§ 329, 330 BGB): Eigener Leistungsanspruch des Dritten gewollt (z. B. Versorgungszweck, Beförderungs-/Behandlungsvertrag; nicht bloße Abkürzung des Leistungswegs)\n  3. Abgrenzung zur Stellvertretung (§§ 164 ff. BGB): Versprechensempfänger handelt im eigenen Namen und bleibt Vertragspartei\n  4. Abgrenzung zum unzulässigen Vertrag zulasten Dritter: Keine unmittelbaren Pflichten des Dritten ohne Zustimmung\n\nII. Valutaverhältnis (Versprechensempfänger – Dritter)\n  1. Enthält den Rechtsgrund für die Begünstigung (z. B. Schenkung, Unterhalt)\n  2. Abstrakt vom Deckungsverhältnis: Mängel im Valutaverhältnis berühren den Anspruch gegen den Schuldner nicht (Rückabwicklung nur zwischen Versprechensempfänger und Drittem nach §§ 812 ff. BGB)\n  3. Besonderheit auf den Todesfall (§ 331 BGB): Nach h.M. verdrängt § 331 BGB den § 2301 BGB im Valutaverhältnis (Heilung nach § 518 II BGB mit Tod möglich)\n\nIII. Rechtsfolgen (Vollzugsverhältnis)\n  1. Originärer Leistungsanspruch des Dritten gegen den Schuldner (§ 328 I BGB) ohne Durchgangserwerb\n  2. Zurückweisungsrecht des Dritten (§ 333 BGB – ex tunc)\n  3. Eigener Anspruch des Versprechensempfängers auf Leistung an den Dritten (§ 335 BGB)\n  4. Leistungsstörungen\n    a) Integritäts- (§§ 280 I, 241 II) und Verzugsschäden (§§ 280 I, II, 286 BGB) kann der Dritte selbst geltend machen\n    b) Vertragsgestaltende Rechte (Rücktritt §§ 323 ff., Schadensersatz statt der Leistung §§ 280 I, III, 281 BGB) stehen nach h.M. grundsätzlich nur dem Versprechensempfänger zu (bei unentziehbarem Recht ggf. Zustimmung des Dritten nötig; Ausnahme: Anfechtung)\n  5. Einwendungen des Schuldners (§ 334 BGB)\n    a) Alle Einwendungen/Einreden aus dem Deckungsverhältnis auch ggü. dem Dritten (dispositiv; z. B. konkludent ausgeschlossen bei Flugbeförderung)\n    b) Keine Einwendungen aus dem Valutaverhältnis; keine Aufrechnung mit Forderungen gegen Versprechensempfänger",
      "source": "§§ 328–335 BGB; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), F. I. (S. 100–109)"
    },
    {
      "id": "sr_at_sc_17",
      "title": "Einrede des nicht erfüllten Vertrages (§ 320 Abs. 1 BGB)",
      "body": "I. Gegenseitiger (synallagmatischer) Vertrag\n  1. Hauptleistungspflichten stehen im Gegenseitigkeitsverhältnis („do ut des“, z. B. Kaufpreis und Übereignung/Übergabe)\n\nII. Bestehen eines wirksamen, fälligen Gegenanspruchs\n  1. Anspruch des Schuldners gegen den Gläubiger aus demselben gegenseitigen Vertrag\n  2. Fälligkeit und Durchsetzbarkeit des Gegenanspruchs (keine eigene Vorleistungspflicht des Schuldners!)\n\nIII. Eigene Vertragstreue des Schuldners\n  1. Schuldner ist selbst zur Bewirkung der eigenen Leistung bereit und imstande\n\nIV. Kein Ausschluss der Einrede\n  1. Keine Vorleistungspflicht des Schuldners (kraft Gesetzes, z. B. § 556b I, § 614, § 641 I BGB, oder Vereinbarung)\n  2. Keine Treuwidrigkeit bei nur geringfügiger Teilleistungsverweigerung (§ 320 II BGB)\n\nV. Rechtsfolgen\n  1. Leistungsverweigerungsrecht (dilatorische Einrede) → Zug-um-Zug-Verurteilung (§ 322 I BGB)\n  2. Keine Abwendung durch Sicherheitsleistung (§ 320 I 3 BGB – Unterschied zu § 273 III BGB!)\n  3. Schließt allein durch ihr Bestehen den Schuldnerverzug aus (auch ohne ausdrückliche Geltendmachung, h.M.)",
      "source": "§§ 320, 322 BGB; Looschelders, Schuldrecht AT, § 15; Grüneberg, BGB, § 320"
    },
    {
      "id": "sr_at_sc_01",
      "title": "Erfüllung (§§ 362 ff. BGB)",
      "body": "I. Bewirken der geschuldeten Leistung (§ 362 I BGB)\n  1. Richtige Leistung: Eintritt des geschuldeten Leistungserfolgs (bei Dienstvertrag genügt Leistungshandlung)\n  2. Richtiger Ort und richtige Zeit: Maßgeblich nur bei Identitätsmerkmal der Leistung; sonst §§ 269–271 BGB\n  3. Zurechenbare Handlung des Schuldners: Keine unverlangte Drittleistung ohne Zutun des Schuldners\n  4. Rechtsnatur der Erfüllung: Nach h.M. (Theorie der realen Leistungsbewirkung) genügt objektiver Leistungserfolg ohne zusätzliche Einigung (Ausnahme: Korrektur über BGB AT bei Irrtum/Minderjährigkeit)\n\nII. Leistung an den richtigen Empfänger\n  1. Grundsatz: Leistung an den Gläubiger (§ 362 I BGB)\n  2. Ausnahme: Leistung an einen Dritten (§§ 362 II, 185 BGB)\n    a) Empfangsermächtigung durch Einwilligung (§ 185 I) oder Genehmigung (§ 185 II) des Gläubigers (auch konkludent aus Umständen)\n    b) Kein Schutz des bloß gutgläubigen Schuldners (Ausnahme: §§ 407 ff. BGB)\n\nIII. Leistung durch einen Dritten (§ 267 BGB)\n  1. Dritter: Leistender erbringt eigene Leistung auf fremde Schuld (kein Vertreter, Erfüllungsgehilfe § 278, Bürge oder Gesamtschuldner)\n  2. Keine höchstpersönliche Leistungspflicht des Schuldners: Regel ist Zulässigkeit (insb. bei Geld); Ausnahme kraft Gesetzes (§§ 613 S. 1, 664 I, 691 I BGB), Vereinbarung oder Wesen der Leistung\n  3. Fremdtilgungswille des Dritten: Maßgeblich ist der objektive Empfängerhorizont des Gläubigers\n  4. Ablehnungsrecht des Gläubigers: Nur bei Widerspruch des Schuldners (§ 267 II BGB; dann kein Annahmeverzug)\n\nIV. Erfüllung bei mehreren gleichartigen Forderungen (§ 366 BGB)\n  1. Tilgungsbestimmung des Schuldners (§ 366 I BGB): Ausdrücklich oder konkludent bei freiwilliger Leistung (anfechtbar nach § 142 I BGB direkt oder analog)\n  2. Gesetzliche Tilgungsreihenfolge (§ 366 II BGB – bei fehlender Bestimmung oder nach Anfechtung)\n    a) Zuerst die fällige Schuld\n    b) Unter mehreren fälligen die für den Gläubiger unsicherere (auch früher verjährende)\n    c) Unter gleich sicheren die dem Schuldner lästigere (z. B. höhere Zinsen)\n    d) Unter gleich lästigen die ältere Schuld\n    e) Bei gleichem Alter verhältnismäßige Tilgung\n\nV. Rechtsfolgen der Erfüllung\n  1. Erlöschen des Schuldverhältnisses i.e.S. (§ 362 I BGB): Einzelne Forderung erlischt; Schuldverhältnis i.w.S. (Schutzpflichten § 241 II) besteht fort\n  2. Beweislastumkehr bei Annahme als Erfüllung (§ 363 BGB): Gläubiger muss Mangelhaftigkeit/Unvollständigkeit beweisen\n  3. Nebenpflichten des Gläubigers: Quittung (§ 368 BGB) und Rückgabe des Schuldscheins (§ 371 BGB)",
      "source": "§§ 362–371, 267 BGB; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), B. I. (S. 10–20)"
    },
    {
      "id": "sr_at_sc_05",
      "title": "Erlass, negatives Schuldanerkenntnis (§ 397 BGB), Aufhebungsvertrag, Novation & Konfusion",
      "body": "I. Erlass (§ 397 I BGB)\n  1. Formfreier Verfügungsvertrag zwischen Gläubiger und Schuldner (kein einseitiger Verzicht; ggf. Zugangsentbehrlichkeit nach § 151 S. 1 BGB)\n  2. Abstrakt vom Kausalgeschäft (z. B. Schenkung/Vergleich; bei Unwirksamkeit Kondiktion nach § 812 I BGB)\n  3. Rechtsfolge: Erlöschen des Schuldverhältnisses i.e.S. (im Zweifel strenge Anforderungen an Verzichtswillen, z. B. bei arbeitsrechtlichen Ausgleichsquittungen)\n\nII. Negatives Schuldanerkenntnis (§ 397 II BGB)\n  1. Formfreier Verfügungsvertrag: Gläubiger erkennt an, dass die konkrete Forderung nicht besteht (konstitutiv oder deklaratorisch)\n  2. Rechtsfolge: Erlöschen der Forderung (bei fehlendem Rechtsgrund kondizierbar, § 812 II BGB)\n\nIII. Aufhebungsvertrag (§ 311 I BGB)\n  1. Vertragliche Aufhebung des Schuldverhältnisses i.w.S. in seiner Gesamtheit\n  2. Grundsätzlich formfrei (Ausnahme: Formbedürftigkeit bei Rückübertragungspflichten wie § 311b I BGB)\n\nIV. Novation (Schuldersetzung) und Konfusion\n  1. Novation: Einheitlicher Vertrag zur Aufhebung des alten und Begründung eines neuen Schuldverhältnisses (h.M.: Leistung an Erfüllungs statt, § 364 I BGB)\n  2. Konfusion: Nachträgliche Vereinigung von Forderung und Schuld in einer Person (z. B. Erbfall § 1922 BGB) → Erlöschen, außer Rechte Dritter (z. B. Pfandrecht, Nießbrauch) erfordern Fortbestand",
      "source": "§§ 397, 311 Abs. 1, 364 Abs. 1 BGB; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), B. V.–VII. (S. 38–41)"
    },
    {
      "id": "sr_at_sc_06",
      "title": "Forderungsabtretung (§ 398 BGB) – Prüfungsaufbau",
      "body": "I. Erwerb der Forderung gegen den Schuldner durch Abtretung (§ 398 BGB)\n  1. Existenz der abzutretenden Forderung: Z. B. Kaufpreisanspruch (§ 433 II BGB) zwischen Zedent und Schuldner (Ausnahme: Scheingeschäft mit Schuldurkunde, § 405 Alt. 1 BGB)\n  2. Wirksamer Abtretungsvertrag zwischen Zedent und Zessionar (§ 398 S. 1 BGB – Verfügungsvertrag, abstrakt vom Kausalgeschäft)\n    a) Angebot und Annahme (§§ 145 ff. BGB; auch in AGB, z. B. verlängerter Eigentumsvorbehalt; grundsätzlich formfrei, Ausnahme z. B. § 1154 BGB)\n    b) Bestimmtheit / Bestimmbarkeit: Insbesondere bei Forderungsmehrheiten, Vorausabtretung künftiger Forderungen und Globalzession (spätestens bei Entstehung bestimmbar)\n    c) Keine Nichtigkeitsgründe\n      aa) Verstoß gegen Verbotsgesetz (§ 134 BGB): Insb. § 203 StGB bei Abtretung von Arzt-/Anwaltshonoraren ohne Einwilligung (anders Bankgeheimnis) oder fehlende RDG-Registrierung bei Inkasso\n      bb) Sittenwidrigkeit (§ 138 BGB) bzw. AGB-Kontrolle (§ 307 BGB): Anfängliche Übersicherung, Knebelung, Verleitung zum Vertragsbruch (Kollision Globalzession / verlängerter EV)\n  3. Berechtigung des Zedenten (Inhaberschaft oder Ermächtigung § 185 BGB)\n    a) Grundsätzlich kein gutgläubiger Forderungserwerb (daher Prioritätsgrundsatz bei Mehrfachabtretung)\n    b) Einzige Ausnahme: Vorlage einer Schuldurkunde (§ 405 Alt. 2 BGB; Ausschluss schon bei einfacher Fahrlässigkeit, § 122 II BGB)\n  4. Übertragbarkeit (keine Abtretungsausschlüsse)\n    a) Inhaltsänderung der Leistung (§ 399 Alt. 1 BGB): Z. B. Freistellungsansprüche (außer an Gläubiger), zweckgebundene/höchstpersönliche Ansprüche, akzessorische Nebenrechte (§ 401 BGB), schutzwürdiges Schuldnerinteresse\n    b) Vertragliches Abtretungsverbot (§ 399 Alt. 2 BGB – pactum de non cedendo)\n      aa) AGB-Grenze für Verbraucherverträge: § 308 Nr. 9 lit. a, b BGB\n      bb) Handelsrechtliche Ausnahme: § 354a I 1 HGB bei Geldforderungen aus beiderseitigem Handelsgeschäft (Wahlrecht des Schuldners nach § 354a I 2 HGB)\n    c) Unpfändbarkeit der Forderung (§ 400 BGB i.V.m. §§ 850 ff. ZPO; teleologische Reduktion bei wirtschaftlich gleichwertiger Gegenleistung)\n    d) Gesetzliche Sonderverbote (z. B. §§ 473 S. 1, 717 S. 1, 613 S. 2, 664 II BGB)\n\nII. Kein Verlust der Forderung\n  1. Nur durch Weiterabtretung durch den Zessionar selbst (zweite Abtretung durch Zedenten geht mangels Berechtigung ins Leere)\n\nIII. Kein Erlöschen der Forderung (insb. Schuldnerschutz)\n  1. Erfüllung an Zessionar (§ 362 I BGB) oder befreiende Leistung/Rechtsgeschäft an Zedenten bzw. Zweitzessionar (§§ 407, 408, 409 BGB)\n  2. Aufrechnung gegenüber Zessionar mit Gegenforderung gegen Zessionar (§ 389 BGB) oder gegen Zedenten (§ 406 BGB)\n\nIV. Durchsetzbarkeit (Erhaltung von Einwendungen & Einreden)\n  1. Alle bei Abtretung dem Rechtsgrund nach angelegten Einwendungen/Einreden (§ 404 BGB; abdingbar außer § 496 I BGB)\n  2. Leistungsverweigerungsrecht bis zur Vorlage der Abtretungsurkunde (§ 410 I 1 BGB; Zurückweisung von Kündigung/Mahnung § 410 I 2 BGB)",
      "source": "§§ 398–405 BGB; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), C. II.–IV. (S. 43–56)"
    },
    {
      "id": "sr_at_sc_08",
      "title": "Gesamtschuld (§§ 421–426 BGB) & Schuldnermehrheiten",
      "body": "I. Abgrenzung der Schuldnermehrheiten\n  1. Teilschuld (§ 420 BGB): Jeder schuldet nur einen Teil (Ausnahmefall; z. B. Sammelbestellung, § 1606 III 1 BGB; Einzelwirkung, aber §§ 351, 441 II BGB gemeinsam)\n  2. Schuld in gemeinschaftlicher Verbundenheit: Alle schulden die Leistung nur gemeinsam (z. B. Gesamthands-/Bruchteilsgemeinschaft; Gesamtwirkung der Tatsachen des § 425 II BGB)\n  3. Gesamtschuld (§§ 421 ff. BGB): Praktischer Regelfall (gesetzlich z. B. §§ 427, 431, 769, 840 I, 1357 I BGB)\n\nII. Voraussetzungen der Gesamtschuld (§ 421 BGB)\n  1. Mehrere Schuldner schulden demselben Gläubiger (Rechtsgrund muss nicht identisch sein)\n  2. Identität des Leistungsinteresses (nicht zwingend identische Gegenstände, z. B. Bauunternehmer & Architekt)\n  3. Jeder Schuldner ist auf die ganze Leistung verpflichtet\n  4. Gläubiger darf die Leistung nur einmal fordern (Abgrenzung zur Schuldkumulation)\n  5. Gleichstufigkeit der Verpflichtungen (ungeschrieben nach h.M.): Keine bloß subsidiäre Haftung (Abgrenzung zur unechten Gesamtschuld, z. B. Bürge/Hauptschuldner mit Legalzession § 774 I BGB)\n\nIII. Wirkungen im Außenverhältnis\n  1. Freie Wahl des Gläubigers (§ 421 S. 1 BGB)\n  2. Gesamtwirkung (§§ 422–424 BGB): Erfüllung und Erfüllungssurrogate (§ 422 I; keine Aufrechnung mit fremder Forderung § 422 II), vereinbarter Gesamterlass (§ 423), Gläubigerverzug (§ 424)\n  3. Einzelwirkung (§ 425 BGB): Alle übrigen Tatsachen (z. B. Verzug, Verschulden, Kündigung i.e.S., Verjährung), sofern sich aus dem Schuldverhältnis nichts anderes ergibt\n\nIV. Wirkungen im Innenverhältnis (Regress, § 426 BGB)\n  1. Eigener Ausgleichsanspruch (§ 426 I 1 BGB)\n    a) Entsteht bereits mit Begründung der Gesamtschuld (vor Zahlung als Mitwirkungs-/Freistellungsanspruch; nach Zahlung als Zahlungsanspruch)\n    b) Ausgleich zu gleichen Teilen, sofern nichts anderes bestimmt (Vertrag, Gesetz z. B. § 840 II/III, § 254 BGB analog)\n    c) Teilschuldnerhaftung der übrigen Schuldner; bei Ausfall eines Schuldners quotaler Ausfallausgleich (§ 426 I 2 BGB)\n    d) Vorteil: Eigene Verjährung, keine Einwendungen aus dem Gläubigerverhältnis\n  2. Gesetzlicher Forderungsübergang (§ 426 II 1 BGB – cessio legis)\n    a) Gläubigerforderung geht in Höhe des Ausgleichsanspruchs auf den leistenden Schuldner über (inkl. akzessorischer Sicherheiten nach §§ 401, 412 BGB; aber Einwendungen aus § 404 BGB bleiben)\n    b) Subrogationsklausel (§ 426 II 2 BGB): Übergang nicht zum Nachteil des Gläubigers (insb. bei Teilbefriedigung in der Insolvenz)",
      "source": "§§ 420–426 BGB; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), D. I. (S. 73–84)"
    },
    {
      "id": "sr_at_sc_09",
      "title": "Gläubigermehrheiten (§§ 420, 428, 432 BGB)",
      "body": "I. Teilgläubigerschaft (§ 420 BGB)\n  1. Voraussetzungen: Faktisch/real teilbare Leistung (ohne Wertminderung zerlegbar, z. B. Geld) und keine besondere gemeinschaftliche Zuordnung\n  2. Rechtsfolgen: Jeder Gläubiger hat ein eigenständiges Forderungsrecht über seinen Anteil (Ausnahme: Rücktritt § 351 und Minderung §§ 441 II, 638 II BGB nur gemeinschaftlich)\n\nII. Gesamtgläubigerschaft (§ 428 BGB – vorrangig vor § 432 BGB zu prüfen!)\n  1. Voraussetzungen: Vertragliche Vereinbarung (z. B. Oder-Konto als modifizierte Gesamtgläubigerschaft) oder gesetzliche Anordnung (z. B. § 2151 III BGB; h.M. auch § 1357 I BGB)\n  2. Rechtsfolgen\n    a) Jeder Gläubiger kann die gesamte Leistung allein fordern; Schuldner darf nach Belieben an einen leisten (§ 428 S. 1 BGB)\n    b) Gesamtwirkung bei Erfüllung (§§ 429 III 1, 422 I 1), Annahmeverzug (§ 429 I) und ggf. Erlass (§§ 429 III, 423)\n    c) Einzelwirkung sonstiger Tatsachen (§§ 429 III 1, 425 II BGB, z. B. Schuldnerverzug)\n    d) Innenausgleich unter den Gläubigern zu gleichen Teilen (§ 430 BGB)\n\nIII. Mitgläubigerschaft (§ 432 BGB – praktischer Regelfall bei unteilbaren Leistungen)\n  1. Voraussetzungen: Unteilbare Leistung (oder teilbare Leistung mit gemeinschaftlicher Empfangszuständigkeit, z. B. Erben-/Bruchteilsgemeinschaft) und keine Gesamtgläubigerschaft\n  2. Rechtsfolgen: Jeder Gläubiger kann allein Leistung verlangen, aber nur an alle gemeinschaftlich; Schuldner wird nur durch Leistung an alle befreit (§ 432 I 1 BGB)",
      "source": "§§ 420, 428–432 BGB; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), D. II. (S. 85–88)"
    },
    {
      "id": "sr_at_sc_18",
      "title": "Gläubigerverzug / Annahmeverzug (§§ 293 ff. BGB)",
      "body": "I. Erfüllbarer Anspruch des Gläubigers\n  1. Schuldner darf leisten (§ 271 II BGB)\n\nII. Leistungsangebot des Schuldners\n  1. Grundsatz: Tatsächliches Angebot (§ 294 BGB) – Leistung wird am rechten Ort, zur rechten Zeit und in rechter Weise angeboten\n  2. Ausnahme 1: Wörtliches Angebot genügt (§ 295 BGB)\n    a) Gläubiger hat zuvor erklärt, die Leistung nicht anzunehmen (§ 295 S. 1 Alt. 1 BGB) oder\n    b) Zur Bewirkung der Leistung ist eine Mitwirkungshandlung des Gläubigers erforderlich, insb. Abholung bei Holschuld (§ 295 S. 1 Alt. 2 BGB)\n  3. Ausnahme 2: Entbehrlichkeit des Angebots (§ 296 BGB)\n    a) Mitwirkungshandlung des Gläubigers ist nach dem Kalender bestimmt (oder kündigungsabhängig berechenbar) und unterbleibt rechtzeitig\n\nIII. Leistungsvermögen des Schuldners (§ 297 BGB)\n  1. Schuldner war im Zeitpunkt des Angebots tatsächlich zur Leistung imstande (keine Unmöglichkeit)\n\nIV. Nichtannahme der Leistung durch den Gläubiger (§ 293 BGB)\n  1. Gläubiger nimmt die angebotene Leistung nicht an (oder bietet die Zug-um-Zug geschuldete Gegenleistung nicht an, § 298 BGB)\n  2. Vertretenmüssen des Gläubigers ist nicht erforderlich!\n  3. Keine bloß vorübergehende Annahmeverhinderung bei unbestimmter Leistungszeit (§ 299 BGB)\n\nV. Rechtsfolgen des Annahmeverzugs\n  1. Haftungserleichterung für den Schuldner: Nur noch Vorsatz und grobe Fahrlässigkeit (§ 300 I BGB)\n  2. Übergang der Leistungsgefahr bei Gattungsschulden (§ 300 II BGB) und der Gegenleistungsgefahr (§ 326 II 1 Alt. 2 BGB)\n  3. Wegfall der Verzinsungspflicht (§ 301 BGB) und Beschränkung auf tatsächlich gezogene Nutzungen (§ 302 BGB)\n  4. Ersatz von Mehraufwendungen für Aufbewahrung/Erhaltung (§ 304 BGB) sowie Recht zur Hinterlegung (§ 372 S. 1 BGB) / Besitzaufgabe (§ 303 BGB)",
      "source": "§§ 293–304 BGB; Looschelders, Schuldrecht AT, § 36; Grüneberg, BGB, §§ 293 ff."
    },
    {
      "id": "sr_at_sc_19",
      "title": "Herausgabe des Ersatzes (§ 285 BGB – stellvertretendes Commodum)",
      "body": "I. Wirksames Schuldverhältnis\n  1. Schuldverhältnis (vertraglich oder gesetzlich; umstritten bei § 985 BGB, h.M. verneint)\n\nII. Leistungsbefreiung des Schuldners nach § 275 I–III BGB\n  1. Unmöglichkeit (§ 275 I) oder berechtigte Einrede (§ 275 II, III BGB) – kein Vertretenmüssen erforderlich!\n\nIII. Erlangung eines Ersatzes oder Ersatzanspruchs durch den Schuldner\n  1. Ersatzgegenstand (z. B. Versicherungssumme, Schadensersatzleistung eines Dritten, Verkaufserlös bei Doppelverkauf – commodum ex negotiatione) oder\n  2. Ersatzanspruch (z. B. Anspruch gegen Schädiger aus § 823 I BGB oder gegen Versicherung)\n\nIV. Kausalität („infolge des Umstands“)\n  1. Derselbe Umstand, der zur Unmöglichkeit geführt hat, muss zum Erwerb des Ersatzes geführt haben (Identität zwischen geschuldetem und ersetztem Gegenstand)\n\nV. Rechtsfolgen\n  1. Anspruch des Gläubigers auf Herausgabe des Erlangten bzw. Abtretung des Ersatzanspruchs (§ 285 I BGB)\n  2. Gegenseitiger Vertrag: Verlangt der Gläubiger das Commodum, bleibt er zur Gegenleistung verpflichtet (§ 326 III 1 BGB; ggf. Minderung bei geringerem Wert, § 326 III 2 BGB)\n  3. Verhältnis zu Schadensersatz statt der Leistung: Schadensersatz mindert sich um den Wert des erlangten Ersatzes (§ 285 II BGB)",
      "source": "§§ 285, 326 Abs. 3 BGB; Looschelders, Schuldrecht AT, § 31; Grüneberg, BGB, § 285"
    },
    {
      "id": "sr_at_sc_03",
      "title": "Hinterlegung (§§ 372 ff. BGB) und Prätendentenstreit",
      "body": "I. Allgemeine Voraussetzungen\n  1. Hinterlegungsfähiger Gegenstand (§ 372 S. 1 BGB): Geld, Wertpapiere, sonstige Urkunden oder Kostbarkeiten (bei anderen beweglichen Sachen: Selbsthilfeverkauf §§ 383, 384 BGB und Hinterlegung des Erlöses)\n  2. Zuständige Hinterlegungsstelle: Amtsgericht nach Landesrecht (z. B. § 1 II HintG BW)\n  3. Hinterlegungsberechtigter: Nur der Schuldner (nicht Dritte i.S.v. § 267 BGB) bei Fälligkeit der Leistung\n\nII. Hinterlegungsgrund (§ 372 BGB)\n  1. Annahmeverzug des Gläubigers (§ 372 S. 1 i.V.m. §§ 293 ff. BGB)\n    a) Erfüllbarer Anspruch des Gläubigers (§§ 271, 275 BGB)\n    b) Ordnungsgemäßes Leistungsangebot: Tatsächlich (§ 294), wörtlich (§ 295) oder entbehrlich (§§ 296, 242 BGB)\n    c) Leistungsvermögen des Schuldners (§ 297 BGB)\n    d) Nichtannahme durch den Gläubiger (§ 293 BGB; oder Nichtanbieten der Gegenleistung, § 298 BGB) – kein Verschulden erforderlich\n  2. Anderer in der Person des Gläubigers liegender Grund (§ 372 S. 2 Alt. 1 BGB): Z. B. Geschäftsunfähigkeit ohne bekannten Vertreter, unbekannter Aufenthalt/Verschollenheit\n  3. Nicht auf Fahrlässigkeit beruhende Ungewissheit über die Person des Gläubigers (§ 372 S. 2 Alt. 2 BGB)\n    a) Ungewissheit bezüglich eines einzigen, bestimmten Anspruchs (nicht verschiedene Anspruchsgrundlagen)\n    b) Fehlende Fahrlässigkeit (§ 276 BGB): Zumutbare Prüfung der Sach- und Rechtslage (strenger bei Rechtsabteilung/Juristen)\n\nIII. Rechtsfolgen der Hinterlegung\n  1. Unwiderrufliche Hinterlegung (§§ 378, 376 II BGB – Rücknahmerecht ausgeschlossen): Sofortiges Erlöschen der Schuld wie bei Erfüllung (Erfüllungssurrogat)\n  2. Widerrufliche Hinterlegung (§§ 379, 376 I BGB): Einrede des Schuldners, den Gläubiger auf die hinterlegte Sache zu verweisen\n\nIV. Herausgabe & Prätendentenstreit\n  1. Öffentlich-rechtlicher Herausgabeanspruch des wahren Gläubigers gegen die Hinterlegungsstelle\n  2. Bei mehreren Prätendenten: Klage des wahren Gläubigers gegen die Scheingläubiger auf Einwilligung in die Auszahlung aus § 812 I 1 Alt. 2 BGB (Eingriffskondiktion; Urteil ersetzt Zustimmung nach § 894 ZPO; § 288 BGB analog bei Verzug)",
      "source": "§§ 372–386, 812 Abs. 1 S. 1 Alt. 2 BGB; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), B. III. (S. 24–30)"
    },
    {
      "id": "sr_at_sc_02",
      "title": "Leistung an Erfüllungs statt (§ 364 I BGB) und erfüllungshalber (§ 364 II BGB)",
      "body": "I. Leistung an Erfüllungs statt (§ 364 I BGB – Erfüllungssurrogat)\n  1. Einigung über abweichende Leistung: Annahme eines anderen Gegenstands anstelle der geschuldeten Leistung (oder Ausübung einer vereinbarten/gesetzlichen Ersetzungsbefugnis, z. B. Inzahlungnahme Altwagen)\n  2. Bewirken der abweichenden Leistung\n  3. Rechtsfolgen\n    a) Sofortiges Erlöschen der ursprünglichen Schuld (§ 364 I BGB)\n    b) Verwendungs-, Verwertungs- und Mängelrisiko trägt der Gläubiger\n    c) Bei Sach-/Rechtsmangel: Kaufrechtliche Gewährleistung analog (§ 365 BGB i.V.m. §§ 437 ff. BGB); kein Rückgriff auf die ursprüngliche Forderung\n\nII. Leistung erfüllungshalber (§ 364 II BGB)\n  1. Einigung über zusätzliche Befriedigungsmöglichkeit: Abweichende Leistung tritt neben die ursprüngliche Schuld (im Zweifel anzunehmen bei Übernahme einer neuen Verbindlichkeit, § 364 II BGB, z. B. Scheck, Wechsel, Forderungsabtretung, h.M. auch Kredit-/ec-Karte)\n  2. Rechtsfolgen\n    a) Ursprüngliche Forderung erlischt noch nicht, sondern ist vorübergehend gestundet\n    b) Gläubiger ist verpflichtet, vorrangig Befriedigung aus dem neuen Gegenstand zu suchen\n    c) Erlöschen erst mit tatsächlicher Befriedigung aus der Verwertung (Verwertungsrisiko beim Schuldner)\n    d) Mehrerlös ist analog § 667 BGB an den Schuldner herauszugeben",
      "source": "§§ 364, 365 BGB; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), B. II. (S. 21–24)"
    },
    {
      "id": "sr_at_sc_20",
      "title": "Leistungsverweigerungsrecht gem. § 275 Abs. 2 BGB (Faktische Unmöglichkeit)",
      "body": "I. Wirksamer Leistungsanspruch\n  1. Schuldverhältnis mit durchsetzbarer Leistungspflicht\n  2. Leistung ist noch objektiv und subjektiv möglich (Abgrenzung zu § 275 I BGB!)\n\nII. Grobes Missverhältnis zwischen Aufwand und Leistungsinteresse (§ 275 II 1 BGB)\n  1. Erforderlicher Leistungsaufwand des Schuldners (Kosten, Zeit, Mühe – z. B. Bergung eines Rings vom Grund des Bodensees)\n  2. Leistungsinteresse des Gläubigers (wirtschaftlicher und ggf. immaterieller Wert der Leistung für den Gläubiger)\n  3. Grobes Missverhältnis unter Beachtung des Inhalts des Schuldverhältnisses und der Gebote von Treu und Glauben (§ 242 BGB)\n    a) Abgrenzung zu § 313 BGB (Störung der Geschäftsgrundlage): § 275 II BGB betrifft den Leistungsaufwand im Verhältnis zum Gläubigerinteresse, nicht die bloße Äquivalenzstörung (Preissteigerung)\n  4. Berücksichtigung des Vertretenmüssens des Schuldners (§ 275 II 2 BGB): Hat der Schuldner das Leistungshindernis zu vertreten, sind höhere Anstrengungen zumutbar\n\nIII. Erhebung der Einrede durch den Schuldner\n  1. § 275 II BGB wirkt anders als § 275 I BGB nicht von Amts wegen, sondern erst durch Geltendmachung (peremptorische Einrede)\n\nIV. Rechtsfolgen\n  1. Ausschluss des Primärleistungsanspruchs\n  2. Wegfall der Gegenleistungspflicht (§ 326 I 1 BGB)\n  3. Ggf. Sekundäransprüche des Gläubigers (Schadensersatz §§ 280 I, III, 283 oder § 311a II; Commodum § 285; Rücktritt § 326 V BGB)",
      "source": "§ 275 Abs. 2 BGB; Looschelders, Schuldrecht AT, § 21; Grüneberg, BGB, § 275"
    },
    {
      "id": "sr_at_sc_21",
      "title": "Minderung bei Verbraucherverträgen über digitale Produkte (§§ 327i Nr. 2 Alt. 2, 327n BGB)",
      "body": "I. Anwendbarkeit (§ 327 BGB)\n  1. Verbrauchervertrag (§ 310 III BGB) über die Bereitstellung digitaler Produkte (digitale Inhalte oder digitale Dienstleistungen)\n  2. Zahlung eines Preises durch den Verbraucher (§ 327 I BGB – bei reiner Datenhingabe nach § 327 III BGB ist Minderung ausgeschlossen!)\n\nII. Produktmangel im maßgeblichen Zeitpunkt (§ 327e BGB)\n  1. Abweichung von subjektiven (§ 327e II), objektiven (§ 327e III) oder Integrationsanforderungen (§ 327e IV) bzw. Rechtsmangel (§ 327g BGB)\n  2. Vorliegen bei Bereitstellung (oder während des Bereitstellungszeitraums bei dauerhafter Bereitstellung, § 327f BGB Aktualisierungspflicht; Beweislastumkehr nach § 327k BGB)\n\nIII. Besondere Voraussetzungen der Vertragsbeendigung (§ 327m I BGB entspr.)\n  1. Erfolglose Nacherfüllung oder deren Ausschluss/Unmöglichkeit (§ 327l II), fehlgeschlagene Nacherfüllung (§ 327m I Nr. 2), erneuter Mangel (§ 327m I Nr. 3), schwerwiegender Mangel (§ 327m I Nr. 4) oder ernsthafte Verweigerung (§ 327m I Nr. 5, 6 BGB)\n  2. Anders als bei der Vertragsbeendigung (§ 327m II BGB) ist die Minderung auch bei unerheblichem Mangel zulässig!\n\nIV. Minderungserklärung (§ 327n I 1 BGB)\n  1. Einseitige, empfangsbedürftige Gestaltungserklärung des Verbrauchers gegenüber dem Unternehmer\n\nV. Rechtsfolgen (§ 327n II–IV BGB)\n  1. Herabsetzung des Preises im Verhältnis des mangelhaften zum mangelfreien Wert (§ 327n II BGB; bei dauerhafter Bereitstellung zeitanteilig für die Mangelzeit, § 327n III BGB)\n  2. Rückerstattung des zu viel gezahlten Betrags innerhalb von 14 Tagen (§ 327n IV i.V.m. § 327o II 2 BGB)",
      "source": "§§ 327, 327e, 327i Nr. 2 Alt. 2, 327m, 327n BGB; Grüneberg, BGB, §§ 327i, 327n; MüKoBGB/Metzger, § 327n"
    },
    {
      "id": "sr_at_sc_22",
      "title": "Nacherfüllung bei Verbraucherverträgen über digitale Produkte (§§ 327i Nr. 1, 327l BGB)",
      "body": "I. Anwendbarkeit (§ 327 BGB)\n  1. Verbrauchervertrag (§ 310 III BGB) über die Bereitstellung digitaler Produkte (digitale Inhalte oder Dienstleistungen)\n  2. Gegen Zahlung eines Preises (§ 327 I BGB) oder Bereitstellung personenbezogener Daten (§ 327 III BGB)\n\nII. Produktmangel (§§ 327e, 327g BGB)\n  1. Verstoß gegen subjektive Anforderungen (§ 327e II BGB), objektive Anforderungen (§ 327e III BGB – inkl. Aktualisierungspflicht § 327f BGB) oder Integrationsanforderungen (§ 327e IV BGB)\n  2. Oder Rechtsmangel (§ 327g BGB)\n  3. Vorliegen im maßgeblichen Zeitpunkt (Bereitstellung bzw. Bereitstellungszeitraum; Beweislastumkehr nach § 327k BGB: 1 Jahr bzw. gesamte Dauer)\n\nIII. Kein Ausschluss der Nacherfüllung (§ 327l II BGB)\n  1. Nicht unmöglich (§ 327l II 1 Alt. 1 BGB)\n  2. Keine unverhältnismäßigen Kosten für den Unternehmer (§ 327l II 1 Alt. 2 BGB – Prüfung von Wert des Produkts und Bedeutung des Mangels)\n\nIV. Rechtsfolgen (§ 327l I, III BGB)\n  1. Anspruch des Verbrauchers auf Herstellung des vertragsgemäßen Zustands (Wahlrecht über die Art der Herstellung liegt beim Unternehmer!)\n  2. Ausführung innerhalb angemessener Frist, unentgeltlich und ohne erhebliche Unannehmlichkeiten für den Verbraucher (§ 327l I 2 BGB)\n  3. Ggf. Verjährung nach § 327j BGB (2 Jahre ab Bereitstellung bzw. Ablauf des Bereitstellungszeitraums)",
      "source": "§§ 327, 327e, 327i Nr. 1, 327l BGB; Grüneberg, BGB, §§ 327i, 327l; MüKoBGB/Metzger, § 327l"
    },
    {
      "id": "sr_at_sc_23",
      "title": "Rückgewähranspruch bei Widerrufsrecht (§§ 312g Abs. 1, 355 Abs. 3, 357 BGB)",
      "body": "I. Wirksamer Verbrauchervertrag\n  1. Unternehmer (§ 14 BGB) und Verbraucher (§ 13 BGB)\n  2. Entgeltliche Leistung des Unternehmers (§ 312 I BGB)\n\nII. Widerrufsrecht (§ 312g I BGB)\n  1. Außerhalb von Geschäftsräumen geschlossener Vertrag (§ 312b BGB) oder Fernabsatzvertrag (§ 312c BGB)\n  2. Kein Ausschlussgrund nach § 312g II BGB (z. B. Kundenspezifikation Nr. 1, verderbliche Ware Nr. 2, entsiegelte Hygieneartikel Nr. 3, Freizeitveranstaltungen mit festem Termin Nr. 9)\n  3. Kein vorzeitiges Erlöschen nach § 356 IV, V BGB (bei Dienstleistungen oder digitalen Inhalten mit ausdrücklicher Zustimmung/Kenntnis)\n\nIII. Wirksame Widerrufserklärung (§ 355 I BGB)\n  1. Eindeutige Erklärung des Entschlusses zum Widerruf gegenüber dem Unternehmer (formfrei, keine Begründung nötig)\n\nIV. Einhaltung der Widerrufsfrist (§ 355 II, § 356 BGB)\n  1. Grundsätzlich 14 Tage ab Vertragsschluss bzw. bei Verbrauchsgüterkauf ab Erhalt der Ware (§ 356 II Nr. 1 lit. a BGB)\n  2. Beginn erst nach ordnungsgemäßer Widerrufsbelehrung (§ 356 III 1 BGB; Erlöschen spätestens nach 12 Monaten und 14 Tagen, § 356 III 2 BGB)\n  3. Rechtzeitige Absendung genügt (§ 355 I 5 BGB)\n\nV. Rechtsfolgen (§ 355 III, § 357 BGB)\n  1. Rückgewähr der empfangenen Leistungen binnen 14 Tagen (§ 357 I BGB; Rückzahlungsmittel wie bei Zahlung, § 357 III BGB)\n  2. Zurückbehaltungsrecht des Unternehmers bis zum Erhalt der Ware oder Nachweis der Absendung (§ 357 IV BGB)\n  3. Rücksendekosten trägt grundsätzlich der Verbraucher bei ordnungsgemäßer Unterrichtung (§ 357 V BGB)\n  4. Wertersatz bei Wertverlust nur bei unnötigem Umgang zur Prüfung der Ware und ordnungsgemäßer Belehrung (§ 357a I BGB)",
      "source": "§§ 312b, 312c, 312g, 355–357a BGB; Looschelders, Schuldrecht AT, § 42; Grüneberg, BGB, §§ 312g, 355, 357"
    },
    {
      "id": "sr_at_sc_24",
      "title": "Rücktritt (§ 323 BGB)",
      "body": "I. Rücktrittserklärung (§ 349 BGB)\n  1. Einseitige, empfangsbedürftige Gestaltungserklärung gegenüber dem Vertragspartner (bedingungsfeindlich)\n\nII. Rücktrittsgrund (§ 323 I BGB)\n  1. Gegenseitiger Vertrag (Synallagma)\n  2. Fällige und durchsetzbare Leistungspflicht (insb. keine Einrede nach § 320 BGB)\n  3. Nichtleistung oder nicht vertragsgemäße Leistung (Schlechtleistung; Vertretenmüssen ist nicht erforderlich!)\n  4. Erfolgloser Ablauf einer angemessenen Frist zur Leistung oder Nacherfüllung (§ 323 I BGB)\n    a) Entbehrlichkeit der Fristsetzung (§ 323 II BGB): Ernsthafte und endgültige Verweigerung (Nr. 1), relatives Fixgeschäft (Nr. 2), besondere Umstände (Nr. 3) bzw. im Kaufrecht § 440 / § 475d BGB\n    b) Bei Verletzung einer Nebenpflicht / Unmöglichkeit: § 324 bzw. § 326 V BGB (Frist entbehrlich)\n\nIII. Kein Ausschluss des Rücktritts\n  1. Bei Teilleistung: Rücktritt vom ganzen Vertrag nur bei fehlendem Interesse an der Teilleistung (§ 323 V 1 BGB)\n  2. Bei Schlechtleistung: Keine Unerheblichkeit der Pflichtverletzung (§ 323 V 2 BGB – i.d.R. Erheblichkeit ab ca. 5 % Mängelbeseitigungskosten)\n  3. Keine alleinige oder weit überwiegende Verantwortlichkeit des Gläubigers und kein Annahmeverzug des Gläubigers (§ 323 VI BGB)\n  4. Keine Unwirksamkeit wegen Verjährung des Nacherfüllungsanspruchs (§§ 218 I, 438 IV 1 BGB)\n\nIV. Rechtsfolgen (§§ 346 ff. BGB)\n  1. Umwandlung des Schuldverhältnisses i.w.S. in ein Rückgewährschuldverhältnis\n  2. Rückgewähr der empfangenen Leistungen und Herausgabe gezogener Nutzungen (§ 346 I BGB) Zug um Zug (§ 348 BGB)\n  3. Wertersatz statt Rückgewähr bei Unmöglichkeit/Verschlechterung (§ 346 II BGB; Ausnahmen nach § 346 III BGB, insb. eigenübliche Sorgfalt Nr. 3)\n  4. Schadensersatz neben dem Rücktritt bleibt möglich (§ 325 BGB)",
      "source": "§§ 323, 346–349 BGB; Looschelders, Schuldrecht AT, §§ 33, 40; Grüneberg, BGB, §§ 323, 346"
    },
    {
      "id": "sr_at_sc_25",
      "title": "Schadens- und Aufwendungsersatz bei nachträglicher Unmöglichkeit (§§ 280 Abs. 1, 3, 283 BGB)",
      "body": "I. Wirksames Schuldverhältnis\n  1. Vertragliches oder gesetzliches Schuldverhältnis\n\nII. Pflichtverletzung: Nachträgliche Leistungsbefreiung nach § 275 I–III BGB\n  1. Ausschluss der Leistungspflicht (§ 275 I) oder berechtigte Einrede (§ 275 II, III BGB)\n  2. Leistungshindernis ist erst nach Vertragsschluss eingetreten (Abgrenzung zu § 311a II BGB!)\n\nIII. Vertretenmüssen des Schuldners (§ 280 I 2 BGB)\n  1. Wird vermutet (Beweislast beim Schuldner)\n  2. Maßstab: § 276 BGB (Vorsatz, Fahrlässigkeit, Garantie/Beschaffungsrisiko) und § 278 BGB (Erfüllungsgehilfen)\n  3. Ggf. Haftungsverschärfung im Schuldnerverzug (§ 287 S. 2 BGB) oder Haftungsmilderung (z. B. §§ 300 I, 521, 599, 690 BGB)\n\nIV. Kausaler Schaden (§§ 249 ff. BGB) bzw. vergebliche Aufwendungen (§ 284 BGB)\n  1. Schadensersatz statt der Leistung (positives Interesse / Erfüllungsschaden)\n  2. Bei gegenseitigen Verträgen: Berechnung nach Differenztheorie (automatischer Wegfall der Gegenleistung nach § 326 I 1 BGB) oder Surrogations-/Austauschtheorie\n  3. Bei Teilunmöglichkeit: Schadensersatz statt der ganzen Leistung nur bei fehlendem Interesse an der Teilleistung (§§ 283 S. 2, 281 I 2 BGB)\n  4. Alternativ: Ersatz vergeblicher Aufwendungen (§ 284 BGB)\n  5. Ggf. Anrechnung eines Mitverschuldens (§ 254 BGB)",
      "source": "§§ 280 Abs. 1, 3, 283, 275 BGB; Looschelders, Schuldrecht AT, § 28; Grüneberg, BGB, § 283"
    },
    {
      "id": "sr_at_sc_26",
      "title": "Schadens- und Aufwendungsersatz wegen anfänglicher Unmöglichkeit (§ 311a Abs. 2 BGB)",
      "body": "I. Wirksames vertragliches Schuldverhältnis\n  1. Vertrag bleibt trotz anfänglicher Unmöglichkeit wirksam (§ 311a I BGB)\n\nII. Anfängliche Leistungsbefreiung des Schuldners (§ 275 I–III BGB)\n  1. Ausschluss der Leistungspflicht nach § 275 I BGB oder Einrede nach § 275 II, III BGB\n  2. Leistungshindernis bestand bereits im Zeitpunkt des Vertragsschlusses (Abgrenzung zu § 283 BGB!)\n\nIII. Kenntnis oder zu vertretende Unkenntnis (§ 311a II 2 BGB)\n  1. Anknüpfungspunkt ist nicht die Herbeiführung der Unmöglichkeit, sondern die fehlende Prüfung der Leistungsfähigkeit bei Vertragsschluss\n  2. Vermutung zulasten des Schuldners (Exkulpation erforderlich); Maßstab: §§ 276, 278 BGB\n\nIV. Rechtsfolge: Schadensersatz statt der Leistung oder Aufwendungsersatz\n  1. Schadensersatz statt der Leistung (positives Interesse, §§ 249 ff. BGB – Stellung wie bei ordnungsgemäßer Erfüllung)\n  2. Oder nach Wahl des Gläubigers Aufwendungsersatz (§ 311a II 1 Alt. 2 i.V.m. § 284 BGB)\n  3. Bei Teilunmöglichkeit: Schadensersatz statt der ganzen Leistung nur bei Interessenwegfall (§ 311a II 3 i.V.m. § 281 I 2, V BGB)\n  4. Ggf. Mitverschulden (§ 254 BGB)",
      "source": "§ 311a Abs. 2, § 275 BGB; Looschelders, Schuldrecht AT, § 29; Grüneberg, BGB, § 311a"
    },
    {
      "id": "sr_at_sc_27",
      "title": "Schadensersatz neben der Leistung (§ 280 Abs. 1 BGB)",
      "body": "I. Schuldverhältnis\n  1. Vertragliches, vorvertragliches (§ 311 II, III BGB) oder gesetzliches Schuldverhältnis\n\nII. Pflichtverletzung (§ 280 I 1 BGB)\n  1. Verletzung einer Leistungspflicht (§ 241 I BGB – z. B. Schlechtleistung, die zu Mangelfolgeschäden führt) oder\n  2. Verletzung einer Rücksichtnahme-/Schutzpflicht (§ 241 II BGB – Integritätsinteresse)\n\nIII. Vertretenmüssen (§ 280 I 2 BGB)\n  1. Vermutung des Vertretenmüssens (Schuldner muss sich exkulpieren)\n  2. Eigenes Verschulden (§ 276 BGB) oder Zurechnung Dritter (§ 278 BGB)\n\nIV. Kausaler Schaden (§§ 249 ff. BGB)\n  1. Abgrenzung zum Schadensersatz statt der Leistung (§§ 280 III, 281–283) und Verzögerungsschaden (§§ 280 II, 286 BGB)\n    a) Zauberformel (Zeitpunkt der letzten möglichen Nacherfüllung): Bleibt der Schaden bestehen, selbst wenn die Leistung im letztmöglichen Zeitpunkt ordnungsgemäß erbracht worden wäre → Schadensersatz neben der Leistung (§ 280 I BGB, z. B. Mangelfolgeschaden, Betriebsausfallschaden bei Schlechtleistung umstr.)\n  2. Haftungsausfüllende Kausalität (Äquivalenz, Adäquanz, Schutzzweck der Norm)\n  3. Art und Umfang des Schadens (§§ 249–253 BGB) sowie Mitverschulden (§ 254 BGB)",
      "source": "§ 280 Abs. 1, § 241 BGB; Looschelders, Schuldrecht AT, § 24; Grüneberg, BGB, § 280"
    },
    {
      "id": "sr_at_sc_29",
      "title": "Schadensersatz neben der Leistung bei Verbraucherverträgen über digitale Produkte (§§ 327i Nr. 3, 280 Abs. 1 BGB)",
      "body": "I. Anwendbarkeit (§ 327 BGB)\n  1. Verbrauchervertrag über digitale Produkte gegen Preis (§ 327 I) oder personenbezogene Daten (§ 327 III BGB)\n\nII. Produktmangel (§§ 327e, 327g BGB)\n  1. Verstoß gegen subjektive, objektive (inkl. Aktualisierungspflicht § 327f BGB) oder Integrationsanforderungen bzw. Rechtsmangel\n  2. Vorliegen im maßgeblichen Zeitpunkt (Beweislastumkehr nach § 327k BGB)\n\nIII. Vertretenmüssen des Unternehmers (§ 280 I 2, §§ 276, 278 BGB)\n  1. Vermutet; Exkulpation durch den Unternehmer erforderlich\n\nIV. Kausaler Schaden neben der Leistung (§§ 249 ff. BGB)\n  1. Integritätsschaden / Mangelfolgeschaden (z. B. durch schadhafte Software zerstörte Daten oder Hardware des Verbrauchers)\n  2. Kein Vorrang der Nacherfüllung (keine Fristsetzung erforderlich)\n  3. Ggf. Mitverschulden des Verbrauchers (§ 254 BGB, z. B. unterlassene Datensicherung)",
      "source": "§§ 327, 327e, 327i Nr. 3, 280 Abs. 1 BGB; Grüneberg, BGB, § 327i; MüKoBGB/Metzger, § 327i"
    },
    {
      "id": "sr_at_sc_28",
      "title": "Schadensersatz neben der Leistung – Verzögerungsschaden (§§ 280 Abs. 1, 2, 286 BGB)",
      "body": "I. Schuldverhältnis\n  1. Wirksames vertragliches oder gesetzliches Schuldverhältnis\n\nII. Pflichtverletzung: Schuldnerverzug (§ 286 BGB)\n  1. Fälliger und durchsetzbarer Anspruch (keine Einreden; bloßes Bestehen von § 320 BGB schließt Verzug aus, § 273 BGB nur bei Erhebung)\n  2. Nichtleistung trotz Möglichkeit (Abgrenzung zur Unmöglichkeit, § 275 BGB)\n  3. Mahnung nach Eintritt der Fälligkeit (§ 286 I 1 BGB – eindeutige Leistungsaufforderung; Klageerhebung/Mahnbescheid stehen gleich, § 286 I 2 BGB)\n    a) Entbehrlichkeit der Mahnung (§ 286 II BGB): Kalenderbestimmung (Nr. 1), berechenbares Ereignis (Nr. 2), ernsthafte und endgültige Erfüllungsverweigerung (Nr. 3), besondere Gründe / „Selbstmahnung“ (Nr. 4)\n    b) 30-Tage-Regel bei Entgeltforderungen (§ 286 III BGB – gegenüber Verbrauchern nur bei besonderem Hinweis auf Rechnung)\n\nIII. Vertretenmüssen der Verzögerung (§ 286 IV BGB)\n  1. Vermutung des Vertretenmüssens (§ 286 IV BGB; Maßstab §§ 276, 278 BGB)\n\nIV. Kausaler Verzögerungsschaden (§§ 249 ff. BGB)\n  1. Schaden gerade infolge der verspäteten Leistung (z. B. Mietwagenkosten, entgangener Gewinn, Rechtsverfolgungskosten nach Verzugseintritt)\n  2. Neben dem Erfüllungsanspruch geltend zu machen; bei Geldschulden zusätzlich Verzugszinsen (§ 288 BGB) und Pauschale im B2B-Verkehr (§ 288 V BGB)",
      "source": "§§ 280 Abs. 1, 2, 286, 288 BGB; Looschelders, Schuldrecht AT, § 26; Grüneberg, BGB, § 286"
    },
    {
      "id": "sr_at_sc_30",
      "title": "Schadensersatz statt der Leistung (§§ 280 Abs. 1, 3, 281 BGB)",
      "body": "I. Schuldverhältnis\n  1. Vertragliches oder gesetzliches Schuldverhältnis\n\nII. Pflichtverletzung (§ 280 I 1, § 281 I 1 BGB)\n  1. Fälliger und durchsetzbarer Leistungsanspruch\n  2. Nichtleistung (trotz Möglichkeit) oder nicht wie geschuldet erbrachte Leistung (Schlechtleistung)\n\nIII. Erfolglose Fristsetzung zur Leistung oder Nacherfüllung (§ 281 I 1 BGB)\n  1. Bestimmung einer angemessenen Frist durch den Gläubiger (bei unangemessen kurzer Frist wird angemessene Frist in Gang gesetzt)\n  2. Entbehrlichkeit der Fristsetzung (§ 281 II BGB): Ernsthafte und endgültige Erfüllungsverweigerung (Alt. 1) oder besondere Umstände nach Interessenabwägung (Alt. 2; im Kaufrecht auch §§ 440, 475d BGB)\n  3. Erfolgloser Ablauf der Frist\n\nIV. Vertretenmüssen (§ 280 I 2, §§ 276, 278 BGB)\n  1. Vermutung des Vertretenmüssens bezogen auf die Pflichtverletzung (bei Schlechtleistung: Mangelhaftigkeit oder Nichtbehebung innerhalb der Frist)\n\nV. Kausaler Schaden statt der Leistung (§§ 249 ff. BGB)\n  1. Positives Interesse (Erfüllungsschaden – z. B. Mehrkosten eines Deckungsgeschäfts, Mangelbeseitigungskosten)\n  2. Bei Teil-/Schlechtleistung: Großer Schadensersatz (statt der ganzen Leistung) nur bei Interessenwegfall (§ 281 I 2) bzw. Erheblichkeit der Pflichtverletzung (§ 281 I 3 BGB)\n  3. Erlöschen des Primärleistungsanspruchs mit Schadensersatzverlangen (§ 281 IV BGB); Rückgewähr bereits erhaltener Leistungen bei großem Schadensersatz (§ 281 V BGB)",
      "source": "§§ 280 Abs. 1, 3, 281 BGB; Looschelders, Schuldrecht AT, § 27; Grüneberg, BGB, § 281"
    },
    {
      "id": "sr_at_sc_32",
      "title": "Schadensersatz statt der Leistung bei Verbraucherverträgen über digitale Produkte (§§ 327i Nr. 3, 280 Abs. 1, 3, 281 / § 327m Abs. 3 BGB)",
      "body": "I. Anwendbarkeit (§ 327 BGB)\n  1. Verbrauchervertrag über digitale Produkte gegen Preis (§ 327 I) oder Daten (§ 327 III BGB)\n\nII. Produktmangel (§§ 327e, 327g BGB)\n  1. Abweichung von subjektiven, objektiven (§ 327f) oder Integrationsanforderungen bzw. Rechtsmangel im maßgeblichen Zeitpunkt (§ 327k BGB Beweislastumkehr)\n\nIII. Besondere Voraussetzungen des § 327m III i.V.m. § 327m I BGB (modifiziert § 281 BGB!)\n  1. Verbraucher hat den Unternehmer zur Nacherfüllung aufgefordert und der Mangel wurde nicht innerhalb angemessener Frist behoben (§ 327m I Nr. 1 – keine starre Fristsetzung nötig!) oder\n  2. Nacherfüllung ist unmöglich/unverhältnismäßig (§ 327l II), fehlgeschlagen (§ 327m I Nr. 2), erneuter Mangel (§ 327m I Nr. 3), schwerwiegender Mangel (§ 327m I Nr. 4) oder Verweigerung (§ 327m I Nr. 5, 6 BGB)\n  3. Bei Schadensersatz statt der ganzen Leistung: Mangel darf nicht unerheblich sein (§ 327m III 2 i.V.m. § 281 I 3 BGB)\n\nIV. Vertretenmüssen des Unternehmers (§ 280 I 2, §§ 276, 278 BGB)\n  1. Wird vermutet (Exkulpation durch den Unternehmer)\n\nV. Kausaler Schaden statt der Leistung (§§ 249 ff. BGB)\n  1. Positives Interesse (z. B. Kosten für ein funktionsfähiges Ersatzprodukt)",
      "source": "§§ 327i Nr. 3, 327m Abs. 3, 280 Abs. 1, 3, 281 BGB; Grüneberg, BGB, § 327m; MüKoBGB/Metzger, § 327m"
    },
    {
      "id": "sr_at_sc_31",
      "title": "Schadensersatz statt der Leistung wegen Schutzpflichtverletzung (§§ 280 Abs. 1, 3, 282 BGB)",
      "body": "I. Schuldverhältnis\n  1. Bestehendes Schuldverhältnis (vertraglich oder gesetzlich)\n\nII. Pflichtverletzung (§ 241 II BGB)\n  1. Verletzung einer nicht leistungsbezogenen Nebenpflicht / Rücksichtnahmepflicht (z. B. Beleidigung, Diebstahl beim Kunden, beharrliche Verletzung von Schutzpflichten)\n\nIII. Unzumutbarkeit der Leistung durch den Schuldner (§ 282 BGB)\n  1. Dem Gläubiger ist die Annahme der Leistung gerade durch diesen Schuldner nach umfassender Interessenabwägung nicht mehr zuzumuten\n  2. Keine Fristsetzung erforderlich (ggf. aber vorherige Abmahnung zur Begründung der Unzumutbarkeit)\n\nIV. Vertretenmüssen (§ 280 I 2, §§ 276, 278 BGB)\n  1. Vermutung des Vertretenmüssens hinsichtlich der Schutzpflichtverletzung\n\nV. Kausaler Schaden statt der Leistung (§§ 249 ff. BGB)\n  1. Positives Interesse (z. B. Mehrkosten einer Ersatzvornahme durch einen anderen Unternehmer)\n  2. Erlöschen des Primärleistungsanspruchs analog § 281 IV BGB mit dem Schadensersatzverlangen",
      "source": "§§ 280 Abs. 1, 3, 282, 241 Abs. 2 BGB; Looschelders, Schuldrecht AT, § 27; Grüneberg, BGB, § 282"
    },
    {
      "id": "sr_at_sc_07",
      "title": "Schuldnerschutz bei der Abtretung (§§ 404, 406–410 BGB)",
      "body": "I. Erhaltung von Einwendungen (§ 404 BGB)\n  1. Erfasst alle rechtshindernden, rechtsvernichtenden Einwendungen und Einreden\n  2. Begründet im Zeitpunkt der Abtretung: Ausreichend, wenn dem Rechtsgrund nach im Schuldverhältnis angelegt (z. B. Mangel bereits vor Entdeckung)\n  3. Abgrenzung zu § 406 BGB: Bei Aufrechnung vor Abtretung ist die Forderung schon vor Abtretung erloschen\n\nII. Aufrechnung nach Abtretung (§ 406 BGB)\n  1. Überwindet ausschließlich die fehlende Gegenseitigkeit; alle übrigen Voraussetzungen der §§ 387 ff. BGB müssen vorliegen\n  2. Aufrechnungslage bestand schon vor Abtretung: Aufrechnung uneingeschränkt zulässig\n  3. Aufrechnungslage entsteht erst nach Abtretung: Zulässig, es sei denn\n    a) Schuldner hatte bei Erwerb der Gegenforderung positive Kenntnis von der Abtretung (§ 406 Alt. 1 BGB; Ausnahme bei Gegenforderung aus bereits bestehendem eigenem Vertragsverhältnis) oder\n    b) Gegenforderung wurde erst nach Kenntnis und später als die abgetretene Forderung fällig (§ 406 Alt. 2 BGB)\n\nIII. Leistung und Rechtsgeschäfte gegenüber dem Zedenten (§ 407 BGB)\n  1. Leistung an den Zedenten oder Rechtsgeschäft über die Forderung (z. B. Erlass, Stundung, Aufrechnung nach Abtretung, Vergleich, Aufhebungsvertrag) nach Abtretung\n  2. Keine positive Kenntnis des Schuldners bei Vornahme der Leistungshandlung / des Rechtsgeschäfts (§ 407 I BGB – fahrlässige Unkenntnis schadet nicht; Beweislast beim Zessionar)\n  3. Wahlrecht des Schuldners: Berufen auf § 407 I BGB (Befreiung; Zessionar hat § 816 II BGB gegen Zedent) oder Verzicht (Zessionar behält Forderung; Schuldner hat § 812 I 1 Alt. 1 BGB gegen Zedent)\n  4. Rechtsstreit nach Abtretung: Rechtskrafterstreckung eines Urteils bei Unkenntnis bei Rechtshängigkeit (§ 407 II BGB)\n\nIV. Mehrfachabtretung (§ 408 BGB) & Abtretungsanzeige (§ 409 BGB)\n  1. Doppelabtretung (§ 408 I BGB): Schutz des § 407 BGB (und § 406 analog) zugunsten des Schuldners bei Leistung/Rechtsgeschäft ggü. dem nichtberechtigten Zweitzessionar (erweitert auf Pfändung/Legalzession in § 408 II BGB)\n  2. Abtretungsanzeige (§ 409 BGB): Zedent zeigt Abtretung an oder stellt Urkunde aus → Schuldner darf befreiend an Scheinzessionar leisten (nach h.M. selbst bei Kenntnis der Unwirksamkeit; Grenze: § 242 BGB / Verbotsgesetz / Abtretungsverbot)",
      "source": "§§ 404, 406–410 BGB; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), C. VIII. (S. 63–72)"
    },
    {
      "id": "sr_at_sc_33",
      "title": "Störung der Geschäftsgrundlage (§ 313 BGB)",
      "body": "I. Anwendbarkeit (Subsidiarität!)\n  1. Keine vorrangige Sonderregelung: Vertragliche Risikoverteilung (Auslegung §§ 133, 157 BGB), Unmöglichkeit (§ 275 BGB), Mängelgewährleistung (§§ 434 ff.), Anfechtung (§§ 119 ff.) oder Kündigung (§ 314 BGB) gehen vor\n\nII. Tatsächliches (reales) Element\n  1. Schwerwiegende Veränderung von Umständen nach Vertragsschluss, die Grundlage des Vertrags geworden sind (§ 313 I BGB – große/kleine Geschäftsgrundlage) oder\n  2. Wesentliche gemeinsame Fehlvorstellungen über bestehende Umstände bei Vertragsschluss (§ 313 II BGB – beiderseitiger Motivirrtum)\n\nIII. Hypothetisches Element\n  1. Parteien hätten den Vertrag bei Kenntnis der Veränderung/Fehlvorstellung nicht oder nicht mit diesem Inhalt geschlossen\n\nIV. Normatives Element\n  1. Festhalten am unveränderten Vertrag ist einem Teil unter Berücksichtigung aller Umstände, insb. der vertraglichen oder gesetzlichen Risikoverteilung, unzumutbar\n\nV. Rechtsfolgen\n  1. Primär: Anspruch auf Vertragsanpassung (§ 313 I BGB – z. B. Preisanpassung)\n  2. Sekundär: Rücktritt (§ 313 III 1 BGB) bzw. bei Dauerschuldverhältnissen Kündigung (§ 313 III 2 BGB), wenn Anpassung nicht möglich oder unzumutbar ist",
      "source": "§ 313 BGB; Looschelders, Schuldrecht AT, § 37; Grüneberg, BGB, § 313"
    },
    {
      "id": "sr_at_sc_34",
      "title": "Verantwortlichkeit des Schuldners für Dritte (§ 278 BGB)",
      "body": "I. Bestehendes Schuldverhältnis (Sonderverbindung)\n  1. Vertragliches, vorvertragliches (§ 311 II BGB) oder bestehendes gesetzliches Schuldverhältnis (nicht bei bloßem deliktischem Erstkontakt → dort nur § 831 BGB!)\n\nII. Gesetzlicher Vertreter oder Erfüllungsgehilfe\n  1. Gesetzlicher Vertreter (§ 278 S. 1 Alt. 1 BGB – z. B. Eltern §§ 1626, 1629 BGB, Betreuer)\n  2. Erfüllungsgehilfe (§ 278 S. 1 Alt. 2 BGB): Wer mit dem Willen des Schuldners bei der Erfüllung einer diesem obliegenden Verbindlichkeit als dessen Hilfsperson tätig wird (Weisungsgebundenheit nicht erforderlich – auch selbstständige Subunternehmer!)\n\nIII. Handeln „in Erfüllung“ der Verbindlichkeit\n  1. Innerer sachlicher Zusammenhang zwischen dem Aufgabenbereich des Gehilfen und der schädigenden Handlung (nicht bloß „bei Gelegenheit“, z. B. Diebstahl durch Handwerker nur bei Bezug zum Auftrag str.)\n\nIV. Verschulden des Gehilfen\n  1. Vorsatz oder Fahrlässigkeit (§ 276 BGB) bezogen auf den Sorgfaltsmaßstab, der den Schuldner selbst trifft\n\nV. Rechtsfolge\n  1. Zurechnung des fremden Verschuldens wie eigenes Verschulden des Schuldners (keine Exkulpationsmöglichkeit!)\n  2. Kein Haftungsausschluss: Haftung für Vorsatz des Gehilfen kann im Voraus abbedungen werden (§ 278 S. 2 BGB – Ausnahme zu § 276 III BGB; in AGB aber Grenzen der §§ 309 Nr. 7, 307 BGB)",
      "source": "§ 278 BGB; Looschelders, Schuldrecht AT, § 23; Grüneberg, BGB, § 278"
    },
    {
      "id": "sr_at_sc_12",
      "title": "Vertrag mit Schutzwirkung zugunsten Dritter (VSD)",
      "body": "I. Wirksames Schuldverhältnis zwischen Schuldner und Gläubiger\n  1. Vertragliches oder vorvertragliches (§ 311 II BGB) Schuldverhältnis\n  2. Rechtsgrundlage: Gewohnheitsrechtlich anerkannt (h.M.: ergänzende Vertragsauslegung §§ 133, 157 BGB / § 328 analog; a.A.: § 242 BGB oder § 311 III 1 BGB – relevant bei Mitverschulden und Haftungsprivilegien)\n\nII. Einbeziehungsvoraussetzungen (strenge Prüfung!)\n  1. Bestimmungsgemäße Leistungsnähe des Dritten: Dritter kommt bestimmungsgemäß mit der Leistung in Berührung und ist den Gefahren ebenso ausgesetzt wie der Gläubiger (nicht bei bloß zufälligem Kontakt, z. B. Krankenhausbesucher)\n  2. Berechtigtes Einbeziehungsinteresse des Gläubigers (Gläubigernähe)\n    a) Klassisch: „Wohl-und-Wehe“-Formel / personenrechtlicher Einschlag (Familie, Arbeits-, Mietverhältnis)\n    b) Neuere Rspr.: Ausdehnung auf besonderes Einbeziehungsinteresse nach Vertragszweck (auch bei gegenläufigen Interessen, z. B. Sachverständigengutachten; im bargeldlosen Zahlungsverkehr vom BGH aufgegeben)\n  3. Erkennbarkeit für den Schuldner: Leistungsnähe und objektiv abgrenzbarer Personenkreis bei Vertragsschluss erkennbar (Kalkulierbarkeit des Haftungsrisikos; fehlt z. B. bei öffentlichem Unternehmensrating)\n  4. Schutzbedürftigkeit des Dritten: Keine eigenen gleichwertigen vertraglichen oder vorvertraglichen Ansprüche gegen Schädiger oder Dritte (deliktische Ansprüche oder parallele VSD-Ansprüche schließen Schutzbedürftigkeit nicht aus; z. B. verneint beim Untermieter wegen § 536a I BGB)\n\nIII. Pflichtverletzung, Vertretenmüssen und Schaden\n  1. Verletzung einer Schutzpflicht (§ 241 II BGB) oder vertraglichen Hauptpflicht (z. B. fehlerhaftes Gutachten)\n  2. Vertretenmüssen (§ 280 I 2 BGB – Beweislastumkehr; Zurechnung von Erfüllungsgehilfen ohne Exkulpation, § 278 BGB)\n  3. Schaden des Dritten (auch reine Vermögensschäden ersatzfähig!)\n\nIV. Rechtsfolge & Einwendungen\n  1. Eigener vertraglicher Schadensersatzanspruch des Dritten aus §§ 280 I, (241 II) BGB i.V.m. VSD (kein Primärleistungsanspruch!)\n  2. Einwendungen & Mitverschulden des Gläubigers (§ 334 BGB analog, § 254 BGB): Nach h.M. anwendbar, sofern nicht stillschweigend abbedungen (z. B. arglistig veranlasstes Gutachten)",
      "source": "§§ 280 Abs. 1, 241 Abs. 2, 328 BGB analog; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), F. II. (S. 110–119)"
    },
    {
      "id": "sr_at_sc_35",
      "title": "Voraussetzungen einer Sicherungszession (§ 398 BGB)",
      "body": "I. Wirksame Sicherungsabrede (Kausalgeschäft, § 311 I BGB)\n  1. Schuldrechtliche Vereinbarung zwischen Sicherungsgeber (Zedent) und Sicherungsnehmer (Zessionar) über den Sicherungszweck, Verwertungsvoraussetzungen und Rückübertragungspflicht bei Wegfall des Sicherungszwecks\n  2. Trennungs- und Abstraktionsprinzip: Wirksamkeit der Abtretung ist grundsätzlich unabhängig von der Sicherungsabrede\n\nII. Wirksame Abtretung der Forderung (§ 398 BGB – Verfügungsgeschäft)\n  1. Einigung über den Forderungsübergang (auch als Vorausabtretung / Globalzession künftiger Forderungen möglich)\n  2. Hinreichende Bestimmtheit bzw. Bestimmbarkeit der abgetretenen Forderungen spätestens bei Entstehung\n  3. Berechtigung des Sicherungsgebers (Prioritätsgrundsatz bei Mehrfachabtretung)\n  4. Übertragbarkeit (keine Ausschlüsse nach §§ 399, 400 BGB; beachte § 354a HGB)\n\nIII. Keine Nichtigkeit der Sicherungsabtretung (§ 138 I BGB, § 307 BGB)\n  1. Keine anfängliche Übersicherung (auffälliges Missverhältnis zwischen realisierbarem Sicherungswert und gesicherter Forderung bereits bei Vertragsschluss)\n  2. Keine Knebelung des Sicherungsgebers\n  3. Keine Verleitung zum Vertragsbruch: Kollision einer Bank-Globalzession mit dem verlängerten Eigentumsvorbehalt eines Warenlieferanten (dingliche Teilverzichtsklausel erforderlich; schuldrechtliche genügt nicht)\n  4. Bei nachträglicher Übersicherung: Ermessensunabhängiger Freigabeanspruch aus der Sicherungsabrede (ab Deckungsgrenze von 110 % realisierbarem Wert / 150 % Schätzwert)\n\nIV. Rechtsfolgen (Sicherungstreuhand)\n  1. Außenverhältnis: Sicherungsnehmer wird voller Rechtsinhaber der Forderung (oft stille Zession mit Einziehungsermächtigung des Sicherungsgebers)\n  2. Innenverhältnis: Treuhänderische Bindung an die Sicherungsabrede; bei Wegfall des Sicherungszwecks Anspruch auf Rückabtretung",
      "source": "§§ 398, 138 Abs. 1, 307 BGB; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), C. VII. 1.–2. (S. 60–61); BGHZ 137, 212"
    },
    {
      "id": "sr_at_sc_36",
      "title": "Zurückbehaltungsrecht (§ 273 Abs. 1 BGB)",
      "body": "I. Gegenseitigkeit der Ansprüche\n  1. Anspruch des Gläubigers gegen den Schuldner und Gegenanspruch des Schuldners gegen denselben Gläubiger\n\nII. Fälliger und durchsetzbarer Gegenanspruch des Schuldners\n  1. Wirksamer, fälliger und einredefreier Gegenanspruch (Ausnahme bei Verjährung: § 215 BGB)\n  2. Ungleichartigkeit nicht zwingend, bei Gleichartigkeit aber regelmäßig Umdeutung in Aufrechnung (§ 387 BGB)\n\nIII. Konnexität („aus demselben rechtlichen Verhältnis“)\n  1. Natürlicher und wirtschaftlicher Zusammenhang zwischen Anspruch und Gegenanspruch, sodass eine getrennte Durchsetzung gegen Treu und Glauben verstieße (weiter als das Synallagma des § 320 BGB!)\n  2. Bei Herausgabeanspruch gegen Verwendungs-/Schadensersatzanspruch: Spezialregelung des § 273 II BGB\n\nIV. Kein Ausschluss des Zurückbehaltungsrechts\n  1. Kein vertraglicher Ausschluss (in AGB Grenze des § 309 Nr. 2 lit. b BGB)\n  2. Kein gesetzlicher Ausschluss (z. B. § 175 BGB, § 393 BGB analog bei vorsätzlicher unerlaubter Handlung)\n  3. Kein Ausschluss aus Natur des Schuldverhältnisses oder Treu und Glauben (§ 242 BGB)\n\nV. Geltendmachung der Einrede & Rechtsfolgen\n  1. Dilatorische Einrede (muss erhoben werden – erst dann Ausschluss des Schuldnerverzugs!)\n  2. Verurteilung zur Leistung Zug um Zug (§ 274 I BGB)\n  3. Abwendungsbefugnis des Gläubigers durch Sicherheitsleistung (§ 273 III BGB – Unterschied zu § 320 BGB!)",
      "source": "§§ 273, 274 BGB; Looschelders, Schuldrecht AT, § 15; Grüneberg, BGB, § 273"
    }
  ],
  "definitionen": [
    {
      "id": "sr_at_def_001",
      "title": "Abschlussfreiheit (vor § 311 BGB)",
      "body": "Teil der Vertragsfreiheit (Art. 2 Abs. 1 GG): Die Freiheit jeder Person, selbst zu entscheiden, ob und mit wem sie einen Vertrag abschließt.",
      "source": "vor § 311 BGB, Art. 2 Abs. 1 GG; Looschelders, Schuldrecht AT, § 3; Grüneberg, BGB, Einf. v. § 145"
    },
    {
      "id": "sr_at_def_002",
      "title": "Angebot, tatsächliches (§ 294 BGB)",
      "body": "Die Leistung muss dem Gläubiger so, wie sie zu bewirken ist – also zur rechten Zeit, am rechten Ort und in der geschuldeten Art und Weise – tatsächlich angeboten werden, sodass der Gläubiger nur noch zuzugreifen braucht.",
      "source": "§ 294 BGB; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), B. III. 2. a) (S. 26); Grüneberg, BGB, § 294"
    },
    {
      "id": "sr_at_def_003",
      "title": "Angebot, wörtliches (§ 295 BGB)",
      "body": "Die ausdrückliche oder konkludente Erklärung des leistungsbereiten Schuldners gegenüber dem Gläubiger, zur Leistung bereit zu sein. Es genügt ausnahmsweise, wenn der Gläubiger die Annahme zuvor verweigert hat oder eine Mitwirkungshandlung des Gläubigers (insb. Abholung bei Holschuld) erforderlich ist.",
      "source": "§ 295 BGB; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), B. III. 2. a) (S. 26); Grüneberg, BGB, § 295"
    },
    {
      "id": "sr_at_def_004",
      "title": "Äquivalenzinteresse",
      "body": "Das Interesse des Gläubigers an der ordnungsgemäßen, mangelfreien Erbringung der geschuldeten Hauptleistung (Leistungsinteresse). Es wird durch Erfüllungsansprüche sowie Schadensersatz statt der Leistung geschützt.",
      "source": "vor § 280 BGB; Looschelders, Schuldrecht AT, § 24; Grüneberg, BGB, § 280"
    },
    {
      "id": "sr_at_def_005",
      "title": "Aufwendungen (§ 284 BGB)",
      "body": "Freiwillige Vermögensopfer, die der Gläubiger im Vertrauen auf den Erhalt der Leistung erbringt (im Unterschied zum unfreiwilligen Schaden).",
      "source": "§ 284 BGB; Looschelders, Schuldrecht AT, § 30; Grüneberg, BGB, § 284"
    },
    {
      "id": "sr_at_def_006",
      "title": "Auswahlverschulden (§ 278 BGB)",
      "body": "Eigenes Verschulden des Schuldners bei der Auswahl einer Hilfsperson (relevant im Deliktsrecht bei § 831 BGB; im Rahmen des § 278 BGB kommt es hingegen nicht auf ein Auswahlverschulden an, da fremdes Verschulden des Erfüllungsgehilfen ohne Exkulpationsmöglichkeit zugerechnet wird).",
      "source": "§§ 278, 831 BGB; Looschelders, Schuldrecht AT, § 23; Grüneberg, BGB, § 278 & § 831"
    },
    {
      "id": "sr_at_def_007",
      "title": "Außergeschäftsraumvertrag (§ 312b Abs. 1 BGB)",
      "body": "Vertrag zwischen einem Unternehmer und einem Verbraucher, der bei gleichzeitiger körperlicher Anwesenheit beider Teile an einem Ort geschlossen wird, der kein Geschäftsraum des Unternehmers ist (oder auf einem entsprechenden Angebot des Verbrauchers beruht bzw. unmittelbar nach persönlicher Ansprache außerhalb von Geschäftsräumen oder auf einer Werbefahrt geschlossen wird).",
      "source": "§ 312b Abs. 1 BGB (Legaldefinition); Grüneberg, BGB, § 312b"
    },
    {
      "id": "sr_at_def_008",
      "title": "Dasselbe rechtliche Verhältnis (§ 273 Abs. 1 BGB)",
      "body": "Konnexität: Ein innerlich zusammengehöriges, einheitliches Lebensverhältnis zwischen Anspruch und Gegenanspruch, das es nach Treu und Glauben (§ 242 BGB) als treuwidrig erscheinen ließe, den einen Anspruch ohne Rücksicht auf den anderen durchzusetzen.",
      "source": "§ 273 Abs. 1 BGB; BGHZ 47, 157; Looschelders, Schuldrecht AT, § 15; Grüneberg, BGB, § 273"
    },
    {
      "id": "sr_at_def_009",
      "title": "Dauerschuldverhältnis (§ 314 Abs. 1 BGB)",
      "body": "Ein auf einen längeren Zeitraum angelegtes Schuldverhältnis, aus dem während seiner Laufzeit ständig neue oder fortlaufende Leistungs- und Schutzpflichten entstehen (z. B. Miet-, Dienst-, Arbeits- oder Darlehensvertrag). Beendigung grundsätzlich durch Kündigung (ex nunc), nicht durch Rücktritt.",
      "source": "§ 314 Abs. 1 BGB; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), A. III. 4. a) (S. 7); Grüneberg, BGB, § 314"
    },
    {
      "id": "sr_at_def_010",
      "title": "Deckungsverhältnis (§ 328 BGB)",
      "body": "Das vertragliche Rechtsverhältnis zwischen dem Versprechenden (Schuldner) und dem Versprechensempfänger, aus dem der Versprechende seine Leistungspflicht (die „Deckung“) gegenüber dem Dritten ableitet.",
      "source": "§ 328 BGB; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), F. I. 2. a) (S. 104); Grüneberg, BGB, Einf. v. § 328"
    },
    {
      "id": "sr_at_def_011",
      "title": "Digitale Dienstleistungen (§ 327 Abs. 2 BGB)",
      "body": "Dienstleistungen, die dem Verbraucher die Erstellung, Verarbeitung oder Speicherung von Daten in digitaler Form oder den Zugang zu solchen Daten ermöglichen, oder die gemeinsame Nutzung bzw. sonstige Interaktion mit digital hochgeladenen oder erstellten Daten ermöglichen (§ 327 Abs. 2 S. 2 BGB; z. B. Cloud-Speicher, Streaming-Dienste, soziale Netzwerke).",
      "source": "§ 327 Abs. 2 S. 2 BGB (Legaldefinition); Grüneberg, BGB, § 327"
    },
    {
      "id": "sr_at_def_012",
      "title": "Digitale Inhalte (§ 327 Abs. 2 BGB)",
      "body": "Daten, die in digitaler Form erstellt und bereitgestellt werden (§ 327 Abs. 2 S. 1 BGB; z. B. Computerprogramme, Apps, E-Books, Musik- oder Videodateien).",
      "source": "§ 327 Abs. 2 S. 1 BGB (Legaldefinition); Grüneberg, BGB, § 327"
    },
    {
      "id": "sr_at_def_013",
      "title": "Digitale Produkte (§ 327 Abs. 1 BGB)",
      "body": "Oberbegriff des § 327 Abs. 1 S. 1 BGB für digitale Inhalte und digitale Dienstleistungen.",
      "source": "§ 327 Abs. 1 S. 1 BGB (Legaldefinition); Grüneberg, BGB, § 327"
    },
    {
      "id": "sr_at_def_014",
      "title": "Dritter, der eine Leistung bewirkt (§ 267 BGB)",
      "body": "Jemand, der weder Schuldner noch dessen Vertreter oder Erfüllungsgehilfe (§ 278 BGB) ist und auf eine fremde Schuld eine eigene Leistung mit nach dem objektiven Empfängerhorizont erkennbarem Fremdtilgungswillen erbringt.",
      "source": "§ 267 BGB; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), B. I. 2. c) (S. 14–16); Grüneberg, BGB, § 267"
    },
    {
      "id": "sr_at_def_015",
      "title": "Drittschadensliquidation",
      "body": "Richterrechtlich entwickeltes Institut, bei dem ein Anspruchsinhaber ohne eigenen Schaden ausnahmsweise den Schaden eines Dritten (der keinen eigenen Anspruch hat) aus seiner eigenen Anspruchsgrundlage geltend machen darf, wenn die Schadensverlagerung aus Sicht des Schädigers zufällig ist.",
      "source": "Gewohnheitsrecht / §§ 280, 823 BGB; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), F. III. (S. 119–122); Grüneberg, BGB, Vorb. v. § 249"
    },
    {
      "id": "sr_at_def_016",
      "title": "Einziehungsermächtigung (§§ 362, 185 BGB)",
      "body": "Die (analog § 185 Abs. 1 BGB zulässige) Ermächtigung eines Dritten durch den Gläubiger, eine fremde Forderung im eigenen Namen, aber für fremde Rechnung einzuziehen, ohne dass die Forderungsinhaberschaft auf den Dritten übergeht.",
      "source": "§§ 362 Abs. 2, 185 Abs. 1 BGB analog; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), C. VI. 2. (S. 58–59); Grüneberg, BGB, § 398"
    },
    {
      "id": "sr_at_def_017",
      "title": "Entgangener Gewinn (§ 252 BGB)",
      "body": "Jeder Vermögensvorteil, der im Zeitpunkt des schädigenden Ereignisses noch nicht zum Vermögen des Geschädigten gehörte, ihm aber nach dem gewöhnlichen Lauf der Dinge oder nach den besonderen Umständen mit Wahrscheinlichkeit zugeflossen wäre (§ 252 S. 2 BGB).",
      "source": "§ 252 S. 2 BGB (Legaldefinition); Looschelders, Schuldrecht AT, § 45; Grüneberg, BGB, § 252"
    },
    {
      "id": "sr_at_def_018",
      "title": "Erfolgsort",
      "body": "Der Ort, an dem der geschuldete Leistungserfolg eintritt (im Unterschied zum Leistungsort, an dem der Schuldner die Leistungshandlung vorzunehmen hat; bei der Schickschuld fallen Leistungs- und Erfolgsort auseinander).",
      "source": "§ 269 BGB; Looschelders, Schuldrecht AT, § 12; Grüneberg, BGB, § 269"
    },
    {
      "id": "sr_at_def_019",
      "title": "Erfüllbarkeit (§ 271 BGB)",
      "body": "Der Zeitpunkt, ab dem der Schuldner die geschuldete Leistung bewirken darf und der Gläubiger sie annehmen muss (im Zweifel sofort, § 271 Abs. 1, Abs. 2 BGB).",
      "source": "§ 271 Abs. 1, 2 BGB; Looschelders, Schuldrecht AT, § 12; Grüneberg, BGB, § 271"
    },
    {
      "id": "sr_at_def_020",
      "title": "Erfüllung (§ 362 Abs. 1 BGB)",
      "body": "Das Bewirken der geschuldeten Leistung an den Gläubiger (Eintritt des geschuldeten Leistungserfolgs) mit der Rechtsfolge des Erlöschens des Schuldverhältnisses im engeren Sinne.",
      "source": "§ 362 Abs. 1 BGB; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), B. I. 2. a) (S. 10–11); Grüneberg, BGB, § 362"
    },
    {
      "id": "sr_at_def_021",
      "title": "Erfüllungsgehilfe (§ 278 BGB)",
      "body": "Wer nach den tatsächlichen Gegebenheiten des Falles mit dem Willen des Schuldners bei der Erfüllung einer diesem obliegenden Verbindlichkeit als dessen Hilfsperson tätig wird (Weisungsgebundenheit ist nicht erforderlich).",
      "source": "§ 278 S. 1 Alt. 2 BGB; BGHZ 13, 111; Looschelders, Schuldrecht AT, § 23; Grüneberg, BGB, § 278"
    },
    {
      "id": "sr_at_def_022",
      "title": "Erfüllungsinteresse (vor § 249 BGB)",
      "body": "Synonym für das positive Interesse: Der Gläubiger ist wirtschaftlich so zu stellen, wie er stünde, wenn der Schuldner den Vertrag ordnungsgemäß erfüllt hätte.",
      "source": "vor § 249 BGB; Looschelders, Schuldrecht AT, § 45; Grüneberg, BGB, Vorb. v. § 249"
    },
    {
      "id": "sr_at_def_023",
      "title": "Ersetzungsbefugnis (vor § 362 BGB)",
      "body": "Die vertraglich vereinbarte oder gesetzlich vorgesehene (z. B. §§ 251 Abs. 2, 2170 BGB) einseitige Befugnis des Schuldners (facultas alternativa), eine allein geschuldete Leistung durch Erbringung einer anderen Leistung an Erfüllungs statt zu ersetzen (z. B. Inzahlungnahme eines Altwagens).",
      "source": "vor § 362, § 364 Abs. 1 BGB; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), B. II. 1. (S. 22); Grüneberg, BGB, § 262"
    },
    {
      "id": "sr_at_def_024",
      "title": "Fahrlässigkeit, einfache (§ 276 Abs. 2 BGB)",
      "body": "Außerachtlassung der im Verkehr erforderlichen Sorgfalt (§ 276 Abs. 2 BGB) bei objektiver Vorhersehbarkeit und Vermeidbarkeit des pflichtwidrigen Erfolgs.",
      "source": "§ 276 Abs. 2 BGB (Legaldefinition); Looschelders, Schuldrecht AT, § 23; Grüneberg, BGB, § 276"
    },
    {
      "id": "sr_at_def_025",
      "title": "Fahrlässigkeit, grobe (§ 277 BGB)",
      "body": "Eine besonders schwere, auch subjektiv unentschuldbare Verletzung der im Verkehr erforderlichen Sorgfalt, bei der schon einfachste, ganz naheliegende Überlegungen nicht angestellt werden und das unbeachtet bleibt, was im gegebenen Fall jedem einleuchten musste.",
      "source": "§ 277 BGB; BGHZ 10, 14; Looschelders, Schuldrecht AT, § 23; Grüneberg, BGB, § 277"
    },
    {
      "id": "sr_at_def_026",
      "title": "Fälligkeit (§ 271 BGB)",
      "body": "Der Zeitpunkt, ab dem der Gläubiger die geschuldete Leistung vom Schuldner verlangen (und gerichtlich durchsetzen) darf (im Zweifel sofort, § 271 Abs. 1 BGB).",
      "source": "§ 271 Abs. 1 BGB; Looschelders, Schuldrecht AT, § 12; Grüneberg, BGB, § 271"
    },
    {
      "id": "sr_at_def_027",
      "title": "Fehlen der Geschäftsgrundlage (§ 313 Abs. 2 BGB)",
      "body": "Fall der Störung der Geschäftsgrundlage, bei dem wesentliche gemeinsame Vorstellungen beider Parteien über Umstände, die zur Grundlage des Vertrags geworden sind, bereits bei Vertragsschluss objektiv falsch waren (beiderseitiger Motivirrtum).",
      "source": "§ 313 Abs. 2 BGB; Looschelders, Schuldrecht AT, § 37; Grüneberg, BGB, § 313"
    },
    {
      "id": "sr_at_def_028",
      "title": "Fernabsatzvertrag (§ 312c Abs. 1 BGB)",
      "body": "Vertrag zwischen einem Unternehmer und einem Verbraucher, bei dem für die Vertragsverhandlungen und den Vertragsschluss ausschließlich Fernkommunikationsmittel (z. B. Internet, Telefon, E-Mail, Brief) verwendet werden und der Vertrag im Rahmen eines für den Fernabsatz organisierten Vertriebs- oder Dienstleistungssystems geschlossen wird.",
      "source": "§ 312c Abs. 1 BGB (Legaldefinition); Grüneberg, BGB, § 312c"
    },
    {
      "id": "sr_at_def_029",
      "title": "Fixgeschäft, absolutes (§ 275 Abs. 1 BGB)",
      "body": "Rechtsgeschäft, bei dem die Einhaltung der vereinbarten Leistungszeit für den Gläubiger so wesentlich ist, dass eine verspätete Leistung ihren Sinn völlig verliert und nicht mehr als Erfüllung angesehen werden kann (die Leistungszeit ist Identitätsmerkmal → bei Fristablauf tritt Unmöglichkeit nach § 275 Abs. 1 BGB ein).",
      "source": "§ 275 Abs. 1 BGB; Looschelders, Schuldrecht AT, § 21; Grüneberg, BGB, § 275"
    },
    {
      "id": "sr_at_def_030",
      "title": "Fixgeschäft, relatives (§ 323 Abs. 2 Nr. 2 BGB)",
      "body": "Rechtsgeschäft, bei dem die Leistung zwar nach Ablauf des vereinbarten Termins noch nachholbar ist, der Vertrag aber nach dem Parteiwillen mit der Einhaltung der Leistungszeit „stehen und fallen“ soll (Fristsetzung für Rücktritt nach § 323 Abs. 2 Nr. 2 BGB bzw. Schadensersatz entbehrlich).",
      "source": "§ 323 Abs. 2 Nr. 2 BGB; Looschelders, Schuldrecht AT, § 33; Grüneberg, BGB, § 323"
    },
    {
      "id": "sr_at_def_031",
      "title": "Forderung (§ 387 BGB)",
      "body": "Das schuldrechtliche Recht des Gläubigers, aufgrund eines Schuldverhältnisses vom Schuldner eine bestimmte Leistung (Tun oder Unterlassen) zu verlangen (§ 241 Abs. 1, § 194 Abs. 1 BGB).",
      "source": "§§ 387, 241 Abs. 1, 194 Abs. 1 BGB; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), A. III. 3. & B. IV. (S. 6, 31)"
    },
    {
      "id": "sr_at_def_032",
      "title": "Formfreiheit (vor § 241 BGB)",
      "body": "Grundsatz des deutschen Zivilrechts, wonach Rechtsgeschäfte und Verträge grundsätzlich formlos – also auch mündlich oder konkludent – wirksam abgeschlossen werden können, sofern kein gesetzlicher oder vereinbarter Formzwang besteht.",
      "source": "vor § 241, § 125 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 4 (S. 42); Grüneberg, BGB, § 125"
    },
    {
      "id": "sr_at_def_033",
      "title": "Formzwang (vor § 241 BGB)",
      "body": "Ausnahme vom Grundsatz der Formfreiheit: Gesetzliche (z. B. §§ 311b, 518, 766 BGB) oder rechtsgeschäftliche Anordnung einer bestimmten Form (Schriftform, Textform, notarielle Beurkundung etc.) zu Beweis-, Warn- oder Beratungszwecken; ein Verstoß führt grundsätzlich zur Nichtigkeit (§ 125 BGB).",
      "source": "vor § 241, §§ 125–129 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 4 (S. 42–43); Grüneberg, BGB, § 125"
    },
    {
      "id": "sr_at_def_034",
      "title": "Fristsetzung (§§ 281 Abs. 1, 323 Abs. 1 BGB)",
      "body": "Die eindeutige und bestimmte Aufforderung des Gläubigers an den Schuldner, die fällige Leistung innerhalb eines bestimmten oder bestimmbaren Zeitraums zu erbringen (bzw. nachzuerfüllen). Eine zu kurz bemessene Frist setzt nach h.M. eine objektiv angemessene Frist in Gang.",
      "source": "§§ 281 Abs. 1, 323 Abs. 1 BGB; BGH NJW 2009, 3153; Looschelders, Schuldrecht AT, § 27; Grüneberg, BGB, § 281"
    },
    {
      "id": "sr_at_def_035",
      "title": "Garantie (§ 276 Abs. 1 BGB)",
      "body": "Die ausdrückliche oder konkludente Erklärung des Schuldners, für das Vorhandensein einer bestimmten Eigenschaft oder den Eintritt eines bestimmten Erfolgs verschuldensunabhängig einstehen zu wollen.",
      "source": "§ 276 Abs. 1 S. 1 BGB; Looschelders, Schuldrecht AT, § 23; Grüneberg, BGB, § 276"
    },
    {
      "id": "sr_at_def_036",
      "title": "Gattung (§ 243 Abs. 1 BGB)",
      "body": "Eine durch gemeinsame objektive Merkmale (Art, Sorte, Qualität, Maß, Zahl oder Gewicht) bestimmte Mehrheit von Sachen.",
      "source": "§ 243 Abs. 1 BGB; Looschelders, Schuldrecht AT, § 13; Grüneberg, BGB, § 243"
    },
    {
      "id": "sr_at_def_037",
      "title": "Gattungsschuld (§ 243 Abs. 1 BGB)",
      "body": "Ein Schuldverhältnis, bei dem der geschuldete Leistungsgegenstand nicht individuell, sondern nur nach allgemeinen Gattungsmerkmalen bestimmt ist. Der Schuldner hat eine Sache von mittlerer Art und Güte zu leisten (§ 243 Abs. 1 BGB).",
      "source": "§ 243 Abs. 1 BGB; Looschelders, Schuldrecht AT, § 13; Grüneberg, BGB, § 243"
    },
    {
      "id": "sr_at_def_038",
      "title": "Gefälligkeit",
      "body": "Eine rein gesellschaftliche, unentgeltliche Zusage oder Handlung ohne jeden Rechtsbindungswillen, aus der weder primäre Leistungspflichten (§ 241 Abs. 1 BGB) noch vertragliche Schutzpflichten (§ 241 Abs. 2 BGB) entstehen (z. B. Einladung zum Abendessen).",
      "source": "vor § 241 BGB; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), A. III. 2. (S. 5); Grüneberg, BGB, Einl. v. § 241"
    },
    {
      "id": "sr_at_def_039",
      "title": "Gefälligkeitsverhältnis (vor § 241 BGB)",
      "body": "Ein unentgeltliches Verhältnis mit rechtsgeschäftsähnlichem Charakter ohne primäre Leistungspflicht (§ 241 Abs. 1 BGB), aus dem jedoch wegen der Bedeutung der Angelegenheit oder anvertrauter Werte vertragliche Rücksichtnahme- und Schutzpflichten (§ 241 Abs. 2 i.V.m. § 311 Abs. 2 Nr. 3 BGB) entstehen.",
      "source": "vor § 241, §§ 241 Abs. 2, 311 Abs. 2 Nr. 3 BGB; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), A. III. 2. (S. 5); Grüneberg, BGB, Einl. v. § 241"
    },
    {
      "id": "sr_at_def_040",
      "title": "Gefälligkeitsvertrag (vor § 241 BGB)",
      "body": "Ein echter unentgeltlicher Vertrag mit vollem Rechtsbindungswillen, der sowohl primäre Leistungspflichten (§ 241 Abs. 1 BGB) als auch Schutzpflichten (§ 241 Abs. 2 BGB) begründet (z. B. Auftrag § 662, Leihe § 598, Schenkung § 516, unentgeltliche Verwahrung § 690 BGB).",
      "source": "vor § 241, §§ 516, 598, 662, 690 BGB; Looschelders, Schuldrecht AT, § 5; Grüneberg, BGB, Einl. v. § 241"
    },
    {
      "id": "sr_at_def_041",
      "title": "Gegenseitiger Vertrag (§ 320 Abs. 1 BGB)",
      "body": "Ein zweiseitig verpflichtender Vertrag, bei dem die Hauptleistungspflichten beider Parteien im Gegenseitigkeitsverhältnis (Synallagma) stehen, d. h. jede Partei leistet gerade deshalb, um die Gegenleistung zu erhalten („do ut des“).",
      "source": "§§ 320 Abs. 1, 322 BGB; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), A. III. 1. (S. 4); Looschelders, Schuldrecht AT, § 15"
    },
    {
      "id": "sr_at_def_042",
      "title": "Geldschuld",
      "body": "Eine auf Verschaffung von Geld (Wertverschaffungsschuld) gerichtete Verbindlichkeit, die weder Stück- noch echte Gattungsschuld ist. Sie ist im Zweifel qualifizierte Schickschuld (§ 270 Abs. 1, Abs. 4 BGB); für sie gilt der Grundsatz „Geld hat man zu haben“ (keine Unmöglichkeit wegen Zahlungsunfähigkeit).",
      "source": "§§ 244, 245, 270 BGB; Looschelders, Schuldrecht AT, § 13; Grüneberg, BGB, § 245 & § 270"
    },
    {
      "id": "sr_at_def_043",
      "title": "Geschäftsgrundlage, objektive (§ 313 BGB)",
      "body": "Die Gesamtheit der Umstände und allgemeinen Verhältnisse (z. B. wirtschaftliche, politische oder rechtliche Rahmenbedingungen), deren Fortbestand objektiv erforderlich ist, damit der Vertrag nach dem Sinn und Zweck beider Parteien noch als sinnvolle Regelung bestehen kann.",
      "source": "§ 313 Abs. 1 BGB; Looschelders, Schuldrecht AT, § 37; Grüneberg, BGB, § 313"
    },
    {
      "id": "sr_at_def_044",
      "title": "Geschäftsgrundlage, subjektive (§ 313 BGB)",
      "body": "Die nicht zum Vertragsinhalt erhobenen, aber bei Vertragsschluss zutage getretenen gemeinsamen Vorstellungen beider Parteien (oder die dem anderen Teil erkennbaren und von ihm nicht beanstandeten Vorstellungen einer Partei) über das Vorhandensein oder den künftigen Eintritt bestimmter Umstände, auf denen der Geschäftswille aufbaut.",
      "source": "§ 313 Abs. 1, 2 BGB; BGHZ 128, 320; Looschelders, Schuldrecht AT, § 37; Grüneberg, BGB, § 313"
    },
    {
      "id": "sr_at_def_045",
      "title": "Geschäftsgrundlage, Wegfall der (§ 313 Abs. 1 BGB)",
      "body": "Nachträgliche, schwerwiegende Veränderung der Umstände, die zur Grundlage des Vertrags geworden sind, sodass die Parteien den Vertrag bei Kenntnis nicht oder anders geschlossen hätten und das Festhalten am unveränderten Vertrag unzumutbar ist.",
      "source": "§ 313 Abs. 1 BGB; Looschelders, Schuldrecht AT, § 37; Grüneberg, BGB, § 313"
    },
    {
      "id": "sr_at_def_046",
      "title": "Globalzession (§ 398 BGB)",
      "body": "Die Abtretung einer Vielzahl bestehender und/oder künftiger Forderungen (meist zur Kreditsicherung gegenüber einer Bank). Sie ist wirksam, sofern die erfassten Forderungen spätestens bei ihrer Entstehung hinreichend bestimmbar sind und kein Verstoß gegen § 138 BGB (z. B. anfängliche Übersicherung, Verleitung zum Vertragsbruch) vorliegt.",
      "source": "§ 398 BGB; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), C. VII. 2. (S. 60–61); Grüneberg, BGB, § 398"
    },
    {
      "id": "sr_at_def_047",
      "title": "Hauptleistungspflicht (vor § 241 BGB)",
      "body": "Diejenigen Leistungspflichten (§ 241 Abs. 1 BGB), die das jeweilige Schuldverhältnis wesentlich prägen und seinen Vertragstyp bestimmen (z. B. beim Kaufvertrag Übereignung/Übergabe der Kaufsache und Kaufpreiszahlung).",
      "source": "vor § 241, § 241 Abs. 1 BGB; Looschelders, Schuldrecht AT, § 1; Grüneberg, BGB, § 241"
    },
    {
      "id": "sr_at_def_048",
      "title": "Im Verkehr erforderliche Sorgfalt (§ 276 Abs. 2 BGB)",
      "body": "Ein objektiv-abstrakter Sorgfaltsmaßstab, der sich danach bestimmt, welches Maß an Umsicht und Sorgfalt nach dem Urteil besonnener und gewissenhafter Angehöriger des jeweiligen Verkehrskreises in der konkreten Situation erforderlich ist.",
      "source": "§ 276 Abs. 2 BGB; Looschelders, Schuldrecht AT, § 23; Grüneberg, BGB, § 276"
    },
    {
      "id": "sr_at_def_049",
      "title": "Inhaltsfreiheit (vor § 241 BGB)",
      "body": "Teil der Vertragsfreiheit (Gestaltungsfreiheit): Die Freiheit der Parteien, den Inhalt ihrer vertraglichen Rechte und Pflichten innerhalb der gesetzlichen Grenzen (z. B. §§ 134, 138, 307 ff. BGB) frei zu gestalten.",
      "source": "vor § 241, § 311 Abs. 1 BGB, Art. 2 Abs. 1 GG; Looschelders, Schuldrecht AT, § 3; Grüneberg, BGB, § 311"
    },
    {
      "id": "sr_at_def_050",
      "title": "Integritätsinteresse (§ 241 Abs. 2 BGB)",
      "body": "Das Interesse des Gläubigers daran, dass seine bereits bestehenden Rechte, Rechtsgüter und sonstigen Interessen im Rahmen des Schuldverhältnisses nicht durch den Schuldner beeinträchtigt oder geschädigt werden.",
      "source": "§ 241 Abs. 2 BGB; Looschelders, Schuldrecht AT, § 1 & § 24; Grüneberg, BGB, § 241"
    },
    {
      "id": "sr_at_def_051",
      "title": "Konfusion (vor § 241 BGB)",
      "body": "Das nachträgliche Zusammenfallen von Forderung und Schuld (Gläubiger- und Schuldnerstellung) in derselben Person (z. B. durch Erbfall, § 1922 BGB), das grundsätzlich zum Erlöschen der Forderung führt, sofern nicht Rechte Dritter (z. B. Pfandrecht, Nießbrauch) ihren Fortbestand erfordern.",
      "source": "vor § 241 BGB; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), B. VII. (S. 41); Grüneberg, BGB, Vorb. v. § 362"
    },
    {
      "id": "sr_at_def_052",
      "title": "Konkretisierung (§ 243 Abs. 2 BGB)",
      "body": "Die Beschränkung einer Gattungsschuld auf eine bestimmte, ausgewählte Sache, sobald der Schuldner das zur Leistung einer solchen Sache seinerseits Erforderliche getan hat (Holschuld: Aussonderung + Bereitstellung + Benachrichtigung; Schickschuld: Aussonderung + Übergabe an geeignete Transportperson; Bringschuld: tatsächliches Angebot am Gläubigerwohnsitz).",
      "source": "§ 243 Abs. 2 BGB; Looschelders, Schuldrecht AT, § 13; Grüneberg, BGB, § 243"
    },
    {
      "id": "sr_at_def_053",
      "title": "Kontrahierungszwang (vor § 311 BGB)",
      "body": "Die ausnahmsweise bestehende gesetzliche (z. B. § 22 PBefG, § 36 EnWG) oder mittelbar aus § 826 BGB (Monopolstellung bei lebenswichtigen Gütern) folgende Pflicht eines Anbieters, mit einem Interessenten einen Vertrag abzuschließen (Einschränkung der Abschlussfreiheit).",
      "source": "vor § 311, § 826 BGB; Looschelders, Schuldrecht AT, § 3; Grüneberg, BGB, Einf. v. § 145"
    },
    {
      "id": "sr_at_def_054",
      "title": "Leistung (§ 241 Abs. 1 BGB)",
      "body": "Das vom Schuldner aufgrund des Schuldverhältnisses geschuldete Verhalten, das in einem positiven Tun oder in einem Unterlassen (§ 241 Abs. 1 S. 2 BGB) bestehen kann.",
      "source": "§ 241 Abs. 1 BGB (Legaldefinition); Looschelders, Schuldrecht AT, § 1; Grüneberg, BGB, § 241"
    },
    {
      "id": "sr_at_def_055",
      "title": "Leistung an Erfüllung statt (§ 364 Abs. 1 BGB)",
      "body": "Erfüllungssurrogat: Der Schuldner bewirkt mit Einverständnis des Gläubigers eine andere als die ursprünglich geschuldete Leistung anstelle derselben mit der Folge, dass das Schuldverhältnis sofort erlischt (Verwertungs- und Mängelrisiko beim Gläubiger, § 365 BGB).",
      "source": "§ 364 Abs. 1 BGB; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), B. II. 1. (S. 21–22); Grüneberg, BGB, § 364"
    },
    {
      "id": "sr_at_def_056",
      "title": "Leistung erfüllungshalber (vor § 364 BGB)",
      "body": "Der Schuldner erbringt mit Einverständnis des Gläubigers eine andere Leistung neben der ursprünglichen Forderung, damit der Gläubiger sich vorrangig aus ihr befriedigt. Die ursprüngliche Schuld ist vorübergehend gestundet und erlischt erst mit tatsächlicher Befriedigung aus der Verwertung (Verwertungsrisiko beim Schuldner).",
      "source": "vor § 364, § 364 Abs. 2 BGB; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), B. II. 2. (S. 23–24); Grüneberg, BGB, § 364"
    },
    {
      "id": "sr_at_def_057",
      "title": "Leistung sicherungshalber (vor § 364 BGB)",
      "body": "Der Schuldner erbringt eine andere als die geschuldete Leistung mit der Vereinbarung, dass der Gläubiger auf den sicherungshalber hingegebenen Gegenstand (anders als bei der Leistung erfüllungshalber) erst dann zurückgreifen darf, wenn dem Schuldner die Erfüllung der ursprünglichen Verbindlichkeit endgültig nicht gelingt.",
      "source": "vor § 364 BGB; Grüneberg, BGB, § 364; Brox/Walker, Allgemeines Schuldrecht, § 14"
    },
    {
      "id": "sr_at_def_058",
      "title": "Leistungsgefahr (§§ 275, 326 Abs. 1 BGB)",
      "body": "Die Gefahr, im Falle des zufälligen Untergangs oder der Verschlechterung der Sache noch einmal leisten zu müssen (Sach-/Beschaffungsgefahr). Sie liegt bei der Stückschuld beim Gläubiger (§ 275 Abs. 1 BGB), bei der Gattungsschuld bis zur Konkretisierung (§ 243 Abs. 2 BGB) oder zum Annahmeverzug (§ 300 Abs. 2 BGB) beim Schuldner.",
      "source": "§§ 275, 243 Abs. 2, 300 Abs. 2, 326 Abs. 1 BGB; Looschelders, Schuldrecht AT, § 13 & § 35; Grüneberg, BGB, § 243"
    },
    {
      "id": "sr_at_def_059",
      "title": "Leistungsort (§ 269 BGB)",
      "body": "Erfüllungsort: Der Ort, an dem der Schuldner die geschuldete Leistungshandlung vorzunehmen hat (im Zweifel der Wohnsitz bzw. die gewerbliche Niederlassung des Schuldners zur Zeit der Entstehung des Schuldverhältnisses, § 269 Abs. 1, Abs. 2 BGB).",
      "source": "§ 269 BGB; Looschelders, Schuldrecht AT, § 12; Grüneberg, BGB, § 269"
    },
    {
      "id": "sr_at_def_060",
      "title": "Leistungspflicht (vor § 241 BGB)",
      "body": "Die aus § 241 Abs. 1 BGB folgende, selbstständig einklagbare Pflicht des Schuldners zur Vornahme eines bestimmten Tuns oder Unterlassens (umfasst Haupt- und Nebenleistungspflichten).",
      "source": "vor § 241, § 241 Abs. 1 BGB; Looschelders, Schuldrecht AT, § 1; Grüneberg, BGB, § 241"
    },
    {
      "id": "sr_at_def_061",
      "title": "Mahnung (§ 286 BGB)",
      "body": "Die an den Schuldner gerichtete, eindeutige und bestimmte Leistungsaufforderung des Gläubigers nach Eintritt der Fälligkeit, aus der klar hervorgeht, dass die Leistung nunmehr verlangt wird (geschäftsähnliche Handlung).",
      "source": "§ 286 Abs. 1 S. 1 BGB; BGHZ 174, 77; Looschelders, Schuldrecht AT, § 26; Grüneberg, BGB, § 286"
    },
    {
      "id": "sr_at_def_062",
      "title": "Mangel (§ 327e BGB)",
      "body": "Produktmangel bei digitalen Produkten: Liegt vor, wenn das digitale Produkt im maßgeblichen Zeitpunkt (Bereitstellung bzw. Bereitstellungszeitraum) nicht den subjektiven Anforderungen (§ 327e Abs. 2), den objektiven Anforderungen (§ 327e Abs. 3, inkl. Aktualisierungspflicht § 327f) oder den Integrationsanforderungen (§ 327e Abs. 4 BGB) entspricht.",
      "source": "§§ 327e, 327f BGB (Legaldefinition); Grüneberg, BGB, § 327e"
    },
    {
      "id": "sr_at_def_063",
      "title": "Mangelfolgeschaden (vor § 280 Abs. 1 BGB)",
      "body": "Ein Schaden, der infolge der Mangelhaftigkeit der Leistung an anderen, sonstigen Rechtsgütern oder am übrigen Vermögen des Gläubigers entsteht (Integritätsinteresse; ersatzfähig als Schadensersatz neben der Leistung nach § 280 Abs. 1 BGB ohne Fristsetzung).",
      "source": "vor § 280 Abs. 1 BGB; Looschelders, Schuldrecht AT, § 24; Grüneberg, BGB, § 280"
    },
    {
      "id": "sr_at_def_064",
      "title": "Naturalrestitution (§ 249 Abs. 1 BGB)",
      "body": "Grundsatz des Schadensersatzrechts, wonach der Ersatzpflichtige den Zustand herzustellen hat, der bestehen würde, wenn der zum Ersatz verpflichtende Umstand nicht eingetreten wäre (Wiederherstellung in Natur, ggf. Geldersatz nach § 249 Abs. 2 BGB).",
      "source": "§ 249 Abs. 1 BGB (Legaldefinition); Looschelders, Schuldrecht AT, § 47; Grüneberg, BGB, § 249"
    },
    {
      "id": "sr_at_def_065",
      "title": "Nebenleistungspflicht (vor § 241 BGB)",
      "body": "Eine selbstständig einklagbare Leistungspflicht (§ 241 Abs. 1 BGB), die nicht das Wesen des Vertragstyps prägt, sondern der Vorbereitung, Durchführung oder Sicherung der Hauptleistung dient (z. B. Verpackungs-, Auskunfts- oder Übergabepflicht von Papieren).",
      "source": "vor § 241, § 241 Abs. 1 BGB; Looschelders, Schuldrecht AT, § 1; Grüneberg, BGB, § 241"
    },
    {
      "id": "sr_at_def_066",
      "title": "Nichtvermögensschaden (§ 253 Abs. 1 BGB)",
      "body": "Immaterieller Schaden: Jede Einbuße an nicht in Geld messbaren Rechtsgütern oder Interessen (z. B. Schmerzen, entgangene Lebensfreude). Geldentschädigung kann nur in den gesetzlich bestimmten Fällen verlangt werden (§ 253 Abs. 1, Abs. 2 BGB).",
      "source": "§ 253 Abs. 1, 2 BGB; Looschelders, Schuldrecht AT, § 48; Grüneberg, BGB, § 253"
    },
    {
      "id": "sr_at_def_067",
      "title": "Obliegenheit (vor § 241 BGB)",
      "body": "Eine Verhaltensanforderung im eigenen Interesse, die weder einklagbar noch bei Verletzung schadensersatzbewehrt ist, deren Missachtung aber zu rechtlichen Nachteilen oder Rechtsverlusten führt (z. B. Schadensminderung nach § 254 BGB, kaufmännische Rügeobliegenheit § 377 HGB).",
      "source": "vor § 241, § 254 BGB; Looschelders, Schuldrecht AT, § 1; Grüneberg, BGB, Einl. v. § 241"
    },
    {
      "id": "sr_at_def_068",
      "title": "Pflichtverletzung (§ 280 Abs. 1 BGB)",
      "body": "Jedes objektiv nicht vertragsgemäße Verhalten des Schuldners bzw. jedes objektive Zurückbleiben hinter dem geschuldeten Pflichtenprogramm aus dem Schuldverhältnis (Nichterfüllung, Spätleistung, Schlechtleistung oder Verletzung einer Schutzpflicht nach § 241 Abs. 2 BGB).",
      "source": "§ 280 Abs. 1 BGB; Looschelders, Schuldrecht AT, § 22; Grüneberg, BGB, § 280"
    },
    {
      "id": "sr_at_def_069",
      "title": "Positives Interesse (vor § 249 BGB)",
      "body": "Erfüllungsinteresse: Der Gläubiger ist wirtschaftlich so zu stellen, wie er bei ordnungsgemäßer Erfüllung des Schuldverhältnisses gestanden hätte (einschließlich entgangenen Gewinns, § 252 BGB).",
      "source": "vor § 249 BGB; Looschelders, Schuldrecht AT, § 45; Grüneberg, BGB, Vorb. v. § 249"
    },
    {
      "id": "sr_at_def_070",
      "title": "Primärpflicht (vor § 241 BGB)",
      "body": "Die ursprünglich durch das Schuldverhältnis begründete Leistungspflicht (Haupt- und Nebenleistungspflichten nach § 241 Abs. 1 BGB), die auf die Erfüllung des Vertragszwecks gerichtet ist.",
      "source": "vor § 241, § 241 Abs. 1 BGB; Looschelders, Schuldrecht AT, § 1; Grüneberg, BGB, § 241"
    },
    {
      "id": "sr_at_def_071",
      "title": "Rentabilitätsvermutung (§ 284 BGB)",
      "body": "Widerlegbare Beweiserleichterung, wonach bei erwerbswirtschaftlichen (kommerziellen) Verträgen vermutet wird, dass im Vertrauen auf den Erhalt der Leistung getätigte Aufwendungen sich bei ordnungsgemäßer Erfüllung mindestens wieder amortisiert hätten (und daher als Nichterfüllungsschaden ersatzfähig sind; für ideelle Zwecke greift § 284 BGB).",
      "source": "§ 284 BGB; BGHZ 99, 182; BGHZ 163, 381; Looschelders, Schuldrecht AT, § 30; Grüneberg, BGB, § 284"
    },
    {
      "id": "sr_at_def_072",
      "title": "Rücktritt (§ 346 Abs. 1 BGB)",
      "body": "Ein einseitiges, empfangsbedürftiges Gestaltungsrecht, das ein bestehendes Schuldverhältnis im weiteren Sinne mit Wirkung ex nunc in ein Rückgewährschuldverhältnis umwandelt, in dem empfangene Leistungen zurückzugewähren und gezogene Nutzungen herauszugeben sind.",
      "source": "§§ 346 Abs. 1, 349 BGB; Looschelders, Schuldrecht AT, § 40; Grüneberg, BGB, § 346"
    },
    {
      "id": "sr_at_def_073",
      "title": "Schaden (§ 249 BGB)",
      "body": "Jede unfreiwillige Einbuße an materiellen (Vermögensschaden) oder immateriellen (Nichtvermögensschaden) Rechtsgütern oder Interessen (Ermittlung beim Vermögensschaden nach der Differenzhypothese: Vergleich der tatsächlichen Vermögenslage mit der hypothetischen Vermögenslage ohne das schädigende Ereignis).",
      "source": "§ 249 BGB; BGHZ 99, 182; Looschelders, Schuldrecht AT, § 43; Grüneberg, BGB, Vorb. v. § 249"
    },
    {
      "id": "sr_at_def_074",
      "title": "Schuldnerverzug (§ 286 BGB)",
      "body": "Die schuldhafte Nichtleistung des Schuldners trotz Fälligkeit, Durchsetzbarkeit und Möglichkeit der Leistung nach erfolgter (oder entbehrlicher) Mahnung.",
      "source": "§ 286 BGB; Looschelders, Schuldrecht AT, § 26; Grüneberg, BGB, § 286"
    },
    {
      "id": "sr_at_def_075",
      "title": "Schuldverhältnis (§ 311 Abs. 1 BGB)",
      "body": "Im engeren Sinne: Die einzelne konkrete Forderungsbeziehung zwischen Gläubiger und Schuldner (§ 241 Abs. 1 BGB). Im weiteren Sinne: Die gesamte rechtliche Sonderverbindung zwischen den Parteien mit allen Leistungs-, Schutzpflichten und Gestaltungsrechten.",
      "source": "§§ 311 Abs. 1, 241 BGB; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), A. III. 3. (S. 6); Grüneberg, BGB, Einl. v. § 241"
    },
    {
      "id": "sr_at_def_076",
      "title": "Schutzpflicht (§ 241 Abs. 2 BGB)",
      "body": "Nicht leistungsbezogene Nebenpflicht (Rücksichtnahmepflicht), die jeden Teil eines Schuldverhältnisses verpflichtet, auf die Rechte, Rechtsgüter und Interessen des anderen Teils Rücksicht zu nehmen.",
      "source": "§ 241 Abs. 2 BGB (Legaldefinition); Looschelders, Schuldrecht AT, § 1; Grüneberg, BGB, § 241"
    },
    {
      "id": "sr_at_def_077",
      "title": "Sekundärpflicht (vor § 241 BGB)",
      "body": "Pflichten, die bei einer Leistungsstörung (Pflichtverletzung) an die Stelle oder neben die ursprüngliche Primärpflicht treten (insb. Schadensersatz-, Aufwendungsersatz- oder Rückgewährpflichten).",
      "source": "vor § 241, §§ 280 ff., 346 ff. BGB; Looschelders, Schuldrecht AT, § 1; Grüneberg, BGB, § 241"
    },
    {
      "id": "sr_at_def_078",
      "title": "Sicherungszession (§ 398 BGB)",
      "body": "Treuhänderische Abtretung einer Forderung durch den Sicherungsgeber (Zedent) an den Sicherungsnehmer (Zessionar) zu dem Zweck, eine andere Forderung des Sicherungsnehmers abzusichern (Sicherungstreuhand).",
      "source": "§ 398 BGB; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), C. VII. 1. (S. 60); Grüneberg, BGB, § 398"
    },
    {
      "id": "sr_at_def_079",
      "title": "Stellvertretendes Commodum (§ 285 BGB)",
      "body": "Ein Ersatz oder Ersatzanspruch (z. B. Versicherungssumme, Deliktsanspruch, Weiterverkaufserlös), den der Schuldner infolge genau desjenigen Umstands erlangt hat, der zur Leistungsbefreiung nach § 275 Abs. 1–3 BGB geführt hat.",
      "source": "§ 285 Abs. 1 BGB; Looschelders, Schuldrecht AT, § 31; Grüneberg, BGB, § 285"
    },
    {
      "id": "sr_at_def_080",
      "title": "Stille Sicherungszession (§ 398 BGB)",
      "body": "Eine Sicherungsabtretung, die dem Drittschuldner zunächst nicht offengelegt wird (verbunden mit einer Einziehungsermächtigung des Zedenten), damit dessen Kreditwürdigkeit im Geschäftsverkehr nicht beeinträchtigt wird.",
      "source": "§ 398 BGB; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), C. VII. 1. (S. 60); Grüneberg, BGB, § 398"
    },
    {
      "id": "sr_at_def_081",
      "title": "Stückschuld (§ 243 BGB)",
      "body": "Ein Schuldverhältnis, bei dem der geschuldete Leistungsgegenstand von vornherein nach individuellen Merkmalen konkret bestimmt ist (z. B. ein bestimmtes Gemälde oder ein konkreter Gebrauchtwagen).",
      "source": "§ 243 BGB; Looschelders, Schuldrecht AT, § 13; Grüneberg, BGB, § 243"
    },
    {
      "id": "sr_at_def_082",
      "title": "Synallagma (vor § 320 BGB)",
      "body": "Die rechtliche Verknüpfung von Leistung und Gegenleistung im gegenseitigen Vertrag („do ut des“): Genetisches Synallagma (Entstehung), konditionelles Synallagma (Fortbestand, § 326 BGB) und funktionelles Synallagma (Durchsetzung Zug um Zug, § 320 BGB).",
      "source": "vor § 320, §§ 320, 326 BGB; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), A. III. 1. (S. 4); Looschelders, Schuldrecht AT, § 15"
    },
    {
      "id": "sr_at_def_083",
      "title": "Teilbarkeit (§ 420 BGB)",
      "body": "Eine Leistung ist teilbar, wenn sie ohne Wertminderung und ohne Beeinträchtigung ihres Leistungszwecks in gleichartige Teilleistungen zerlegt werden kann (insb. Geldschulden).",
      "source": "§ 420 BGB; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), D. I. 1. a) & II. 1. a) (S. 73, 85); Grüneberg, BGB, § 420"
    },
    {
      "id": "sr_at_def_084",
      "title": "Typenfreiheit (vor § 311 BGB)",
      "body": "Ausprägung der schuldrechtlichen Vertragsfreiheit (im Gegensatz zum sachenrechtlichen Typenzwang): Die Parteien sind nicht auf die im BGB geregelten Vertragstypen beschränkt, sondern können diese abwandeln, kombinieren oder völlig neue Vertragstypen schaffen (z. B. Leasing, Franchise).",
      "source": "vor § 311, § 311 Abs. 1 BGB; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), A. II. (S. 1); Looschelders, Schuldrecht AT, § 3"
    },
    {
      "id": "sr_at_def_085",
      "title": "Übernahmeverschulden (§ 276 BGB)",
      "body": "Fahrlässiges Verhalten einer Person, die eine Aufgabe oder Verpflichtung übernimmt, obwohl sie bei Anwendung der im Verkehr erforderlichen Sorgfalt hätte erkennen müssen, dass ihr die hierfür notwendigen Kenntnisse, Fähigkeiten oder Mittel fehlen.",
      "source": "§ 276 Abs. 2 BGB; Looschelders, Schuldrecht AT, § 23; Grüneberg, BGB, § 276"
    },
    {
      "id": "sr_at_def_086",
      "title": "Übersicherung (§ 138 BGB)",
      "body": "Ein auffälliges Missverhältnis zwischen dem realisierbaren Wert der bestellten Sicherheiten und der gesicherten Forderung. Bei anfänglicher Übersicherung führt dies zur Nichtigkeit der Sicherungsübertragung nach § 138 Abs. 1 BGB; bei nachträglicher Übersicherung besteht ein ermessensunabhängiger Freigabeanspruch (ab 110 % realisierbarem Wert / 150 % Schätzwert).",
      "source": "§§ 138 Abs. 1, 307 BGB; BGHZ 137, 212 (GS); Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), C. IV. 2. & VII. (S. 50, 60–61)"
    },
    {
      "id": "sr_at_def_087",
      "title": "Unmöglichkeit (§ 275 Abs. 1 BGB)",
      "body": "Die dauerhafte Nichterbringbarkeit der geschuldeten Leistung aus tatsächlichen oder rechtlichen Gründen – entweder für jedermann (objektive Unmöglichkeit) oder zumindest für den Schuldner (subjektive Unmöglichkeit / Unvermögen).",
      "source": "§ 275 Abs. 1 BGB; Looschelders, Schuldrecht AT, § 21; Grüneberg, BGB, § 275"
    },
    {
      "id": "sr_at_def_088",
      "title": "Untergang (§ 346 Abs. 2 S. 1 Nr. 3 BGB)",
      "body": "Die vollständige physische Vernichtung oder Zerstörung des empfangenen Gegenstands (bzw. dessen völliger Verlust, sodass die Herausgabe unmöglich ist).",
      "source": "§ 346 Abs. 2 S. 1 Nr. 3 BGB; Looschelders, Schuldrecht AT, § 40; Grüneberg, BGB, § 346"
    },
    {
      "id": "sr_at_def_089",
      "title": "Unvollkommene Verbindlichkeit (vor § 241 BGB)",
      "body": "Naturalobligation: Eine Verbindlichkeit, die zwar nicht gerichtlich eingeklagt werden kann, aber dennoch wirksam erfüllbar ist, sodass das Geleistete nicht nach § 812 BGB zurückgefordert werden kann (z. B. Spiel und Wette § 762 BGB, Ehemäklerlohn § 656 BGB, verjährte Forderung § 214 Abs. 2 BGB).",
      "source": "vor § 241, §§ 214 Abs. 2, 656, 762 BGB; Looschelders, Schuldrecht AT, § 1; Grüneberg, BGB, Einl. v. § 241"
    },
    {
      "id": "sr_at_def_090",
      "title": "Valutaverhältnis (§ 328 BGB)",
      "body": "Das Rechtsverhältnis zwischen dem Versprechensempfänger und dem begünstigten Dritten, das den wirtschaftlichen und rechtlichen Grund (causa) dafür liefert, warum der Dritte die Leistung erhalten soll (z. B. Schenkung, Unterhalt).",
      "source": "§ 328 BGB; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), F. I. 2. b) (S. 104); Grüneberg, BGB, Einf. v. § 328"
    },
    {
      "id": "sr_at_def_091",
      "title": "Verantwortungsfähigkeit (§ 276 Abs. 1 S. 2 BGB)",
      "body": "Die gesetzlich vorausgesetzte persönliche Zurechnungsfähigkeit (Deliktsfähigkeit) als Bedingung für eigenes Verschulden im Schuldrecht, bestimmt durch Verweisung auf §§ 827, 828 BGB (Ausschluss bei Bewusstlosigkeit/krankhafter Geistesstörung sowie Kindern unter 7 Jahren; ab 7 Jahren Einsichtsfähigkeit maßgeblich).",
      "source": "§ 276 Abs. 1 S. 2 i.V.m. §§ 827, 828 BGB; Looschelders, Schuldrecht AT, § 23; Grüneberg, BGB, § 276"
    },
    {
      "id": "sr_at_def_092",
      "title": "Verbrauchervertrag (§ 310 Abs. 3 BGB)",
      "body": "Ein Vertrag zwischen einem Unternehmer (§ 14 BGB) und einem Verbraucher (§ 13 BGB).",
      "source": "§ 310 Abs. 3 BGB (Legaldefinition); Grüneberg, BGB, § 310"
    },
    {
      "id": "sr_at_def_093",
      "title": "Verkehrssitte (§ 242 BGB)",
      "body": "Die im Rechtsverkehr der beteiligten Verkehrskreise tatsächlich geübte, allgemein anerkannte und über einen gewissen Zeitraum verfestigte Übung bzw. Gewohnheit.",
      "source": "§§ 242, 157 BGB; Looschelders, Schuldrecht AT, § 4; Grüneberg, BGB, § 157 & § 242"
    },
    {
      "id": "sr_at_def_094",
      "title": "Verlängerter Eigentumsvorbehalt (§§ 929 S. 1, 158 Abs. 1, 185 Abs. 1, 398 BGB)",
      "body": "Kombination aus einfachem Eigentumsvorbehalt (§§ 449, 929 S. 1, 158 Abs. 1 BGB), Weiterveräußerungsermächtigung (§ 185 Abs. 1 BGB) und Vorausabtretung (§ 398 BGB) der künftigen Kaufpreisforderung aus dem Weiterverkauf an den Vorbehaltsverkäufer als Ersatzsicherheit.",
      "source": "§§ 449, 929 S. 1, 158 Abs. 1, 185 Abs. 1, 398 BGB; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), C. IV. 2. b) (S. 48)"
    },
    {
      "id": "sr_at_def_095",
      "title": "Vermögensschaden",
      "body": "Jede unfreiwillige, in Geld messbare Einbuße am Vermögen einer Person, ermittelt durch die Differenzhypothese (Vergleich zwischen dem tatsächlichen Vermögensstand und dem hypothetischen Vermögensstand ohne das schädigende Ereignis).",
      "source": "§§ 249–252 BGB; Looschelders, Schuldrecht AT, § 43; Grüneberg, BGB, Vorb. v. § 249"
    },
    {
      "id": "sr_at_def_096",
      "title": "Verschlechterung (§ 346 Abs. 2 S. 1 Nr. 3 BGB)",
      "body": "Jede nachteilige Veränderung der Substanz oder Brauchbarkeit der empfangenen Sache, die über die durch die bestimmungsgemäße Ingebrauchnahme entstandene Abnutzung hinausgeht (§ 346 Abs. 2 S. 1 Nr. 3 Hs. 2 BGB).",
      "source": "§ 346 Abs. 2 S. 1 Nr. 3 BGB; Looschelders, Schuldrecht AT, § 40; Grüneberg, BGB, § 346"
    },
    {
      "id": "sr_at_def_097",
      "title": "Vertrag zugunsten Dritter (§ 328 Abs. 1 BGB)",
      "body": "Echter Vertrag zugunsten Dritter: Eine Abrede zwischen Versprechendem und Versprechensempfänger, durch die ein nicht am Vertrag beteiligter Dritter unmittelbar ein eigenes, originäres Forderungsrecht auf die Leistung gegen den Versprechenden erwirbt.",
      "source": "§ 328 Abs. 1 BGB; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), F. I. (S. 100–101); Grüneberg, BGB, § 328"
    },
    {
      "id": "sr_at_def_098",
      "title": "Vertragsanbahnung (§ 311 Abs. 2 Nr. 2 BGB)",
      "body": "Entstehungsgrund eines vorvertraglichen Schuldverhältnisses (c.i.c.), bei dem ein Teil im Hinblick auf eine etwaige rechtsgeschäftliche Beziehung dem anderen Teil die Möglichkeit zur Einwirkung auf seine Rechte, Rechtsgüter und Interessen gewährt oder ihm diese anvertraut (z. B. Betreten eines Ladenlokals mit Kaufabsicht).",
      "source": "§ 311 Abs. 2 Nr. 2 BGB; Looschelders, Schuldrecht AT, § 8; Grüneberg, BGB, § 311"
    },
    {
      "id": "sr_at_def_099",
      "title": "Vertragsfreiheit (vor § 311 BGB)",
      "body": "Wichtigste Ausprägung der Privatautonomie (Art. 2 Abs. 1 GG): Umfasst die Abschlussfreiheit, Inhaltsfreiheit (inkl. Typenfreiheit), Formfreiheit und Beendigungsfreiheit.",
      "source": "vor § 311 BGB, Art. 2 Abs. 1 GG; Looschelders, Schuldrecht AT, § 3; Grüneberg, BGB, § 311"
    },
    {
      "id": "sr_at_def_100",
      "title": "Vertragsverhandlungen (§ 311 Abs. 2 Nr. 1 BGB)",
      "body": "Entstehungsgrund eines vorvertraglichen Schuldverhältnisses (c.i.c.) durch Aufnahme gegenseitiger Kontakte und Gespräche, die auf den Abschluss eines Vertrags gerichtet sind (auch ohne späteren Vertragsschluss).",
      "source": "§ 311 Abs. 2 Nr. 1 BGB; Looschelders, Schuldrecht AT, § 8; Grüneberg, BGB, § 311"
    },
    {
      "id": "sr_at_def_101",
      "title": "Vertretenmüssen (§ 276 Abs. 1 BGB)",
      "body": "Die persönliche Verantwortlichkeit des Schuldners für eine Pflichtverletzung: Grundsätzlich eigenes Verschulden (Vorsatz und Fahrlässigkeit, § 276 Abs. 1 S. 1 BGB), Zurechnung fremden Verschuldens (§ 278 BGB) oder verschuldensunabhängige Haftung kraft Garantie oder Übernahme eines Beschaffungsrisikos.",
      "source": "§ 276 Abs. 1, § 278 BGB; Looschelders, Schuldrecht AT, § 23; Grüneberg, BGB, § 276"
    },
    {
      "id": "sr_at_def_102",
      "title": "Verzögerungsschaden (§ 280 Abs. 2 BGB)",
      "body": "Jeder Schaden, der dem Gläubiger gerade durch die verspätete Erbringung der (noch möglichen und weiterhin geschuldeten) Leistung entsteht und neben dem Erfüllungsanspruch unter den zusätzlichen Voraussetzungen des Schuldnerverzugs (§ 286 BGB) ersetzt verlangt werden kann.",
      "source": "§§ 280 Abs. 1, 2, 286 BGB; Looschelders, Schuldrecht AT, § 26; Grüneberg, BGB, § 280 & § 286"
    },
    {
      "id": "sr_at_def_103",
      "title": "Verzug (§ 286 BGB)",
      "body": "Die vom Schuldner zu vertretende Verzögerung einer fälligen, durchsetzbaren und noch möglichen Leistung trotz Mahnung (oder deren Entbehrlichkeit nach § 286 Abs. 2, Abs. 3 BGB).",
      "source": "§ 286 BGB; Looschelders, Schuldrecht AT, § 26; Grüneberg, BGB, § 286"
    },
    {
      "id": "sr_at_def_104",
      "title": "Vorsatz (§ 276 Abs. 1 BGB)",
      "body": "Das Wissen und Wollen des pflichtwidrigen Erfolgs im Bewusstsein der Rechtswidrigkeit (im Zivilrecht gilt die Vorsatztheorie; bedingter Vorsatz / dolus eventualis genügt).",
      "source": "§ 276 Abs. 1 S. 1 BGB; BGHZ 118, 201; Looschelders, Schuldrecht AT, § 23; Grüneberg, BGB, § 276"
    },
    {
      "id": "sr_at_def_105",
      "title": "Wahlschuld (§ 262 BGB)",
      "body": "Ein Schuldverhältnis, bei dem mehrere verschiedene Leistungen in der Weise geschuldet werden, dass der Schuldner nur eine von ihnen zu bewirken hat (das Wahlrecht steht im Zweifel dem Schuldner zu, § 262 BGB; Abgrenzung zur Ersetzungsbefugnis).",
      "source": "§ 262 BGB (Legaldefinition); Looschelders, Schuldrecht AT, § 13; Grüneberg, BGB, § 262"
    },
    {
      "id": "sr_at_def_106",
      "title": "Widerruf einer Willenserklärung (§ 130 Abs. 1 S. 2 BGB)",
      "body": "Eine empfangsbedürftige Erklärung, durch die der Erklärende das Wirksamwerden einer bereits abgegebenen Willenserklärung unter Abwesenden verhindert, indem der Widerruf dem Empfänger vorher oder gleichzeitig zugeht.",
      "source": "§ 130 Abs. 1 S. 2 BGB; Repetitorium Hofmann, Skript BGB AT, Lerneinheit 1 (S. 14); Grüneberg, BGB, § 130"
    },
    {
      "id": "sr_at_def_107",
      "title": "Widerruf eines schwebend unwirksamen Vertrags (§ 109 BGB)",
      "body": "Einseitiges Lösungsrecht des gutgläubigen Vertragspartners eines beschränkt Geschäftsfähigen bis zur Genehmigung des Vertrags durch den gesetzlichen Vertreter (entsprechend bei vollmachtloser Vertretung, § 178 BGB).",
      "source": "§ 109 BGB (vgl. § 178 BGB); Repetitorium Hofmann, Skript BGB AT, Lerneinheit 2 (S. 19); Grüneberg, BGB, § 109"
    },
    {
      "id": "sr_at_def_108",
      "title": "Widerruf eines Verbrauchervertrags (§ 355 Abs. 1 S. 1 BGB)",
      "body": "Einseitiges, grundsätzlich fristgebundenes (14 Tage) Gestaltungsrecht des Verbrauchers, sich ohne Angabe von Gründen von einem wirksamen Verbrauchervertrag (z. B. Fernabsatz- oder Außergeschäftsraumvertrag) zu lösen und ihn in ein Rückgewährschuldverhältnis umzuwandeln.",
      "source": "§ 355 Abs. 1 S. 1 BGB; Looschelders, Schuldrecht AT, § 42; Grüneberg, BGB, § 355"
    },
    {
      "id": "sr_at_def_109",
      "title": "Zedent, Zessionar (§ 398 BGB)",
      "body": "Zedent ist der bisherige Gläubiger (Altgläubiger), der die Forderung abtritt; Zessionar ist der neue Gläubiger (Neugläubiger), auf den die Forderung durch den Abtretungsvertrag übergeht.",
      "source": "§ 398 BGB; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), C. II. 1. (S. 43); Grüneberg, BGB, § 398"
    },
    {
      "id": "sr_at_def_110",
      "title": "Zweckerreichung (§ 275 Abs. 1 BGB)",
      "body": "Fall der Unmöglichkeit, bei dem der vom Schuldner geschuldete Leistungserfolg bereits anderweitig ohne Zutun des Schuldners eingetreten ist (z. B. das freizuschleppende Schiff kommt durch die Flut von selbst wieder frei).",
      "source": "§ 275 Abs. 1 BGB; Looschelders, Schuldrecht AT, § 21; Grüneberg, BGB, § 275"
    },
    {
      "id": "sr_at_def_111",
      "title": "Zweckfortfall (§ 275 Abs. 1 BGB)",
      "body": "Fall der Unmöglichkeit, bei dem das Leistungssubstrat, an dem die Leistung vorgenommen werden sollte, weggefallen ist (z. B. der zu behandelnde Patient verstirbt vor der Operation oder das zu reparierende Auto brennt ab).",
      "source": "§ 275 Abs. 1 BGB; Looschelders, Schuldrecht AT, § 21; Grüneberg, BGB, § 275"
    },
    {
      "id": "sr_at_def_112",
      "title": "Zweckstörung (§ 275 Abs. 1 BGB)",
      "body": "Der geschuldete Leistungserfolg wäre zwar noch möglich, der vom Gläubiger verfolgte Verwendungszweck wird jedoch vereitelt (z. B. Absage eines Konzerts nach Buchung eines Hotelzimmers). Grundsätzlich keine Unmöglichkeit nach § 275 Abs. 1 BGB (Verwendungsrisiko beim Gläubiger; ggf. § 313 BGB).",
      "source": "§ 275 Abs. 1, § 313 BGB; Looschelders, Schuldrecht AT, § 21 & § 37; Grüneberg, BGB, § 275"
    }
  ],
  "streits": [
    {
      "id": "sr_at_st_01",
      "title": "Rechtsnatur der Erfüllung (§ 362 I BGB)",
      "body": "Problem: Genügt für das Erlöschen der Schuld das rein tatsächliche Bewirken des Leistungserfolgs, oder bedarf es eines subjektiven bzw. rechtsgeschäftlichen Elements?\n\n1. Vertragstheorie (historisch):\nNeben der Leistungshandlung ist ein auf Aufhebung des Schuldverhältnisses gerichteter Erfüllungsvertrag erforderlich.\n\n2. Zweckvereinbarungstheorie:\nErforderlich ist neben der Leistung eine rechtsgeschäftliche Einigung über den Leistungszweck.\n\n3. Theorie der finalen Leistungsbewirkung:\nErforderlich ist eine einseitige Zweck-/Tilgungsbestimmung des Leistenden (Willenserklärung oder geschäftsähnliche Handlung). Argument: Gleichlauf mit dem bereicherungsrechtlichen Leistungsbegriff (§ 812 I 1 Alt. 1 BGB) und § 366 I BGB.\n\n4. Theorie der realen Leistungsbewirkung (h.M. & BGH):\nDer Erfüllungstatbestand ist in § 362 I BGB abschließend geregelt; maßgeblich ist allein der objektive Eintritt des Leistungserfolgs. Argument: Wortlaut des § 362 I BGB (anders als § 311 I) und § 366 II BGB. Korrekturbedürftige Fälle (z. B. Irrtum, Minderjährigkeit) löst der BGH dennoch über die Regeln des BGB AT.",
      "source": "§ 362 Abs. 1 BGB; BGHZ 106, 163; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), B. I. 2. b) (S. 11–13)"
    },
    {
      "id": "sr_at_st_02",
      "title": "Rechtsnatur und Anfechtbarkeit der Tilgungsbestimmung (§ 366 I BGB)",
      "body": "Problem: Kann eine irrtums- oder täuschungsbedingte Tilgungsbestimmung nach § 142 I BGB angefochten werden?\n\n1. Ansicht 1 (Willenserklärung):\nDie Tilgungsbestimmung ist eine echte Willenserklärung und daher direkt nach §§ 142 I, 119 ff. BGB anfechtbar.\n\n2. Ansicht 2 (Rechtsgeschäftsähnliche Handlung):\nSie dient primär der Vertragsabwicklung, die Rechtsfolge tritt kraft Gesetzes ein; jedoch sind die Vorschriften über Willenserklärungen analog anwendbar.\n\nErgebnis: Beide Ansichten bejahen die Anfechtbarkeit (direkt oder analog). Nach wirksamer ex-tunc-Anfechtung gilt mangels unverzüglicher Nachholung die gesetzliche Reihenfolge des § 366 II BGB.",
      "source": "§§ 366 Abs. 1, 119, 142 BGB; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), B. I. 2. d) (S. 17–19)"
    },
    {
      "id": "sr_at_st_03",
      "title": "Einordnung der Kreditkarten- und ec-Kartenzahlung (§ 364 I vs. II BGB)",
      "body": "Problem: Erfolgt die Zahlung per Kreditkarte oder ec-Karte (POS mit PIN) erfüllungshalber (§ 364 II BGB) oder an Erfüllungs statt (§ 364 I BGB)?\n\n1. Herrschende Meinung:\nLeistung erfüllungshalber (§ 364 II BGB analog). Das Vertragsunternehmen muss sich vorrangig an den Kartenherausgeber halten; erst mit Zahlung erlischt die ursprüngliche Forderung.\n\n2. Gegenansicht (u. a. Brechtel):\nLeistung an Erfüllungs statt (§ 364 I BGB), weil der Gläubiger das Insolvenzrisiko der von ihm akzeptierten Zahlungsdienstleister tragen soll.\n\nZudem umstritten: Ist die Zahlungszusage des Kartenherausgebers ein abstraktes Schuldversprechen (§ 780 BGB, h.M.) oder eine Garantie (u. a. Bitter)?",
      "source": "§§ 364 Abs. 1, 2, 780 BGB; BGHZ 152, 75; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), B. II. 2. (S. 23–24)"
    },
    {
      "id": "sr_at_st_04",
      "title": "Aufrechnung bei beiderseitiger vorsätzlicher unerlaubter Handlung (§ 393 BGB)",
      "body": "Problem: Gilt das Aufrechnungsverbot des § 393 BGB auch dann, wenn sowohl die Haupt- als auch die Gegenforderung aus einer vorsätzlichen unerlaubten Handlung (insb. aus einem einheitlichen Lebensvorgang wie einer Prügelei) stammen?\n\n1. Mindermeinung:\nTeleologische Reduktion des § 393 BGB bei einheitlichem Lebensverhältnis, da hier nicht die Gefahr einer planmäßigen „sanktionslosen Privatrache“ bestehe.\n\n2. Rechtsprechung (BGH) & h.M.:\nKeine Ausnahme! Der klare Wortlaut des § 393 BGB lässt eine solche Einschränkung nicht zu; zudem droht erhebliche Rechtsunsicherheit bei der Abgrenzung des „einheitlichen Lebensvorgangs“.",
      "source": "§ 393 BGB; BGHZ 95, 109; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), B. IV. 2. c) (S. 36)"
    },
    {
      "id": "sr_at_st_05",
      "title": "Kondiktionsgegenstand bei fehlendem Rechtsgrund eines Erlasses (§ 397 I BGB)",
      "body": "Problem: Was genau ist nach § 812 I 1 Alt. 1 BGB kondizierbar, wenn das dem abstrakten Erlassvertrag zugrunde liegende Kausalgeschäft unwirksam ist?\n\n1. Ansicht 1:\nKondiziert wird der Erlassvertrag selbst (bzw. dessen Aufhebung).\n\n2. Ansicht 2:\nKondiziert wird die erlangte Befreiung von der Schuld (Wiederbegründung der Forderung).\n\nErgebnis: Im Ergebnis kann der Gläubiger nach beiden Ansichten wieder Erfüllung der ursprünglichen Forderung verlangen.",
      "source": "§§ 397 Abs. 1, 812 Abs. 1 S. 1 Alt. 1 BGB; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), B. V. (S. 39)"
    },
    {
      "id": "sr_at_st_06",
      "title": "Vorausabtretung künftiger Forderungen: Direkterwerb vs. Durchgangserwerb",
      "body": "Problem: Entsteht eine im Voraus abgetretene künftige Forderung unmittelbar beim Zessionar (Direkterwerb) oder für eine juristische Sekunde beim Zedenten (Durchgangserwerb – Gefahr der Belastung mit Rechten Dritter)?\n\nHerrschende Meinung (Differenzierung nach Rechtsgrund):\n1. Rechtsgrund besteht bei Abtretung bereits (z. B. bestehender Mietvertrag): Direkterwerb beim Zessionar, da bereits eine gesicherte Rechtsposition übertragen wird.\n2. Rechtsgrund besteht noch nicht (z. B. erst künftig abzuschließende Kaufverträge): Durchgangserwerb durch das Vermögen des Zedenten (Offenkundigkeitsprinzip, § 164 I BGB).",
      "source": "§ 398 BGB; BGHZ 30, 238; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), C. IV. 2. b) (S. 48–49)"
    },
    {
      "id": "sr_at_st_07",
      "title": "Abtretung von Honorarforderungen (§ 203 StGB) vs. Bankgeheimnis",
      "body": "Problem: Führt ein Verstoß gegen Verschwiegenheitspflichten zur Nichtigkeit der Forderungsabtretung nach § 134 BGB?\n\n1. Berufsgeheimnisträger (§ 203 StGB – Ärzte, Rechtsanwälte):\nNichtig nach § 134 BGB i.V.m. § 203 StGB (wegen Auskunftspflicht nach § 402 BGB), sofern keine Einwilligung des Patienten/Mandanten vorliegt oder die Abtretung innerhalb derselben Berufsgruppe erfolgt (z. B. § 49b IV 1 BRAO).\n\n2. Kreditverkäufe durch Banken (Bankgeheimnis):\nLaut BGH begründet das Bankgeheimnis kein dinglich wirkendes gesetzliches oder konkludentes Abtretungsverbot; die Abtretung ist wirksam (ggf. aber Schadensersatz oder Kündigungsrecht im Innenverhältnis).",
      "source": "§§ 134, 398, 402 BGB, § 203 StGB; BGHZ 115, 123 & BGHZ 171, 180; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), C. IV. 2. c) (S. 49–50)"
    },
    {
      "id": "sr_at_st_08",
      "title": "Genehmigung einer gegen § 399 Alt. 2 BGB verstoßenden Abtretung",
      "body": "Problem: Wirkt die nachträgliche Zustimmung des Schuldners zu einer entgegen einem vertraglichen Abtretungsverbot (§ 399 Alt. 2 BGB) erfolgten Abtretung rückwirkend (ex tunc) oder nur für die Zukunft (ex nunc)?\n\n1. Herrschende Meinung (BGH):\nKeine einseitige Genehmigung; die Erklärung des Schuldners ist Angebot zum Abschluss eines Änderungsvertrags (§ 311 I BGB) zur Aufhebung des Abtretungsverbots. Die Heilung wirkt nur ex nunc.\n\n2. Gegenansicht:\nAnaloge Anwendung von §§ 185 II 1 Alt. 1, 184 I BGB → einseitige Genehmigung mit Rückwirkung (ex tunc).",
      "source": "§§ 399 Alt. 2, 185 Abs. 2, 311 Abs. 1 BGB; BGHZ 40, 156; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), C. IV. 4. b) (S. 55)"
    },
    {
      "id": "sr_at_st_09",
      "title": "Übergang von Gestaltungsrechten und nicht-akzessorischen Sicherheiten bei Abtretung (§ 401 BGB)",
      "body": "Problem: Welche Neben- und Gestaltungsrechte gehen bei einer Forderungsabtretung nach § 401 BGB auf den Zessionar über?\n\n1. Sicherheiten:\nNur akzessorische Sicherheiten (Hypothek, Pfandrecht, Bürgschaft) gehen kraft Gesetzes über. Für nicht-akzessorische Sicherheiten (Grundschuld, Sicherungseigentum) gilt § 401 BGB auch nicht analog; es besteht aber eine schuldrechtliche Übertragungspflicht aus dem Kausalgeschäft.\n\n2. Gestaltungsrechte (h.M.):\nForderungsbezogene Hilfsrechte (z. B. Nachfristsetzung §§ 281, 323 BGB, Fälligkeitskündigung § 488 III BGB) gehen nach § 401 I BGB über. Vertragsbezogene Gestaltungsrechte (Rücktritt, Anfechtung, Beendigungskündigung) verbleiben beim Zedenten (Ausübung nur mit Zustimmung des Zessionars; Ausnahme bei Widerrufsrecht § 495 BGB, wenn zugleich der Rückgewähranspruch abgetreten wird).",
      "source": "§ 401 BGB; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), C. V. 2. (S. 57–58)"
    },
    {
      "id": "sr_at_st_10",
      "title": "Schutz bei Abtretungsanzeige (§ 409 BGB) – Rechtsnatur & Bösgläubigkeit",
      "body": "Problem: Schützt § 409 BGB auch den Schuldner, der positiv weiß, dass die vom Zedenten angezeigte Abtretung unwirksam ist?\n\n1. Herrschende Meinung (BGH):\nGutgläubigkeit ist nicht erforderlich; § 409 BGB schützt den Schuldner auch bei positiver Kenntnis der Unwirksamkeit, damit er im Prozess nicht die Unwirksamkeit beweisen muss. Grenzen: Rechtsmissbrauch (§ 242 BGB bei Kollusion oder offenkundiger Rechtslage), Verstoß gegen gesetzliches Verbot (§ 134 BGB) oder Abtretungsverbot.\n\n2. Mindermeinung:\n§ 409 BGB sei bloße Rechtsscheinhaftung und schütze daher nur den gutgläubigen Schuldner.",
      "source": "§§ 409, 242 BGB; BGHZ 163, 59; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), C. VIII. 5. (S. 71–72)"
    },
    {
      "id": "sr_at_st_11",
      "title": "Gleichstufigkeit als ungeschriebene Voraussetzung der Gesamtschuld (§ 421 BGB)",
      "body": "Problem: Reichen die vier geschriebenen Merkmale des § 421 BGB aus, oder bedarf es zusätzlich der „Gleichstufigkeit“ der Verpflichtungen?\n\n1. Herrschende Meinung (BGH):\nGleichstufigkeit ist ungeschriebene Voraussetzung. Es darf keinen bloß primär Verpflichteten und einen nur subsidiär Haftenden geben (z. B. Bürge/Hauptschuldner mit Legalzession § 774 I BGB → sog. unechte Gesamtschuld).\n\n2. Teile der Literatur (z. B. S. Meier, Boecken/v. Sonntag):\nLehnen das Kriterium der Gleichstufigkeit als überflüssig bzw. unscharf ab und lösen Rangfragen im Innenverhältnis über § 426 I 1 BGB („soweit nicht ein anderes bestimmt ist“).",
      "source": "§§ 421, 426 BGB; BGHZ 59, 97; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), D. I. 2. a) (S. 75–77)"
    },
    {
      "id": "sr_at_st_12",
      "title": "Gestörte Gesamtschuld (gesetzliche und vertragliche Haftungsprivilegien)",
      "body": "Problem: Wie wird der Schaden verteilt, wenn ein Mitschädiger (S1) gegenüber dem Geschädigten (G) gesetzlich oder vertraglich haftungsprivilegiert ist und G den nicht privilegierten Zweitschädiger (S2) in Anspruch nimmt?\n\n1. Lösung 1 – Anspruchskürzung zulasten des G (kein Regress des S2):\nAnspruch des G gegen S2 wird sogleich um die interne Quote des S1 gekürzt. Angewendet von der Rspr. bei §§ 104, 105 SGB VII (Arbeitsunfall) und von der h.L. bei vertraglicher Haftungsprivilegierung.\n\n2. Lösung 2 – Volle Haftung des S2 ohne Regress:\nS2 haftet voll und erhält keinen Regress gegen S1. Angewendet vom BGH bei § 1664 I BGB (Familie als Haftungs- und Schicksalsgemeinschaft).\n\n3. Lösung 3 – Volle Haftung des S2 mit fingierter Gesamtschuld („Regresskreisel“):\nS2 haftet voll, nimmt aber über eine fingierte Gesamtschuld nach § 426 I 1 BGB Regress bei S1, der seinerseits Regress bei G nimmt. Angewendet vom BGH bei vertraglicher Haftungsprivilegierung (Vorteil: Streit über Umfang der Klausel bleibt im Zweipersonenverhältnis S1–G).",
      "source": "§§ 421, 426, 1664 BGB, §§ 104 f. SGB VII; BGHZ 61, 51 & BGHZ 103, 338; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), D. I. 2. d) (S. 81–83)"
    },
    {
      "id": "sr_at_st_13",
      "title": "Gläubigerstellung von Ehegatten nach § 1357 I BGB",
      "body": "Problem: Werden Ehegatten bei Geschäften zur angemessenen Deckung des Lebensbedarfs (§ 1357 I BGB) Gesamtgläubiger (§ 428 BGB) oder Mitgläubiger (§ 432 BGB)?\n\n1. Herrschende Meinung:\nGesamtgläubigerschaft (§ 428 BGB). Das enge Vertrauensverhältnis unter Ehegatten rechtfertigt es, dass der Schuldner mit befreiender Wirkung an nur einen Ehegatten leisten kann.\n\n2. Mindermeinung:\nMitgläubigerschaft (§ 432 BGB), sodass der Schuldner nur an beide gemeinschaftlich leisten darf.",
      "source": "§§ 1357 Abs. 1, 428, 432 BGB; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), D. II. 2. a) (S. 86–87)"
    },
    {
      "id": "sr_at_st_14",
      "title": "Dogmatik des § 415 BGB (Verfügungs- vs. Angebotstheorie) & Täuschung des Übernehmers",
      "body": "Problem: Wie kommt die Schuldübernahme nach § 415 BGB dogmatisch zustande, und kann der vom Altschuldner arglistig getäuschte Übernehmer nach § 123 I oder nur nach § 123 II 1 BGB anfechten?\n\n1. Verfügungstheorie (h.M. & BGH):\nSchuldner und Übernehmer verfügen als Nichtberechtigte (§ 185 BGB) über die Forderung; Gläubiger genehmigt (§ 415 I 1). Folge bei Täuschung durch den Altschuldner: Altschuldner ist Vertragspartei (nicht Dritter), daher Anfechtung nach § 123 I BGB auch bei Gutgläubigkeit des Gläubigers (Anfechtungsgegner: Altschuldner).\n\n2. Angebotstheorie:\nMitteilung nach § 415 I 2 BGB ist Angebot auf Vertrag nach § 414 BGB, Genehmigung ist Annahme. Folge: Altschuldner ist „Dritter“ i.S.v. § 123 II 1 BGB → Anfechtung nur bei Bösgläubigkeit des Gläubigers (Argument: Zufällige Wahl zwischen § 414 und § 415 dürfe nicht über Schutz des Gläubigers entscheiden).\n\n(Bei § 414 BGB ist der Altschuldner regelmäßig Dritter nach § 123 II 1 BGB, außer er stand im „Lager“ des Gläubigers.)",
      "source": "§§ 414, 415, 123 BGB; BGHZ 31, 321; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), E. II. 2. & III. 2. c) (S. 93–98)"
    },
    {
      "id": "sr_at_st_15",
      "title": "Arglistige Täuschung des Gläubigers bei der Schuldübernahme",
      "body": "Problem: Unter welchen Voraussetzungen kann der über die Bonität des Übernehmers arglistig getäuschte Gläubiger die Schuldübernahme (§ 414) bzw. seine Genehmigung (§ 415) nach § 123 BGB anfechten?\n\n1. Täuschung durch den Übernehmer:\nObwohl der Übernehmer Vertragspartner (§ 414) bzw. Empfänger ist, wird der Altschuldner durch die Schuldbefreiung unmittelbar begünstigt → Wertung des § 123 II 2 BGB: Anfechtung nur, wenn der Altschuldner die Täuschung kannte oder kennen musste (Anfechtung bei § 415 nach h.M. gegenüber beiden).\n\n2. Täuschung durch den Altschuldner:\nTeleologische Reduktion des § 123 II 1 BGB: Da der Übernehmer durch die Schuldübernahme keinen Vorteil, sondern eine Belastung erlangt und die Anfechtung ihm nur nützt, kann der Gläubiger auch bei Gutgläubigkeit des Übernehmers anfechten.",
      "source": "§§ 414, 415, 123 Abs. 2 BGB; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), E. III. 2. c) (S. 97–98)"
    },
    {
      "id": "sr_at_st_16",
      "title": "Vertrag zugunsten Dritter auf den Todesfall (§ 331 BGB vs. § 2301 BGB)",
      "body": "Problem: Muss bei einer Schenkung auf den Todesfall über einen Vertrag zugunsten Dritter (§ 331 BGB, z. B. Sparbuch zugunsten des Enkels) im Valutaverhältnis die strenge erbrechtliche Form des § 2301 I BGB eingehalten werden?\n\n1. Mindermeinung:\n§ 2301 I BGB gilt im Valutaverhältnis, um eine Umgehung erbrechtlicher Formvorschriften zu verhindern. Mangels Vollzugs zu Lebzeiten (§ 2301 II) ist die Schenkung formnichtig; Erben können den Anspruch nach § 812 I 1 Alt. 1 BGB kondizieren.\n\n2. Herrschende Meinung (BGH):\n§ 331 BGB verdrängt § 2301 BGB als Sondervorschrift. Im Valutaverhältnis gilt nur § 518 I BGB, dessen Formmangel mit dem Erwerb des Anspruchs bei Tod (§ 331 I) nach § 518 II BGB geheilt wird (sofern das Schenkungsangebot bis dahin nicht – ggf. testamentarisch – widerrufen wurde).",
      "source": "§§ 331, 2301, 518 Abs. 2 BGB; BGHZ 41, 95; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), F. I. 2. b) (S. 105–106)"
    },
    {
      "id": "sr_at_st_17",
      "title": "Verfügung zugunsten Dritter analog § 328 I BGB",
      "body": "Problem: Kann analog § 328 I BGB unmittelbar zugunsten eines nicht beteiligten Dritten verfügt werden (z. B. Eigentumsübertragung oder Forderungsabtretung zugunsten Dritter)?\n\n1. Herrschende Meinung (BGH):\nUnzulässig. Bei Sachenrechten steht der Publizitätsgrundsatz (z. B. Übergabe § 929) entgegen; bei Forderungen genüge der Umweg über Erlass (§ 397) und Neubegründung (§ 328 I) oder Handeln als Vertreter ohne Vertretungsmacht mit Genehmigung.\n\n2. Gegenansicht (Teil der Literatur):\nZulässig zumindest bei schuldrechtlichen Verfügungen (Abtretung), da kein Publizitätsakt erforderlich ist und beim Umweg über Erlass/Neubegründung Sicherheiten (§ 401 BGB) verloren gingen und insolvenzrechtliche Nachteile drohten.",
      "source": "§ 328 Abs. 1 BGB analog; BGHZ 41, 95; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), F. I. 4. (S. 109–110)"
    },
    {
      "id": "sr_at_st_18",
      "title": "Rechtsgrundlage des Vertrags mit Schutzwirkung zugunsten Dritter (VSD) & Gutachterhaftung",
      "body": "Problem: Woraus ergibt sich die Einbeziehung Dritter in den Schutzbereich eines Vertrags, und auf welcher Grundlage haften Sachverständige für fehlerhafte Gutachten gegenüber Dritten?\n\n1. Rechtsgrundlage des VSD:\na) Vertragskonzept (BGH & h.M.): Ergänzende Vertragsauslegung (§§ 133, 157 BGB) bzw. § 328 BGB analog. Konsequenz: § 334 BGB analog greift → Mitverschulden des Gläubigers (§ 254) und vertragliche Haftungsprivilegien wirken grundsätzlich auch zulasten des Dritten.\nb) Institutionelles Konzept (Teile der Lit.): Richterliche Rechtsfortbildung aus § 242 BGB oder Ausprägung des § 311 III 1 BGB. Konsequenz: Kein zwingender Zusammenhang zu § 334 BGB → tendenziell kein Abzug fremden Mitverschuldens.\n\n2. Gutachterhaftung gegenüber Dritten:\na) BGH: Vertrag mit Schutzwirkung zugunsten Dritter (aus dem Werkvertrag mit dem Verkäufer; Einbeziehungsinteresse ggf. entbehrlich bei absehbarem Personenkreis).\nb) Gegenansicht: Vorvertragliche Vertrauenshaftung des Dritten aus § 311 III BGB (Inanspruchnahme besonderen Vertrauens in die Sachkunde).",
      "source": "§§ 280 Abs. 1, 241 Abs. 2, 311 Abs. 3, 328 analog, 334 BGB; BGHZ 127, 378; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), F. II. 2.–3. (S. 112–118)"
    },
    {
      "id": "sr_at_st_19",
      "title": "Drittschadensliquidation vs. alternative Konzepte (normativer Schaden & wirtschaftliche Rechtsträgerschaft)",
      "body": "Problem: Ist bei deliktischen Schädigungen in Fällen obligatorischer Gefahrentlastung (z. B. Schenkung, Versendungskauf) tatsächlich ein fremder Schaden zu liquidieren, oder besteht ein eigener bzw. deliktischer Anspruch?\n\n1. Herrschende Meinung (Drittschadensliquidation):\nDer formelle Eigentümer liquidiert den konkreten Schaden des gefahrtragenden Dritten (inkl. spezifischer Drittschäden wie entgangenem Weiterverkaufsgewinn des Dritten).\n\n2. Lehre vom normativen Schaden (Selb, Hagen, Büdenbender):\nDie interne Gefahrentlastung entlastet den Schädiger wertend nicht (wie bei einer Versicherung / versagter Vorteilsausgleich). Der Eigentümer hat daher einen eigenen normativen Schaden (spezifische Drittschäden sind aber nicht ersatzfähig).\n\n3. Wirtschaftliche Rechtsträgerschaft (u. a. Bitter):\nKlare Trennung zwischen vertraglicher Einbeziehung von Drittinteressen und deliktischem Schutz: Bei Auseinanderfallen von Eigentum und Gefahrtragung liegt eine Treuhand vor, bei der der „wirtschaftliche“ Rechtsträger deliktisch geschützt wird.",
      "source": "DSL / normativer Schaden / wirtschaftliche Rechtsträgerschaft; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), F. III. 3. (S. 127–129)"
    }
  ]
};

  const SCHULDRECHT_BT_VERTRAG_SEED = {
  "schemata": [
    {
      "id": "sr_bt_v_sc_01",
      "title": "Beweislastumkehr beim Verbrauchsgüterkauf (§ 477 Abs. 1 BGB)",
      "body": "I. Vorliegen eines Verbrauchsgüterkaufs (§ 474 Abs. 1 BGB)\n  1. Wirksamer Kaufvertrag über eine Ware (§ 241a Abs. 1 BGB – bewegliche Sache, nicht aus Zwangsvollstreckung)\n  2. Verkäufer ist Unternehmer (§ 14 BGB)\n  3. Käufer ist Verbraucher (§ 13 BGB)\n\nII. Auftreten eines von den Anforderungen abweichenden Zustands binnen der Frist (§ 477 Abs. 1 BGB)\n  1. Frist: Innerhalb eines Jahres seit Gefahrübergang (§ 477 Abs. 1 S. 1 BGB; bei lebenden Tieren: sechs Monate, § 477 Abs. 1 S. 2 BGB)\n  2. Bei Waren mit digitalen Elementen und dauerhafter Bereitstellung: Sonderfrist nach § 477 Abs. 2 BGB (während der Dauer der Bereitstellung, mind. zwei Jahre)\n  3. Erfasst nach § 477 Abs. 1 BGB n.F. ausdrücklich auch Folgemängel, bei denen unklar ist, ob sie auf einem Grundmangel oder normalem Verschleiß beruhen\n\nIII. Kein Ausschluss der Vermutung (§ 477 Abs. 1 S. 1 Hs. 2 BGB)\n  1. Unvereinbarkeit mit der Art der Ware (z. B. leicht verderbliche Lebensmittel, Saisonartikel) oder\n  2. Unvereinbarkeit mit der Art des mangelhaften Zustands (z. B. offensichtliche äußere Beschädigung nach Übergabe, Bedienungsfehler des Käufers)\n\nIV. Rechtsfolge\n  1. Widerlegbare Vermutung (§ 292 ZPO), dass die Ware bereits bei Gefahrübergang mangelhaft war (zeitliche und sachliche Vermutungswirkung)\n  2. Beweislast des Unternehmers für das volle Gegenteil (bloße Erschütterung genügt nicht)",
      "source": "§§ 474, 477 Abs. 1, 2 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 1 (S. 10, 21); Grüneberg, BGB, § 477"
    },
    {
      "id": "sr_bt_v_sc_02",
      "title": "Bürgenhaftung – Anspruch des Gläubigers gegen den Bürgen (§ 765 Abs. 1 BGB)",
      "body": "I. Wirksamer Bürgschaftsvertrag (§ 765 Abs. 1 BGB)\n  1. Einigung zwischen Gläubiger und Bürgen (§§ 145 ff. BGB; Abgrenzung zu Schuldbeitritt und Garantie)\n  2. Schriftform der Bürgschaftserklärung (§ 766 S. 1, § 126 BGB – nicht elektronische Form, § 766 S. 2 BGB; Annahme formfrei)\n    a) Ausnahme: Bürge ist Kaufmann und Bürgschaft ist Handelsgeschäft (§ 350 HGB – GmbH-Geschäftsführer ist kein Kaufmann!)\n    b) Heilung des Formmangels durch Erfüllung der Hauptverbindlichkeit (§ 766 S. 3 BGB)\n  3. Keine Unwirksamkeitsgründe\n    a) Sittenwidrigkeit (§ 138 Abs. 1 BGB – krasse finanzielle Überforderung + Ausnutzung emotionaler Verbundenheit bei Angehörigenbürgschaften)\n    b) AGB-Kontrolle (§§ 305c, 307 BGB – insb. formularmäßige Globalbürgschaft wegen Verbots der Fremddisposition, § 767 Abs. 1 S. 3 BGB)\n    c) Kein Widerrufsrecht nach §§ 312b, 312g, 355 BGB (h.M.: Bürgschaft kein entgeltlicher Vertrag i.S.v. § 312 Abs. 1 BGB)\n\nII. Bestand und Fälligkeit der Hauptforderung (§ 767 BGB – Akzessorietät)\n  1. Wirksame Entstehung der zu sichernden Hauptforderung (auch künftige oder bedingte Forderung, § 765 Abs. 2 BGB)\n  2. Kein Erlöschen der Hauptforderung (rechtshindernde und rechtsvernichtende Einwendungen wirken über § 767 Abs. 1 S. 1 BGB direkt)\n  3. Umfang: Auch Verzugs- und Schadensersatzansprüche erfasst (§ 767 Abs. 1 S. 2 BGB), nicht aber rechtsgeschäftliche Erweiterungen durch Hauptschuldner (§ 767 Abs. 1 S. 3 BGB)\n  4. Kein Freiwerden des Bürgen wegen Aufgabe einer Sicherheit durch den Gläubiger (§ 776 BGB)\n\nIII. Keine Einreden des Bürgen (Durchsetzbarkeit)\n  1. Eigene Einreden aus dem Bürgschaftsvertrag (z. B. Verjährung, Stundung, § 242 BGB)\n  2. Einreden des Hauptschuldners (§ 768 Abs. 1 BGB – z. B. Verjährung, § 320 BGB; Verzicht des Hauptschuldners schadet Bürgen nicht, § 768 Abs. 2 BGB)\n  3. Einrede der Anfechtbarkeit (§ 770 Abs. 1 BGB; analog für andere Gestaltungsrechte wie Rücktritt/Minderung)\n  4. Einrede der Aufrechenbarkeit durch den Gläubiger (§ 770 Abs. 2 BGB)\n  5. Einrede der Vorausklage (§ 771 S. 1 BGB – ausgeschlossen bei selbstschuldnerischer Bürgschaft § 773 Abs. 1 Nr. 1 BGB oder Kaufmann § 349 HGB)\n\nIV. Rechtsfolge\n  1. Zahlungsanspruch des Gläubigers gegen den Bürgen aus § 765 Abs. 1 BGB\n  2. Bei Zahlung durch den Bürgen: Übergang der Hauptforderung samt akzessorischer Sicherheiten (§§ 774 Abs. 1, 412, 401 BGB) sowie Aufwendungsersatz aus Innenverhältnis (§ 670 BGB)",
      "source": "§§ 765–776 BGB, §§ 349, 350 HGB; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 7 & Schema Nr. 19 (S. 84–95, 105)"
    },
    {
      "id": "sr_bt_v_sc_03",
      "title": "Fristlose Kündigung wegen Mängeln der Mietsache (§ 543 Abs. 1, Abs. 2 S. 1 Nr. 1 BGB)",
      "body": "I. Wirksamer Mietvertrag (§ 535 BGB; bei Wohnraum i.V.m. § 549 Abs. 1 BGB)\n  1. Bestehendes Mietverhältnis (Prüfung meist inzident bei Mietzahlungs- oder Rückgabeanspruch)\n\nII. Wichtiger Grund: Nichtgewährung des vertragsgemäßen Gebrauchs (§ 543 Abs. 2 S. 1 Nr. 1 BGB)\n  1. Sach- oder Rechtsmangel i.S.d. § 535 Abs. 1 S. 2, § 536 BGB (bei Wohnraum auch erhebliche Gesundheitsgefährdung nach § 569 Abs. 1 BGB)\n  2. Unzumutbarkeit der Fortsetzung des Mietverhältnisses bis zum Ablauf der Kündigungsfrist\n\nIII. Erfolglose Abhilfefrist oder Abmahnung (§ 543 Abs. 3 S. 1 BGB)\n  1. Bestimmung einer angemessenen Frist zur Abhilfe durch den Mieter\n  2. Entbehrlichkeit der Fristsetzung (§ 543 Abs. 3 S. 2 BGB): Offensichtliche Aussichtslosigkeit (Nr. 1) oder besondere Gründe nach Interessenabwägung (Nr. 2)\n\nIV. Kein Ausschluss des Kündigungsrechts\n  1. Rechtzeitige Mängelanzeige des Mieters (§ 536c Abs. 2 S. 2 Nr. 3 BGB)\n  2. Keine Kenntnis bzw. grob fahrlässige Unkenntnis bei anfänglichem Mangel (§§ 543 Abs. 4 S. 1, 536b BGB)\n  3. Vertraglicher Ausschluss des Kündigungsrechts unwirksam (§§ 543 Abs. 4 S. 1, 536d; bei Wohnraum § 569 Abs. 5 S. 1 BGB)\n\nV. Wirksame Kündigungserklärung (§ 543 Abs. 1 BGB)\n  1. Bei Wohnraum zwingend Schriftform (§ 568 Abs. 1 BGB)\n\nVI. Rechtsfolgen\n  1. Beendigung des Mietverhältnisses mit sofortiger Wirkung (ex nunc)\n  2. Wegfall der künftigen Mietzahlungspflicht (§ 535 Abs. 2 BGB) und Rückgabepflicht des Mieters (§ 546 Abs. 1 BGB)",
      "source": "§§ 543, 536b, 536c, 568, 569 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 4 & Schema Nr. 10 (S. 44–45, 100–101)"
    },
    {
      "id": "sr_bt_v_sc_04",
      "title": "Kündigungsschutzklage (§§ 622, 623, 626 BGB, §§ 1, 4 KSchG)",
      "body": "I. Wirksame Kündigungserklärung und Form (§ 623 BGB)\n  1. Eindeutige Kündigungserklärung (empfangsbedürftige Willenserklärung, Zugang § 130 BGB)\n  2. Zwingende Schriftform (§ 623, § 126 BGB – elektronische Form ausdrücklich ausgeschlossen!)\n\nII. Anhörung des Betriebsrats (§ 102 BetrVG)\n  1. Sofern im Betrieb ein Betriebsrat besteht: Ordnungsgemäße Anhörung vor Ausspruch der Kündigung (sonst Unwirksamkeit, § 102 Abs. 1 S. 3 BetrVG)\n\nIII. Kein besonderer Kündigungsschutz\n  1. Kein Ausschluss oder fehlende behördliche Zustimmung (z. B. Betriebsräte § 15 KSchG, § 103 BetrVG; Mutterschutz § 17 MuSchG; Schwerbehinderung § 168 SGB IX)\n\nIV. Einhaltung der Klagefrist (§§ 4, 7, 13 KSchG)\n  1. Erhebung der Kündigungsschutzklage innerhalb von 3 Wochen nach Zugang der schriftlichen Kündigung (sonst Wirksamkeitsfiktion nach § 7 KSchG)\n\nV. Materielle Wirksamkeit der Kündigung\n  1. Außerordentliche Kündigung (§ 626 BGB)\n    a) Wichtiger Grund (§ 626 Abs. 1 BGB – zweistufig: an sich geeignet + Interessenabwägung; regelmäßig vorherige Abmahnung erforderlich)\n    b) Ausschlussfrist: 2 Wochen ab Kenntnis der maßgebenden Tatsachen (§ 626 Abs. 2 BGB)\n    c) Ggf. Umdeutung in ordentliche Kündigung (§ 140 BGB)\n  2. Ordentliche Kündigung (§ 622 BGB, § 1 KSchG)\n    a) Anwendbarkeit des KSchG: Betrieb mit regelmäßig mehr als 10 Beschäftigten (§ 23 Abs. 1 KSchG) und Wartezeit von mehr als 6 Monaten (§ 1 Abs. 1 KSchG)\n    b) Soziale Rechtfertigung (§ 1 Abs. 2 KSchG): Personen-, verhaltens- oder betriebsbedingte Gründe (inkl. Sozialauswahl § 1 Abs. 3 KSchG)\n    c) Bei Nichtanwendbarkeit des KSchG: Kündigung unter Einhaltung der Fristen des § 622 BGB (Grenze: §§ 138, 242 BGB)",
      "source": "§§ 622, 623, 626 BGB, §§ 1, 4, 7, 23 KSchG, § 102 BetrVG; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 5 (S. 60–61)"
    },
    {
      "id": "sr_bt_v_sc_05",
      "title": "Maklerlohn / Provisionsanspruch (§ 652 Abs. 1 BGB)",
      "body": "I. Wirksamer Maklervertrag (§ 652 Abs. 1 BGB)\n  1. Nachweis- oder Vermittlungsmaklervertrag (auch konkludent; stillschweigende Vergütungsvereinbarung nach § 653 BGB)\n  2. Formfrei (Ausnahme: § 311b Abs. 1 BGB bei faktischer Erwerbspflicht oder unwiderruflicher Vollmacht; Textform bei Wohnungsmaklervertrag § 656a BGB)\n  3. Kein Ausschluss bei Ehe-/Partnerschaftsvermittlung (§ 656 BGB – Naturalobligation; nicht für Online-Partnerbörsen)\n\nII. Maklertätigkeit\n  1. Nachweis der Gelegenheit zum Abschluss eines Vertrags oder Vermittlung des Vertrags\n\nIII. Wirksames Zustandekommen des Hauptvertrags mit dem Dritten (§ 652 Abs. 1 S. 1 BGB)\n  1. Wirksamer Hauptvertrag (anfängliche Nichtigkeitsgründe wie §§ 125, 134, 138, 142 BGB lassen Provisionsanspruch entfallen; bloß nachträglicher Rücktritt wegen Sachmängeln grundsätzlich nicht, außer es lag zugleich ein ex-tunc-Anfechtungsgrund vor)\n  2. Wirtschaftliche Kongruenz zwischen angetragenem und abgeschlossenem Hauptvertrag\n\nIV. Kausalität zwischen Maklertätigkeit und Vertragsschluss\n  1. Nachweis- oder Vermittlungstätigkeit war zumindest mitursächlich für den Abschluss des Hauptvertrags\n\nV. Kein Ausschluss des Provisionsanspruchs\n  1. Keine unzulässige wirtschaftliche Verflechtung zwischen Makler und Drittem (kein „Makeln in eigener Sache“)\n  2. Keine Verwirkung (§ 654 BGB)\n  3. Besonderheiten bei Wohnraum: Bestellerprinzip bei Wohnungsmiete (§ 2 Abs. 1a WoVermG) und Halbteilungsgrundsatz beim Kauf von Wohnungen/Einfamilienhäusern durch Verbraucher (§§ 656c, 656d BGB)",
      "source": "§§ 652–656d BGB, § 2 Abs. 1a WoVermG; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 6 (S. 80–82)"
    },
    {
      "id": "sr_bt_v_sc_06",
      "title": "Mietminderung wegen Mangels der Mietsache (§ 536 Abs. 1 BGB)",
      "body": "I. Wirksamer Mietvertrag (§ 535 BGB; bei Wohnraum i.V.m. § 549 Abs. 1 BGB)\n  1. Überlassung der Mietsache an den Mieter (vor Überlassung gilt allg. Schuldrecht)\n\nII. Sach- oder Rechtsmangel der Mietsache (§ 536 Abs. 1, 3 BGB)\n  1. Nachteilige Abweichung der tatsächlichen Beschaffenheit (Ist-Zustand) von der vertraglich geschuldeten Beschaffenheit (Soll-Zustand), die die Tauglichkeit zum vertragsgemäßen Gebrauch aufhebt oder mindert\n  2. Keine bloß unerhebliche Minderung der Tauglichkeit (§ 536 Abs. 1 S. 3 BGB)\n\nIII. Kein Ausschluss der Mietminderung\n  1. Rechtzeitige Mängelanzeige des Mieters (§ 536c Abs. 2 S. 2 Nr. 1 BGB)\n  2. Keine Kenntnis oder grob fahrlässige Unkenntnis bei Vertragsschluss bzw. vorbehaltlose Annahme in Kenntnis des Mangels (§ 536b BGB)\n  3. Kein wirksamer vertraglicher Ausschluss (bei Wohnraum unzulässig nach § 536 Abs. 4 BGB; Arglistgrenze § 536d BGB)\n  4. Mangel stammt nicht aus dem Verantwortungsbereich des Mieters\n\nIV. Rechtsfolgen\n  1. Automatische Minderung kraft Gesetzes (keine Minderungserklärung erforderlich!) – Berechnung nach der Bruttomiete inkl. Nebenkosten\n  2. Rückforderung zu viel gezahlter Miete nach § 812 Abs. 1 S. 1 Alt. 1 BGB (h.M.; a.A.: § 536 Abs. 1 BGB direkt)\n  3. Verjährung des Rückforderungsanspruchs: Regelmäßige Verjährung (§§ 195, 199 BGB, nicht § 548 BGB)",
      "source": "§§ 535, 536, 536b–536d, 549 Abs. 1 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 4 & Schema Nr. 8 (S. 42–43, 99–100)"
    },
    {
      "id": "sr_bt_v_sc_07",
      "title": "Minderung beim Kaufvertrag (§§ 437 Nr. 2 Alt. 2, 441 BGB)",
      "body": "I. Wirksamer Kaufvertrag (§ 433 BGB)\n  1. Zustandekommen und Wirksamkeit des Kaufvertrags\n\nII. Sach- oder Rechtsmangel bei Gefahrübergang (§§ 434, 435 BGB)\n  1. Abweichung von subjektiven (§ 434 Abs. 2), objektiven (§ 434 Abs. 3) oder Montageanforderungen (§ 434 Abs. 4) bzw. aliud-Lieferung (§ 434 Abs. 5) oder Rechtsmangel (§ 435 BGB)\n  2. Vorliegen bei Gefahrübergang (§§ 446, 447 BGB; beim Verbrauchsgüterkauf § 475 Abs. 2 und Beweislastumkehr nach § 477 BGB)\n\nIII. Erfolglose Fristsetzung zur Nacherfüllung (§ 441 Abs. 1 S. 1 i.V.m. § 323 Abs. 1 BGB)\n  1. Angemessene Frist zur Nacherfüllung erfolglos abgelaufen (beim Verbrauchsgüterkauf: Unterrichtung + angemessene Frist nach § 475d Abs. 1 Nr. 1 BGB)\n  2. Entbehrlichkeit der Fristsetzung (§ 323 Abs. 2, § 326 Abs. 5, § 440 BGB bzw. beim Verbrauchsgüterkauf § 475d Abs. 1 Nr. 2–5 BGB)\n  3. Besonderheit: Minderung ist im Gegensatz zum Rücktritt auch bei unerheblichem Mangel zulässig (§ 441 Abs. 1 S. 2 BGB!)\n\nIV. Minderungserklärung (§ 441 Abs. 1 S. 1 BGB)\n  1. Einseitige, empfangsbedürftige Gestaltungserklärung gegenüber dem Verkäufer (bedingungsfeindlich)\n\nV. Kein Ausschluss der Minderung\n  1. Keine alleinige oder weit überwiegende Verantwortlichkeit des Käufers und kein Annahmeverzug (§ 323 Abs. 6 BGB)\n  2. Kein wirksamer Gewährleistungsausschluss (§ 444 BGB; AGB §§ 309 Nr. 7, 8 lit. b; Verbrauchsgüterkauf § 476 BGB)\n  3. Keine Kenntnis oder grob fahrlässige Unkenntnis des Käufers (§ 442 BGB – nicht beim Verbrauchsgüterkauf, § 475 Abs. 3 S. 2 BGB!)\n  4. Kein Verlust wegen Verletzung der kaufmännischen Rügeobliegenheit (§ 377 HGB)\n  5. Keine Unwirksamkeit wegen Verjährung des Nacherfüllungsanspruchs (§§ 438 Abs. 5, 218 Abs. 1 BGB)\n\nVI. Rechtsfolgen (§ 441 Abs. 3, 4 BGB)\n  1. Herabsetzung des Kaufpreises nach § 441 Abs. 3 BGB (Geminderter Preis = vereinbarter Preis × tatsächlicher Wert / mangelfreier Wert)\n  2. Rückerstattung des zu viel gezahlten Betrags aus § 441 Abs. 4 S. 1 BGB (i.V.m. § 346 Abs. 1 BGB)",
      "source": "§§ 434, 435, 437 Nr. 2 Alt. 2, 441, 323, 440, 475d BGB; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 2 & Schema Nr. 3 (S. 23, 97–98)"
    },
    {
      "id": "sr_bt_v_sc_08",
      "title": "Nacherfüllung beim Kaufvertrag (§§ 437 Nr. 1, 439 Abs. 1 BGB)",
      "body": "I. Wirksamer Kaufvertrag (§ 433 BGB)\n  1. Einigung über Kaufsache und Kaufpreis (bei Waren mit digitalen Elementen §§ 475b ff. BGB beachten)\n\nII. Sach- oder Rechtsmangel (§§ 434, 435 BGB)\n  1. Sachmangel (§ 434 Abs. 1 BGB): Abweichung von subjektiven (§ 434 Abs. 2), objektiven (§ 434 Abs. 3) oder Montageanforderungen (§ 434 Abs. 4) oder aliud-Lieferung (§ 434 Abs. 5 BGB)\n  2. Rechtsmangel (§ 435 BGB): Dritte können Rechte in Bezug auf die Sache geltend machen\n\nIII. Mangel bei Gefahrübergang (§ 434 Abs. 1 BGB)\n  1. Zeitpunkt: Übergabe (§ 446 S. 1), Annahmeverzug (§ 446 S. 3) oder Versendungskauf (§ 447 Abs. 1 BGB – beim Verbrauchsgüterkauf grds. ausgeschlossen, § 475 Abs. 2 BGB)\n  2. Beweislastumkehr beim Verbrauchsgüterkauf (§ 477 Abs. 1 BGB: 1 Jahr; Tiere: 6 Monate)\n\nIV. Kein Ausschluss des Nacherfüllungsanspruchs\n  1. Keine Unmöglichkeit der gewählten Nacherfüllungsart (§ 275 Abs. 1 BGB – beim Stückkauf ggf. Nachlieferung nach hypothetischem Parteiwillen prüfen)\n  2. Keine berechtigte Einrede der Unverhältnismäßigkeit (§ 439 Abs. 4 BGB – relative vs. absolute Unverhältnismäßigkeit)\n  3. Kein wirksamer Gewährleistungsausschluss (§ 444 BGB; AGB § 309 Nr. 8 lit. b; Verbrauchsgüterkauf § 476 BGB)\n  4. Keine Kenntnis oder grob fahrlässige Unkenntnis des Käufers (§ 442 BGB – nicht beim Verbrauchsgüterkauf, § 475 Abs. 3 S. 2 BGB!)\n  5. Keine Verletzung der kaufmännischen Rügeobliegenheit (§ 377 HGB)\n  6. Keine Einrede der Verjährung (§ 438 BGB – regelmäßig 2 Jahre ab Ablieferung; bei Verbrauchsgüterkauf Ablaufhemmung nach § 475e Abs. 3 BGB)\n\nV. Rechtsfolgen (§ 439 Abs. 1–3, 6 BGB)\n  1. Wahlrecht des Käufers: Beseitigung des Mangels (Nachbesserung, Alt. 1) oder Lieferung einer mangelfreien Sache (Nachlieferung, Alt. 2)\n  2. Kostentragung durch den Verkäufer (§ 439 Abs. 2 BGB) inkl. Aus- und Einbaukosten (§ 439 Abs. 3 BGB)\n  3. Bei Nachlieferung: Rückgewähr der mangelhaften Sache (§ 439 Abs. 6 BGB; kein Nutzungsersatz beim Verbrauchsgüterkauf, § 475 Abs. 3 S. 1 BGB)",
      "source": "§§ 433, 434, 435, 437 Nr. 1, 439, 442, 444, 475–477 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 1 & Schema Nr. 1 (S. 8–21, 97)"
    },
    {
      "id": "sr_bt_v_sc_09",
      "title": "Nacherfüllung beim Werkvertrag (§§ 634 Nr. 1, 635 BGB)",
      "body": "I. Wirksamer Werkvertrag (§ 631 BGB)\n  1. Verpflichtung zur Herstellung eines bestimmten Erfolgs (Abgrenzung zum Dienstvertrag § 611 und Werklieferungsvertrag § 650 Abs. 1 BGB → Kaufrecht!)\n\nII. Sach- oder Rechtsmangel des Werkes (§ 633 BGB)\n  1. Sachmangel (§ 633 Abs. 2 BGB): Abweichung von vereinbarter Beschaffenheit, vertraglich vorausgesetzter oder gewöhnlicher Verwendung bzw. aliud / Zuwenig-Herstellung (§ 633 Abs. 2 S. 3 BGB)\n  2. Rechtsmangel (§ 633 Abs. 3 BGB)\n\nIII. Mangel im maßgeblichen Zeitpunkt (Abnahme, § 640 BGB)\n  1. Grundsatz: Vorliegen des Mangels bei Abnahme (§ 640 BGB) oder Vollendung (§ 646 BGB)\n  2. Ausnahmen (früherer Zeitpunkt): Fristablauf (§ 640 Abs. 2), Annahmeverzug (§ 644 Abs. 1 S. 2), treuwidrige Abnahmeverweigerung (§ 242) oder Versendungswerk (§§ 644 Abs. 2, 447 BGB)\n  3. Vor Abnahme: Mängelrechte nach BGH nur nach Fristsetzung und Ablehnung weiterer Erfüllung\n\nIV. Kein Ausschluss des Nacherfüllungsanspruchs\n  1. Keine Unmöglichkeit (§ 275 Abs. 1 BGB) und keine Unverhältnismäßigkeit der Kosten (§ 635 Abs. 3 BGB)\n  2. Keine vorbehaltlose Abnahme in Kenntnis des Mangels (§ 640 Abs. 3 BGB)\n  3. Kein wirksamer Gewährleistungsausschluss (§ 639 BGB; AGB § 309 Nr. 7, 8 lit. b BGB)\n  4. Keine Verjährung (§ 634a BGB – regelmäßig 2 Jahre, bei Bauwerken 5 Jahre ab Abnahme)\n\nV. Rechtsfolgen (§ 635 Abs. 1, 2, 4 BGB)\n  1. Anspruch auf Nacherfüllung nach Wahl des Unternehmers (!) – Mangelbeseitigung oder Neuherstellung (§ 635 Abs. 1 BGB)\n  2. Kostentragungspflicht des Unternehmers (§ 635 Abs. 2 BGB)",
      "source": "§§ 631, 633, 634 Nr. 1, 635, 634a, 639, 640 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 6 & Schema Nr. 12 (S. 71–73, 101–102)"
    },
    {
      "id": "sr_bt_v_sc_10",
      "title": "Ordentliche Kündigung einer Wohnung wegen Eigenbedarfs (§ 573 Abs. 2 Nr. 2 BGB)",
      "body": "I. Wirksamer Wohnraummietvertrag (§§ 535, 549 Abs. 1 BGB)\n  1. Unbefristetes Mietverhältnis (Anspruchsziel in der Klausur: Räumung und Herausgabe aus §§ 546 Abs. 1, 549 Abs. 1 BGB)\n\nII. Wirksame Kündigungserklärung (§ 568 Abs. 1 BGB)\n  1. Zwingende Schriftform (§ 568 Abs. 1, § 126 BGB)\n  2. Angabe der Gründe für das berechtigte Interesse im Kündigungsschreiben (§ 573 Abs. 3 S. 1 BGB)\n\nIII. Berechtigtes Interesse: Eigenbedarf (§ 573 Abs. 1, Abs. 2 Nr. 2 BGB)\n  1. Vermieter benötigt die Räume als Wohnung für sich, seine Familienangehörigen oder Angehörige seines Haushalts\n  2. Vernünftige und nachvollziehbare Gründe für den konkreten Wohnbedarf (keine Überprüfung der Lebensplanung durch Gericht; keine Rechtsmissbräuchlichkeit)\n  3. Keine Sperrfrist bei Umwandlung in Wohnungseigentum (§ 577a Abs. 1 BGB – mind. 3 Jahre)\n\nIV. Einhaltung der gesetzlichen Kündigungsfrist (§ 573c Abs. 1 BGB)\n  1. Spätestens am 3. Werktag eines Kalendermonats zum Ablauf des übernächsten Monats (Verlängerung nach 5 bzw. 8 Jahren Mietdauer um je 3 Monate)\n\nV. Kein wirksamer Widerspruch des Mieters wegen besonderer Härte (§ 574 BGB)\n  1. Form- und fristgerechter Widerspruch (§ 574b BGB)\n  2. Nicht zu rechtfertigende Härte für Mieter oder Familie (Abwägung unter Berücksichtigung der Grundrechte beider Seiten aus Art. 14 Abs. 1, Art. 2 Abs. 2 GG)\n\nVI. Rechtsfolge\n  1. Beendigung des Mietverhältnisses nach Ablauf der Kündigungsfrist → Räumungs- und Herausgabeanspruch des Vermieters aus §§ 546 Abs. 1, 549 Abs. 1 BGB",
      "source": "§§ 546 Abs. 1, 549 Abs. 1, 568, 573, 573c, 574, 577a BGB; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 4 & Schema Nr. 11 (S. 51–52, 101)"
    },
    {
      "id": "sr_bt_v_sc_11",
      "title": "Rücktritt und Minderung beim Werkvertrag (§§ 634 Nr. 3, 323, 326 Abs. 5, 636, 638 BGB)",
      "body": "I. Wirksamer Werkvertrag (§ 631 BGB)\n  1. Gegenseitiger Werkvertrag\n\nII. Sach- oder Rechtsmangel im maßgeblichen Zeitpunkt (§§ 633, 640, 644, 646 BGB)\n  1. Mangel nach § 633 Abs. 2 oder Abs. 3 BGB\n  2. Vorliegen bei Abnahme (§ 640) bzw. Vollendung (§ 646) oder früherem Gefahrübergang (§ 640 Abs. 2, § 644 Abs. 1 S. 2, Abs. 2 BGB)\n\nIII. Erfolglose Fristsetzung zur Nacherfüllung (§ 323 Abs. 1 BGB)\n  1. Ablauf einer vom Besteller bestimmten angemessenen Frist\n  2. Entbehrlichkeit der Fristsetzung: Ernsthafte Verweigerung (§ 323 Abs. 2 Nr. 1), relatives Fixgeschäft (Nr. 2), besondere Umstände (Nr. 3), Unmöglichkeit (§ 326 Abs. 5) oder Unverhältnismäßigkeit/Fehlschlagen/Unzumutbarkeit (§ 636 BGB)\n\nIV. Gestaltungserklärung\n  1. Rücktrittserklärung (§ 349 BGB) oder Minderungserklärung (§ 638 Abs. 1 S. 1 BGB)\n\nV. Kein Ausschluss\n  1. Bei Rücktritt: Mangel darf nicht unerheblich sein (§ 323 Abs. 5 S. 2 BGB – bei Minderung dagegen zulässig, § 638 Abs. 1 S. 2 BGB!)\n  2. Keine alleinige oder weit überwiegende Verantwortlichkeit des Bestellers und kein Annahmeverzug (§ 323 Abs. 6 BGB)\n  3. Keine vorbehaltlose Abnahme in Kenntnis des Mangels (§ 640 Abs. 3 BGB), kein wirksamer Gewährleistungsausschluss (§ 639 BGB) und keine Unwirksamkeit wegen Verjährung (§§ 634a Abs. 4, 5, 218 BGB)\n\nVI. Rechtsfolgen\n  1. Bei Rücktritt: Umwandlung in Rückgewährschuldverhältnis (§§ 346 ff. BGB – Rückzahlung des Werklohns Zug um Zug gegen Herausgabe/Wertersatz)\n  2. Bei Minderung: Herabsetzung des Werklohns (§ 638 Abs. 3 BGB) und Erstattung des Mehrbetrags (§§ 638 Abs. 4, 346 Abs. 1 BGB)",
      "source": "§§ 633, 634 Nr. 3, 636, 638, 323, 326 Abs. 5, 346 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 6 & Schemata Nr. 14–15 (S. 71–73, 102–103)"
    },
    {
      "id": "sr_bt_v_sc_12",
      "title": "Rücktritt vom Kaufvertrag bei Nicht- oder Schlechtleistung (§§ 437 Nr. 2 Alt. 1, 440, 323, 346 Abs. 1 BGB)",
      "body": "I. Wirksamer Kaufvertrag (§ 433 BGB)\n  1. Gegenseitiger Kaufvertrag\n\nII. Sach- oder Rechtsmangel bei Gefahrübergang (§§ 434, 435, 446, 447 BGB)\n  1. Vorliegen eines Sach- oder Rechtsmangels im Zeitpunkt des Gefahrübergangs (beim Verbrauchsgüterkauf: §§ 475 Abs. 2, 477 BGB)\n\nIII. Erfolglose Fristsetzung zur Nacherfüllung (§ 323 Abs. 1 BGB)\n  1. Bestimmung einer angemessenen Frist zur Nacherfüllung und erfolgloser Ablauf (beim Verbrauchsgüterkauf genügt Mitteilung des Mangels + Ablauf einer angemessenen Frist, § 475d Abs. 1 Nr. 1 BGB)\n  2. Entbehrlichkeit der Fristsetzung: § 323 Abs. 2 Nr. 1–3 BGB, § 440 BGB (Verweigerung nach § 439 Abs. 4, Fehlschlagen nach zwei erfolglosen Nachbesserungsversuchen, Unzumutbarkeit) bzw. beim Verbrauchsgüterkauf § 475d Abs. 1 Nr. 2–5 BGB\n\nIV. Rücktrittserklärung (§ 349 BGB)\n  1. Ausdrückliche oder konkludente Gestaltungserklärung gegenüber dem Verkäufer (z. B. „ich will mein Geld zurück“)\n\nV. Kein Ausschluss des Rücktritts\n  1. Keine Unerheblichkeit der Pflichtverletzung (§ 323 Abs. 5 S. 2 BGB – i.d.R. Erheblichkeit ab 5 % Mängelbeseitigungskosten; bei Teilleistung Interessenwegfall nach § 323 Abs. 5 S. 1 BGB)\n  2. Keine alleinige oder weit überwiegende Verantwortlichkeit des Käufers und kein Annahmeverzug (§ 323 Abs. 6 BGB)\n  3. Kein wirksamer Gewährleistungsausschluss (§§ 444, 476, 309 Nr. 8 lit. b BGB), keine Kenntnis (§ 442; nicht bei Verbraucher § 475 Abs. 3 S. 2 BGB), keine Rügeverletzung (§ 377 HGB), keine Unwirksamkeit wegen Verjährung (§§ 438 Abs. 4, 218 BGB)\n\nVI. Rechtsfolgen (§§ 346 ff. BGB)\n  1. Rückgewähr des Kaufpreises und der Kaufsache sowie Herausgabe gezogener Nutzungen (§ 346 Abs. 1 BGB) Zug um Zug (§ 348 BGB)\n  2. Ggf. Wertersatz bei Unmöglichkeit/Verschlechterung (§ 346 Abs. 2, 3 BGB)",
      "source": "§§ 434, 437 Nr. 2 Alt. 1, 440, 475d, 323, 346–349 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 2 & Schema Nr. 2 (S. 22–23, 97)"
    },
    {
      "id": "sr_bt_v_sc_13",
      "title": "Rücktritt vom Kaufvertrag wegen Unmöglichkeit der Nacherfüllung (§ 346 Abs. 1 i.V.m. §§ 437 Nr. 2 Alt. 1, 326 Abs. 5, 323 BGB)",
      "body": "I. Wirksamer Kaufvertrag (§ 433 BGB)\n  1. Gegenseitiger Kaufvertrag\n\nII. Sach- oder Rechtsmangel bei Gefahrübergang (§§ 434, 435, 446, 447 BGB)\n  1. Sach- oder Rechtsmangel bestand bei Gefahrübergang (beim Verbrauchsgüterkauf: §§ 475 Abs. 2, 477 BGB)\n\nIII. Ausschluss der Nacherfüllung nach § 275 Abs. 1–3 BGB (§ 326 Abs. 5 BGB)\n  1. Unbehebbarer Mangel: Beide Arten der Nacherfüllung (Nachbesserung und Nachlieferung) sind unmöglich (§ 275 Abs. 1 BGB – z. B. Unfallwageneigenschaft bei einem gebrauchten Stückkauf) oder rechtmäßig verweigert (§ 275 Abs. 2, 3 BGB)\n  2. Folge nach § 326 Abs. 5 BGB: Fristsetzung zur Nacherfüllung nach § 323 Abs. 1 BGB ist entbehrlich! (Kein Vertretenmüssen erforderlich)\n\nIV. Rücktrittserklärung (§ 349 BGB)\n  1. Einseitige, empfangsbedürftige Gestaltungserklärung gegenüber dem Verkäufer\n\nV. Kein Ausschluss des Rücktritts\n  1. Mangel nicht bloß unerheblich (§§ 326 Abs. 5 Hs. 2, 323 Abs. 5 S. 2 BGB)\n  2. Keine alleinige oder weit überwiegende Verantwortlichkeit des Käufers und kein Annahmeverzug (§ 323 Abs. 6 BGB)\n  3. Kein Gewährleistungsausschluss (§§ 444, 476), keine Kenntnis (§ 442; außer Verbraucher § 475 Abs. 3 S. 2), kein Rügeverlust (§ 377 HGB), keine Verjährung (§§ 438 Abs. 4, 218 BGB)\n\nVI. Rechtsfolgen (§§ 346 ff. BGB)\n  1. Rückgewähr des gezahlten Kaufpreises und der mangelhaften Kaufsache samt gezogener Nutzungen (§ 346 Abs. 1 BGB) Zug um Zug (§ 348 BGB)\n  2. Schadensersatz neben dem Rücktritt bleibt möglich (§ 325 BGB)",
      "source": "§§ 346 Abs. 1, 437 Nr. 2 Alt. 1, 326 Abs. 5, 323, 275 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 1–2 & Schema Nr. 2 (S. 14, 22, 97)"
    },
    {
      "id": "sr_bt_v_sc_14",
      "title": "Schadens- und Aufwendungsersatz bei Mängeln der Mietsache (§ 536a BGB)",
      "body": "I. Wirksamer Mietvertrag (§ 535 BGB; bei Wohnraum i.V.m. § 549 Abs. 1 BGB)\n  1. Überlassung der Mietsache (bei anfänglichem Mangel nach h.M. auch vor Überlassung vorrangig vor § 311a Abs. 2 BGB)\n\nII. Sach- oder Rechtsmangel der Mietsache (§ 535 Abs. 1 S. 2, § 536 Abs. 1, 3 BGB)\n  1. Nachteilige Abweichung der Ist- von der Soll-Beschaffenheit\n\nIII. Besonderer Haftungstatbestand des § 536a Abs. 1 BGB\n  1. Anfänglicher Mangel (§ 536a Abs. 1 Alt. 1 BGB): Mangel bestand schon bei Vertragsschluss → verschuldensunabhängige Garantiehaftung!\n  2. Nachträglicher Mangel (§ 536a Abs. 1 Alt. 2 BGB): Mangel entsteht erst später und Vermieter hat dies zu vertreten (§§ 276, 278 BGB)\n  3. Verzug des Vermieters mit der Mängelbeseitigung (§ 536a Abs. 1 Alt. 3 i.V.m. § 286 BGB): Fälliger Mangelbeseitigungsanspruch, Mahnung und Vertretenmüssen der Verzögerung\n\nIV. Kein Ausschluss\n  1. Rechtzeitige Mängelanzeige (§ 536c Abs. 2 S. 2 Nr. 2 BGB)\n  2. Keine Kenntnis oder grob fahrlässige Unkenntnis bei Vertragsschluss bzw. vorbehaltlose Annahme (§ 536b BGB)\n  3. Kein wirksamer Haftungsausschluss (§ 536d BGB; AGB § 309 Nr. 7 BGB)\n  4. Keine Verjährung (§§ 195, 199 BGB; Aufwendungsersatz nach § 536a Abs. 2 verjährt aber in 6 Monaten nach § 548 Abs. 2 BGB!)\n\nV. Rechtsfolgen\n  1. Schadensersatz für Mangel- und Mangelfolgeschäden (§§ 249 ff. BGB)\n  2. Bei Selbstvornahme nach Verzug oder zur umgehenden Erhaltung: Aufwendungsersatz aus § 536a Abs. 2 Nr. 1, 2 BGB",
      "source": "§§ 536a, 536b–536d, 548 Abs. 2 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 4 & Schema Nr. 9 (S. 44, 100)"
    },
    {
      "id": "sr_bt_v_sc_15",
      "title": "Schadensersatz neben der Leistung bei mangelhafter Kaufsache (§§ 437 Nr. 3, 280 Abs. 1 BGB)",
      "body": "I. Wirksamer Kaufvertrag (§ 433 BGB)\n  1. Vertragliches Schuldverhältnis\n\nII. Pflichtverletzung: Sach- oder Rechtsmangel bei Gefahrübergang (§§ 433 Abs. 1 S. 2, 434, 435 BGB)\n  1. Vorliegen eines Sach- oder Rechtsmangels im Zeitpunkt des Gefahrübergangs (§§ 446, 447 BGB; Verbrauchsgüterkauf: §§ 475 Abs. 2, 477 BGB)\n\nIII. Vertretenmüssen des Verkäufers (§ 280 Abs. 1 S. 2 BGB)\n  1. Vermutung des Vertretenmüssens (Exkulpation durch Verkäufer erforderlich)\n  2. Maßstab: § 276 BGB (Vorsatz, Fahrlässigkeit, Garantie) und § 278 BGB (Hersteller ist grds. kein Erfüllungsgehilfe des Verkäufers!)\n\nIV. Kausaler Schaden neben der Leistung (§§ 249 ff. BGB)\n  1. Mangelfolgeschaden: Schaden an sonstigen Rechtsgütern oder am übrigen Vermögen des Käufers (Integritätsinteresse – z. B. durch explodierenden Kessel zerstörte Maschinen)\n  2. Abgrenzung zum Mangelschaden: Schaden würde auch bei hypothetischer rechtzeitiger Nacherfüllung nicht entfallen → keine Fristsetzung erforderlich!\n\nV. Kein Ausschluss\n  1. Kein wirksamer Haftungsausschluss (§ 444 BGB; AGB § 309 Nr. 7; beim Verbrauchsgüterkauf ist Schadensersatz nach § 476 Abs. 3 BGB grundsätzlich abdingbar, Grenze aber §§ 307 ff. BGB!)\n  2. Keine Kenntnis (§ 442; nicht beim Verbrauchsgüterkauf § 475 Abs. 3 S. 2 BGB), keine Verletzung von § 377 HGB, keine Verjährung (§ 438 BGB)",
      "source": "§§ 434, 437 Nr. 3, 280 Abs. 1, 276, 438 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 2 & Schema Nr. 7 (S. 25–26, 99)"
    },
    {
      "id": "sr_bt_v_sc_16",
      "title": "Schadensersatz statt der Leistung bei behebbarem Sachmangel (§§ 437 Nr. 3, 280 Abs. 1, 3, 281 Abs. 1 BGB)",
      "body": "I. Wirksamer Kaufvertrag (§ 433 BGB)\n  1. Vertragliches Schuldverhältnis\n\nII. Sach- oder Rechtsmangel bei Gefahrübergang (§§ 434, 435, 446, 447 BGB)\n  1. Mangel im Zeitpunkt des Gefahrübergangs (Verbrauchsgüterkauf: §§ 475 Abs. 2, 477 BGB)\n  2. Behebbarer Mangel (Nacherfüllung noch möglich; Abgrenzung zu §§ 283, 311a Abs. 2 BGB)\n\nIII. Erfolglose Fristsetzung zur Nacherfüllung (§ 281 Abs. 1 S. 1 BGB)\n  1. Bestimmung einer angemessenen Frist und erfolgloser Ablauf (Verbrauchsgüterkauf: Mitteilung + angemessene Frist nach § 475d Abs. 1 Nr. 1, Abs. 2 BGB)\n  2. Entbehrlichkeit der Fristsetzung (§§ 281 Abs. 2, 440 BGB bzw. § 475d Abs. 1 Nr. 2–5 BGB)\n\nIV. Vertretenmüssen des Verkäufers (§ 280 Abs. 1 S. 2 BGB)\n  1. Vermutet; Bezugspunkt ist der ursprüngliche Mangel oder die Nichtvornahme der Nacherfüllung innerhalb der Frist\n\nV. Kein Ausschluss\n  1. Kein wirksamer Ausschluss (§§ 444, 476 Abs. 3, 309 Nr. 7, 8 lit. b BGB), keine Kenntnis (§ 442 / § 475 Abs. 3 S. 2), kein Rügeverlust (§ 377 HGB), keine Verjährung (§ 438 BGB)\n\nVI. Kausaler Mangelschaden (§§ 249 ff. BGB)\n  1. Kleiner Schadensersatz: Behalten der Sache + Ersatz des Minderwerts bzw. der (im Kaufrecht auch fiktiven!) Mängelbeseitigungskosten (ohne USt analog § 249 Abs. 2 S. 2 BGB)\n  2. Großer Schadensersatz (statt der ganzen Leistung): Nur bei nicht unerheblichem Mangel (§ 281 Abs. 1 S. 3 BGB); Rückgewähr der Kaufsache (§§ 281 Abs. 5, 346 ff. BGB)\n  3. Alternativ: Ersatz vergeblicher Aufwendungen (§§ 437 Nr. 3, 284 BGB)",
      "source": "§§ 434, 437 Nr. 3, 280 Abs. 1, 3, 281, 440, 475d BGB; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 2 & Schema Nr. 6 (S. 24–25, 99)"
    },
    {
      "id": "sr_bt_v_sc_17",
      "title": "Schadensersatz und Aufwendungsersatz beim Werkvertrag (§§ 634 Nr. 4, 280, 281, 283, 311a, 284 BGB)",
      "body": "I. Wirksamer Werkvertrag (§ 631 BGB)\n  1. Vertragliches Schuldverhältnis\n\nII. Sach- oder Rechtsmangel im maßgeblichen Zeitpunkt (§§ 633, 640, 644, 646 BGB)\n  1. Mangel nach § 633 Abs. 2 oder Abs. 3 BGB bei Abnahme bzw. Gefahrübergang\n\nIII. Zusätzliche Voraussetzungen je nach Schadensart (Rechtsgrundverweisung!)\n  1. Mangelfolgeschaden / Schadensersatz neben der Leistung (§§ 634 Nr. 4, 280 Abs. 1 BGB): Keine Fristsetzung erforderlich\n  2. Behebbarer Mangelschaden (§§ 634 Nr. 4, 280 Abs. 1, 3, 281 Abs. 1 BGB): Erfolglose Fristsetzung zur Nacherfüllung (Ausnahmen: §§ 281 Abs. 2, 636 BGB)\n  3. Nachträglich unbehebbarer Mangel (§§ 634 Nr. 4, 280 Abs. 1, 3, 283 S. 1 BGB): Unmöglichkeit nach Vertragsschluss (§ 275 BGB); keine Frist nötig\n  4. Anfänglich unbehebbarer Mangel (§§ 634 Nr. 4, 311a Abs. 2 BGB): Unmöglichkeit schon bei Vertragsschluss (§ 275 BGB); keine Frist nötig\n  5. Vergebliche Aufwendungen (§§ 634 Nr. 4, 284 BGB): Anstelle des Schadensersatzes statt der Leistung\n\nIV. Vertretenmüssen des Unternehmers (§ 280 Abs. 1 S. 2 bzw. § 311a Abs. 2 S. 2 BGB)\n  1. Wird vermutet (Maßstab §§ 276, 278 BGB)\n\nV. Kein Ausschluss\n  1. Keine vorbehaltlose Abnahme in Kenntnis des Mangels (§ 640 Abs. 3 BGB – gilt jedoch nach dem Wortlaut nicht für § 634 Nr. 4 BGB!)\n  2. Kein wirksamer Gewährleistungsausschluss (§ 639, § 309 Nr. 7 BGB) und keine Verjährung (§ 634a BGB)\n\nVI. Kausaler Schaden (§§ 249 ff. BGB)\n  1. Besonderheit im Werkvertragsrecht (BGH VII ZR 46/17): Kein Ersatz fiktiver Mängelbeseitigungskosten! Ohne tatsächliche Beseitigung nur Ersatz der Vermögensdifferenz (Minderwert)\n  2. Großer Schadensersatz statt der ganzen Leistung nur bei erheblichem Mangel (§ 281 Abs. 1 S. 3 BGB)",
      "source": "§§ 633, 634 Nr. 4, 634a, 636, 280–284, 311a BGB; BGHZ 218, 1 (VII ZR 46/17); Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 6 & Schemata Nr. 16–18 (S. 71–73, 103–105)"
    },
    {
      "id": "sr_bt_v_sc_18",
      "title": "Schadensersatz wegen Reisemangels (§§ 651i Abs. 1, Abs. 3 Nr. 7, 651n BGB)",
      "body": "I. Wirksamer Pauschalreisevertrag (§ 651a Abs. 1, 2 BGB)\n  1. Gesamtheit von mindestens zwei verschiedenen Arten von Reiseleistungen (§ 651a Abs. 2, 3 BGB; auch „click-through-Buchung“ nach § 651c BGB)\n  2. Vertragspartner ist Reiseveranstalter (Abgrenzung zum bloßen Reisevermittler, §§ 651v, 651w BGB)\n\nII. Reisemangel (§ 651i Abs. 2 BGB)\n  1. Abweichung von der vereinbarten Beschaffenheit (§ 651i Abs. 2 S. 1 BGB) oder fehlende Eignung für den vertraglich vorausgesetzten bzw. gewöhnlichen Nutzen (§ 651i Abs. 2 S. 2 BGB) oder Nichtverschaffung/unangemessene Verzögerung (§ 651i Abs. 2 S. 3 BGB)\n  2. Abgrenzung zu bloßen Unannehmlichkeiten und allgemeinem Lebensrisiko\n\nIII. Unverzügliche Mängelanzeige des Reisenden (§ 651o BGB)\n  1. Schuldhaftes Unterlassen der Anzeige schließt Schadensersatz aus, soweit der Veranstalter deswegen keine Abhilfe schaffen konnte (§ 651o Abs. 2 S. 2 BGB)\n\nIV. Kein Ausschluss der Verantwortlichkeit des Reiseveranstalters (§ 651n Abs. 1 BGB)\n  1. Grundsätzlich verschuldensunabhängige Haftung (keine Differenzierung zwischen Schadensersatz statt/neben der Leistung!)\n  2. Exkulpationsgründe des Reiseveranstalters (§ 651n Abs. 1 Nr. 1–3 BGB): Mangel ist vom Reisenden verschuldet (Nr. 1), von einem unbeteiligten Dritten verschuldet und unvorhersehbar/unvermeidbar (Nr. 2) oder durch unvermeidbare, außergewöhnliche Umstände verursacht (Nr. 3)\n\nV. Kein Ausschluss / Keine Verjährung\n  1. Verjährung in 2 Jahren ab vertraglichem Reiseende (§ 651j BGB); Abweichung zulasten des Reisenden unwirksam (§ 651y BGB)\n\nVI. Rechtsfolgen (§ 651n Abs. 1, 2 BGB)\n  1. Ersatz des materiellen Schadens (§§ 249 ff. BGB – ggf. Anrechnung nach § 651p Abs. 3 BGB) oder Aufwendungsersatz (§ 284 BGB)\n  2. Entschädigung in Geld für nutzlos aufgewendete Urlaubszeit bei Vereitelung oder erheblicher Beeinträchtigung der Reise (§ 651n Abs. 2 BGB)",
      "source": "§§ 651a, 651i, 651j, 651n, 651o, 651y BGB; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 6 (S. 76–80); Grüneberg, BGB, § 651n"
    },
    {
      "id": "sr_bt_v_sc_19",
      "title": "Selbstvornahme beim Werkvertrag (§§ 634 Nr. 2, 637 Abs. 1 BGB)",
      "body": "I. Wirksamer Werkvertrag (§ 631 BGB)\n  1. Vertragliches Schuldverhältnis\n\nII. Sach- oder Rechtsmangel im maßgeblichen Zeitpunkt (§§ 633, 640, 644, 646 BGB)\n  1. Vorliegen eines Mangels nach § 633 Abs. 2 oder Abs. 3 BGB bei Abnahme bzw. Gefahrübergang\n\nIII. Erfolglose Fristsetzung zur Nacherfüllung (§ 637 Abs. 1 BGB)\n  1. Bestimmung einer angemessenen Frist durch den Besteller und erfolgloser Ablauf\n  2. Entbehrlichkeit der Fristsetzung (§ 637 Abs. 2 i.V.m. § 323 Abs. 2 BGB): Ernsthafte Verweigerung, relatives Fixgeschäft, besondere Umstände, Fehlschlagen oder Unzumutbarkeit der Nacherfüllung\n\nIV. Keine berechtigte Verweigerung der Nacherfüllung durch den Unternehmer (§ 637 Abs. 1 Hs. 2 BGB)\n  1. Keine Unverhältnismäßigkeit i.S.d. § 635 Abs. 3 BGB und keine Unmöglichkeit nach § 275 Abs. 1 BGB (bei Unmöglichkeit kann auch der Besteller nicht selbst beseitigen!)\n\nV. Kein Ausschluss\n  1. Keine vorbehaltlose Abnahme in Kenntnis des Mangels (§ 640 Abs. 3 BGB)\n  2. Kein wirksamer Gewährleistungsausschluss (§ 639, § 309 Nr. 8 lit. b BGB) und keine Verjährung (§ 634a BGB)\n\nVI. Rechtsfolgen (§ 637 Abs. 1, 3 BGB)\n  1. Anspruch auf Ersatz der zur Mängelbeseitigung erforderlichen Aufwendungen (auch Eigenarbeit nach § 287 ZPO; Freistellung nach § 257 BGB) – kein Verschulden des Unternehmers erforderlich!\n  2. Anspruch auf Kostenvorschuss bereits vor Durchführung der Selbstvornahme (§ 637 Abs. 3 BGB)",
      "source": "§§ 633, 634 Nr. 2, 635 Abs. 3, 637, 640 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 6 & Schema Nr. 13 (S. 71, 73, 102)"
    },
    {
      "id": "sr_bt_v_sc_20",
      "title": "Unmöglichkeit bei mangelhafter Leistung im Kaufrecht (§§ 437 Nr. 3, 311a Abs. 2 / §§ 280 Abs. 1, 3, 283 S. 1 BGB)",
      "body": "I. Wirksamer Kaufvertrag (§ 433 BGB)\n  1. Vertrag bleibt trotz anfänglicher Unbehebbarkeit des Mangels wirksam (§ 311a Abs. 1 BGB)\n\nII. Sach- oder Rechtsmangel bei Gefahrübergang (§§ 434, 435, 446, 447 BGB)\n  1. Vorliegen eines Sach- oder Rechtsmangels im Zeitpunkt des Gefahrübergangs (Verbrauchsgüterkauf: §§ 475 Abs. 2, 477 BGB)\n\nIII. Unmöglichkeit der Nacherfüllung (§ 275 Abs. 1–3 BGB) und zeitliche Abgrenzung\n  1. Beide Arten der Nacherfüllung (Nachbesserung und Nachlieferung) sind ausgeschlossen (§ 275 Abs. 1–3 BGB) – keine Fristsetzung erforderlich!\n  2. Anfängliche Unmöglichkeit (§ 311a Abs. 2 BGB): Mangel war bereits bei Vertragsschluss unbehebbar (z. B. Unfallschaden beim Gebrauchtwagen)\n  3. Nachträgliche Unmöglichkeit (§§ 280 Abs. 1, 3, 283 S. 1 BGB): Unbehebbarkeit tritt erst nach Vertragsschluss ein\n\nIV. Vertretenmüssen des Verkäufers (wird vermutet!)\n  1. Bei § 311a Abs. 2 S. 2 BGB: Kenntnis oder zu vertretende Unkenntnis des Leistungshindernisses bei Vertragsschluss\n  2. Bei § 280 Abs. 1 S. 2, § 283 BGB: Vertretenmüssen der nachträglichen Unmöglichkeit der Nacherfüllung (§§ 276, 278 BGB)\n\nV. Kein Ausschluss\n  1. Kein wirksamer Gewährleistungsausschluss (§§ 444, 476 Abs. 3, 309 Nr. 7 BGB), keine Kenntnis (§ 442 / § 475 Abs. 3 S. 2), kein Rügeverlust (§ 377 HGB), keine Verjährung (§ 438 BGB)\n\nVI. Rechtsfolgen (§§ 249 ff. BGB)\n  1. Schadensersatz statt der Leistung (positives Interesse); großer Schadensersatz statt der ganzen Leistung nur bei nicht unerheblichem Mangel (§§ 311a Abs. 2 S. 3 / 283 S. 2, 281 Abs. 1 S. 3 BGB) mit Rückgewähr der Kaufsache (§§ 281 Abs. 5, 346 ff. BGB)\n  2. Alternativ: Aufwendungsersatz (§§ 437 Nr. 3, 284 BGB)",
      "source": "§§ 434, 437 Nr. 3, 311a Abs. 2, 280 Abs. 1, 3, 283 S. 1, 275 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 2 & Schemata Nr. 4–5 (S. 24, 98–99)"
    },
    {
      "id": "sr_bt_v_sc_21",
      "title": "Vermieterpfandrecht (§§ 562 ff. BGB)",
      "body": "I. Wirksamer Miet- oder Pachtvertrag (§ 535, § 578 Abs. 1, 2, § 581 Abs. 2 BGB)\n  1. Mietvertrag über Wohnraum, Grundstücke oder Gewerberäume (nicht bewegliche Sachen)\n\nII. Gesicherte Forderung des Vermieters aus dem Mietverhältnis (§ 562 Abs. 1, 2 BGB)\n  1. Bestehende Forderungen sowie künftige Mieten für das laufende und das folgende Mietjahr (nicht künftige Entschädigungsforderungen, § 562 Abs. 2 BGB)\n\nIII. Eingebrachte Sache im Eigentum des Mieters (§ 562 Abs. 1 S. 1 BGB)\n  1. Einbringung: Sache gelangt mit Willen des Mieters nicht nur vorübergehend in den Mietraum\n  2. Eigentum des Mieters (kein gutgläubiger Erwerb des Vermieterpfandrechts! Aber Entstehung am Anwartschaftsrecht des Mieters möglich)\n  3. Pfändbarkeit der Sache (§ 562 Abs. 1 S. 2 BGB i.V.m. § 811 ZPO)\n\nIV. Kein Erlöschen des Vermieterpfandrechts (§ 562a BGB)\n  1. Erlischt bei Entfernung der Sache vom Grundstück, außer sie erfolgt ohne Wissen oder unter Widerspruch des Vermieters (Rückausnahme: regelmäßiger Geschäftsbetrieb oder gewöhnliche Lebensverhältnisse)\n\nV. Rechtsfolgen\n  1. Gesetzliches besitzloses Pfandrecht (§§ 1257, 1204 ff. BGB) mit Selbsthilferecht des Vermieters (§ 562b BGB) und Recht zur abgesonderten Befriedigung",
      "source": "§§ 562–562d, 578, 1257 BGB, § 811 ZPO; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 4 (S. 50–51)"
    },
    {
      "id": "sr_bt_v_sc_22",
      "title": "Werkunternehmerpfandrecht (§ 647 BGB)",
      "body": "I. Wirksamer Werkvertrag (§ 631 BGB)\n  1. Bestehender Werkvertrag über Herstellung oder Ausbesserung einer beweglichen Sache\n\nII. Fällige oder künftige Forderung des Unternehmers aus dem Werkvertrag\n  1. Insbesondere Werklohnanspruch (§ 631 Abs. 1 BGB)\n\nIII. Hergestellte oder ausgebesserte bewegliche Sache im Besitz des Unternehmers\n  1. Unmittelbarer oder mittelbarer Besitz des Werkunternehmers an der Sache (Besitzpfandrecht)\n\nIV. Eigentum des Bestellers an der Sache (§ 647 BGB)\n  1. Grundsatz: Besteller muss Eigentümer sein (kein gutgläubiger Erwerb nach §§ 1257, 1207 BGB nach h.M., da § 1257 nur bereits entstandene gesetzliche Pfandrechte erfasst!)\n  2. Ausnahme 1: Erwerb am Anwartschaftsrecht des Bestellers (z. B. Vorbehaltskäufer)\n  3. Ausnahme 2: Vertragliches Pfandrecht in AGB → gutgläubiger Erwerb nach §§ 1207, 932 BGB möglich (h.M.)\n  4. Auffangschutz: Zurückbehaltungsrecht wegen notwendiger Verwendungen aus §§ 994, 1000 BGB\n\nV. Rechtsfolge\n  1. Gesetzliches Pfandrecht (§§ 1257, 1204 ff. BGB) zur Sicherung und Verwertung der Werklohnforderung",
      "source": "§§ 647, 1257, 1204 ff. BGB; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 6 (S. 75–76)"
    }
  ],
  "definitionen": [
    {
      "id": "sr_bt_v_def_01",
      "title": "Abnahme (§ 640 BGB)",
      "body": "Die körperliche Hinnahme des hergestellten Werkes durch den Besteller, verbunden mit der ausdrücklichen oder konkludenten Billigung als im Wesentlichen vertragsgemäße Leistung.",
      "source": "§ 640 Abs. 1 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 6 (S. 73); Grüneberg, BGB, § 640"
    },
    {
      "id": "sr_bt_v_def_02",
      "title": "Anleitung (§ 434 Abs. 2 Nr. 3 BGB)",
      "body": "Jede dem Käufer geschuldete Gebrauchsanweisung, Bedienungs-, Montage- oder Installationsanleitung, die für die ordnungsgemäße Einrichtung, Nutzung oder Wartung der Kaufsache erforderlich oder vertraglich vereinbart ist.",
      "source": "§ 434 Abs. 2 S. 1 Nr. 3, Abs. 3 S. 1 Nr. 3, Abs. 4 BGB; Grüneberg, BGB, § 434; MüKoBGB/Maultzsch, § 434"
    },
    {
      "id": "sr_bt_v_def_03",
      "title": "Arbeitnehmer (§ 611a Abs. 1 S. 1 BGB)",
      "body": "Wer aufgrund eines privatrechtlichen Vertrags im Dienste eines anderen zur Leistung weisungsgebundener, fremdbestimmter Arbeit in persönlicher Abhängigkeit verpflichtet ist.",
      "source": "§ 611a Abs. 1 S. 1 BGB (Legaldefinition); Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 5 (S. 59)"
    },
    {
      "id": "sr_bt_v_def_04",
      "title": "Auftrag & Geschäft (§ 662 BGB)",
      "body": "Vertrag, durch den sich der Beauftragte verpflichtet, ein ihm vom Auftraggeber übertragenes Geschäft unentgeltlich zu besorgen. Geschäft ist dabei jedes rechtsgeschäftliche oder tatsächliche Tätigwerden.",
      "source": "§ 662 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 6 (S. 82)"
    },
    {
      "id": "sr_bt_v_def_06",
      "title": "Bauträgervertrag (§ 650u BGB)",
      "body": "Vertrag, der die Errichtung oder den Umbau eines Hauses oder eines vergleichbaren Bauwerks zum Gegenstand hat und zugleich die Verpflichtung des Unternehmers enthält, dem Besteller das Eigentum an dem Grundstück zu übertragen (Bauleistung: Werkrecht; Grundstück: Kaufrecht).",
      "source": "§ 650u Abs. 1 BGB (Legaldefinition); Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 6 (S. 70–71)"
    },
    {
      "id": "sr_bt_v_def_05",
      "title": "Bauwerk (§ 634a Abs. 1 Nr. 2 BGB)",
      "body": "Eine unbewegliche, durch Verwendung von Arbeit und Material in Verbindung mit dem Erdboden hergestellte Sache; umfasst auch An- und Einbauten, die für Konstruktion, Bestand, Erhaltung oder Benutzbarkeit des Gebäudes wesentlich und fest mit ihm verbunden sind (5-jährige Verjährung).",
      "source": "§ 634a Abs. 1 Nr. 2 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 6 (S. 72); Grüneberg, BGB, § 634a"
    },
    {
      "id": "sr_bt_v_def_07",
      "title": "Beschaffenheit (§ 434 Abs. 2 S. 1 Nr. 1 BGB)",
      "body": "Alle der Kaufsache anhaftenden physischen Merkmale (Art, Menge, Qualität, Funktionalität, Kompatibilität, Interoperabilität, Haltbarkeit) sowie alle tatsächlichen, wirtschaftlichen oder rechtlichen Beziehungen der Sache zur Umwelt, die ihr für eine gewisse Dauer anhaften und ihren Wert oder ihre Brauchbarkeit beeinflussen.",
      "source": "§ 434 Abs. 2 S. 2, Abs. 3 S. 2 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 1 (S. 9); Grüneberg, BGB, § 434"
    },
    {
      "id": "sr_bt_v_def_08",
      "title": "Beschaffenheit, gewöhnliche (§ 434 Abs. 3 S. 1 Nr. 2 BGB)",
      "body": "Diejenige Beschaffenheit (inkl. Menge, Qualität, Haltbarkeit, Funktionalität, Kompatibilität und Sicherheit), die bei Sachen derselben Art üblich ist und die der Käufer unter Berücksichtigung der Art der Sache sowie öffentlicher Äußerungen (insb. Werbung/Etikettierung) objektiv erwarten kann.",
      "source": "§ 434 Abs. 3 S. 1 Nr. 2, S. 2 BGB (Legaldefinition); Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 1 (S. 9); Grüneberg, BGB, § 434"
    },
    {
      "id": "sr_bt_v_def_09",
      "title": "Beschaffenheitsvereinbarung (§ 434 Abs. 2 S. 1 Nr. 1 BGB)",
      "body": "Die ausdrückliche oder konkludente rechtsgeschäftliche Einigung der Kaufvertragsparteien darüber, dass die Kaufsache bestimmte Merkmale oder Eigenschaften aufweisen soll (subjektiver Fehlerbegriff; beim Verbrauchsgüterkauf für negative Abweichungen strengere Anforderungen nach § 476 Abs. 1 S. 2 BGB).",
      "source": "§ 434 Abs. 2 S. 1 Nr. 1, § 476 Abs. 1 S. 2 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 1 (S. 9); Grüneberg, BGB, § 434"
    },
    {
      "id": "sr_bt_v_def_10",
      "title": "Bürgschaft & Akzessorietät (§§ 765, 767 BGB)",
      "body": "Einseitig verpflichtender Vertrag, durch den sich der Bürge gegenüber dem Gläubiger eines Dritten verpflichtet, für die Erfüllung der Verbindlichkeit des Dritten einzustehen. Akzessorietät (§ 767 BGB) bedeutet, dass die Bürgschaft in ihrem Bestand und Umfang von der jeweiligen Hauptverbindlichkeit abhängig ist.",
      "source": "§§ 765 Abs. 1, 767 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 7 (S. 84, 86)"
    },
    {
      "id": "sr_bt_v_def_11",
      "title": "Bürgschaft auf erstes Anfordern",
      "body": "Sonderform der Bürgschaft, bei der der Bürge einstweilen auf sämtliche Einwendungen und Einreden verzichtet und auf bloßes Anfordern des Gläubigers sofort zahlen muss (außer bei offensichtlichem Rechtsmissbrauch); alle Einwände werden in einen späteren Rückforderungsprozess (§ 812 BGB) verlagert.",
      "source": "§ 765 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 7 (S. 94–95)"
    },
    {
      "id": "sr_bt_v_def_12",
      "title": "Eigenbedarf (§ 573 Abs. 2 Nr. 2 BGB)",
      "body": "Berechtigtes Kündigungsinteresse des Vermieters, wenn er die vermieteten Wohnräume aus vernünftigen und nachvollziehbaren Gründen als Wohnung für sich, seine Familienangehörigen oder Angehörige seines Haushalts benötigt.",
      "source": "§ 573 Abs. 2 Nr. 2 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 4 (S. 52)"
    },
    {
      "id": "sr_bt_v_def_13",
      "title": "Eigentumsvorbehalt (§ 449 BGB)",
      "body": "Abrede beim Kauf beweglicher Sachen, dass die Sache dem Käufer zwar bereits übergeben wird, die dingliche Übereignung (§ 929 S. 1 BGB) jedoch unter der aufschiebenden Bedingung (§ 158 Abs. 1 BGB) vollständiger Zahlung des Kaufpreises steht (Entstehung eines Anwartschaftsrechts beim Käufer).",
      "source": "§§ 449, 929 S. 1, 158 Abs. 1 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 2 (S. 29)"
    },
    {
      "id": "sr_bt_v_def_14",
      "title": "Finanzierungsleasing vs. Operating-Leasing",
      "body": "Operating-Leasing ist ein reiner Mietvertrag (§ 535 BGB) mit kurzfristiger Kündigung und Instandhaltung durch den Leasinggeber. Beim Finanzierungsleasing steht die Finanzierungsfunktion im Vordergrund: Der Leasinggeber schließt Gewährleistung gegen Abtretung seiner kaufrechtlichen Mängelrechte gegen den Lieferanten aus, und der Leasingnehmer trägt Sach- und Preisgefahr.",
      "source": "§§ 535, 311 Abs. 1, 506 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 4 (S. 54–57)"
    },
    {
      "id": "sr_bt_v_def_15",
      "title": "Geschäftsbesorgung (§ 675 Abs. 1 BGB)",
      "body": "Jede selbstständige Tätigkeit wirtschaftlicher Art für einen anderen, die in der Wahrnehmung von dessen Vermögensinteressen besteht (enger als der Geschäftsbegriff beim Auftrag nach § 662 BGB; z. B. Rechtsanwalt, Steuerberater, Bank im Girovertrag).",
      "source": "§ 675 Abs. 1 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 6 (S. 83)"
    },
    {
      "id": "sr_bt_v_def_16",
      "title": "Haltbarkeit (§ 434 Abs. 3 S. 2 BGB)",
      "body": "Die Fähigkeit einer Ware, ihre erforderlichen Funktionen und ihre Leistung bei normaler Verwendung über einen angemessenen Zeitraum hinweg beizubehalten (vgl. Art. 2 Nr. 13 Warenkauf-RL).",
      "source": "§ 434 Abs. 3 S. 2 BGB, Art. 2 Nr. 13 RL (EU) 2019/771; Grüneberg, BGB, § 434; MüKoBGB/Maultzsch, § 434"
    },
    {
      "id": "sr_bt_v_def_17",
      "title": "Interoperabilität (§ 434 Abs. 2 S. 2 BGB)",
      "body": "Die Fähigkeit einer Ware, mit anderer Hard- oder Software zusammenzuarbeiten, als mit derjenigen, mit der Waren derselben Art in der Regel verwendet werden (vgl. Art. 2 Nr. 10 Warenkauf-RL).",
      "source": "§ 434 Abs. 2 S. 2 BGB, Art. 2 Nr. 10 RL (EU) 2019/771; Grüneberg, BGB, § 434"
    },
    {
      "id": "sr_bt_v_def_18",
      "title": "Kaufvertrag mit Montageverpflichtung (§ 433 BGB)",
      "body": "Ein Kaufvertrag, bei dem der Verkäufer neben Übergabe und Übereignung der Kaufsache auch deren Aufbau, Einbau oder Installation schuldet; maßgeblich für die Abgrenzung zum Werkvertrag (§ 631 BGB) ist der Schwerpunkt des Vertrags (Lieferung der Sache überwiegt die Montageleistung; Mangelregel in § 434 Abs. 4 BGB).",
      "source": "§§ 433, 434 Abs. 4 BGB; BGHZ 162, 203; Grüneberg, BGB, § 434 & § 650"
    },
    {
      "id": "sr_bt_v_def_19",
      "title": "Kompatibilität (§ 434 Abs. 2 S. 2, Abs. 3 S. 2 BGB)",
      "body": "Die Fähigkeit einer Ware, ohne Umwandlungsbedarf mit derjenigen Hard- oder Software zu funktionieren, mit der Waren derselben Art in der Regel verwendet werden (vgl. Art. 2 Nr. 8 Warenkauf-RL).",
      "source": "§ 434 Abs. 2 S. 2, Abs. 3 S. 2 BGB, Art. 2 Nr. 8 RL (EU) 2019/771; Grüneberg, BGB, § 434"
    },
    {
      "id": "sr_bt_v_def_20",
      "title": "Krasse finanzielle Überforderung (§ 138 Abs. 1 BGB)",
      "body": "Voraussetzung der Sittenwidrigkeit einer Angehörigenbürgschaft: Der Bürge ist voraussichtlich nicht einmal in der Lage, im Sicherungsfall die laufende Zinslast der Hauptschuld dauerhaft aus seinem pfändbaren Einkommen zu bedienen.",
      "source": "§ 138 Abs. 1 BGB; BGHZ 146, 37; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 7 (S. 91–92)"
    },
    {
      "id": "sr_bt_v_def_21",
      "title": "Lieferung einer anderen Sache (§ 434 Abs. 5 BGB)",
      "body": "Aliud-Lieferung: Der Verkäufer liefert anstelle der geschuldeten Kaufsache eine andere Sache; § 434 Abs. 5 BGB stellt dies ausdrücklich einem Sachmangel gleich, sodass kaufrechtliches Gewährleistungsrecht anwendbar ist.",
      "source": "§ 434 Abs. 5 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 1 (S. 10); Grüneberg, BGB, § 434"
    },
    {
      "id": "sr_bt_v_def_22",
      "title": "Minderlieferung (§ 434 Abs. 2 S. 2, Abs. 3 S. 2 BGB)",
      "body": "Zuwenig-Lieferung (Quantitätsmangel): Der Verkäufer liefert eine geringere Menge als vereinbart oder geschuldet. Seit der Reform 2022 fällt sie über das Merkmal „Menge“ unmittelbar unter die subjektiven (§ 434 Abs. 2 S. 2) bzw. objektiven (§ 434 Abs. 3 S. 2) Beschaffenheitsanforderungen (alternativ Ablehnung als Teilleistung nach § 266 BGB).",
      "source": "§ 434 Abs. 2 S. 2, Abs. 3 S. 2 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 1 (S. 10); Grüneberg, BGB, § 434"
    },
    {
      "id": "sr_bt_v_def_23",
      "title": "Pachtvertrag (§ 581 BGB)",
      "body": "Gegenseitiger Vertrag, durch den der Verpächter verpflichtet wird, dem Pächter den Gebrauch des verpachteten Gegenstands (Sache oder Recht) und den Genuss der Früchte während der Pachtzeit gegen Zahlung der vereinbarten Pacht zu gewähren.",
      "source": "§ 581 Abs. 1 BGB (Legaldefinition); Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 4 (S. 53–54)"
    },
    {
      "id": "sr_bt_v_def_24",
      "title": "Pauschalreisevertrag (§ 651a BGB)",
      "body": "Ein Vertrag, durch den sich der Reiseveranstalter verpflichtet, dem Reisenden eine Pauschalreise – also eine Gesamtheit von mindestens zwei verschiedenen Arten von Reiseleistungen für den Zweck derselben Reise (§ 651a Abs. 2, 3 BGB) – gegen Zahlung des Reisepreises zu verschaffen.",
      "source": "§ 651a Abs. 1–3 BGB (Legaldefinition); Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 6 (S. 76–77)"
    },
    {
      "id": "sr_bt_v_def_25",
      "title": "Rechte (§ 453 BGB)",
      "body": "Alle übertragbaren subjektiven Rechte (z. B. Forderungen, Gesellschaftsanteile, Immaterialgüterrechte, Grundpfandrechte) sowie sonstige Gegenstände (z. B. Unternehmen, Know-how, digitale Inhalte), auf deren Kauf § 453 Abs. 1 BGB die Vorschriften über den Sachkauf entsprechend für anwendbar erklärt.",
      "source": "§ 453 Abs. 1 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 1 (S. 6, 12); Grüneberg, BGB, § 453"
    },
    {
      "id": "sr_bt_v_def_26",
      "title": "Rechtsmangel (§ 435 BGB)",
      "body": "Die Kaufsache ist mit einem Rechtsmangel behaftet, wenn Dritte in Bezug auf die Sache Rechte (dinglicher oder schuldrechtlicher Art, z. B. Pfandrecht oder Mietverhältnis nach § 566 BGB) gegen den Käufer geltend machen können, die im Kaufvertrag nicht übernommen wurden.",
      "source": "§ 435 S. 1 BGB (Legaldefinition); Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 1 (S. 11–12)"
    },
    {
      "id": "sr_bt_v_def_27",
      "title": "Reisemangel (§ 651i Abs. 2 BGB)",
      "body": "Die Pauschalreise ist mangelhaft, wenn sie nicht die vereinbarte Beschaffenheit hat oder – ohne Vereinbarung – sich nicht für den nach dem Vertrag vorausgesetzten bzw. gewöhnlichen Nutzen eignet oder nicht die übliche Beschaffenheit aufweist; gleichgestellt ist die Nichtverschaffung oder unangemessene Verzögerung von Reiseleistungen (§ 651i Abs. 2 S. 3 BGB).",
      "source": "§ 651i Abs. 2 BGB (Legaldefinition); Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 6 (S. 78)"
    },
    {
      "id": "sr_bt_v_def_28",
      "title": "Sachmangel (§ 434 Abs. 1 BGB)",
      "body": "Ein Sachmangel liegt vor, wenn die Kaufsache bei Gefahrübergang nicht kumulativ den subjektiven Anforderungen (§ 434 Abs. 2), den objektiven Anforderungen (§ 434 Abs. 3) und den Montageanforderungen (§ 434 Abs. 4 BGB) entspricht oder wenn eine andere Sache geliefert wird (§ 434 Abs. 5 BGB).",
      "source": "§ 434 Abs. 1–5 BGB (Legaldefinition); Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 1 (S. 9–10)"
    },
    {
      "id": "sr_bt_v_def_29",
      "title": "Schenkung (§ 516 Abs. 1 BGB)",
      "body": "Eine Zuwendung, durch die jemand aus seinem Vermögen einen anderen bereichert (Entreicherung des Schenkers + Bereicherung des Beschenkten), wenn beide Teile darüber einig sind, dass die Zuwendung unentgeltlich erfolgt.",
      "source": "§ 516 Abs. 1 BGB (Legaldefinition); Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 3 (S. 40)"
    },
    {
      "id": "sr_bt_v_def_30",
      "title": "Schenkung unter Auflage (§ 525 BGB)",
      "body": "Eine unentgeltliche Zuwendung, die mit der Nebenbestimmung verbunden ist, dass der Beschenkte aus dem Wert der Zuwendung eine bestimmte Leistung (Tun oder Unterlassen) zu erbringen hat; die Auflage ist einklagbar (§ 525 Abs. 1 BGB), macht die Schenkung aber nicht zu einem gegenseitigen Vertrag.",
      "source": "§§ 525–527 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 3 (S. 40); Grüneberg, BGB, § 525"
    },
    {
      "id": "sr_bt_v_def_31",
      "title": "Schuldanerkenntnis – abstrakt (§ 781), deklaratorisch & Tatsachenanerkenntnis",
      "body": "Abstraktes Schuldanerkenntnis (§ 781 BGB): Begründet selbstständige neue Verbindlichkeit (Schriftform). Deklaratorisches Schuldanerkenntnis: Beseitigt Streit über bestehenden Anspruch unter Ausschluss bekannter Einwendungen (formfrei). Tatsachenanerkenntnis: Kein rechtsgeschäftlicher Bindungswille, wirkt nur als Beweisanzeichen/Beweislastumkehr (z. B. am Unfallort).",
      "source": "§§ 780, 781 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 7 (S. 95–96)"
    },
    {
      "id": "sr_bt_v_def_32",
      "title": "Übergabe der Kaufsache (§ 433 Abs. 1 BGB)",
      "body": "Die Verschaffung des unmittelbaren Besitzes an der Kaufsache an den Käufer unter vollständiger Aufgabe jeglichen Besitzes aufseiten des Verkäufers (wie bei § 929 S. 1 BGB; ggf. ersetzt durch Vereinbarung eines Besitzmittlungsverhältnisses oder Abtretung des Herausgabeanspruchs).",
      "source": "§ 433 Abs. 1 S. 1 BGB; Grüneberg, BGB, § 433; Looschelders, Schuldrecht BT, § 2"
    },
    {
      "id": "sr_bt_v_def_33",
      "title": "Unternehmer (§ 14 Abs. 1 BGB)",
      "body": "Eine natürliche oder juristische Person oder eine rechtsfähige Personengesellschaft, die bei Abschluss eines Rechtsgeschäfts in Ausübung ihrer gewerblichen oder selbstständigen beruflichen Tätigkeit handelt.",
      "source": "§ 14 Abs. 1 BGB (Legaldefinition); Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 1 (S. 5)"
    },
    {
      "id": "sr_bt_v_def_34",
      "title": "Verbraucher (§ 13 BGB)",
      "body": "Jede natürliche Person, die ein Rechtsgeschäft zu Zwecken abschließt, die überwiegend weder ihrer gewerblichen noch ihrer selbstständigen beruflichen Tätigkeit zugerechnet werden können.",
      "source": "§ 13 BGB (Legaldefinition); Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 1 (S. 5)"
    },
    {
      "id": "sr_bt_v_def_35",
      "title": "Verbrauchsgüterkauf (§ 474 Abs. 1 BGB)",
      "body": "Ein Vertrag, durch den ein Verbraucher (§ 13 BGB) von einem Unternehmer (§ 14 BGB) eine Ware (§ 241a Abs. 1 BGB – bewegliche Sache außerhalb der Zwangsvollstreckung) kauft.",
      "source": "§ 474 Abs. 1 S. 1 BGB (Legaldefinition); Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 1 (S. 6, 11)"
    },
    {
      "id": "sr_bt_v_def_36",
      "title": "Verbundenes Geschäft (§ 358 Abs. 3 BGB)",
      "body": "Ein Vertrag über die Lieferung einer Ware oder Erbringung einer Leistung ist mit einem Darlehensvertrag verbunden, wenn das Darlehen ganz oder teilweise der Finanzierung des anderen Vertrags dient und beide Verträge eine wirtschaftliche Einheit bilden (insb. bei Zusammenarbeit von Verkäufer und Bank).",
      "source": "§ 358 Abs. 3 BGB (Legaldefinition); Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 3 (S. 38)"
    },
    {
      "id": "sr_bt_v_def_37",
      "title": "Verwendung, vertraglich vorausgesetzte (§ 434 Abs. 2 S. 1 Nr. 2 BGB)",
      "body": "Ein konkreter, über die bloß gewöhnliche Nutzung hinausgehender Einsatzzweck der Kaufsache, den der Käufer dem Verkäufer zumindest erkennbar gemacht hat und den der Verkäufer übereinstimmend (zumindest stillschweigend) zur Vertragsgrundlage erhoben hat.",
      "source": "§ 434 Abs. 2 S. 1 Nr. 2 BGB; Grüneberg, BGB, § 434; Looschelders, Schuldrecht BT, § 3"
    },
    {
      "id": "sr_bt_v_def_38",
      "title": "Verwendungen (§ 601 Abs. 2 BGB)",
      "body": "Vermögensaufwendungen (Aufopferung von Geld, Sachen oder Arbeitskraft), die zumindest auch der Sache zugutekommen, indem sie ihrer Erhaltung, Wiederherstellung oder Verbesserung dienen (notwendige vs. nützliche Verwendungen; vgl. auch § 539, § 994 BGB).",
      "source": "§ 601 Abs. 2 BGB (vgl. §§ 539, 994 BGB); Grüneberg, BGB, § 601 & § 994"
    },
    {
      "id": "sr_bt_v_def_39",
      "title": "Ware mit digitalen Elementen (§§ 475b Abs. 1, 327a Abs. 3 BGB)",
      "body": "Eine bewegliche Sache, die in der Weise digitale Produkte enthält oder mit ihnen verbunden ist, dass sie ihre Funktion ohne diese digitalen Produkte nicht erfüllen kann (qualifizierte Verbindung, z. B. Smartphone, Smart-TV, Spielekonsole).",
      "source": "§§ 475b Abs. 1, 327a Abs. 3 S. 1 BGB (Legaldefinition); Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 1 & 2 (S. 7, 30)"
    },
    {
      "id": "sr_bt_v_def_40",
      "title": "Werklieferungsvertrag (§ 650 Abs. 1 BGB)",
      "body": "Ein Vertrag, der die Lieferung herzustellender oder zu erzeugender beweglicher Sachen zum Gegenstand hat; auf ihn findet grundsätzlich Kaufrecht Anwendung (bei nicht vertretbaren Sachen gelten ergänzend einzelne Werkvertragsnormen nach § 650 Abs. 1 S. 3 BGB).",
      "source": "§ 650 Abs. 1 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 6 (S. 69)"
    },
    {
      "id": "sr_bt_v_def_41",
      "title": "Wunschschenkung (§ 516 BGB)",
      "body": "Eine Schenkung, bei der der Schenker gegenüber dem Beschenkten lediglich einen rechtlich unverbindlichen Wunsch äußert, wie die Zuwendung verwendet werden soll (im Unterschied zur einklagbaren Auflage nach § 525 BGB und zur Zweckschenkung).",
      "source": "§ 516 BGB; Grüneberg, BGB, § 525; MüKoBGB/Koch, § 525"
    },
    {
      "id": "sr_bt_v_def_42",
      "title": "Zweckschenkung (§ 516 BGB)",
      "body": "Eine unentgeltliche Zuwendung, bei der beide Parteien einen über die bloße Bereicherung hinausgehenden, konkreten Zweck (z. B. Kauf einer bestimmten Wohnung) rechtsgeschäftlich zum Gegenstand ihrer Einigung machen, ohne dass eine einklagbare Auflage (§ 525 BGB) entsteht. Wird der Zweck verfehlt, kommt ein Rückforderungsanspruch aus § 812 Abs. 1 S. 2 Alt. 2 BGB (condictio ob rem) in Betracht.",
      "source": "§§ 516, 812 Abs. 1 S. 2 Alt. 2 BGB; BGH NJW 2010, 2202; Grüneberg, BGB, § 516 & § 525"
    }
  ],
  "streits": [
    {
      "id": "sr_bt_v_st_01",
      "title": "Totale Nichtverschaffung des Eigentums: Rechtsmangel (§ 435 BGB) oder Nichtleistung (§ 433 Abs. 1 S. 1 BGB)?",
      "body": "Problem: Stellt das völlige Ausbleiben der Eigentumsverschaffung an der Kaufsache einen Rechtsmangel i.S.d. § 435 BGB dar oder eine bloße Nichtleistung nach § 433 Abs. 1 S. 1 BGB (relevant für die 30-jährige Verjährung nach § 438 Abs. 1 Nr. 1 lit. a BGB statt §§ 195, 199 BGB – „Regress-Falle“)?\n\n1. Mindermeinung (§ 435 BGB):\nAuch die totale Nichtverschaffung des Eigentums ist ein Rechtsmangel, damit der Käufer bei späterer Herausgabeklage des wahren Eigentümers (§ 985 BGB, 30 Jahre Verjährung) über § 438 Abs. 1 Nr. 1 lit. a BGB Regress beim Verkäufer nehmen kann.\n\n2. Herrschende Meinung (§ 433 Abs. 1 S. 1 BGB):\nEs liegt eine Nichtleistung (Nichterfüllung der Hauptpflicht) vor, kein Rechtsmangel. Von einem „Mangel“ lasse sich dogmatisch nur sprechen, wenn überhaupt Eigentum übertragen wurde.",
      "source": "§§ 433 Abs. 1 S. 1, 435, 438 Abs. 1 Nr. 1 lit. a BGB; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 1 (S. 11–12)"
    },
    {
      "id": "sr_bt_v_st_02",
      "title": "Forderungskauf (§ 453 BGB): Haftung für Bonität & konkludente Garantie bei Rechtsmängeln",
      "body": "Problem: Haftet der Verkäufer einer Forderung neben dem rechtlichen Bestand (Verität) auch für die Zahlungsfähigkeit des Schuldners (Bonität)? Und übernimmt der Verkäufer bei Rechtsmängeln eine konkludente Garantie?\n\n1. Bonitätshaftung:\na) Mindermeinung: § 453 Abs. 1 BGB verweise umfassend auf § 434 BGB; zur vorausgesetzten Verwendung gehöre die Einziehbarkeit.\nb) Herrschende Meinung: Keine Bonitätshaftung ohne ausdrückliche Abrede. Ein Recht kann keinen Sachmangel haben; zudem wäre die Sonderverweisung in § 453 Abs. 3 BGB sonst überflüssig.\n\n2. Konkludente Garantiehaftung für Rechtsmängel:\na) Mindermeinung: Verkäufer übernimmt stillschweigend Garantie nach § 276 Abs. 1 S. 1 BGB, da Käufer Rechtsmängel kaum erkennen kann.\nb) Herrschende Meinung: Abzulehnen; der Gesetzgeber hat Sach- und Rechtsmängelhaftung bewusst angeglichen, und es fehlt jede Stütze im Wortlaut.",
      "source": "§§ 453 Abs. 1, 3, 435, 276 Abs. 1 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 1 (S. 12–13)"
    },
    {
      "id": "sr_bt_v_st_03",
      "title": "Eigenmächtige Selbstvornahme der Mängelbeseitigung durch den Käufer ohne Fristsetzung",
      "body": "Problem: Hat der Käufer, der einen Mangel eigenmächtig repariert oder reparieren lässt, ohne dem Verkäufer zuvor Gelegenheit zur Nacherfüllung zu geben, Anspruch auf Ersatz der ersparten Aufwendungen?\n\n1. Mindermeinung in der Literatur (§ 326 Abs. 2 S. 2 BGB analog):\nDurch die Selbstvornahme wird die Nacherfüllung unmöglich; der Verkäufer erspart seine Nacherfüllungskosten und soll diese Ersparnis analog § 326 Abs. 2 S. 2 BGB herausgeben.\n\n2. Herrschende Meinung & BGH:\nKein Anspruch aus §§ 439 Abs. 2, 441, 281, 283, 326 Abs. 2 S. 2 analog, GoA (§§ 684, 812) oder § 812 Abs. 1 BGB! Das Kaufrecht kennt (anders als § 637 BGB im Werkrecht) kein allgemeines Selbstvornahmerecht. Ein Aufwendungsersatz würde das gesetzliche Recht des Verkäufers zur zweiten Andienung (Vorrang der Nacherfüllung) unterlaufen.",
      "source": "§§ 437, 439, 281, 283, 326 Abs. 2 S. 2 BGB; BGHZ 162, 219; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 1 (S. 15–16)"
    },
    {
      "id": "sr_bt_v_st_04",
      "title": "Nachlieferungsanspruch (§ 439 Abs. 1 Alt. 2 BGB) beim Stückkauf",
      "body": "Problem: Ist die Nacherfüllung durch Lieferung einer mangelfreien Ersatzsache (Nachlieferung) bei einer Stückschuld von vornherein unmöglich (§ 275 Abs. 1 BGB)?\n\n1. Strenge Ansicht:\nBeim Stückkauf beschränkt sich die Leistungspflicht auf genau das eine ausgewählte Stück; jede andere Sache ist untauglich → Nachlieferung stets unmöglich.\n\n2. Herrschende Meinung & BGH:\nAuch beim Stückkauf ist Nachlieferung grundsätzlich möglich, da § 439 Abs. 1 BGB nicht zwischen Stück- und Gattungsschuld unterscheidet. Maßgeblich ist der hypothetische Parteiwille (§§ 133, 157 BGB): Ist die Sache durch eine gleichartige und gleichwertige ersetzbar (z. B. Neuwagen/Nachfolgemodell), besteht der Nachlieferungsanspruch. Bei gebrauchten Sachen (z. B. Gebrauchtwagen mit individuellem Erhaltungszustand) lehnt der BGH dies regelmäßig ab.",
      "source": "§§ 439 Abs. 1 Alt. 2, 275 Abs. 1 BGB; BGHZ 168, 64; BGH BeckRS 2019, 2206; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 1 (S. 16–17)"
    },
    {
      "id": "sr_bt_v_st_05",
      "title": "Erfüllungsort der Nacherfüllung (§ 439 BGB) – Abholung sperriger Kaufsachen",
      "body": "Problem: Wo muss der Käufer die mangelhafte Sache zur Nacherfüllung bereitstellen – am Sitz des Verkäufers oder an seinem eigenen Wohnsitz?\n\n1. Ansicht 1 (Sitz des Verkäufers):\nDa der Nacherfüllungsanspruch der modifizierte Erfüllungsanspruch aus § 433 Abs. 1 BGB ist, gilt nach § 269 Abs. 1 BGB der Sitz des Verkäufers.\n\n2. Herrschende Meinung & EuGH (Umstände des Einzelfalls):\nMaßgeblich sind die konkreten Umstände unter Berücksichtigung von § 475 Abs. 5 BGB („ohne erhebliche Unannehmlichkeiten“). Bei kleinen, leicht versendbaren Sachen ist dem Käufer die Übersendung zuzumuten (Versandkosten trägt nach § 439 Abs. 2, Abs. 6 S. 2 BGB ohnehin der Verkäufer). Bei sperrigen Sachen (z. B. Klavier, großes Partyzelt) genügt die Bereitstellung beim Käufer.",
      "source": "§§ 439 Abs. 2, 6, 475 Abs. 5, 269 BGB; EuGH Urt. v. 23.5.2019 – C-52/18; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 1 (S. 19)"
    },
    {
      "id": "sr_bt_v_st_06",
      "title": "Auswirkungen der Nacherfüllung auf die Verjährung (§§ 203, 212, 438, 475e BGB)",
      "body": "Problem: Führt die Durchführung einer Nacherfüllung durch den Verkäufer zum Neubeginn der Verjährung (§ 212 Abs. 1 Nr. 1 BGB)?\n\nEinigkeit: Während der Prüfung/Durchführung ist die Verjährung nach § 203 S. 1 BGB gehemmt (beim Verbrauchsgüterkauf zudem Ablaufhemmung nach § 475e Abs. 3 BGB).\n\n1. Literaturansicht:\nDie vorbehaltlose Nacherfüllung stellt regelmäßig ein Anerkenntnis nach § 212 Abs. 1 Nr. 1 BGB (bzw. neue Ablieferung nach § 438 Abs. 2 BGB) dar, sofern der Verkäufer nicht ausdrücklich Kulanz erklärt.\n\n2. Rechtsprechung (BGH):\nKein automatischer Neubeginn. Es ist nach den Umständen des Einzelfalls (Umfang, Dauer, Kosten der Maßnahme) zu prüfen, ob der Verkäufer das Bestehen einer Rechtspflicht anerkennen wollte oder nur aus Kulanz handelte (Neubeginn i.d.R. nur für den konkreten Mangel).",
      "source": "§§ 203, 212 Abs. 1 Nr. 1, 438 Abs. 2, 475e Abs. 3 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 1 (S. 19–20)"
    },
    {
      "id": "sr_bt_v_st_07",
      "title": "Fiktive Mängelbeseitigungskosten im Kaufrecht vs. Werkvertragsrecht",
      "body": "Problem: Kann der Gläubiger beim kleinen Schadensersatz statt der Leistung (§§ 280 Abs. 1, 3, 281 BGB) die voraussichtlichen Kosten der Mängelbeseitigung verlangen, obwohl er den Mangel gar nicht reparieren lässt?\n\n1. Werkvertragsrecht (BGH VII ZR 46/17 – Ablehnung):\nKeine fiktiven Mängelbeseitigungskosten! Gerade im Baurecht drohe sonst eine erhebliche Überkompensation für Mängel, mit denen der Besteller leben kann. Ersatzfähig ist ohne Reparatur nur die Vermögensdifferenz (Minderwert).\n\n2. Kaufrecht (BGH V ZR 33/19 – Zulässigkeit):\nIm Kaufrecht bleiben fiktive Mängelbeseitigungskosten (ohne hypothetische Umsatzsteuer analog § 249 Abs. 2 S. 2 BGB) weiterhin ersatzfähig, da das werkvertragliche Überkompensationsrisiko beim Sachkauf typischerweise nicht besteht.",
      "source": "§§ 437 Nr. 3, 634 Nr. 4, 280, 281, 249 BGB; BGHZ 218, 1 (VII ZR 46/17) & BGHZ 229, 115 (V ZR 33/19); Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 2 & 6 (S. 25, 71–72)"
    },
    {
      "id": "sr_bt_v_st_08",
      "title": "Inzahlungnahme eines Gebrauchtwagens: Agenturmodell (§ 476 Abs. 4) & Eigentumsmodell (§ 364 Abs. 1 vs. Kauf-Tausch)",
      "body": "Problem 1 (Agenturmodell): Kann ein Autohändler beim Verkauf eines in Zahlung genommenen Gebrauchtwagens die §§ 474 ff. BGB umgehen, indem er im Namen des privaten Vorbesitzers verkauft?\nLösung (h.M., § 476 Abs. 4 BGB): Nur wenn der Private auch das wirtschaftliche Risiko trägt. Hat der Händler ihm einen Mindesterlös garantiert, liegt ein Umgehungsgeschäft vor → Verbrauchsgüterkaufrecht gilt!\n\nProblem 2 (Eigentumsmodell): Wie ist die Inzahlungnahme rechtlich einzuordnen, wenn der Händler selbst Eigentümer des Altwagens wird?\n1. Kauf-Tausch-Vertrag (Mindermeinung): Einheitlicher Vertrag → bei Mängeln des Altwagens nur Rückabwicklung des gesamten Geschäfts möglich.\n2. Ersetzungsbefugnis / Hingabe an Erfüllungs statt (§ 364 Abs. 1 BGB – h.M.): Käufer darf einen Teil des Kaufpreises durch Übereignung des Altwagens tilgen → bei Mängeln des Altwagens kann der Händler isoliert nach §§ 365, 437 BGB vorgehen.",
      "source": "§§ 476 Abs. 4, 364 Abs. 1, 365 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 2 (S. 27–28)"
    },
    {
      "id": "sr_bt_v_st_09",
      "title": "Verbundenes Geschäft (§§ 358, 359 BGB): Rückforderung bereits gezahlter Darlehensraten bei Mängeln",
      "body": "Problem: Kann der Verbraucher beim Einwendungsdurchgriff (§ 359 BGB) gegen die finanzierende Bank auch bereits gezahlte Darlehensraten zurückfordern?\n\n1. Bei anfänglicher Nichtigkeit oder ex-tunc-Anfechtung des Kaufvertrags:\nAnspruch aus § 813 Abs. 1 S. 1 BGB unproblematisch, da die dauerhafte Einrede des § 359 BGB bereits bei Zahlung bestand.\n\n2. Bei nachträglichen Mängelrechten (Rücktritt, Minderung):\na) Strenge Ansicht: § 813 Abs. 1 S. 1 BGB scheitert, weil die Einrede bei Leistung noch nicht bestand; Rückabwicklung erfolgt nur im Verhältnis zum Verkäufer.\nb) Teil der Literatur (Wegfall der Geschäftsgrundlage, § 313 BGB): Durch den Rücktritt vom Kaufvertrag entfällt die Geschäftsgrundlage des verbundenen Darlehens, sodass die Rückforderung auch direkt gegenüber der Bank eröffnet wird.",
      "source": "§§ 358, 359, 813 Abs. 1 S. 1, 313 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 3 (S. 38–39)"
    },
    {
      "id": "sr_bt_v_st_10",
      "title": "Gemischte Schenkung (§ 516 BGB): Kombinationsmethode vs. Zweckwürdigungstheorie",
      "body": "Problem: Nach welchen Regeln (Kaufrecht oder Schenkungsrecht, insb. Widerruf wegen groben Undanks § 530 BGB) richtet sich ein Vertrag mit teils entgeltlichen, teils unentgeltlichen Elementen bei unteilbarem Gegenstand (z. B. Wohnung weit unter Marktwert)?\n\n1. Kombinationsmethode (ältere Ansicht):\nAufspaltung in einen entgeltlichen und einen unentgeltlichen Teil (problematisch bei unteilbaren Gegenständen wie Grundstücken).\n\n2. Zweckwürdigungstheorie / Einheitstheorie (h.M.):\nMaßgeblich ist, welcher Vertragsteil nach dem wirtschaftlichen Gesamtcharakter und dem Parteiwillen überwiegt. Überwiegt der Schenkungscharakter, gelten die schenkungsrechtlichen Regeln (z. B. Widerruf nach § 530 BGB Zug um Zug gegen Rückzahlung des entgeltlichen Teils).",
      "source": "§§ 516, 530 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 3 (S. 40–41)"
    },
    {
      "id": "sr_bt_v_st_11",
      "title": "Gewerbemiete & behördliche Betriebsschließungen (Corona): Mietmangel (§ 536) vs. § 313 BGB",
      "body": "Problem: Führt eine hoheitliche Betriebsschließung wegen einer Pandemie zur automatischen Mietminderung (§ 536 Abs. 1 BGB) oder zu einer Vertragsanpassung wegen Störung der Geschäftsgrundlage (§ 313 BGB)?\n\n1. Mindermeinung (§ 536 Abs. 1 BGB / § 275 BGB):\nDie öffentlich-rechtliche Nutzungsuntersagung begründe einen Mangel der Mietsache bzw. Unmöglichkeit der Gebrauchsüberlassung.\n\n2. Herrschende Meinung & BGH (XII ZR 8/21 – § 313 BGB):\nKein Mangel nach § 536 BGB, da die Beschränkung nicht an Beschaffenheit oder Lage der konkreten Mietsache anknüpft, sondern das allgemeine Verwendungsrisiko des Mieters betrifft (bestätigt durch Art. 240 § 7 EGBGB). Es greift § 313 Abs. 1 BGB mit einer einzelfallbezogenen Abwägung (keine pauschale 50:50-Teilung).",
      "source": "§§ 536, 313 BGB, Art. 240 § 7 EGBGB; BGHZ 232, 178 (XII ZR 8/21); Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 4 (S. 43)"
    },
    {
      "id": "sr_bt_v_st_12",
      "title": "Unberechtigte Untervermietung an Touristen („Airbnb“): Herausgabe der Mehreinnahmen",
      "body": "Problem: Kann der Vermieter bei unberechtigter Untervermietung (§ 540 BGB) neben Unterlassung (§ 541) und Kündigung (§ 543) die vom Mieter erzielten Untermieterlöse herausverlangen?\n\n1. Herrschende Meinung & BGH:\nKein Anspruch auf Herausgabe des Untermieterlöses!\n- §§ 535, 280 Abs. 1 BGB: Kein entsprechender Vermögensschaden des Vermieters.\n- §§ 987, 990 BGB: Kein EBV bei bestehendem Mietvertrag (kein „nicht-so-berechtigter“ Besitzer).\n- §§ 687 Abs. 2, 681 S. 2, 667 BGB: Untervermietung ist kein fremdes Geschäft des Vermieters.\n- § 816 Abs. 1 S. 1 BGB: Vermietung ist schuldrechtliche Gebrauchsüberlassung, keine dingliche Verfügung.\n- § 812 Abs. 1 S. 1 Alt. 2 BGB: Mietrecht (§§ 540, 541, 543 BGB) ist insoweit abschließend.",
      "source": "§§ 540, 541, 543, 687 Abs. 2, 812, 816, 987 BGB; BGHZ 131, 297; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 4 (S. 48–49)"
    },
    {
      "id": "sr_bt_v_st_13",
      "title": "Rücktritt des Leasingnehmers vom Kaufvertrag beim Finanzierungsleasing",
      "body": "Problem: Welche Auswirkungen hat es auf den Leasingvertrag, wenn der Leasingnehmer aufgrund der abgetretenen kaufrechtlichen Gewährleistungsrechte wirksam vom Kaufvertrag mit dem Lieferanten zurücktritt?\n\n1. Lösung der h.M. (§ 313 Abs. 1, Abs. 3 S. 2 i.V.m. § 543 BGB):\nMit dem wirksamen Rücktritt vom Kaufvertrag entfällt die Geschäftsgrundlage des Leasingvertrags (§ 313 BGB), da die Leasingsache an den Lieferanten zurückgegeben wird und der Leasinggeber den Kaufpreis zurückerhält. Der Leasingnehmer kann den Leasingvertrag kündigen und die gezahlten Leasingraten abzüglich gezogener Nutzungen zurückverlangen (bei Verbrauchern zudem Einwendungsdurchgriff nach §§ 506, 359 BGB).",
      "source": "§§ 313 Abs. 3 S. 2, 543, 506, 359 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 4 (S. 56–57)"
    },
    {
      "id": "sr_bt_v_st_14",
      "title": "Gewährleistungsrechte des Bestellers beim Werkvertrag vor Abnahme (§§ 634 ff. BGB)",
      "body": "Problem: Kann der Besteller die Mängelrechte des § 634 BGB (insb. Selbstvornahme § 637, Rücktritt, Schadensersatz) bereits vor der Abnahme des Werkes (§ 640 BGB) geltend machen?\n\n1. Grundsatz (BGH):\nVor Abnahme gelten primär der Erfüllungsanspruch (§ 631 Abs. 1 BGB) und allgemeines Leistungsstörungsrecht; die Mängelrechte des § 634 BGB entstehen grundsätzlich erst ab Abnahme.\n\n2. Ausnahme (BGH):\nMängelrechte vor Abnahme sind ausnahmsweise zulässig, wenn sich das Vertragsverhältnis in ein Abrechnungsverhältnis umgewandelt hat – d. h. nach erfolgloser Fristsetzung zur ordnungsgemäßen Herstellung und eindeutiger Erklärung des Bestellers, keine weitere Erfüllung mehr zu verlangen (z. B. bei Schadensersatz statt der Leistung oder Minderung).",
      "source": "§§ 631, 634, 640 BGB; BGHZ 213, 349; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 6 (S. 73)"
    },
    {
      "id": "sr_bt_v_st_15",
      "title": "Gefahrtragung beim Werkvertrag: Analoge Anwendung des § 645 BGB („Sphärentheorie“)",
      "body": "Problem: Kann der Werkunternehmer analog § 645 Abs. 1 BGB eine Teilvergütung verlangen, wenn das Werk vor Abnahme infolge eines Umstands aus der allgemeinen Risikosphäre des Bestellers untergeht (z. B. Brand durch einen anderen Handwerker)?\n\n1. Sphärentheorie (Mindermeinung):\nUmfassende Analogie zu § 645 BGB für alle Leistungshindernisse, die aus der Sphäre des Bestellers stammen.\n\n2. Herrschende Meinung & BGH:\nLehnt eine pauschale Sphärentheorie ab, da § 644 Abs. 1 S. 1 BGB dem Unternehmer grundsätzlich die Vergütungsgefahr bis zur Abnahme zuweist. Eine Analogie zu § 645 Abs. 1 BGB setzt zumindest eine zurechenbare, willentliche Handlung oder ein konkretes Risiko voraus, das der Besteller selbst gesetzt hat (z. B. fehlende Impfung für gebuchte Flugreise).",
      "source": "§§ 644 Abs. 1, 645 Abs. 1 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 6 (S. 74–75)"
    },
    {
      "id": "sr_bt_v_st_16",
      "title": "Gutgläubiger Erwerb des Werkunternehmerpfandrechts (§§ 647, 1257, 1207 BGB)",
      "body": "Problem: Kann der Werkunternehmer ein gesetzliches Pfandrecht nach § 647 BGB gutgläubig erwerben, wenn der Besteller nicht Eigentümer der in Reparatur gegebenen Sache ist (z. B. Vorbehaltskäufer)?\n\n1. Mindermeinung:\nGutgläubiger Erwerb über §§ 1257, 1207, 932 BGB möglich, da der Unternehmer Besitz erlangt und schutzwürdig ist.\n\n2. Herrschende Meinung & BGH:\nKein gutgläubiger Erwerb des gesetzlichen Pfandrechts! § 1257 BGB verweist nach seinem Wortlaut nur für ein bereits „kraft Gesetzes entstandenes Pfandrecht“ auf §§ 1204 ff. BGB; zudem setzt gutgläubiger Erwerb ein Verkehrsgeschäft (Rechtsgeschäft) voraus.\n\nPraxislösung: Erwerb am Anwartschaftsrecht des Bestellers, AGB-Klausel über ein vertragliches Pfandrecht (§§ 1207, 932 BGB, von h.M. anerkannt) oder Verwendungsersatz/Zurückbehaltungsrecht nach §§ 994, 1000 BGB.",
      "source": "§§ 647, 1257, 1207, 932, 994, 1000 BGB; BGHZ 34, 122; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 6 (S. 75–76)"
    },
    {
      "id": "sr_bt_v_st_17",
      "title": "Wettlauf der Sicherungsgeber (Bürgschaft und Hypothek / Grundschuld)",
      "body": "Problem: Wie erfolgt der Innenausgleich, wenn für dieselbe Hauptschuld sowohl eine Bürgschaft (§ 765 BGB) als auch eine dingliche Sicherheit (Hypothek § 1113 / Grundschuld § 1191 BGB) eines Dritten bestellt wurden? Bei strikter Anwendung von §§ 774, 1143, 401 BGB könnte der Erstzahlende vollen Regress beim anderen nehmen.\n\n1. Mindermeinung (Privilegierung des dinglichen Sicherers):\nDer Bürge hafte vorrangig (Umkehrschluss aus § 776 BGB; persönliche Haftung mit ganzem Vermögen).\n\n2. Herrschende Meinung & BGH (§ 426 Abs. 1 BGB analog):\nGleichstufigkeit der Sicherungsgeber → analoge Anwendung der Gesamtschuldregeln (§ 426 Abs. 1 BGB; quotaler Ausgleich nach Kopfteilen oder Sicherungshöhe str.). Gegen eine weitergehende Inanspruchnahme aus der übergegangenen Sicherheit greift § 242 BGB. Bei der nicht-akzessorischen Grundschuld besteht ein Übertragungsanspruch analog § 401 BGB.",
      "source": "§§ 774, 776, 1143, 401, 426 Abs. 1 BGB; BGHZ 108, 179; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 7 (S. 88–89)"
    },
    {
      "id": "sr_bt_v_st_18",
      "title": "Formularmäßige Globalbürgschaft (§§ 305c, 307 BGB) & Angehörigenbürgschaft (§ 138 Abs. 1 BGB)",
      "body": "Problem 1 (Globalbürgschaft in AGB): Ist die Erstreckung einer Bürgschaft in AGB auf alle gegenwärtigen und künftigen Verbindlichkeiten des Hauptschuldners wirksam?\nLösung (BGH): Unwirksam nach §§ 305c, 307 Abs. 1, Abs. 2 Nr. 1 BGB wegen Verstoßes gegen das Verbot der Fremddisposition (§ 767 Abs. 1 S. 3 BGB). Folge: Reduktion auf den Anlasskredit (kein Verstoß gegen Verbot geltungserhaltender Reduktion, da Anlassbürgschaft individualvertraglich). Ausnahme: Bürge beherrscht den Hauptschuldner (z. B. Alleingesellschafter-Geschäftsführer).\n\nProblem 2 (Angehörigenbürgschaft): Wann ist die Bürgschaft naher Angehöriger (Ehegatte, Kind) sittenwidrig nach § 138 Abs. 1 BGB?\nLösung (BGH): Bei krasser finanzieller Überforderung wird widerlegbar vermutet, dass der Bürge die Verpflichtung allein aus emotionaler Verbundenheit übernommen und der Gläubiger dies ausgenutzt hat (Ausnahme: eigenes wirtschaftliches Interesse oder ausdrücklicher Schutz vor Vermögensverlagerung).",
      "source": "§§ 138 Abs. 1, 305c, 307, 767 Abs. 1 S. 3 BGB; BGHZ 130, 19 & BGHZ 146, 37; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 7 (S. 90–93)"
    },
    {
      "id": "sr_bt_v_st_19",
      "title": "Widerrufsrecht des Bürgen bei Verbraucherverträgen (§§ 312b, 312g, 355 BGB)",
      "body": "Problem: Steht einem Verbraucher, der außerhalb von Geschäftsräumen (§ 312b BGB) eine Bürgschaft übernimmt, ein Widerrufsrecht nach §§ 312g Abs. 1, 355 BGB zu?\n\n1. Frühere Diskussion („doppelte Haustürsituation“):\nUmstritten war, ob nur die Bürgschaft oder auch die Hauptschuld ein Verbrauchergeschäft sein musste.\n\n2. Herrschende Meinung & BGH (XI ZR 219/19) nach § 312 Abs. 1 BGB:\nKein Widerrufsrecht! § 312 Abs. 1 BGB setzt einen Verbrauchervertrag voraus, bei dem sich der Verbraucher zur Zahlung eines Preises für eine Leistung des Unternehmers verpflichtet. Die Bürgschaft ist jedoch ein einseitig verpflichtender Vertrag ohne Gegenleistung des Gläubigers (und keine Finanzdienstleistung nach § 312 Abs. 5 BGB). Auch §§ 491 ff. BGB gelten nicht für die Bürgschaft (anders beim Schuldbeitritt eines Verbrauchers, BGH NJW 2022, 190).",
      "source": "§§ 310 Abs. 3, 312 Abs. 1, 312b, 312g, 355, 491 BGB; BGH JuS 2020, 1209 (XI ZR 219/19) & BGH NJW 2022, 190; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 7 (S. 93–94)"
    }
  ]
};

  const SCHULDRECHT_BT_GESETZ_SEED = {
  "schemata": [
    {
      "id": "sr_bt_g_sc_07",
      "title": "Allgemeine Nichtleistungskondiktion / Eingriffskondiktion (§ 812 Abs. 1 S. 1 Alt. 2 BGB)",
      "body": "I. Etwas erlangt\n  1. Jeder Vermögensvorteil (z. B. Nutzung einer fremden Sache, Vermögensvorteil aus Vermarktung eines fremden Persönlichkeitsrechts, Eigentumserwerb nach §§ 946 ff. i.V.m. § 951 Abs. 1 BGB)\n\nII. In sonstiger Weise (Subsidiarität der Nichtleistungskondiktion!)\n  1. Vorrang der Leistungskondiktion: Der Bereicherungsgegenstand darf dem Empfänger nicht bereits durch eine Leistung (auch nicht eines Dritten!) zugewendet worden sein (Grundsatz der Rückabwicklung übers Dreieck)\n  2. Ausnahmen vom Vorrang der Leistungskondiktion: Fehlende Schutzwürdigkeit bei Unentgeltlichkeit (§§ 816 Abs. 1 S. 2, 822), Abhandenkommen (§ 935 BGB, z. B. Jungbullenfall) oder Bösgläubigkeit\n\nIII. Auf Kosten des Anspruchstellers\n  1. Eingriff in den Zuweisungsgehalt eines fremden Rechts (Eingriffskondiktion – z. B. Eigentum, Immaterialgüterrecht, vermögenswerte Bestandteile des APKR) oder\n  2. Aufwendung auf fremdes Gut (Verwendungskondiktion) oder Tilgung einer fremden Schuld (Rückgriffskondiktion)\n\nIV. Ohne rechtlichen Grund\n  1. Kein Vertrag, keine berechtigte GoA und keine gesetzliche Rechtfertigung (z. B. Ersitzung oder wirksamer gutgläubiger Erwerb nach §§ 932 ff. BGB ist kondiktionsfest!)\n\nV. Rechtsfolgen (§§ 818, 819 BGB)\n  1. Herausgabe des Erlangten bzw. Wertersatz (§ 818 Abs. 1, 2 BGB), ggf. Entreicherung (§ 818 Abs. 3 BGB) oder verschärfte Haftung (§§ 818 Abs. 4, 819 Abs. 1 BGB; bei Minderjährigen nach h.M. § 828 BGB analog)",
      "source": "§§ 812 Abs. 1 S. 1 Alt. 2, 818, 819, 951 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 2–3 & Schema Nr. 11 (S. 18–19, 25–29, 86)"
    },
    {
      "id": "sr_bt_g_sc_10",
      "title": "Amtshaftungsanspruch (§ 839 BGB i.V.m. Art. 34 GG)",
      "body": "I. Handeln eines Beamten in Ausübung eines öffentlichen Amtes (§ 839 Abs. 1 S. 1 BGB, Art. 34 S. 1 GG)\n  1. Haftungsrechtlicher Beamtenbegriff (Art. 34 GG): Jede Person, die mit hoheitlichen Aufgaben betraut ist (auch Angestellte im öffentlichen Dienst oder Beliehene)\n  2. In Ausübung (nicht bloß „bei Gelegenheit“) eines öffentlichen Amtes: Innerer und äußerer Zusammenhang mit der hoheitlichen Tätigkeit\n\nII. Verletzung einer drittbezogenen Amtspflicht\n  1. Amtspflichtverletzung: Verstoß gegen die im Innenverhältnis zum Dienstherrn bestehenden Pflichten (z. B. Pflicht zu rechtmäßigem Handeln, fehlerfreier Ermessensausübung, Verkehrssicherungspflicht, sofern hoheitlich organisiert)\n  2. Drittbezogenheit: Amtspflicht bezweckt zumindest auch den Schutz der Individualinteressen des konkret Geschädigten (persönlicher und sachlicher Schutzbereich)\n\nIII. Verschulden (§ 839 Abs. 1 S. 1 BGB)\n  1. Vorsatz oder Fahrlässigkeit (objektivierter Maßstab des pflichtgetreuen Durchschnittsbeamten)\n\nIV. Kausaler Schaden (§§ 249 ff. BGB)\n  1. Haftungsbegründende und haftungsausfüllende Kausalität\n\nV. Kein Haftungsausschluss / Keine Beschränkung\n  1. Subsidiaritätsklausel (§ 839 Abs. 1 S. 2 BGB): Bei bloßer Fahrlässigkeit keine anderweitige Ersatzmöglichkeit (Ausnahme: Straßenverkehr!)\n  2. Spruchrichterprivileg (§ 839 Abs. 2 BGB): Bei gerichtlichen Urteilen nur bei Straftat\n  3. Nichteinlegung eines zumutbaren Rechtsmittels (§ 839 Abs. 3 BGB – geht § 254 BGB vor!)\n\nVI. Rechtsfolge\n  1. Haftungsüberleitung auf den Staat bzw. die Anstellungskörperschaft (Art. 34 S. 1 GG); Ersatz in Geld (keine Naturalrestitution durch hoheitliche Handlung!)\n  2. Zivilrechtsweg (§ 40 Abs. 2 S. 1 VwGO, Art. 34 S. 3 GG)",
      "source": "§ 839 BGB, Art. 34 GG; Grüneberg, BGB, § 839; Maurer/Waldhoff, Allgemeines Verwaltungsrecht, § 26"
    },
    {
      "id": "sr_bt_g_sc_01",
      "title": "Angemaßte Eigengeschäftsführung (§ 687 Abs. 2 BGB)",
      "body": "I. Vorliegen einer angemaßten Eigengeschäftsführung (§ 687 Abs. 2 S. 1 BGB)\n  1. Objektiv fremdes Geschäft: Tätigwerden, das objektiv zum Rechts- und Interessenkreis eines anderen gehört (z. B. unbefugte Weiterveräußerung einer gestohlenen Sache)\n  2. Führung als eigenes Geschäft: Geschäftsführer handelt mit Eigengeschäftsführungswillen (will das Geschäft für sich selbst führen)\n  3. Positive Kenntnis der mangelnden Berechtigung (§ 687 Abs. 2 S. 1 BGB – bloß fahrlässige Unkenntnis genügt nicht; Abgrenzung zur irrtümlichen Eigengeschäftsführung, § 687 Abs. 1 BGB!)\n  4. Ohne Auftrag oder sonstige Berechtigung\n  5. Verhältnis zum EBV: Nach h.M. neben §§ 987 ff. BGB anwendbar (Ausnahme von der Sperrwirkung des EBV, da der bösgläubige Geschäftsanmaßer nicht privilegiert werden soll)\n\nII. Wahlrecht des Geschäftsherrn (§ 687 Abs. 2 S. 1 BGB)\n  1. Allgemeine Ansprüche bleiben unberührt (§§ 987 ff., 823 ff., 812 ff., 816 BGB)\n  2. Daneben Ansprüche aus GoA nach Wahl des Geschäftsherrn:\n    a) Schadensersatz wegen Geschäftsübernahme (§§ 687 Abs. 2 S. 1, 678 BGB – kein weiteres Verschulden erforderlich)\n    b) Herausgabe des durch die Geschäftsführung Erlangten (§§ 687 Abs. 2 S. 1, 681 S. 2, 667 BGB – erfasst auch einen über den Sachwert hinausgehenden Gewinn!)\n    c) Auskunft und Rechenschaft (§§ 687 Abs. 2 S. 1, 681 S. 2, 666 BGB)\n    d) Pflichtverletzung bei Ausführung (§§ 687 Abs. 2 S. 1, 677, 280 Abs. 1 BGB)\n\nIII. Gegenanspruch des Geschäftsanmaßers (§ 687 Abs. 2 S. 2 BGB)\n  1. Macht der Geschäftsherr Ansprüche nach § 687 Abs. 2 S. 1 BGB geltend, kann der Geschäftsanmaßer nach §§ 687 Abs. 2 S. 2, 684 S. 1 BGB Aufwendungsersatz nach Bereicherungsrecht verlangen",
      "source": "§§ 687 Abs. 2, 681 S. 2, 667, 678, 684 S. 1 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 1 & Schema Nr. 5 (S. 11–12, 85)"
    },
    {
      "id": "sr_bt_g_sc_11",
      "title": "Anspruch auf Schadensersatz wegen Verstoßes gegen ein Schutzgesetz (§ 823 Abs. 2 BGB)",
      "body": "I. Vorliegen eines Schutzgesetzes (§ 823 Abs. 2 S. 1 BGB)\n  1. Jede Rechtsnorm i.S.v. Art. 2 EGBGB (Gesetz, Rechtsverordnung, Satzung, drittschützendes Unionsrecht – z. B. §§ 223, 229, 242, 246, 263, 303 StGB, StVO, § 858 BGB, §§ 22, 23 KunstUrhG)\n  2. Individualschutzzweck: Norm dient zumindest auch dem Schutz einzelner Personen oder eines abgrenzbaren Personenkreises (nicht ausschließlich der Allgemeinheit)\n\nII. Verstoß gegen das Schutzgesetz\n  1. Tatbestandsmäßige und rechtswidrige Verwirklichung der Schutznorm (einschließlich etwaiger subjektiver Tatbestandsmerkmale, z. B. Vorsatz bei § 263 StGB)\n\nIII. Schutzbereich der Norm\n  1. Persönlicher Schutzbereich: Geschädigter gehört zum geschützten Personenkreis\n  2. Sachlicher Schutzbereich: Der eingetretene Schaden entspricht gerade der Gefahr, die die Norm verhindern soll (z. B. kein Schutz anderer Verkehrsteilnehmer durch § 248b StGB!)\n\nIV. Verschulden (§ 823 Abs. 2 S. 2 BGB)\n  1. Soweit das Schutzgesetz kein Verschulden voraussetzt, ist zumindest Fahrlässigkeit hinsichtlich des Schutzgesetzverstoßes erforderlich (wird bei objektivem Verstoß regelmäßig indiziert)\n\nV. Kausaler Schaden (§§ 249 ff. BGB) & kein Ausschluss\n  1. Besonderer Vorteil gegenüber § 823 Abs. 1 BGB: Auch reine Vermögensschäden sind ersatzfähig!\n  2. Keine Verjährung (§§ 195, 199 BGB) und kein wirksamer Haftungsausschluss",
      "source": "§ 823 Abs. 2 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 5 & Schema Nr. 17 (S. 57–58, 87)"
    },
    {
      "id": "sr_bt_g_sc_02",
      "title": "Anspruch des Geschäftsanmaßers (§§ 687 Abs. 2 S. 2, 684 S. 1 BGB)",
      "body": "I. Vorliegen einer angemaßten Eigengeschäftsführung (§ 687 Abs. 2 S. 1 BGB)\n  1. Objektiv fremdes Geschäft\n  2. Führung als eigenes Geschäft trotz positiver Kenntnis der fehlenden Berechtigung\n\nII. Geltendmachung von Rechten durch den Geschäftsherrn (§ 687 Abs. 2 S. 2 BGB)\n  1. Geschäftsherr macht zumindest einen der Ansprüche aus § 687 Abs. 2 S. 1 BGB geltend (insb. Herausgabe des Erlangten aus §§ 687 Abs. 2 S. 1, 681 S. 2, 667 BGB oder Schadensersatz aus §§ 687 Abs. 2 S. 1, 678 BGB)\n\nIII. Gegenstand und Umfang des Gegenanspruchs (§§ 687 Abs. 2 S. 2, 684 S. 1, 818 BGB)\n  1. Rechtsfolgenverweisung auf §§ 818 ff. BGB (teleologische Reduktion zur Vermeidung eines „juristischen Karussells“): Erfasst sind entgegen dem Wortlaut nicht das gerade erst nach § 667 BGB herausgegebene Erlangte, sondern nur die Aufwendungen des Geschäftsanmaßers, soweit der Geschäftsherr durch sie noch bereichert ist (§ 818 Abs. 3 BGB)\n  2. Ggf. Zurückbehaltungsrecht (§ 273 Abs. 1 BGB) gegen den Herausgabeanspruch des Geschäftsherrn",
      "source": "§§ 687 Abs. 2 S. 2, 684 S. 1, 818 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 1 (S. 12); Grüneberg, BGB, § 687"
    },
    {
      "id": "sr_bt_g_sc_12",
      "title": "Beseitigungsanspruch (§ 1004 Abs. 1 S. 1 BGB direkt / analog)",
      "body": "I. Anwendbarkeit\n  1. Direkt (§ 1004 Abs. 1 S. 1 BGB): Beeinträchtigung des Eigentums\n  2. Analog (quasinegatorischer Rechtsschutz): Beeinträchtigung eines sonstigen absolut geschützten Rechtsguts oder Schutzgesetzes aus § 823 Abs. 1, 2 BGB (insb. allgemeines Persönlichkeitsrecht, Recht am eingerichteten und ausgeübten Gewerbebetrieb)\n\nII. Beeinträchtigung des geschützten Rechts (anders als Entziehung/Vorenthaltung des Besitzes)\n  1. Jeder dem Inhalt des Rechts widersprechende tatsächliche Zustand (z. B. Immissionen, Baumstämme auf Nachbargrundstück, fortbestehende unwahre Tatsachenbehauptung)\n\nIII. Anspruchsgegner ist Störer\n  1. Handlungsstörer: Wer die Beeinträchtigung durch eigenes Verhalten (Tun oder pflichtwidriges Unterlassen) adäquat verursacht hat\n  2. Zustandsstörer: Wer die tatsächliche Sachherrschaft über die störende Sache ausübt, sofern die Beeinträchtigung zumindest mittelbar auf seinem Willen beruht\n\nIV. Rechtswidrigkeit der Beeinträchtigung (keine Duldungspflicht, § 1004 Abs. 2 BGB)\n  1. Bei Eigentum insb. § 906 BGB oder vertragliche/gesetzliche Duldungspflichten prüfen\n  2. Bei Rahmenrechten (APKR, Gewerbebetrieb): Umfassende Güter- und Interessenabwägung (z. B. mit Art. 5 Abs. 1, Abs. 3 GG)\n\nV. Fortdauer der Beeinträchtigung\n  1. Die Störungsquelle bzw. fortwirkende Beeinträchtigung muss im Zeitpunkt der Geltendmachung noch andauern\n\nVI. Rechtsfolge (verschuldensunabhängig!)\n  1. Beseitigung der Störungsquelle (bei unwahren Tatsachenbehauptungen: Widerruf/Richtigstellung; bei reinen Werturteilen kein Widerruf!)\n  2. Eng abzugrenzen vom Schadensersatz (§ 823 Abs. 1 BGB): Keine Wiederherstellung des früheren Zustands geschuldet!",
      "source": "§ 1004 Abs. 1 S. 1, Abs. 2 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 4 & 6 & Schema Nr. 22 (S. 42–43, 69–71, 88)"
    },
    {
      "id": "sr_bt_g_sc_13",
      "title": "Deliktische Verschuldenshaftung (§ 823 Abs. 1 BGB)",
      "body": "I. Rechtsguts- oder Rechtsverletzung (§ 823 Abs. 1 BGB)\n  1. Verletzung eines absolut geschützten Rechtsguts: Leben, Körper, Gesundheit, (körperliche Fortbewegungs-)Freiheit\n  2. Verletzung eines absoluten Rechts: Eigentum (inkl. Weiterfresserschäden / erhebliche Nutzungsbeeinträchtigung) oder sonstiges absolutes Recht (z. B. Anwartschaftsrecht, berechtigter Besitz, allgemeines Persönlichkeitsrecht, Recht am eingerichteten und ausgeübten Gewerbebetrieb – nicht das Vermögen als solches!)\n\nII. Verletzungshandlung des Schädigers\n  1. Positives Tun: Jedes vom Willen beherrschbare menschliche Verhalten\n  2. Unterlassen: Nur bei Verletzung einer rechtlichen Handlungspflicht (insb. Verkehrssicherungspflicht!)\n\nIII. Haftungsbegründende Kausalität\n  1. Äquivalenztheorie (conditio-sine-qua-non-Formel)\n  2. Adäquanztheorie (nicht völlig außerhalb aller Lebenserfahrung) und Schutzzweck der Norm\n\nIV. Rechtswidrigkeit\n  1. Bei unmittelbaren Eingriffen in benannte Rechtsgüter durch Tatbestandsmäßigkeit indiziert (Erfolgsunrecht), sofern kein Rechtfertigungsgrund (z. B. §§ 227, 228, 904 BGB, Einwilligung, berechtigte GoA)\n  2. Bei Unterlassen, mittelbaren Eingriffen und Rahmenrechten (APKR, Gewerbebetrieb): Positive Feststellung durch Güter- und Interessenabwägung!\n\nV. Verschulden (§ 276 BGB – niemals § 278 BGB!)\n  1. Verschuldensfähigkeit (§§ 827, 828 BGB)\n  2. Vorsatz oder Fahrlässigkeit (ggf. Durchschlagen vertraglicher/gesetzlicher Haftungsmilderungen wie §§ 521, 599, 680 BGB; Beweislastumkehr bei Produzentenhaftung!)\n\nVI. Schaden & haftungsausfüllende Kausalität (§§ 249 ff. BGB)\n  1. Materieller Schaden (§§ 249–252 BGB) und ggf. Schmerzensgeld (§ 253 Abs. 2 BGB bzw. bei schwerer APKR-Verletzung direkt aus § 823 Abs. 1 i.V.m. Art. 2 Abs. 1, Art. 1 Abs. 1 GG)\n  2. Mitverschulden (§ 254 BGB) und Vorteilsausgleichung\n  3. Kein Ausschluss und keine Verjährung (§§ 195, 199 BGB; ggf. Durchschlagen von §§ 548, 606 BGB)",
      "source": "§ 823 Abs. 1, §§ 249–254, 276, 827, 828 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 4–5 & Schema Nr. 16 (S. 31–56, 87)"
    },
    {
      "id": "sr_bt_g_sc_03",
      "title": "Geschäftsführung ohne Auftrag – Prüfung der Voraussetzungen (§ 677 BGB) & Aufwendungsersatz (§§ 683, 670 BGB)",
      "body": "I. Anwendbarkeit (Vorrang spezieller Regelungen!)\n  1. Kein bestehendes EBV (§§ 987 ff., 994 ff. BGB schließen GoA aus – Ausnahme: Inbesitznahme selbst ist berechtigte GoA → Recht zum Besitz nach § 986 BGB!)\n  2. Keine abschließende spezialgesetzliche Kostenregelung (z. B. § 536a Abs. 2 BGB, Polizeirecht)\n\nII. Geschäftsbesorgung (§ 677 BGB)\n  1. Jedes rechtsgeschäftliche oder tatsächliche Tätigwerden (weiter als § 675 BGB)\n\nIII. Fremdheit des Geschäfts (§ 677 BGB)\n  1. Objektiv fremdes Geschäft: Gehört seiner Natur nach zum Rechts- und Interessenkreis eines anderen\n  2. Auch fremdes Geschäft: Dient zugleich eigenen und fremden Interessen (z. B. Wasserrohrbruch beim Nachbarn, Selbstaufopferung im Straßenverkehr)\n  3. Subjektiv fremdes (objektiv neutrales) Geschäft: Wird erst durch nach außen erkennbaren Fremdgeschäftsführungswillen fremd\n\nIV. Fremdgeschäftsführungswille (§ 677 BGB)\n  1. Bewusstsein und Wille, das Geschäft zumindest auch für einen anderen zu führen\n  2. Vermutung beim objektiv fremden und (nach h.M.) beim auch fremden Geschäft (Ausnahme: Schwarzarbeit nach § 1 Abs. 2 SchwarzArbG, § 134 BGB; Vertrag mit Drittem mit abschließender Vergütungsregelung)\n\nV. Ohne Auftrag oder sonstige Berechtigung (§ 677 BGB)\n  1. Weder Vertrag noch gesetzliches Schuldverhältnis noch reines Gefälligkeitsverhältnis („Gefälligkeit ohne Auftrag“)\n  2. Allgemeine Hilfspflicht (§ 323c StGB) schließt GoA nicht aus\n\nVI. Berechtigung der Übernahme (§ 683 S. 1 BGB)\n  1. Übernahme entspricht dem objektiven Interesse des Geschäftsherrn (objektive Nützlichkeit) und\n  2. Übernahme entspricht dem wirklichen oder mutmaßlichen Willen des Geschäftsherrn (Vorrang des wirklichen Willens, auch wenn unvernünftig!)\n  3. Ausnahme (§ 679 BGB): Entgegenstehender Wille ist unbeachtlich bei Erfüllung einer Pflicht im öffentlichen Interesse oder gesetzlicher Unterhaltspflicht\n  4. Oder nachträgliche Genehmigung durch den Geschäftsherrn (§ 684 S. 2 BGB)\n\nVII. Rechtsfolgen der berechtigten GoA\n  1. Aufwendungsersatz des Geschäftsführers (§§ 677, 683 S. 1, 670 BGB): Erforderliche Aufwendungen, ggf. Freistellung (§ 257 BGB), risikotypische Schäden (§ 670 analog) und berufstypische Vergütung (§ 1877 Abs. 3 BGB analog)\n  2. Herausgabe des Erlangten durch Geschäftsführer (§§ 681 S. 2, 667 BGB) und Schadensersatz bei Ausführungsverschulden (§§ 677, 280 Abs. 1 BGB; Haftungsmilderung bei Gefahrenabwehr § 680 BGB!)\n  3. Berechtigte GoA ist Rechtfertigungsgrund im Deliktsrecht (§ 823) und Rechtsgrund im Bereicherungsrecht (§ 812 BGB)",
      "source": "§§ 677, 679, 680, 681, 683, 684, 670 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 1 & Schemata Nr. 1–3 (S. 3–10, 84)"
    },
    {
      "id": "sr_bt_g_sc_14",
      "title": "Haftung des Aufsichtspflichtigen (§ 832 BGB)",
      "body": "I. Aufsichtspflicht über eine aufsichtsbedürftige Person (§ 832 Abs. 1 S. 1, Abs. 2 BGB)\n  1. Aufsichtsbedürftigkeit wegen Minderjährigkeit (§ 106 BGB) oder wegen geistigen oder körperlichen Zustands\n  2. Gesetzliche Aufsichtspflicht (insb. Eltern gem. §§ 1626, 1631 BGB, Vormund, Betreuer) oder vertragliche Übernahme (§ 832 Abs. 2 BGB, z. B. Babysitter, Kita)\n\nII. Tatbestandsmäßige und rechtswidrige unerlaubte Handlung des Aufsichtsbedürftigen\n  1. Verwirklichung eines Deliktstatbestands (z. B. § 823 Abs. 1 BGB) durch den Aufsichtsbedürftigen\n  2. Verschulden oder Deliktsfähigkeit (§ 828 BGB) des Aufsichtsbedürftigen ist nicht erforderlich!\n\nIII. Widerrechtliche Schadenszufügung gegenüber einem Dritten\n  1. Kausaler Schaden infolge der Handlung des Aufsichtsbedürftigen\n\nIV. Keine Exkulpation des Aufsichtspflichtigen (§ 832 Abs. 1 S. 2 BGB – vermutetes Verschulden!)\n  1. Nachweis der ordnungsgemäßen Erfüllung der Aufsichtspflicht (Alter, Eigenart, Charakter des Kindes und Gefährlichkeit der Situation maßgeblich) oder\n  2. Nachweis mangelnder Kausalität (Schaden wäre auch bei gehöriger Aufsichtsführung entstanden)\n\nV. Rechtsfolge\n  1. Schadensersatzpflicht des Aufsichtspflichtigen (§§ 249 ff. BGB); neben dem ggf. selbst haftenden Aufsichtsbedürftigen als Gesamtschuldner (§ 840 Abs. 1 BGB; Innenausgleich nach § 840 Abs. 2 BGB)",
      "source": "§§ 832, 840 Abs. 1, 2 BGB; Grüneberg, BGB, § 832; Looschelders, Schuldrecht BT, § 67"
    },
    {
      "id": "sr_bt_g_sc_15",
      "title": "Haftung für Verrichtungsgehilfen (§ 831 Abs. 1 BGB)",
      "body": "I. Verrichtungsgehilfe (§ 831 Abs. 1 S. 1 BGB)\n  1. Wer mit Wissen und Wollen im Interesse des Geschäftsherrn tätig wird und dabei weisungsgebunden ist (Geschäftsherr kann Tätigkeit jederzeit beschränken, entziehen oder nach Zeit und Umfang bestimmen – Unterschied zu § 278 BGB!)\n  2. Organe juristischer Personen sind keine Verrichtungsgehilfen → dort § 31 BGB!\n\nII. Tatbestandsmäßige und rechtswidrige unerlaubte Handlung des Verrichtungsgehilfen\n  1. Verwirklichung eines Deliktstatbestands (§§ 823 ff. BGB) durch den Gehilfen\n  2. Verschulden des Verrichtungsgehilfen ist nicht erforderlich (Haftung für vermutetes eigenes Auswahl-/Überwachungsverschulden des Geschäftsherrn!)\n\nIII. In Ausführung der Verrichtung\n  1. Innerer sachlicher Zusammenhang zwischen dem Aufgabenbereich des Gehilfen und der schädigenden Handlung (nicht bloß „bei Gelegenheit“, z. B. Diebstahl beim Kunden durch Handwerker)\n\nIV. Kausaler Schaden (§§ 249 ff. BGB)\n  1. Schaden eines Dritten infolge der Handlung des Verrichtungsgehilfen\n\nV. Keine Exkulpation des Geschäftsherrn (§ 831 Abs. 1 S. 2 BGB)\n  1. Geschäftsherr widerlegt die Vermutung seines Auswahl-, Anleitungs- oder Überwachungsverschuldens (bzw. bei Großbetrieben: Problem des dezentralisierten Entlastungsbeweises!) oder\n  2. Nachweis mangelnder Kausalität (Schaden wäre auch bei sorgfältiger Auswahl/Überwachung eingetreten)\n  3. Hinweis: Bei gelungener Exkulpation stets eigenes Organisationsverschulden nach § 823 Abs. 1 BGB prüfen!",
      "source": "§ 831 Abs. 1 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 6 & Schema Nr. 19 (S. 62–64, 87)"
    },
    {
      "id": "sr_bt_g_sc_16",
      "title": "Hinterbliebenengeld (§ 844 Abs. 3 BGB)",
      "body": "I. Ersatzpflicht wegen Tötung eines Menschen (§ 844 Abs. 1, 3 BGB)\n  1. Erfüllung eines haftungsbegründenden Delikts- oder Gefährdungshaftungstatbestands gegenüber dem Getöteten (z. B. § 823 Abs. 1, § 823 Abs. 2, § 831 BGB, § 7 Abs. 1 StVG i.V.m. § 10 Abs. 3 StVG, § 1 i.V.m. § 7 Abs. 3 ProdHG)\n\nII. Besonderes persönliches Näheverhältnis zum Getöteten (§ 844 Abs. 3 S. 1 BGB)\n  1. Gesetzliche Vermutung (§ 844 Abs. 3 S. 2 BGB): Ehegatte, Lebenspartner, Eltern und Kinder des Getöteten\n  2. Andere Personen (z. B. nichteheliche Lebensgefährten, Geschwister, Patchwork-Angehörige): Konkreter Nachweis eines vergleichbaren intensiven persönlichen Näheverhältnisses im Zeitpunkt der Verletzung\n\nIII. Seelisches Leid des Hinterbliebenen\n  1. Immaterielle Beeinträchtigung infolge des Todes (anders als beim Schockschaden nach § 823 Abs. 1 BGB ist keine medizinisch fassbare Gesundheitsverletzung erforderlich!)\n\nIV. Rechtsfolge\n  1. Angemessene Entschädigung in Geld (§ 844 Abs. 3 S. 1 BGB)\n  2. Anrechnung eines etwaigen Mitverschuldens des Getöteten (§ 846 i.V.m. § 254 BGB)",
      "source": "§§ 844 Abs. 3, 846 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 7 (S. 75); Grüneberg, BGB, § 844"
    },
    {
      "id": "sr_bt_g_sc_17",
      "title": "Kfz-Halterhaftung (§ 7 Abs. 1 StVG)",
      "body": "I. Anspruchsgegner ist Halter eines Kraftfahrzeugs oder Anhängers (§ 7 Abs. 1 StVG)\n  1. Halter ist, wer das Kfz für eigene Rechnung in Gebrauch hat und die tatsächliche Verfügungsgewalt darüber besitzt (z. B. Eigentümer, Leasingnehmer)\n\nII. Rechtsgutsverletzung (§ 7 Abs. 1 StVG)\n  1. Tötung eines Menschen, Körper- oder Gesundheitsverletzung oder Beschädigung einer Sache\n\nIII. Bei dem Betrieb eines Kraftfahrzeugs (§ 7 Abs. 1 StVG)\n  1. Verkehrstechnische Auffassung: Solange das Kfz als Verkehrsmittel im öffentlichen Verkehr dient (inkl. verkehrsbeeinflussend abgestellter Kfz)\n  2. Realisierung der typischen Betriebsgefahr (unmittelbarer zeitlicher und räumlicher Zusammenhang mit dem Betriebsvorgang)\n\nIV. Kein Ausschluss der Haftung\n  1. Keine höhere Gewalt (§ 7 Abs. 2 StVG – betriebsfremdes, von außen einwirkendes, außergewöhnliches Ereignis)\n  2. Keine unbefugte Schwarzfahrt ohne Verschulden des Halters (§ 7 Abs. 3 S. 1 StVG – Ausnahme bei Anstellung/Überlassung, § 7 Abs. 3 S. 2 StVG)\n  3. Kein Ausschluss nach § 8 StVG (z. B. Kfz bis 20 km/h Nr. 1, beim Betrieb tätige Personen Nr. 2, beförderte Sachen Nr. 3)\n  4. Bei mehreren beteiligten Kfz: Kein unabwendbares Ereignis (§ 17 Abs. 3 StVG – Maßstab des „Idealfahrers“)\n\nV. Rechtsfolgen und Haftungsumfang (§§ 9–17 StVG)\n  1. Gefährdungshaftung (kein Verschulden erforderlich!): Schadensersatz nach §§ 10–13 StVG (inkl. Schmerzensgeld § 11 S. 2 StVG, Hinterbliebenengeld § 10 Abs. 3 StVG; Haftungshöchstgrenzen § 12 StVG)\n  2. Mitverschulden / Mitverursachung: Gegenüber Nicht-Kfz-Haltern § 9 StVG i.V.m. § 254 BGB; zwischen mehreren Kfz-Haltern Abwägung der Verursachungsbeiträge inkl. Betriebsgefahr (ca. 20 %) nach § 17 Abs. 1, 2 StVG",
      "source": "§§ 7–17 StVG; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 6 & Schema Nr. 20 (S. 66–68, 88)"
    },
    {
      "id": "sr_bt_g_sc_09",
      "title": "Leistung an einen Nichtberechtigten (§ 816 Abs. 2 BGB)",
      "body": "I. Leistung an einen Nichtberechtigten\n  1. Ein Schuldner bewirkt eine Leistung an einen Empfänger, der nicht Inhaber der Forderung und auch nicht zur Einziehung ermächtigt ist (z. B. Altgläubiger/Zedent nach bereits erfolgter Forderungsabtretung)\n\nII. Wirksamkeit der Leistung gegenüber dem Berechtigten\n  1. Befreiende Wirkung zugunsten des Schuldners kraft Gesetzes (Hauptfall: § 407 Abs. 1 BGB bei Unkenntnis des Schuldners von der Abtretung; ebenso §§ 408, 409, 851, 2367 BGB) oder\n  2. Nachträgliche Genehmigung durch den Berechtigten analog § 185 Abs. 2 S. 1 Alt. 1 BGB (auch konkludent durch Klageerhebung aus § 816 Abs. 2 BGB!)\n\nIII. Rechtsfolge\n  1. Anspruch des wahren Berechtigten gegen den Nichtberechtigten auf Herausgabe des Geleisteten (§§ 818 ff. BGB)",
      "source": "§§ 816 Abs. 2, 407, 185 Abs. 2 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 2 & Schema Nr. 14 (S. 21, 86)"
    },
    {
      "id": "sr_bt_g_sc_05",
      "title": "Leistungskondiktion wegen Fehlens des rechtlichen Grundes (§ 812 Abs. 1 S. 1 Alt. 1 BGB)",
      "body": "I. Etwas erlangt (§ 812 Abs. 1 S. 1 BGB)\n  1. Jeder vermögenswerte Vorteil (genau bezeichnen! z. B. Eigentum und Besitz an einer Sache, Forderung gegen eine Bank, Befreiung von einer Verbindlichkeit, Gebrauchsvorteil)\n\nII. Durch Leistung des Anspruchstellers\n  1. Bewusste und zweckgerichtete Mehrung fremden Vermögens (bei Mehrpersonenverhältnissen Bestimmung nach dem objektiven Empfängerhorizont!)\n\nIII. Ohne rechtlichen Grund (condictio indebiti)\n  1. Fehlen einer wirksamen causa von Anfang an (z. B. nichtiger Vertrag nach §§ 105, 108, 125, 134, 138 BGB oder ex-tunc-Anfechtung nach § 142 Abs. 1 BGB)\n\nIV. Kein Ausschluss der Kondiktion\n  1. Keine positive Kenntnis der Nichtschuld bei Leistung (§ 814 Alt. 1 BGB) und keine sittliche Pflicht / Anstandsrücksicht (§ 814 Alt. 2 BGB)\n  2. Kein beiderseitiger oder einseitiger Gesetzes- oder Sittenverstoß des Leistenden (§ 817 S. 2 BGB – gilt für alle Leistungskondiktionen, z. B. Schwarzarbeit; Ausnahme bei besonderer Schutzbedürftigkeit)\n\nV. Rechtsfolgen (§§ 818, 819 BGB)\n  1. Herausgabe des Erlangten sowie gezogener Nutzungen und Surrogate (§ 818 Abs. 1 BGB)\n  2. Wertersatz bei Unmöglichkeit der Herausgabe in Natur (§ 818 Abs. 2 BGB)\n  3. Wegfall der Bereicherung (§ 818 Abs. 3 BGB – bei gegenseitigen Verträgen Saldotheorie beachten! Ausnahmen bei Minderjährigen und arglistiger Täuschung)\n  4. Verschärfte Haftung (§§ 818 Abs. 4, 819 Abs. 1, 820 BGB): Ausschluss von § 818 Abs. 3 BGB ab Rechtshängigkeit oder Kenntnis der Rechtsgrundlosigkeit",
      "source": "§§ 812 Abs. 1 S. 1 Alt. 1, 814, 817 S. 2, 818, 819 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 2 & Schema Nr. 6 (S. 13–24, 85)"
    },
    {
      "id": "sr_bt_g_sc_18",
      "title": "Organhaftung juristischer Personen (§§ 823 ff., 31 BGB)",
      "body": "I. Juristische Person oder rechtsfähige Personengesellschaft\n  1. Direkt anwendbar auf eingetragene Vereine (§ 31 BGB) und juristische Personen des öffentlichen Rechts (§ 89 BGB)\n  2. Analoge Anwendung (h.M.) auf alle juristischen Personen (GmbH, AG, eG) sowie Personenhandelsgesellschaften (OHG, KG) und die rechtsfähige GbR (§§ 705 ff. BGB – auch nach MoPeG unverändert!)\n\nII. Verfassungsmäßig berufener Vertreter (Organ)\n  1. Gesetzliche Vertretungsorgane (z. B. Vorstand, GmbH-Geschäftsführer) sowie Personen, denen wesensmäßige Aufgaben der juristischen Person eigenverantwortlich zugewiesen sind (z. B. Filialleiter, Chefarzt)\n\nIII. Begehung einer zum Schadensersatz verpflichtenden Handlung in Ausführung der zustehenden Verrichtungen\n  1. Vollständige Erfüllung einer eigenen deliktischen (z. B. §§ 823 Abs. 1, 826 BGB) oder vertraglichen Haftungsnorm durch das Organ (inkl. Verschulden des Organs!)\n  2. Innerer sachlicher Zusammenhang mit dem Aufgabenkreis (nicht bloß „bei Gelegenheit“)\n\nIV. Rechtsfolge\n  1. Unmittelbare Zurechnung des Organverhaltens und -verschuldens an die juristische Person (keine Exkulpationsmöglichkeit wie bei § 831 BGB!)\n  2. Gesamtschuldnerische Haftung von juristischer Person und handelndem Organ (§ 840 Abs. 1 BGB)",
      "source": "§§ 31, 89, 823, 840 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 6 (S. 64–65)"
    },
    {
      "id": "sr_bt_g_sc_19",
      "title": "Produkthaftung (§ 1 Abs. 1 S. 1 ProdHG)",
      "body": "I. Anwendbarkeit (§ 1 Abs. 1 S. 2 ProdHG)\n  1. Bei Sachschäden: Nur Schäden an einer anderen Sache als dem fehlerhaften Produkt selbst (keine Weiterfresserschäden!) und Sache muss typischerweise für den privaten Ge- oder Verbrauch bestimmt und hierzu hauptsächlich verwendet worden sein\n  2. Bei Personenschäden: Keine Einschränkung auf privaten Gebrauch\n\nII. Rechtsgutsverletzung (§ 1 Abs. 1 S. 1 ProdHG)\n  1. Tötung, Körper- oder Gesundheitsverletzung oder Sachbeschädigung\n\nIII. Durch den Fehler eines Produkts\n  1. Produkt (§ 2 ProdHG): Jede bewegliche Sache (auch als Teil einer anderen Sache) und Elektrizität\n  2. Fehler (§ 3 ProdHG): Produkt bietet nicht die Sicherheit, die unter Berücksichtigung aller Umstände berechtigterweise erwartet werden kann (Konstruktions-, Fabrikations-, Instruktionsfehler)\n  3. Kausalität zwischen Produktfehler und Rechtsgutsverletzung (Beweislast beim Geschädigten, § 1 Abs. 4 ProdHG)\n\nIV. Anspruchsgegner ist Hersteller (§ 4 ProdHG)\n  1. Tatsächlicher Hersteller (End- oder Teilhersteller), Quasi-Hersteller (§ 4 Abs. 1 S. 2), EWR-Importeur (§ 4 Abs. 2) oder subsidiär der Lieferant (§ 4 Abs. 3 ProdHG)\n\nV. Kein Haftungsausschluss (§ 1 Abs. 2, 3 ProdHG)\n  1. Z. B. kein Inverkehrbringen, Fehler erst später entstanden oder nach dem Stand von Wissenschaft und Technik nicht erkennbar (§ 1 Abs. 2 Nr. 5 ProdHG)\n\nVI. Rechtsfolgen (§§ 6–14 ProdHG)\n  1. Gefährdungshaftung (verschuldensunabhängig!), inkl. Schmerzensgeld (§ 8 S. 2 ProdHG) und Hinterbliebenengeld (§ 7 Abs. 3 ProdHG)\n  2. Selbstbeteiligung bei Sachschäden: 500 € (§ 11 ProdHG); Höchstbetrag bei Personenschäden (§ 10 ProdHG); Mitverschulden (§ 6 ProdHG)\n  3. Verjährung: 3 Jahre ab Kenntnis (§ 12 ProdHG); Erlöschen nach 10 Jahren (§ 13 ProdHG); Unabdingbarkeit (§ 14 ProdHG); Anspruch aus § 823 Abs. 1 BGB bleibt daneben bestehen (§ 15 Abs. 2 ProdHG)",
      "source": "§§ 1–15 ProdHG; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 5 & Schema Nr. 23 (S. 56–57, 88)"
    },
    {
      "id": "sr_bt_g_sc_20",
      "title": "Quasinegatorischer Unterlassungsanspruch (§ 824 Abs. 1 BGB i.V.m. § 1004 Abs. 1 S. 2 BGB analog)",
      "body": "I. Anwendbarkeit (§ 1004 Abs. 1 S. 2 BGB analog i.V.m. § 824 Abs. 1 BGB)\n  1. Entsprechende Anwendung des § 1004 Abs. 1 S. 2 BGB zum vorbeugenden Schutz vor Kreditgefährdung und Beeinträchtigung der wirtschaftlichen Wertschätzung (§ 824 Abs. 1 BGB)\n\nII. Tatbestand des § 824 Abs. 1 BGB (ohne Verschulden!)\n  1. Behaupten oder Verbreiten einer Tatsache (dem Beweis zugänglicher Vorgang oder Zustand – Abgrenzung zum bloßen Werturteil!)\n  2. Unwahrheit der Tatsache\n  3. Eignung zur Gefährdung des Kredits oder zur Herbeiführung sonstiger Nachteile für Erwerb oder Fortkommen des Betroffenen\n\nIII. Rechtswidrigkeit (keine Rechtfertigung nach § 824 Abs. 2 BGB analog / Art. 5 Abs. 1 GG)\n  1. Keine Wahrnehmung berechtigter Interessen (§ 824 Abs. 2 BGB); bei unwahren Tatsachenbehauptungen tritt Art. 5 Abs. 1 GG regelmäßig zurück\n\nIV. Anspruchsgegner ist Störer\n  1. Handlungs- oder Zustandsstörer (Äußernder bzw. Verbreiter)\n\nV. Wiederholungs- oder Erstbegehungsgefahr\n  1. Wiederholungsgefahr wird durch vorangegangene unwahre Behauptung widerlegbar vermutet; bei Erstbegehung konkrete tatsächliche Anhaltspunkte erforderlich\n\nVI. Rechtsfolge\n  1. Anspruch auf Unterlassung künftiger Behauptung oder Verbreitung der unwahren Tatsache (verschuldensunabhängig!; für Schadensersatz nach § 824 Abs. 1 BGB hingegen Kenntnis oder fahrlässige Unkenntnis der Unwahrheit erforderlich)",
      "source": "§§ 824 Abs. 1, 2, 1004 Abs. 1 S. 2 BGB analog; Grüneberg, BGB, § 824 & § 1004; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 4 & 6 (S. 41–44, 69–71)"
    },
    {
      "id": "sr_bt_g_sc_21",
      "title": "Tatbestand einer sittenwidrigen Schädigung (§ 826 BGB)",
      "body": "I. Schaden des Anspruchstellers\n  1. Jede unfreiwillige Einbuße (auch reine Vermögensschäden sind ersatzfähig – zentraler Vorteil gegenüber § 823 Abs. 1 BGB!)\n\nII. Kausale Schädigungshandlung (Tun oder pflichtwidriges Unterlassen)\n  1. Äquivalenz, Adäquanz und Schutzzweck\n\nIII. Sittenwidrigkeit des Verhaltens (§ 826 BGB)\n  1. Verstoß gegen das Anstandsgefühl aller billig und gerecht Denkenden unter Gesamtwürdigung von Zweck, Mittel und Gesinnung\n  2. Typische Fallgruppen: Arglistige Täuschung beim Vertragsschluss, Kollusion zum Nachteil Dritter, Verleitung zum Vertragsbruch, wissentlich falsche Gutachten/Auskünfte, Knebelung/Gläubigergefährdung, Erschleichen eines unrichtigen Vollstreckungstitels, Verstoß gegen Kontrahierungszwang bei Monopolstellung\n\nIV. Doppelter Vorsatz (§ 826 BGB)\n  1. Schädigungsvorsatz: Mindestens bedingter Vorsatz (dolus eventualis) hinsichtlich des Schadenseintritts (leichtfertiges Sich-Verschließen genügt)\n  2. Vorsatz bzgl. der Sittenwidrigkeit: Kenntnis der objektiven Tatsachen, die das Sittenwidrigkeitsurteil begründen (eigenes Bewusstsein der Sittenwidrigkeit nicht erforderlich!)\n\nV. Verhältnis zu anderen Normen & Rechtsfolge\n  1. Wird nach h.M. nicht von der Sperrwirkung des EBV (§ 993 Abs. 1 Hs. 2 BGB) verdrängt\n  2. Rechtsfolge: Umfassender Schadensersatz (§§ 249 ff. BGB, ggf. auch Vertragsaufhebung oder Unterlassung der Zwangsvollstreckung)",
      "source": "§ 826 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 5 & Schema Nr. 18 (S. 58–60, 87)"
    },
    {
      "id": "sr_bt_g_sc_22",
      "title": "Tierhalterhaftung für Luxustiere (§ 833 S. 1 BGB)",
      "body": "I. Rechtsgutsverletzung (§ 833 S. 1 BGB)\n  1. Tötung eines Menschen, Körper- oder Gesundheitsverletzung oder Sachbeschädigung\n\nII. Durch ein Tier (Verwirklichung der spezifischen Tiergefahr)\n  1. Kausalität zwischen dem Verhalten des Tieres und der Rechtsgutsverletzung\n  2. Spezifische Tiergefahr: Schaden beruht auf der Unberechenbarkeit und Selbstständigkeit tierischen Verhaltens (nicht, wenn das Tier bloßes Werkzeug menschlicher Leitung ist, z. B. gezieltes Hetzen eines Hundes → dann § 823 Abs. 1 BGB)\n\nIII. Anspruchsgegner ist Tierhalter (§ 833 S. 1 BGB)\n  1. Wer im eigenen Interesse die Bestimmungsmacht über das Tier hat, für dessen Unterhalt aufkommt und das Verlustrisiko trägt\n\nIV. Kein Nutztier i.S.d. § 833 S. 2 BGB (Gefährdungshaftung!)\n  1. Es handelt sich um ein sog. Luxustier (dient nicht dem Beruf, der Erwerbstätigkeit oder dem Unterhalt des Halters) → kein Verschulden erforderlich!\n\nV. Kein Haftungsausschluss & Mitverschulden\n  1. Kein vertraglicher Ausschluss (bei unentgeltlicher Überlassung aus Gefälligkeit nach BGH kein automatischer konkludenter Ausschluss, insb. bei bestehender Haftpflichtversicherung)\n  2. Kein Handeln auf eigene Gefahr (ggf. Berücksichtigung über § 254 BGB)\n\nVI. Rechtsfolge\n  1. Schadensersatz nach §§ 249 ff. BGB (inkl. Schmerzensgeld nach § 253 Abs. 2 BGB)",
      "source": "§ 833 S. 1 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 6 & Schema Nr. 21 (S. 68–69, 88)"
    },
    {
      "id": "sr_bt_g_sc_23",
      "title": "Tierhalterhaftung für Nutztiere (§ 833 S. 2 BGB)",
      "body": "I. Voraussetzungen des § 833 S. 1 BGB\n  1. Rechtsgutsverletzung (Tötung, Körper-/Gesundheitsverletzung oder Sachbeschädigung)\n  2. Verwirklichung der spezifischen Tiergefahr durch ein Tier\n  3. Anspruchsgegner ist Tierhalter\n\nII. Vorliegen eines Nutztiers (§ 833 S. 2 BGB)\n  1. Haustier (z. B. Milchkuh, Schulpferd, Polizeihund – keine Wildtiere!), das\n  2. Dem Beruf, der Erwerbstätigkeit oder dem Unterhalt des Tierhalters zu dienen bestimmt ist\n\nIII. Keine Exkulpation des Tierhalters (§ 833 S. 2 BGB – vermutetes Verschulden!)\n  1. Halter weist nach, dass er bei der Beaufsichtigung des Tieres die im Verkehr erforderliche Sorgfalt beobachtet hat (§ 833 S. 2 Alt. 1 BGB) oder\n  2. Nachweis mangelnder Kausalität: Der Schaden wäre auch bei Anwendung dieser Sorgfalt entstanden (§ 833 S. 2 Alt. 2 BGB)\n  3. Hinweis: Neben dem Halter haftet ggf. der vertragliche Tieraufseher nach § 834 BGB (ebenfalls vermutetes Verschulden mit Exkulpationsmöglichkeit)\n\nIV. Rechtsfolge\n  1. Schadensersatz nach §§ 249 ff. BGB (ggf. Kürzung nach § 254 BGB)",
      "source": "§§ 833 S. 2, 834 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 6 & Schema Nr. 21 (S. 68, 88); Grüneberg, BGB, § 833"
    },
    {
      "id": "sr_bt_g_sc_04",
      "title": "Unberechtigte Geschäftsführung ohne Auftrag – Übernahmeverschulden (§ 678 BGB) & Bereicherungsausgleich (§ 684 S. 1 BGB)",
      "body": "I. Vorliegen einer echten GoA (§ 677 BGB)\n  1. Geschäftsbesorgung\n  2. Fremdes Geschäft (objektiv, auch fremd oder subjektiv fremd)\n  3. Fremdgeschäftsführungswille\n  4. Ohne Auftrag oder sonstige Berechtigung\n\nII. Unberechtigung der Geschäftsübernahme\n  1. Übernahme widerspricht dem wirklichen oder mutmaßlichen Willen des Geschäftsherrn (kein Fall des § 679 BGB und keine Genehmigung nach § 684 S. 2 BGB)\n\nIII. Ansprüche des Geschäftsherrn gegen den Geschäftsführer\n  1. Schadensersatz wegen Übernahmeverschuldens (§ 678 BGB)\n    a) Erkennbarkeit des entgegenstehenden Willens für den Geschäftsführer (Maßstab: § 276 BGB; bei Gefahrenabwehr nach h.M. § 680 BGB!)\n    b) Rechtsfolge: Haftung für jeden aus der Geschäftsführung entstehenden Schaden (auch ohne weiteres Ausführungsverschulden – inkl. Zufallsschäden!)\n  2. Herausgabe des Erlangten (§§ 681 S. 2, 667 BGB)\n  3. Deliktsansprüche (§§ 823 ff. BGB): Unberechtigte GoA ist kein Rechtfertigungsgrund!\n\nIV. Ansprüche des Geschäftsführers gegen den Geschäftsherrn\n  1. Kein Aufwendungsersatz nach §§ 683, 670 BGB\n  2. Nur Herausgabe des durch die Geschäftsführung Erlangten nach Bereicherungsrecht (§ 684 S. 1 i.V.m. §§ 818 ff. BGB – Rechtsfolgenverweisung; ggf. Einwand der aufgedrängten Bereicherung)",
      "source": "§§ 677, 678, 680, 684 S. 1 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 1 & Schema Nr. 4 (S. 10–11, 84–85)"
    },
    {
      "id": "sr_bt_g_sc_24",
      "title": "Unterlassungsanspruch bei drohender Rechtsgutsverletzung (§ 1004 Abs. 1 S. 2 BGB direkt / analog)",
      "body": "I. Anwendbarkeit (§ 1004 Abs. 1 S. 2 BGB direkt oder analog)\n  1. Direkt bei Eigentumsbeeinträchtigung\n  2. Analog (quasinegatorischer Rechtsschutz) zum Schutz aller sonstigen in § 823 Abs. 1 BGB geschützten Rechte/Rechtsgüter (insb. allgemeines Persönlichkeitsrecht, Recht am eingerichteten und ausgeübten Gewerbebetrieb) sowie der Schutzgesetze des § 823 Abs. 2 BGB\n\nII. Drohende Beeinträchtigung eines geschützten Rechtsguts\n  1. Wiederholungsgefahr (nach bereits erfolgter rechtswidriger Beeinträchtigung widerlegbar vermutet; regelmäßig nur durch strafbewehrte Unterlassungserklärung ausgeräumt) oder\n  2. Erstbegehungsgefahr (vorbeugender Unterlassungsanspruch entgegen dem engen Wortlaut des § 1004 Abs. 1 S. 2 BGB, wenn konkrete tatsächliche Anhaltspunkte für eine unmittelbar bevorstehende erste Rechtsverletzung vorliegen)\n\nIII. Rechtswidrigkeit der drohenden Beeinträchtigung (keine Duldungspflicht, § 1004 Abs. 2 BGB)\n  1. Keine gesetzliche oder vertragliche Duldungspflicht (z. B. § 906 BGB)\n  2. Bei Rahmenrechten (APKR, Gewerbebetrieb): Umfassende Güter- und Interessenabwägung (z. B. Persönlichkeitsrecht aus Art. 2 Abs. 1, Art. 1 Abs. 1 GG vs. Meinungs-/Presse-/Kunstfreiheit aus Art. 5 GG)\n\nIV. Anspruchsgegner ist Störer\n  1. Handlungs- oder Zustandsstörer\n\nV. Rechtsfolge (verschuldensunabhängig!)\n  1. Anspruch auf Unterlassung der konkret bezeichneten Beeinträchtigung für die Zukunft (sowohl bei unwahren Tatsachenbehauptungen als auch bei unzulässigen Werturteilen/Schmähkritik!)",
      "source": "§ 1004 Abs. 1 S. 2, Abs. 2 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 4 & 6 & Schema Nr. 22 (S. 42–51, 69–71, 88)"
    },
    {
      "id": "sr_bt_g_sc_08",
      "title": "Verfügung eines Nichtberechtigten (§ 816 Abs. 1 S. 1 & S. 2 BGB) und § 822 BGB",
      "body": "I. Entgeltliche Verfügung eines Nichtberechtigten (§ 816 Abs. 1 S. 1 BGB)\n  1. Verfügung: Jedes Rechtsgeschäft, das ein bestehendes Recht unmittelbar überträgt, belastet, ändert oder aufhebt (nicht bloße Vermietung!)\n  2. Durch einen Nichtberechtigten: Verfügender ist weder Rechtsinhaber noch nach § 185 Abs. 1 BGB ermächtigt\n  3. Wirksamkeit gegenüber dem Berechtigten: Kraft gutgläubigen Erwerbs (z. B. §§ 929, 932 BGB; § 892 BGB) oder durch nachträgliche Genehmigung des Berechtigten (§ 185 Abs. 2 S. 1 Alt. 1 BGB – z. B. bei abhandengekommener Sache nach § 935 BGB!)\n  4. Rechtsfolge: Herausgabe des durch die Verfügung Erlangten (h.M.: der tatsächlich erzielte Verkaufserlös inkl. Gewinn; a.A.: nur objektiver Sachwert)\n\nII. Unentgeltliche Verfügung eines Nichtberechtigten (§ 816 Abs. 1 S. 2 BGB)\n  1. Verfügung eines Nichtberechtigten, die dem Berechtigten gegenüber wirksam ist\n  2. Unentgeltlichkeit der Verfügung (z. B. Schenkung an gutgläubigen Dritten)\n  3. Rechtsfolge: Direktanspruch des Berechtigten gegen den unentgeltlichen Erwerber auf Herausgabe des Erlangten (§§ 818 ff. BGB)\n\nIII. Abgrenzung zur Durchgriffskondiktion gegen Dritte (§ 822 BGB)\n  1. Bereicherungsschuldner verfügt als Berechtigter (!) unentgeltlich an einen Dritten\n  2. Infolgedessen ist der Bereicherungsanspruch gegen den Bereicherungsschuldner wegen Entreicherung (§ 818 Abs. 3 BGB) ausgeschlossen\n  3. Rechtsfolge: Subsidiärer Direktanspruch des Gläubigers gegen den unentgeltlichen Dritten",
      "source": "§§ 816 Abs. 1, 822, 185 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 2 & Schemata Nr. 12, 13, 15 (S. 19–21, 86–87)"
    },
    {
      "id": "sr_bt_g_sc_06",
      "title": "Weitere Leistungskondiktionen (§ 812 Abs. 1 S. 2 Alt. 1 & 2, § 813 Abs. 1, § 817 S. 1 BGB)",
      "body": "I. Gemeinsame Grundvoraussetzungen\n  1. Etwas erlangt (jeder Vermögensvorteil)\n  2. Durch Leistung des Anspruchstellers (bewusste und zweckgerichtete Mehrung fremden Vermögens)\n\nII. Spezifischer Kondiktionsgrund\n  1. Späterer Wegfall des rechtlichen Grundes (§ 812 Abs. 1 S. 2 Alt. 1 BGB – condictio ob causam finitam): Rechtsgrund bestand zunächst und entfällt nachträglich (z. B. Eintritt einer auflösenden Bedingung § 158 Abs. 2 BGB, Wiederauffinden einer versicherten Sache; Anfechtung str.)\n  2. Zweckverfehlungskondiktion (§ 812 Abs. 1 S. 2 Alt. 2 BGB – condictio ob rem): Mit der Leistung bezweckter, nicht geschuldeter Erfolg tritt nicht ein (erfordert tatsächliche Zweckeinigung; Ausschluss nach § 815 BGB bei von Anfang an unmöglichem Erfolg oder treuwidriger Verhinderung)\n  3. Leistung trotz dauernder Einrede (§ 813 Abs. 1 S. 1 BGB): Dem Anspruch stand bei Leistung eine peremptorische Einrede entgegen (Ausnahme: Verjährung § 813 Abs. 1 S. 2 i.V.m. § 214 Abs. 2 BGB!)\n  4. Gesetzes- oder Sittenverstoß des Empfängers (§ 817 S. 1 BGB – condictio ob turpem vel iniustam causam): Empfänger verstößt durch Annahme gegen Gesetz oder gute Sitten\n\nIII. Kein Ausschluss\n  1. § 814 BGB (bei § 813 BGB), § 815 BGB (bei § 812 Abs. 1 S. 2 Alt. 2 BGB), § 817 S. 2 BGB (allgemeiner Rechtsgedanke für alle Kondiktionen)\n\nIV. Rechtsfolgen (§§ 818, 819, 820 BGB)\n  1. Herausgabe des Erlangten bzw. Wertersatz (§ 818 Abs. 1, 2 BGB), ggf. Entreicherung (§ 818 Abs. 3 BGB) oder verschärfte Haftung (§§ 818 Abs. 4, 819, 820 BGB)",
      "source": "§§ 812 Abs. 1 S. 2, 813, 815, 817, 818–820 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 2 & Schemata Nr. 7–10 (S. 16–18, 85–86)"
    }
  ],
  "definitionen": [
    {
      "id": "sr_bt_g_def_23",
      "title": "Absolute Rechte (§ 823 Abs. 1 BGB)",
      "body": "Rechte, die – im Gegensatz zu bloß relativen schuldrechtlichen Forderungen – gegenüber jedermann wirken und eine umfassende Ausschluss- und Zuweisungsfunktion haben (insb. Eigentum, dingliche Rechte, Anwartschaftsrecht, berechtigter Besitz, Immaterialgüterrechte sowie die Rahmenrechte APKR und Gewerbebetrieb).",
      "source": "§ 823 Abs. 1 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 4 (S. 35–37)"
    },
    {
      "id": "sr_bt_g_def_24",
      "title": "Allgemeines Persönlichkeitsrecht (APKR – § 823 Abs. 1 BGB, Art. 2 Abs. 1, Art. 1 Abs. 1 GG)",
      "body": "Von der Rechtsprechung anerkanntes sonstiges absolutes Recht (Rahmenrecht) auf umfassende Achtung und Entfaltung der eigenen Persönlichkeit, einschließlich Privat- und Intimsphäre, Recht am eigenen Bild, Schutz vor unwahren Tatsachenbehauptungen und Schmähkritik sowie Recht auf Vergessenwerden.",
      "source": "§ 823 Abs. 1 BGB, Art. 2 Abs. 1, Art. 1 Abs. 1 GG; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 4 (S. 40–50)"
    },
    {
      "id": "sr_bt_g_def_25",
      "title": "Benutzer eines Fahrzeugs (§ 7 Abs. 3 StVG)",
      "body": "Wer ein Kraftfahrzeug ohne Wissen und Willen des Fahrzeughalters eigenmächtig in Gebrauch nimmt (Schwarzfahrer); er haftet anstelle des Halters nach § 7 Abs. 3 S. 1 StVG, es sei denn, der Halter hat die Benutzung schuldhaft ermöglicht oder das Fahrzeug dem Benutzer überlassen bzw. ihn als Fahrer angestellt.",
      "source": "§ 7 Abs. 3 StVG; Grüneberg, BGB, § 823; Burmann/Heß/Hühnermann/Jahnke, StVR, § 7 StVG"
    },
    {
      "id": "sr_bt_g_def_26",
      "title": "Betrieb, bei (§ 7 Abs. 1 StVG)",
      "body": "Nach der verkehrstechnischen Auffassung ist ein Schaden „bei dem Betrieb“ entstanden, wenn sich das Kfz als Verkehrsmittel im öffentlichen Verkehr befindet (einschließlich verkehrsbeeinflussend abgestellter Fahrzeuge) und sich im Schaden gerade die typische Betriebsgefahr im unmittelbaren zeitlichen und räumlichen Zusammenhang mit dem Betriebsvorgang realisiert.",
      "source": "§ 7 Abs. 1 StVG; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 6 (S. 66)"
    },
    {
      "id": "sr_bt_g_def_27",
      "title": "Betriebsbezogenheit (§ 823 Abs. 1 BGB)",
      "body": "Voraussetzung beim Recht am eingerichteten und ausgeübten Gewerbebetrieb: Ein Eingriff ist betriebsbezogen, wenn er sich unmittelbar gegen den Gewerbebetrieb als solchen, seinen betrieblichen Organismus oder die unternehmerische Entscheidungsfreiheit richtet – und nicht bloß gegen ablösbare Rechtsgüter, die ebenso Privatpersonen zustehen können (z. B. Stromkabelfälle, Verletzung von Mitarbeitern).",
      "source": "§ 823 Abs. 1 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 4 (S. 38–39)"
    },
    {
      "id": "sr_bt_g_def_13",
      "title": "Eingriffskondiktion (§ 812 Abs. 1 S. 1 Alt. 2 BGB)",
      "body": "Wichtigster Unterfall der Nichtleistungskondiktion: Jemand erlangt einen Vermögensvorteil ohne rechtlichen Grund in sonstiger Weise auf Kosten eines anderen, indem er in den rechtlichen Zuweisungsgehalt eines fremden Rechts eingreift (z. B. unbefugte Nutzung einer fremden Sache oder Vermarktung eines fremden Persönlichkeitsrechts).",
      "source": "§ 812 Abs. 1 S. 1 Alt. 2 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 2 (S. 18–19)"
    },
    {
      "id": "sr_bt_g_def_28",
      "title": "Erfolgsunrecht (§ 823 Abs. 1 BGB)",
      "body": "Lehre vom Erfolgsunrecht (h.M.): Bei unmittelbaren Eingriffen in die ausdrücklich benannten absoluten Rechtsgüter des § 823 Abs. 1 BGB indiziert allein der Eintritt des Verletzungserfolgs die Rechtswidrigkeit (Ausnahmen: Unterlassen, mittelbare Eingriffe und Rahmenrechte → dort Handlungsunrecht / positive Abwägung).",
      "source": "§ 823 Abs. 1 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 4 (S. 31, 35); Grüneberg, BGB, § 823"
    },
    {
      "id": "sr_bt_g_def_29",
      "title": "Freiheit (§ 823 Abs. 1 BGB)",
      "body": "Ausschließlich die körperliche Fortbewegungsfreiheit (Freiheit, einen bestimmten Aufenthaltsort nach eigenem Willen zu verlassen), nicht die allgemeine wirtschaftliche oder psychische Willensentschließungsfreiheit.",
      "source": "§ 823 Abs. 1 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 4 (S. 32)"
    },
    {
      "id": "sr_bt_g_def_01",
      "title": "Fremdgeschäftsführungswille (§ 677 BGB)",
      "body": "Das Bewusstsein und der Wille des Geschäftsführers, ein Geschäft (zumindest auch) für einen anderen, also in dessen Interesse und Rechtskreis, zu besorgen. Er wird beim objektiv fremden und (nach h.M.) beim auch fremden Geschäft vermutet.",
      "source": "§ 677 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 1 (S. 4); Grüneberg, BGB, § 677"
    },
    {
      "id": "sr_bt_g_def_30",
      "title": "Gefährdungshaftung",
      "body": "Verschuldens- und rechtswidrigkeitsunabhängige Einstandspflicht für Schäden, die sich aus der Verwirklichung einer typischen Gefahr eines gesetzlich erlaubten, aber besonders gefahrträchtigen Verhaltens oder Betriebs ergeben (Enumerationsprinzip: § 7 StVG, § 833 S. 1 BGB, § 1 ProdHG).",
      "source": "§ 7 StVG, § 833 S. 1 BGB, § 1 ProdHG; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 6 (S. 65–66)"
    },
    {
      "id": "sr_bt_g_def_02",
      "title": "Geschäft (§ 677 BGB)",
      "body": "Jedes rechtsgeschäftliche oder tatsächliche Tätigwerden (weiter als der Geschäftsbesorgungsbegriff des § 675 Abs. 1 BGB, der eine selbstständige Tätigkeit wirtschaftlicher Art verlangt).",
      "source": "§ 677 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 1 (S. 4); Grüneberg, BGB, § 677"
    },
    {
      "id": "sr_bt_g_def_03",
      "title": "Geschäft, auch fremdes (§ 677 BGB)",
      "body": "Ein Geschäft, das sowohl zum eigenen Rechts- und Interessenkreis des Geschäftsführers als auch zum Pflichten- oder Interessenkreis eines anderen gehört (z. B. Nachbar stoppt Wasserrohrbruch, um zugleich die eigene Wohnung zu schützen; Selbstaufopferung im Straßenverkehr).",
      "source": "§ 677 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 1 (S. 4); Grüneberg, BGB, § 677"
    },
    {
      "id": "sr_bt_g_def_04",
      "title": "Geschäft, objektiv fremd (§ 677 BGB)",
      "body": "Ein Geschäft, das schon seiner äußeren Natur oder seinem Inhalt nach eindeutig zum Rechts-, Pflichten- oder Interessenkreis eines anderen gehört (z. B. Löschen eines fremden brennenden Hauses, Abschleppen eines fremden Pkw).",
      "source": "§ 677 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 1 (S. 4); Grüneberg, BGB, § 677"
    },
    {
      "id": "sr_bt_g_def_05",
      "title": "Geschäft, subjektiv fremdes (§ 677 BGB)",
      "body": "Ein äußerlich neutrales Geschäft, das erst durch den nach außen erkennbaren Fremdgeschäftsführungswillen des Geschäftsführers zu einem fremden Geschäft wird (z. B. Kauf eines Gemäldes auf einer Auktion erkennbar für die Sammlung eines Freundes).",
      "source": "§ 677 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 1 (S. 4–5); Grüneberg, BGB, § 677"
    },
    {
      "id": "sr_bt_g_def_06",
      "title": "Geschäftsanmaßung (§ 687 Abs. 2 BGB)",
      "body": "Angemaßte Eigengeschäftsführung: Jemand behandelt ein objektiv fremdes Geschäft als sein eigenes, obwohl er positiv weiß, dass er dazu nicht berechtigt ist (unechte, bösgläubige GoA).",
      "source": "§ 687 Abs. 2 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 1 (S. 11)"
    },
    {
      "id": "sr_bt_g_def_07",
      "title": "Geschäftsbesorgung (§ 677 BGB)",
      "body": "Die tatsächliche Vornahme jeder rechtsgeschäftlichen oder rein tatsächlichen Handlung mit wirtschaftlicher oder nichtwirtschaftlicher Bedeutung (abzugrenzen vom engeren Begriff in § 675 BGB).",
      "source": "§ 677 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 1 (S. 3–4); Grüneberg, BGB, § 677"
    },
    {
      "id": "sr_bt_g_def_08",
      "title": "Geschäftsführer (§ 677 BGB)",
      "body": "Diejenige Person, die das fremde Geschäft ohne Auftrag oder sonstige Berechtigung tatsächlich oder rechtsgeschäftlich für den Geschäftsherrn besorgt.",
      "source": "§ 677 BGB; Grüneberg, BGB, § 677"
    },
    {
      "id": "sr_bt_g_def_09",
      "title": "Geschäftsherr (§ 677 BGB)",
      "body": "Derjenige, in dessen Rechts-, Pflichten- oder Interessenkreis das besorgte Geschäft fällt und für den der Geschäftsführer tätig wird (eine bestimmte Kenntnis der Person des Geschäftsherrn ist nicht erforderlich, § 686 BGB).",
      "source": "§§ 677, 686 BGB; Grüneberg, BGB, § 677 & § 686"
    },
    {
      "id": "sr_bt_g_def_31",
      "title": "Gesundheitsverletzung (§ 823 Abs. 1 BGB)",
      "body": "Jedes Hervorrufen oder Steigern eines vom normalen körperlichen oder psychischen Zustand abweichenden pathologischen (krankhaften) Zustands bzw. jede Störung innerer Lebensvorgänge (auch psychische Schäden mit Krankheitswert).",
      "source": "§ 823 Abs. 1 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 4 (S. 32); Grüneberg, BGB, § 823"
    },
    {
      "id": "sr_bt_g_def_32",
      "title": "Haftungsausfüllende Kausalität",
      "body": "Der Ursachen- und Zurechnungszusammenhang zwischen der eingetretenen Rechtsgutsverletzung (bzw. Pflichtverletzung) und dem daraus resultierenden konkreten Schaden (zu prüfen nach Äquivalenz, Adäquanz und Schutzzweck der Norm; Beweiserleichterung nach § 287 ZPO).",
      "source": "§§ 823 Abs. 1, 249 ff. BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 4 & 7 (S. 31, 75)"
    },
    {
      "id": "sr_bt_g_def_33",
      "title": "Haftungsbegründende Kausalität",
      "body": "Der Ursachen- und Zurechnungszusammenhang zwischen der Verletzungshandlung (Tun oder pflichtwidriges Unterlassen) des Schädigers und der tatbestandlichen Rechtsgutsverletzung (Äquivalenz, Adäquanz und Schutzzweck der Norm; strenges Beweismaß des § 286 ZPO).",
      "source": "§ 823 Abs. 1 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 4 (S. 31)"
    },
    {
      "id": "sr_bt_g_def_34",
      "title": "Halter (§ 7 Abs. 1 StVG)",
      "body": "Wer ein Kraftfahrzeug auf eigene Rechnung in Gebrauch hat (also die Kosten trägt und den Nutzen zieht) und die tatsächliche Verfügungsgewalt besitzt, die ein solcher Gebrauch voraussetzt (z. B. Eigentümer oder Leasingnehmer).",
      "source": "§ 7 Abs. 1 StVG; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 6 (S. 66)"
    },
    {
      "id": "sr_bt_g_def_35",
      "title": "Handlung (§ 823 Abs. 1 BGB)",
      "body": "Jedes menschliche Verhalten (Tun oder Unterlassen), das der Bewusstseinskontrolle unterliegt und damit willentlich beherrschbar ist (fehlt bei Reflexbewegungen, Bewusstlosigkeit oder vis absoluta).",
      "source": "§ 823 Abs. 1 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 5 (S. 52)"
    },
    {
      "id": "sr_bt_g_def_36",
      "title": "Handlungsstörer vs. Zustandsstörer (§ 1004 Abs. 1 BGB)",
      "body": "Handlungsstörer ist, wer die Beeinträchtigung unmittelbar oder mittelbar durch eigenes Verhalten (Tun oder pflichtwidriges Unterlassen) adäquat verursacht hat. Zustandsstörer ist, wer die tatsächliche Sachherrschaft über die störende Sache ausübt, sofern die Beeinträchtigung zumindest mittelbar auf seinem Willen beruht.",
      "source": "§ 1004 Abs. 1 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 6 (S. 70–71)"
    },
    {
      "id": "sr_bt_g_def_37",
      "title": "Höhere Gewalt (§ 7 Abs. 2 StVG)",
      "body": "Ein betriebsfremdes, von außen durch elementare Naturkräfte oder Handlungen dritter Personen herbeigeführtes, außergewöhnliches Ereignis, das nach menschlicher Einsicht und Erfahrung unvorhersehbar ist und auch durch äußerste Sorgfalt nicht verhütet werden kann (z. B. Blitzschlag, der einen Baum auf die Fahrbahn wirft).",
      "source": "§ 7 Abs. 2 StVG; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 6 (S. 66)"
    },
    {
      "id": "sr_bt_g_def_38",
      "title": "Inbetriebnahme (§ 7 Abs. 1 StVG)",
      "body": "Das Ingangsetzen des Motors oder das Bewegen bzw. Abstellen eines Kraftfahrzeugs im öffentlichen Verkehrsraum als Verkehrsmittel, wodurch die spezifische Betriebsgefahr des Fahrzeugs eröffnet wird.",
      "source": "§ 7 Abs. 1 StVG; Burmann/Heß/Hühnermann/Jahnke, StVR, § 7 StVG"
    },
    {
      "id": "sr_bt_g_def_39",
      "title": "Körperverletzung (§ 823 Abs. 1 BGB)",
      "body": "Jeder unbefugte äußere Eingriff in die körperliche Unversehrtheit (Substanzverletzung oder Beeinträchtigung der physischen Integrität, z. B. auch der ärztliche Heileingriff vorbehaltlich einer wirksamen Einwilligung nach Aufklärung).",
      "source": "§ 823 Abs. 1 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 4 (S. 32)"
    },
    {
      "id": "sr_bt_g_def_14",
      "title": "Kondiktion (§§ 812 ff. BGB)",
      "body": "Römisch-rechtliche Bezeichnung für den schuldrechtlichen Bereicherungsanspruch auf Herausgabe eines ohne rechtlichen Grund erlangten Vermögensvorteils (unterteilt in Leistungs- und Nichtleistungskondiktionen).",
      "source": "§§ 812 ff. BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 2 (S. 14)"
    },
    {
      "id": "sr_bt_g_def_10",
      "title": "Kraft öffentlichen Rechts verpflichteter Geschäftsführer (§ 677 BGB)",
      "body": "Ein Hoheitsträger (z. B. Feuerwehr, Polizei, Straßenbaubehörde), der zur Erfüllung eigener öffentlich-rechtlicher Aufgaben tätig wird und dabei zugleich eine Verkehrssicherungs- oder Störerpflicht eines Privaten erfüllt (GoA nur anwendbar, soweit das öffentliche Recht keine abschließende Kostenregelung enthält!).",
      "source": "§ 677 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 1 (S. 6); Grüneberg, BGB, § 677"
    },
    {
      "id": "sr_bt_g_def_40",
      "title": "Leben (§ 823 Abs. 1 BGB)",
      "body": "Die physische Existenz eines geborenen Menschen; dessen Verletzung ist die Tötung (Ansprüche der Hinterbliebenen richten sich dann nach §§ 844, 845 BGB).",
      "source": "§§ 823 Abs. 1, 844 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 4 (S. 32)"
    },
    {
      "id": "sr_bt_g_def_15",
      "title": "Leistung (§ 812 Abs. 1 S. 1 Alt. 1 BGB)",
      "body": "Jede bewusste und zweckgerichtete Mehrung fremden Vermögens (bestimmt im Dreipersonenverhältnis nach dem objektiven Empfängerhorizont).",
      "source": "§ 812 Abs. 1 S. 1 Alt. 1 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 2 & 3 (S. 14, 15, 25)"
    },
    {
      "id": "sr_bt_g_def_16",
      "title": "Nichtberechtigter (§ 816 Abs. 1 BGB)",
      "body": "Wer über einen fremden Gegenstand verfügt, ohne selbst Inhaber des Rechts oder zur Verfügung ermächtigt (§ 185 Abs. 1 BGB) zu sein (z. B. Entleiher, der die geliehene Sache weiterveräußert).",
      "source": "§ 816 Abs. 1 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 2 (S. 19–20)"
    },
    {
      "id": "sr_bt_g_def_17",
      "title": "Nichtberechtigter (§ 816 Abs. 2 BGB)",
      "body": "Wer eine Leistung eines Schuldners entgegennimmt, ohne Inhaber der Forderung oder zur Empfangnahme ermächtigt (§§ 362 Abs. 2, 185 Abs. 1 BGB) zu sein (z. B. Altgläubiger/Zedent nach wirksamer Abtretung).",
      "source": "§ 816 Abs. 2 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 2 (S. 21)"
    },
    {
      "id": "sr_bt_g_def_11",
      "title": "Ohne Auftrag oder sonstige Berechtigung (§ 677 BGB)",
      "body": "Fehlen einer rechtlichen Sonderverbindung zwischen Geschäftsführer und Geschäftsherrn (weder Vertrag, noch gesetzliches Schuldverhältnis wie EBV, noch ein bloßes Gefälligkeitsverhältnis), die das Tätigwerden regelt oder rechtfertigt.",
      "source": "§ 677 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 1 (S. 6–7)"
    },
    {
      "id": "sr_bt_g_def_41",
      "title": "Organisationsverschulden (§ 823 Abs. 1 BGB)",
      "body": "Eigenes Verschulden des Geschäftsherrn bzw. einer juristischen Person, wenn der Betrieb insgesamt nicht so organisiert und überwacht wird, dass ein ordnungsgemäßer Ablauf und die Verhinderung typischer Gefahren für Dritte gewährleistet sind (direkte Haftung aus § 823 Abs. 1 BGB ohne Exkulpation nach § 831 BGB).",
      "source": "§ 823 Abs. 1 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 6 (S. 64–65)"
    },
    {
      "id": "sr_bt_g_def_12",
      "title": "Pflichtengebundener Geschäftsführer – Überblick zur Fallgruppe im Kontext der GoA",
      "body": "Fälle, in denen der Geschäftsführer gegenüber einem Dritten (z. B. Werkvertrag des Abschleppunternehmers mit der Polizei) oder kraft öffentlichen Rechts (z. B. Behörde, § 323c StGB) zur Vornahme der Handlung verpflichtet ist. Maßgeblich für die GoA sind das Vorliegen eines „auch fremden Geschäfts“, der Fremdgeschäftsführungswille und ob die Drittbeziehung bzw. das öffentliche Recht eine abschließende Vergütungs-/Kostenregelung enthält.",
      "source": "§§ 677, 679 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 1 (S. 5–7); BGHZ 181, 188"
    },
    {
      "id": "sr_bt_g_def_22",
      "title": "Rechtsgrundverweisung vs. Rechtsfolgenverweisung",
      "body": "Bei einer Rechtsgrundverweisung (z. B. § 951 Abs. 1 BGB auf §§ 812 ff. BGB, § 254 Abs. 2 S. 2 auf § 278 BGB) müssen auch alle Tatbestandsvoraussetzungen der Zielnorm geprüft werden. Bei einer Rechtsfolgenverweisung (z. B. § 684 S. 1 BGB auf §§ 818 ff. BGB, § 840 BGB auf § 421 BGB) treten unmittelbar die Rechtsfolgen der Zielnorm ein.",
      "source": "§§ 951, 684 S. 1, 840, 254 Abs. 2 S. 2 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 3, 6 & 7 (S. 29, 61, 82)"
    },
    {
      "id": "sr_bt_g_def_18",
      "title": "Sachwerttheorie (§ 816 Abs. 1 S. 1 BGB)",
      "body": "Mindermeinung zur Frage, was „durch die Verfügung erlangt“ i.S.v. § 816 Abs. 1 S. 1 BGB ist: Nicht der tatsächliche Verkaufserlös, sondern nur der objektive Sachwert (da der Verfügende durch die dingliche Verfügung unmittelbar nur von seiner schuldrechtlichen Leistungspflicht befreit werde). Die h.M. stellt hingegen auf den tatsächlich erzielten Erlös ab.",
      "source": "§ 816 Abs. 1 S. 1 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 2 (S. 20–21)"
    },
    {
      "id": "sr_bt_g_def_19",
      "title": "Saldotheorie (§ 812 Abs. 1 S. 1 Alt. 1 BGB)",
      "body": "Von der Rechtsprechung entwickelter Grundsatz zur bereicherungsrechtlichen Rückabwicklung gegenseitiger nichtiger Verträge (faktisches Synallagma): Gleichartige Bereicherungsansprüche werden automatisch saldiert; bei Untergang oder Verschlechterung einer Sachleistung wird deren Wertminderung beim Rückzahlungsanspruch des Entreicherten über § 818 Abs. 3 BGB als Abzugsposten angerechnet (Ausnahmen: Minderjährige, arglistige Täuschung).",
      "source": "§§ 812 Abs. 1 S. 1 Alt. 1, 818 Abs. 3 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 2 (S. 22–23)"
    },
    {
      "id": "sr_bt_g_def_42",
      "title": "Schmähkritik",
      "body": "Eine ehrverletzende Äußerung, bei der nicht mehr die Auseinandersetzung in der Sache, sondern jenseits jeder sachlichen Kritik ausschließlich die persönliche Diffamierung und Herabsetzung der Person im Vordergrund steht (strenger Maßstab des BVerfG; bei Vorliegen tritt Art. 5 Abs. 1 GG regelmäßig zurück).",
      "source": "§ 823 Abs. 1 BGB, Art. 5 Abs. 1 GG; BVerfG JuS 2022, 688; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 4 (S. 46)"
    },
    {
      "id": "sr_bt_g_def_43",
      "title": "Schockschaden (§ 823 Abs. 1 BGB)",
      "body": "Eine eigene, psychisch vermittelte Gesundheitsverletzung mit Krankheitswert, die ein naher Angehöriger (oder ausnahmsweise ein Polizeibeamter bei schwersten Vorsatzstraftaten) infolge der Nachricht über oder des Miterlebens einer schweren Verletzung oder Tötung des Primäropfers erleidet (nach neuerer BGH-Rspr. NJW 2023, 983 kein besonderes „Hinausgehen über das normale Maß“ mehr erforderlich).",
      "source": "§ 823 Abs. 1 BGB; BGH NJW 2023, 983; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 7 (S. 74)"
    },
    {
      "id": "sr_bt_g_def_44",
      "title": "Schutzzweck der Norm (§ 823 Abs. 1 BGB)",
      "body": "Normatives Zurechnungskriterium: Der eingetretene Schaden muss nach Art und Entstehungsweise genau in den Gefahrenbereich fallen, vor dem die verletzte Verhaltenspflicht bzw. gesetzliche Norm gerade schützen will (Ausschluss des allgemeinen Lebensrisikos).",
      "source": "§ 823 Abs. 1, 2 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 7 (S. 75–76)"
    },
    {
      "id": "sr_bt_g_def_45",
      "title": "Stoffgleich (§ 823 Abs. 1 BGB)",
      "body": "Abgrenzungskriterium bei Weiterfresserschäden: Mangelunwert und späterer Gesamtschaden sind „stoffgleich“, wenn der Mangel die Sache von Anfang an insgesamt unbrauchbar oder wertlos machte (bloßes Äquivalenzinteresse → kein § 823 Abs. 1 BGB). Keine Stoffgleichheit besteht, wenn ein kleines, funktional abgrenzbares, leicht behebbares Teil erst später die übrige intakte Sache zerstört (Integritätsinteresse).",
      "source": "§ 823 Abs. 1 BGB; BGHZ 86, 256; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 4 (S. 33–34)"
    },
    {
      "id": "sr_bt_g_def_20",
      "title": "Tatbestand der Entreicherung (§ 818 Abs. 3 BGB)",
      "body": "Wegfall der Bereicherung: Der erlangte Vermögensvorteil und ein etwaiger Wertzuwachs (einschließlich ersparter eigener Aufwendungen) sind im Vermögen des Bereicherungsschuldners nicht mehr vorhanden (z. B. ersatzloser Untergang der Sache oder reine Luxusausgaben, die man sich sonst nicht geleistet hätte).",
      "source": "§ 818 Abs. 3 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 2 (S. 21–22)"
    },
    {
      "id": "sr_bt_g_def_46",
      "title": "Tatsachenbehauptung vs. Werturteil",
      "body": "Tatsachen sind konkrete Vorgänge oder Zustände der Vergangenheit oder Gegenwart, die dem Beweis zugänglich sind (Widerruf und Unterlassung möglich). Werturteile sind Äußerungen des Dafürhaltens, Meinens und Bewertens im Rahmen einer geistigen Auseinandersetzung (nur Unterlassung, kein Widerruf!).",
      "source": "§§ 823 Abs. 1, 824, 1004 BGB, Art. 5 Abs. 1 GG; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 4 (S. 41–43)"
    },
    {
      "id": "sr_bt_g_def_47",
      "title": "Tierhalter (§ 833 BGB)",
      "body": "Wer im eigenen Interesse – nicht bloß vorübergehend – die Bestimmungsmacht über ein Tier besitzt, für dessen Unterhalt und Obdach aufkommt und das wirtschaftliche Verlustrisiko trägt.",
      "source": "§ 833 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 6 (S. 68); Grüneberg, BGB, § 833"
    },
    {
      "id": "sr_bt_g_def_48",
      "title": "Unabwendbares Ereignis (§ 17 Abs. 3 StVG)",
      "body": "Ein Ereignis, das weder auf einem Fehler in der Beschaffenheit des Fahrzeugs noch auf einem Versagen seiner Vorrichtungen beruht und auch bei Anwendung jeder nach den Umständen gebotenen, äußersten Sorgfalt (Maßstab des überdurchschnittlich umsichtigen und geistesgegenwärtigen „Idealfahrers“) nicht abgewendet werden konnte.",
      "source": "§ 17 Abs. 3 StVG; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 6 (S. 66–67)"
    },
    {
      "id": "sr_bt_g_def_49",
      "title": "Verkehrssicherungspflicht (§ 823 Abs. 1 BGB)",
      "body": "Allgemeine deliktische Verhaltenspflicht: Wer eine Gefahrenquelle für andere schafft oder unterhält (z. B. durch Verkehrseröffnung, Sachbeherrschung, berufliche Stellung oder Inverkehrbringen von Produkten), muss alle erforderlichen und zumutbaren Vorkehrungen treffen, um eine Schädigung Dritter abzuwenden.",
      "source": "§ 823 Abs. 1 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 5 (S. 52–53)"
    },
    {
      "id": "sr_bt_g_def_50",
      "title": "Verletzungshandlung (§ 823 Abs. 1 BGB)",
      "body": "Jedes willensgesteuerte menschliche Tun oder – bei Bestehen einer rechtlichen Handlungspflicht (insb. Verkehrssicherungspflicht) – Unterlassen, das kausal zur Verletzung eines geschützten Rechts oder Rechtsguts führt.",
      "source": "§ 823 Abs. 1 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 4 & 5 (S. 31, 52)"
    },
    {
      "id": "sr_bt_g_def_51",
      "title": "Verrichtungsgehilfe (§ 831 Abs. 1 BGB)",
      "body": "Wer im Interesse des Geschäftsherrn und mit dessen Wissen und Wollen tätig wird und dabei weisungsgebunden ist (der Geschäftsherr kann die Tätigkeit jederzeit beschränken, entziehen oder nach Zeit und Umfang bestimmen).",
      "source": "§ 831 Abs. 1 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 6 (S. 62–63)"
    },
    {
      "id": "sr_bt_g_def_52",
      "title": "Weiterfresserschaden (§ 823 Abs. 1 BGB)",
      "body": "Eigentumsverletzung an einer mangelhaft gelieferten Sache selbst: Ein zunächst auf ein kleines, funktional abgrenzbares, leicht behebbares Einzelteil beschränkter Mangel (z. B. defekter Schwimmschalter oder Bremszug) „frisst sich“ nach Gefahrübergang weiter und zerstört oder beschädigt die übrige, zuvor intakte Sache (keine Stoffgleichheit von Mangel und Schaden).",
      "source": "§ 823 Abs. 1 BGB; BGHZ 67, 359 & BGHZ 86, 256; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 4 (S. 33–34)"
    },
    {
      "id": "sr_bt_g_def_21",
      "title": "Zuwendung (§§ 812, 813, 817 BGB)",
      "body": "Jedes Verhalten, durch das jemand einem anderen bewusst einen Vermögensvorteil verschafft; erst in Verbindung mit einer konkreten Zweckbestimmung (insb. Erfüllung einer Verbindlichkeit) wird die Zuwendung zur „Leistung“ i.S.d. Bereicherungsrechts.",
      "source": "§§ 812, 813, 817 BGB; Grüneberg, BGB, § 812; Looschelders, Schuldrecht BT, § 54"
    }
  ],
  "streits": [
    {
      "id": "sr_bt_g_st_01",
      "title": "GoA bei nichtigem Vertrag & Schwarzarbeit (§§ 677, 683, 670, 817 S. 2 BGB)",
      "body": "Problem: Findet die GoA Anwendung, wenn der Geschäftsführer aufgrund eines nichtigen Vertrags mit dem Geschäftsherrn tätig wird (z. B. formnichtiger Maklervertrag oder Schwarzarbeit nach § 1 Abs. 2 SchwarzArbG, § 134 BGB)?\n\n1. Allgemeine Vertragsnichtigkeit:\na) Herrschende Meinung & BGH: GoA ist anwendbar (Fremdgeschäftsführungswille und fehlende Berechtigung liegen vor).\nb) Mindermeinung: Nur Bereicherungsrecht (§§ 812 ff. BGB), um nichtige Dienst-/Werkverträge nicht anders zu behandeln als nichtige Kaufverträge.\n\n2. Nichtigkeit wegen Schwarzarbeit (§ 1 Abs. 2 SchwarzArbG, § 134 BGB):\nEinigkeit im Ergebnis: Kein Aufwendungsersatz aus GoA (teils mangels Fremdgeschäftsführungswillens, nach BGH weil Aufwendungen für verbotene Schwarzarbeit nicht „erforderlich“ i.S.v. §§ 683, 670 BGB sind) und kein Bereicherungsanspruch wegen § 817 S. 2 BGB (nach h.M. selbst bei mangelhafter Leistung).",
      "source": "§§ 677, 683, 670, 817 S. 2, 134 BGB, § 1 Abs. 2 SchwarzArbG; BGHZ 201, 1; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 1 & 2 (S. 5, 18)"
    },
    {
      "id": "sr_bt_g_st_02",
      "title": "GoA bei Vertrag mit einem Dritten („auch fremdes Geschäft“)",
      "body": "Problem: Kann jemand, der aufgrund eines wirksamen Vertrags mit einem Dritten (z. B. Abschleppunternehmer im Auftrag der Polizei oder Bauunternehmer im Auftrag des Generalunternehmers) tätig wird, daneben direkt vom Geschäftsherrn Aufwendungsersatz aus §§ 677, 683, 670 BGB verlangen?\n\n1. Ältere BGH-Rechtsprechung:\nWeite Bejahung eines „auch fremden Geschäfts“ mit vermutetem Fremdgeschäftsführungswillen (Direktanspruch aus GoA neben dem Vertrag mit dem Dritten).\n\n2. Neuere BGH-Rechtsprechung & h.L. (restriktive Linie):\nKein Rückgriff über GoA, soweit der Vertrag mit dem Dritten die Leistungspflichten und die Vergütung abschließend regelt und damit auch die Risikoverteilung festlegt (Vermeidung einer Umgehung vertraglicher Einwendungen und Insolvenzrisiken).",
      "source": "§§ 677, 683, 670 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 1 (S. 5)"
    },
    {
      "id": "sr_bt_g_st_03",
      "title": "Verhältnis der GoA zum Eigentümer-Besitzer-Verhältnis (§§ 987 ff., 994 ff. BGB)",
      "body": "Problem: In welchem Verhältnis stehen die Ansprüche aus berechtigter, unberechtigter und angemaßter GoA zu den abschließenden Regeln des EBV (§§ 987–1003 BGB)?\n\n1. Berechtigte GoA:\nStellt zugleich ein Recht zum Besitz i.S.v. § 986 Abs. 1 BGB dar → es liegt bereits keine Vindikationslage vor, sodass GoA voll anwendbar ist.\n\n2. Unberechtigte GoA:\nWird von der Sperrwirkung des EBV (§§ 993 Abs. 1 Hs. 2, 994 ff. BGB) verdrängt.\n\n3. Angemaßte Eigengeschäftsführung (§ 687 Abs. 2 BGB):\nNach h.M. neben dem EBV anwendbar! Der bösgläubige Geschäftsanmaßer ist nicht schutzwürdig und darf nicht durch die Sperrwirkung des EBV privilegiert werden (insb. Gewinnabschöpfung über §§ 687 Abs. 2 S. 1, 681 S. 2, 667 BGB).",
      "source": "§§ 677, 687 Abs. 2, 986, 987–994 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 1 (S. 3, 7, 11)"
    },
    {
      "id": "sr_bt_g_st_04",
      "title": "Umfang des Herausgabeanspruchs nach § 816 Abs. 1 S. 1 BGB: Erlös vs. objektiver Sachwert",
      "body": "Problem: Schuldet der nichtberechtigt Verfügende nach § 816 Abs. 1 S. 1 BGB den tatsächlich erzielten Verkaufserlös (inkl. Gewinn) oder nur den objektiven Wert der Sache?\n\n1. Sachwerttheorie (Mindermeinung):\nDurch die dingliche Verfügung erlange der Nichtberechtigte unmittelbar nur die Befreiung von seiner schuldrechtlichen Leistungspflicht aus dem Kaufvertrag, deren Wert dem objektiven Sachwert entspreche. Ein über dem Wert liegender Gewinn beruhe auf eigener Geschäftstüchtigkeit.\n\n2. Herrschende Meinung & BGH (Erlöstheorie):\nHerauszugeben ist der tatsächlich erzielte Verkaufserlös! Würde bei einem Verkauf unter Wert der höhere objektive Wert geschuldet, liefe § 816 Abs. 1 S. 1 BGB auf einen verschuldensunabhängigen Schadensersatz hinaus, was dem Grundgedanken des Bereicherungsrechts (§ 818 Abs. 3 BGB) widerspricht.",
      "source": "§ 816 Abs. 1 S. 1 BGB; BGHZ 29, 157; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 2 (S. 20–21)"
    },
    {
      "id": "sr_bt_g_st_05",
      "title": "Rückabwicklung nichtiger gegenseitiger Verträge: Saldotheorie vs. Zweikondiktionentheorie",
      "body": "Problem: Kann der Käufer bei einem nichtigen Kaufvertrag den vollen Kaufpreis nach § 812 Abs. 1 S. 1 Alt. 1 BGB zurückverlangen, wenn die erhaltene Kaufsache bei ihm untergegangen oder beschädigt worden ist (§ 818 Abs. 3 BGB)?\n\n1. Zweikondiktionentheorie (ältere Ansicht):\nBeide Bereicherungsansprüche stehen unabhängig nebeneinander → Käufer beruft sich auf § 818 Abs. 3 BGB und erhält trotzdem den vollen Kaufpreis zurück (unbilliges Risiko beim Verkäufer entgegen § 446 BGB).\n\n2. Saldotheorie (h.M. & BGH):\nFaktisches Synallagma bleibt bei der Rückabwicklung erhalten: Gleichartige Ansprüche saldieren sich automatisch; die Wertminderung der untergegangenen/beschädigten Sachleistung wird als Abzugsposten bei § 818 Abs. 3 BGB vom Kaufpreisrückzahlungsanspruch des Käufers abgezogen.\n\nAusnahmen aus Billigkeitsgründen: Nicht anwendbar zulasten Minderjähriger oder arglistig Getäuschter; zudem begründet die Saldotheorie keinen eigenen Anspruch, wenn der Kaufpreis noch gar nicht gezahlt war (Vorleistungsfall).",
      "source": "§§ 812 Abs. 1 S. 1 Alt. 1, 818 Abs. 3 BGB; BGHZ 53, 144; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 2 (S. 22–23)"
    },
    {
      "id": "sr_bt_g_st_06",
      "title": "Verschärfte Bereicherungshaftung Minderjähriger (§§ 818 Abs. 4, 819 Abs. 1 BGB)",
      "body": "Problem: Auf wessen Kenntnis von der Rechtsgrundlosigkeit (§ 819 Abs. 1 BGB) kommt es an, wenn der Bereicherungsschuldner minderjährig ist?\n\nHerrschende Meinung (Differenzierung nach Kondiktionsart):\n1. Leistungskondiktion (rechtsgeschäftlicher Bereich):\nEntsprechende Anwendung der §§ 106 ff., 166 Abs. 1 BGB → maßgeblich ist allein die Kenntnis der gesetzlichen Vertreter (Eltern), da der Minderjährigenschutz im Rechtsgeschäftsverkehr umfassend gilt.\n\n2. Nichtleistungskondiktion / Eingriffskondiktion (deliktsähnlicher Bereich, z. B. Diebstahl):\nEntsprechende Anwendung des § 828 Abs. 3 BGB → es kommt auf die eigene Einsichtsfähigkeit des Minderjährigen an.",
      "source": "§§ 818 Abs. 4, 819 Abs. 1, 106 ff., 828 Abs. 3 BGB; BGHZ 55, 128 („Flugreisefall“); Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 2 (S. 23–24)"
    },
    {
      "id": "sr_bt_g_st_07",
      "title": "Doppelmangel im Dreipersonenverhältnis: Abwicklung übers Dreieck & „Kondiktion der Kondiktion“",
      "body": "Problem: A verkauft an B, B verkauft an C; beide Verträge sind nichtig. Kann A direkt von C herausverlangen, und was schuldet B dem A?\n\n1. Grundsatz (Vorrang der Leistungskondiktion):\nKein Direktdurchgriff des A gegen C aus § 812 Abs. 1 S. 1 Alt. 2 BGB, weil C den Gegenstand durch Leistung des B erworben hat (Schutz vor fremden Einwendungen und fremdem Insolvenzrisiko). Ausnahmen nur bei Unentgeltlichkeit (§§ 816 Abs. 1 S. 2, 822), Abhandenkommen (§ 935) oder Bösgläubigkeit des C.\n\n2. Inhalt des Anspruchs A gegen B:\na) Herrschende Meinung („Kondiktion der Kondiktion“): B hat seinen Bereicherungsanspruch gegen C abzutreten (Kritik: A trägt mittelbar doch das Insolvenzrisiko des C).\nb) Gegenansicht (§ 818 Abs. 2 BGB): B schuldet A unmittelbar Wertersatz, da er die Sache nicht herausgeben kann.",
      "source": "§§ 812 Abs. 1, 818 Abs. 2 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 3 (S. 25–27)"
    },
    {
      "id": "sr_bt_g_st_08",
      "title": "Bereicherungsausgleich in Anweisungsfällen (fehlende vs. widerrufene Anweisung)",
      "body": "Problem: S weist seine Bank B an, Geld an G zu überweisen. Wann erfolgt die Rückabwicklung im Deckungs- und Valutaverhältnis („übers Dreieck“), und wann hat die Bank B einen Direktanspruch gegen G?\n\n1. Wirksame Anweisung, Mangel im Deckungs- oder Valutaverhältnis:\nRückabwicklung strikt entlang der Leistungsbeziehungen (S–B bzw. S–G), kein Direktdurchgriff der Bank gegen G.\n\n2. Völlig fehlende bzw. nicht zurechenbare Anweisung (z. B. Doppelüberweisung, Fälschung, Geschäftsunfähigkeit, vollmachtloser Vertreter):\nDirektkondiktion der Bank B gegen G (§ 812 Abs. 1 S. 1 Alt. 2 BGB – bestätigt durch §§ 675u S. 1, 675z BGB), da S keinen zurechenbaren Rechtsschein gesetzt hat.\n\n3. Rechtzeitig widerrufene oder bloß mangelhafte Anweisung:\nNach h.M. trägt S bei gutgläubigem Empfänger G das Risiko des von ihm gesetzten Anscheins (Rückabwicklung übers Dreieck); nur bei Bösgläubigkeit des G Direktdurchgriff der Bank gegen G.",
      "source": "§§ 812 Abs. 1, 675j, 675u, 675z BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 3 (S. 27–28)"
    },
    {
      "id": "sr_bt_g_st_09",
      "title": "Einbaufälle im Dreipersonenverhältnis (§§ 946, 951 Abs. 1, 812 BGB)",
      "body": "Problem: Vorbehaltsverkäufer A liefert Baumaterial an Unternehmer B, der es auf dem Grundstück des C verbaut (§ 946 BGB) und insolvent wird. Hat A einen Direktanspruch gegen C aus §§ 951 Abs. 1, 812 Abs. 1 S. 1 Alt. 2 BGB?\n\n1. Lösung (h.M. & BGH):\n§ 951 Abs. 1 BGB ist eine Rechtsgrundverweisung auf §§ 812 ff. BGB. Zwar erwirbt C das Eigentum kraft Gesetzes (§ 946 BGB), doch liegt dem Erwerb eine Leistung des B (aus dem Werkvertrag B–C) zugrunde. Wegen der Subsidiarität der Nichtleistungskondiktion (und der Wertung der §§ 932, 935, 816, 822 BGB) scheidet ein Direktdurchgriff des A gegen C aus; A muss sich an B halten.\n\n2. Ausnahmen: Abhandenkommen (§ 935 BGB – Jungbullenfall), Unentgeltlichkeit, Bösgläubigkeit des C oder vorsätzliche Vereitelung von Lieferantensicherheiten durch AGB-Abtretungsverbot.",
      "source": "§§ 946, 950, 951 Abs. 1, 812 Abs. 1 S. 1 Alt. 2 BGB; BGHZ 55, 176 („Jungbullenfall“); Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 3 (S. 28–29)"
    },
    {
      "id": "sr_bt_g_st_10",
      "title": "Weiterfresserschäden („Fresser-Fälle“) im Rahmen des § 823 Abs. 1 BGB",
      "body": "Problem: Stellt es eine Eigentumsverletzung nach § 823 Abs. 1 BGB dar, wenn ein zunächst auf ein kleines, funktional abgrenzbares Teil beschränkter Mangel (z. B. defekter Schwimmschalter oder Bremszug) später die gesamte gekaufte Sache zerstört?\n\n1. Kritik in der Literatur:\nAblehnung der Fresser-Rechtsprechung (oder zumindest analoge Anwendung der 2-jährigen Verjährung des § 438 BGB), da sonst der Vorrang der Nacherfüllung und die Verjährungsfristen des Kaufrechts ausgehöhlt würden.\n\n2. Herrschende Meinung & BGH:\nBejahung einer Eigentumsverletzung an der „übrigen, intakten“ Sache, sofern Mangel und Schaden nicht „stoffgleich“ sind (funktional abgrenzbares Teil, leicht erkenn- und behebbar, Sache hat ohne das Teil eigenen Wert). Der Käufer darf gegenüber dem Verkäufer nicht schlechter stehen als gegenüber einem Dritten, der das defekte Teil eingebaut hätte.",
      "source": "§§ 823 Abs. 1, 438 BGB; BGHZ 67, 359 & BGHZ 86, 256; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 4 (S. 33–34)"
    },
    {
      "id": "sr_bt_g_st_11",
      "title": "Stromkabelfälle & Recht am eingerichteten und ausgeübten Gewerbebetrieb (§ 823 Abs. 1 BGB)",
      "body": "Problem: Kann ein Unternehmen nach § 823 Abs. 1 BGB Schadensersatz für Produktionsausfall verlangen, wenn bei Bauarbeiten fahrlässig ein öffentliches Stromkabel gekappt wird?\n\n1. Eigentumsverletzung:\nGrundsätzlich verneint (Ausnahme nur, wenn infolge des Stromausfalls konkrete Sachen im Eigentum des Betriebs verderben/zerstört werden, z. B. Bruteier im Brutkasten).\n\n2. Recht am eingerichteten und ausgeübten Gewerbebetrieb:\na) Mindermeinung: Bejaht einen Anspruch, weil gerade Gewerbebetriebe existentiell auf Strom angewiesen sind.\nb) Herrschende Meinung & BGH: Verneint mangels Betriebsbezogenheit! Die Stromversorgung über das allgemeine Netz ist kein spezifisch dem Gewerbebetrieb zugeordnetes Recht, sondern trifft jedermann gleichermaßen (reiner Vermögensschaden).",
      "source": "§ 823 Abs. 1 BGB; BGHZ 29, 65 & BGHZ 41, 123; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 4 (S. 38)"
    },
    {
      "id": "sr_bt_g_st_12",
      "title": "Unvererblichkeit des Schmerzensgeldes wegen APKR-Verletzung (Fall „Kohl“)",
      "body": "Problem: Geht ein zu Lebzeiten geltend gemachter Anspruch auf Geldentschädigung wegen schwerer Verletzung des allgemeinen Persönlichkeitsrechts (§ 823 Abs. 1 BGB i.V.m. Art. 2 Abs. 1, Art. 1 Abs. 1 GG) nach § 1922 BGB auf die Erben über?\n\n1. Kritik in der Literatur:\nVererblichkeit zumindest dann, wenn der Verletzte noch zu Lebzeiten Klage erhoben oder bereits einen Titel erstritten hat, um eine „Hinhalte-Taktik“ des Schädigers bei kranken/alten Klägern nicht zu belohnen.\n\n2. Herrschende Meinung, BGH (NJW 2022, 868) & BVerfG (NJW 2023, 757):\nGrundsätzlich unvererblich – selbst bei bereits tituliertem, aber noch nicht rechtskräftigem Anspruch! Begründung: Die Geldentschädigung beim APKR dient primär der höchstpersönlichen Genugtuung des Verletzten, die nach dessen Tod nicht mehr erreicht werden kann (anders als postmortale Unterlassungsansprüche).",
      "source": "§ 823 Abs. 1, § 1922 BGB, Art. 2 Abs. 1, Art. 1 Abs. 1 GG; BGH NJW 2022, 868; BVerfG NJW 2023, 757; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 4 & 7 (S. 45, 80–81)"
    },
    {
      "id": "sr_bt_g_st_13",
      "title": "Dezentralisierter Entlastungsbeweis im Großbetrieb (§ 831 Abs. 1 S. 2 BGB)",
      "body": "Problem: Genügt es im Großbetrieb für die Exkulpation nach § 831 Abs. 1 S. 2 BGB, wenn der Geschäftsherr die sorgfältige Auswahl und Überwachung der höheren (leitenden) Angestellten nachweist, die ihrerseits den schädigenden Mitarbeiter ausgewählt haben?\n\n1. Frühere Rspr. / Mindermeinung (dezentralisierter Entlastungsbeweis):\nAusreichend, da die Verschuldenshaftung nicht durch faktische Unmöglichkeit der persönlichen Überwachung jedes Arbeitnehmers im Großkonzern ausgehebelt werden dürfe.\n\n2. Herrschende Meinung:\nAbzulehnen; der Geschäftsherr muss auch die ordnungsgemäße Auswahl und Überwachung des unmittelbar Handelnden durch die Zwischenvorgesetzten nachweisen, da Großbetriebe sonst unbillig privilegiert würden. Unabhängig davon greift stets die direkte Haftung wegen Organisationsverschuldens aus § 823 Abs. 1 BGB.",
      "source": "§§ 831 Abs. 1 S. 2, 823 Abs. 1 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 6 (S. 64)"
    },
    {
      "id": "sr_bt_g_st_14",
      "title": "Verweisung des § 254 Abs. 2 S. 2 BGB auf § 278 BGB: Rechtsgrund- vs. Rechtsfolgenverweisung",
      "body": "Problem: Muss zwischen Schädiger und Geschädigtem im Zeitpunkt der Schädigung bereits ein Schuldverhältnis (Sonderverbindung) bestehen, damit dem Geschädigten das Mitverschulden seines gesetzlichen Vertreters oder Gehilfen (z. B. Aufsichtspflichtverletzung der Mutter beim Verkehrsunfall des Kindes) über §§ 254 Abs. 2 S. 2, 278 BGB zugerechnet wird?\n\n1. Mindermeinung (Rechtsfolgenverweisung):\nZurechnung erfolgt stets, auch im reinen Deliktsrecht ohne vorherige Sonderverbindung.\n\n2. Herrschende Meinung & BGH (Rechtsgrundverweisung):\nIm Rahmen der Schadensentstehung (§ 254 Abs. 1 BGB) ist § 254 Abs. 2 S. 2 BGB eine Rechtsgrundverweisung auf § 278 BGB → eine Zurechnung findet nur statt, wenn bereits bei Eintritt des Schadens eine rechtliche Sonderverbindung bestand (im reinen Deliktsrecht beim Erstkontakt also keine Zurechnung des Elternverschuldens an das verletzte Kind!; erst ab Eintritt des Schadens entsteht das gesetzliche Schuldverhältnis für § 254 Abs. 2 S. 1 BGB).",
      "source": "§§ 254 Abs. 2 S. 2, 278 BGB; BGHZ 1, 248; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 7 (S. 81–82)"
    },
    {
      "id": "sr_bt_g_st_15",
      "title": "Durchschlagen gesetzlicher Haftungsmilderungen (§§ 521, 599, 690, 1359, 1664 BGB) auf Deliktsrecht, Gefälligkeiten & Straßenverkehr",
      "body": "Problem: Wirken gesetzliche Haftungsprivilegien (z. B. grobe Fahrlässigkeit bei Schenkung/Leihe oder eigenübliche Sorgfalt unter Ehegatten/Eltern) auch auf konkurrierende Deliktsansprüche (§ 823 Abs. 1 BGB), Gefälligkeitsverhältnisse und im Straßenverkehr?\n\n1. Vertragliche/gesetzliche Sonderverbindungen (§§ 521, 599, 680 BGB):\nSchlagen nach h.M. auf konkurrierende Deliktsansprüche durch, da die gesetzliche Privilegierung sonst leerliefe.\n\n2. Reine Gefälligkeitsverhältnisse:\nNach h.M. & BGH keine analoge Anwendung der §§ 521, 599, 690 BGB (Ausnahmevorschriften; vgl. unentgeltlicher Auftrag §§ 662 ff. BGB ohne Haftungsmilderung; insb. bei bestehender Haftpflichtversicherung kein konkludenter Haftungsverzicht).\n\n3. Straßenverkehr (§§ 1359, 1664 BGB):\nNach ständiger BGH-Rspr. keine Haftungsmilderung im Straßenverkehr, da dort im Interesse der Verkehrssicherheit kein Raum für individuelle Sorglosigkeit besteht.",
      "source": "§§ 521, 599, 680, 690, 1359, 1664, 823 Abs. 1 BGB; BGHZ 53, 352; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 6 & 7 (S. 68–69, 82–83)"
    },
    {
      "id": "sr_bt_g_st_16",
      "title": "Hypothetische Kausalität (Reserveursache) & Einwand rechtmäßigen Alternativverhaltens",
      "body": "Problem: Entlastet es den Schädiger, wenn der Schaden später ohnehin durch eine andere Ursache eingetreten wäre (Reserveursache) oder auch bei pflichtgemäßem Verhalten entstanden wäre?\n\n1. Hypothetische Kausalität / Reserveursache:\nGrundsätzlich unbeachtlich (Schädiger darf nicht durch zufälliges späteres Ereignis entlastet werden). Ausnahmen nach h.M.: Bereits in der Sache angelegte Schadensanlage (z. B. todkrankes Tier) und fortdauernde Vermögensfolgeschäden (z. B. Verdienstausfall oder Nutzungsausfall, der später ohnehin weggefallen wäre).\n\n2. Rechtmäßiges Alternativverhalten:\nIm Zivilrecht (anders als im Strafrecht!) nach h.M. nur beachtlich, wenn gerade der Schutzzweck der verletzten Norm den konkret eingetretenen Schaden nicht verhindern sollte (z. B. unterlassene Überwachung einer Maschine, die ohnehin explodiert wäre); bei bewusstem Vertragsbruch regelmäßig unbeachtlich.",
      "source": "§§ 249 ff., 823 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 2 (6. Aufl. 2024), Lerneinheit 5 & 7 (S. 53, 76–77)"
    }
  ]
};

  const SACHENRECHT_SEED = {
  "schemata": [
    {
      "id": "sr_sc_01",
      "title": "Anspruch des Vormerkungsberechtigten auf Zustimmung (§ 888 Abs. 1 BGB)",
      "body": "I. Wirksame Vormerkung zugunsten des Anspruchstellers (§§ 883, 885 BGB)\n  1. Bestehen des zu sichernden schuldrechtlichen Anspruchs auf dingliche Rechtsänderung (Akzessorietät, § 883 Abs. 1 BGB)\n  2. Wirksamer Ersterwerb (Bewilligung § 885 Abs. 1 S. 1 oder einstweilige Verfügung, Eintragung im Grundbuch, Berechtigung / gutgläubiger Erwerb nach §§ 892, 893 BGB) oder Zweiterwerb (§§ 398, 401 BGB analog)\n\nII. Vormerkungswidrige Verfügung zugunsten des Anspruchsgegners (§ 883 Abs. 2 S. 1 BGB)\n  1. Verfügung über das vorgemerkte Grundstück oder Recht nach Eintragung der Vormerkung (z. B. Auflassung + Eintragung an einen Zweitkäufer; auch Zwangsvollstreckung/Insolvenz § 883 Abs. 2 S. 2 BGB)\n  2. Vereitelung oder Beeinträchtigung des vorgemerkten Anspruchs durch diese Verfügung\n  3. Rechtsfolge des § 883 Abs. 2 S. 1 BGB: Relative Unwirksamkeit gegenüber dem Vormerkungsberechtigten (Zweitkäufer wird zwar im Verhältnis zu allen anderen Eigentümer, nicht aber gegenüber dem Vormerkungsberechtigten!)\n\nIII. Durchsetzbarkeit des gesicherten Anspruchs gegenüber dem Veräußerer\n  1. Keine Einreden des Veräußerers gegen den gesicherten Anspruch (über § 886 BGB / § 888 BGB analog auch vom Dritten einwendbar)\n\nIV. Rechtsfolge (§ 888 Abs. 1 BGB)\n  1. Hilfsanspruch des Vormerkungsberechtigten gegen den Zweiterwerber auf Erteilung der grundbuchrechtlichen Bewilligung (§ 19 GBO) zur Eintragung des Vormerkungsberechtigten (bzw. Löschung des beeinträchtigenden Rechts)\n  2. Keine Eigentumsübertragung durch den Zweiterwerber nötig – die dingliche Einigung erfolgt weiterhin mit dem ursprünglichen Veräußerer!",
      "source": "§§ 883, 885, 888 Abs. 1 BGB, § 19 GBO; Grüneberg, BGB, § 888; Vieweg/Lorz, Sachenrecht, § 14"
    },
    {
      "id": "sr_sc_02",
      "title": "Beseitigungsanspruch (§ 1004 Abs. 1 S. 1 BGB analog)",
      "body": "I. Anwendbarkeit (§ 1004 Abs. 1 S. 1 BGB analog – quasinegatorischer Rechtsschutz)\n  1. Entsprechende Anwendung zum Schutz aller absolut geschützten Rechtsgüter und sonstigen Rechte des § 823 Abs. 1 BGB (insb. allgemeines Persönlichkeitsrecht, Recht am eingerichteten und ausgeübten Gewerbebetrieb, Anwartschaftsrecht) sowie der Schutzgesetze des § 823 Abs. 2 BGB\n\nII. Beeinträchtigung des geschützten Rechtsguts\n  1. Tatsächlicher Eingriff, der dem Schutzbereich des absoluten Rechts oder Schutzgesetzes widerspricht (z. B. unwahre Tatsachenbehauptung in Medien/Internet)\n\nIII. Anspruchsgegner ist Störer\n  1. Handlungsstörer (unmittelbarer oder mittelbarer Verursacher durch Verhalten) oder Zustandsstörer (Inhaber der Sachherrschaft über Störungsquelle)\n\nIV. Rechtswidrigkeit der Beeinträchtigung (keine Duldungspflicht, § 1004 Abs. 2 BGB)\n  1. Bei Rahmenrechten (APKR, Gewerbebetrieb): Umfassende Güter- und Interessenabwägung (insb. mit Art. 5 Abs. 1, Abs. 3 GG)\n\nV. Fortdauer der Beeinträchtigung\n  1. Störungsquelle bzw. fortwirkende Beeinträchtigung besteht noch\n\nVI. Rechtsfolge (verschuldensunabhängig!)\n  1. Beseitigung der Störungsquelle (bei unwahren Tatsachenbehauptungen: Widerruf/Richtigstellung; bei reinen Werturteilen kein Widerruf!)",
      "source": "§ 1004 Abs. 1 S. 1 BGB analog i.V.m. § 823 Abs. 1, 2 BGB; Repetitorium Hofmann, Skript Sachenrecht 1 (S. 30) & Schuldrecht BT 2 (S. 69–71)"
    },
    {
      "id": "sr_sc_03",
      "title": "Beseitigungsanspruch (§ 1004 Abs. 1 S. 1 BGB)",
      "body": "I. Eigentum des Anspruchstellers (§ 903 BGB)\n  1. Beweglich oder unbeweglich (Grundstück)\n\nII. Eigentumsbeeinträchtigung auf andere Weise als durch Entziehung oder Vorenthaltung des Besitzes\n  1. Abgrenzung zu § 985 BGB (Besitzentziehung/-vorenthaltung → § 985 BGB)\n  2. Jeder dem Inhalt des Eigentums widersprechende tatsächliche Eingriff (z. B. herübergerollte Baumstämme, überhängende Äste, unbefugtes Parken, Immissionen)\n\nIII. Anspruchsgegner ist Störer\n  1. Handlungsstörer: Wer die Beeinträchtigung durch eigenes Verhalten (Tun oder pflichtwidriges Unterlassen) adäquat verursacht hat\n  2. Zustandsstörer: Wer die tatsächliche Sachherrschaft über die störende Sache ausübt, sofern die Beeinträchtigung zumindest mittelbar auf seinem Willen beruht (nicht bei reinen Naturereignissen ohne Sicherungspflicht)\n\nIV. Rechtswidrigkeit – keine Duldungspflicht des Eigentümers (§ 1004 Abs. 2 BGB)\n  1. Gesetzliche Duldungspflichten: Insb. § 906 BGB (unwesentliche oder ortsübliche, nicht wirtschaftlich zumutbar verhinderbare Immissionen), § 912 BGB (entschuldigter Überbau), § 917 BGB (Notweg), § 904 BGB (aggressiver Notstand)\n  2. Vertragliche Duldungspflichten (z. B. Mietvertrag, Dienstbarkeit)\n\nV. Fortdauer der Beeinträchtigung\n  1. Störungszustand dauert noch an\n\nVI. Rechtsfolge (verschuldensunabhängig!)\n  1. Beseitigung der fortwirkenden Störungsquelle (actio negatoria) – eng abzugrenzen vom verschuldensabhängigen Schadensersatz nach § 823 Abs. 1 BGB (keine Wiederherstellung von Folgeschäden; §§ 280, 281 BGB nach BGH nicht auf § 1004 BGB anwendbar)",
      "source": "§§ 1004 Abs. 1 S. 1, Abs. 2, 906, 912 BGB; Grüneberg, BGB, § 1004; Vieweg/Lorz, Sachenrecht, § 9"
    },
    {
      "id": "sr_sc_04",
      "title": "Besitzkehr bei beweglichen Sachen – Prüfung des Selbsthilferechts (§ 859 Abs. 2 BGB)",
      "body": "I. Unmittelbarer Besitz des Handelnden (§ 854 Abs. 1 BGB)\n  1. Selbsthilferecht steht nur dem unmittelbaren Besitzer zu (und dessen Besitzdiener, § 860 BGB; nicht dem bloß mittelbaren Besitzer!)\n\nII. Entziehung einer beweglichen Sache durch verbotene Eigenmacht (§ 858 Abs. 1 BGB)\n  1. Entziehung des unmittelbaren Besitzes ohne den Willen des Besitzers und ohne gesetzliche Gestattung\n\nIII. Zeitliche Voraussetzung (§ 859 Abs. 2 BGB)\n  1. Täter wird „auf frischer Tat betroffen“ oder „sofort verfolgt“ (enger zeitlicher und örtlicher Zusammenhang mit der Besitzentziehung)\n\nIV. Erforderliche Gewaltanwendung\n  1. Wiederabnahme der Sache notfalls mit Gewalt (Grenze: Verhältnismäßigkeit / kein Exzess)\n\nV. Rechtsfolge\n  1. Rechtfertigungsgrund für Eingriffe in Rechtsgüter des Täters (z. B. bei § 823 Abs. 1 BGB oder strafrechtlich) – rechtmäßige Wiedererlangung des Besitzes",
      "source": "§§ 858 Abs. 1, 859 Abs. 2, 860 BGB; Grüneberg, BGB, § 859; Vieweg/Lorz, Sachenrecht, § 2"
    },
    {
      "id": "sr_sc_05",
      "title": "Besitzkehr bei Grundstücken – Prüfung des Selbsthilferechts (§ 859 Abs. 3 BGB)",
      "body": "I. Unmittelbarer Besitz des Handelnden an einem Grundstück (§ 854 Abs. 1 BGB)\n  1. Nur der unmittelbare Besitzer (und sein Besitzdiener, § 860 BGB) ist zur Selbsthilfe berechtigt\n\nII. Entziehung des Grundstücksbesitzes durch verbotene Eigenmacht (§ 858 Abs. 1 BGB)\n  1. Vollständige Verdrängung aus dem Besitz ohne Willen des Besitzers und ohne gesetzliche Gestattung (z. B. Hausbesetzung, unbefugtes Abstellen eines Kfz auf Privatparkplatz als Teilbesitzentziehung)\n\nIII. Zeitliche Voraussetzung (§ 859 Abs. 3 BGB)\n  1. „Sofort nach der Entziehung“: Objektiv nach der Verkehrsanschauung unverzüglich (etwas großzügiger als § 859 Abs. 2 BGB, z. B. Beauftragung eines Abschleppunternehmens unmittelbar nach Entdeckung des Falschparkers)\n\nIV. Entsetzung des Täters\n  1. Wiedererlangung des Besitzes durch Entfernung des Täters bzw. der störenden Sache (Verhältnismäßigkeitsgrenze beachten)\n\nV. Rechtsfolge\n  1. Rechtfertigungsgrund (z. B. für das Abschleppen eines unbefugt geparkten Fahrzeugs vom Privatparkplatz)",
      "source": "§§ 858 Abs. 1, 859 Abs. 3, 860 BGB; BGH NJW 2009, 2530; Grüneberg, BGB, § 859"
    },
    {
      "id": "sr_sc_06",
      "title": "Besitzstörung (§ 862 BGB)",
      "body": "I. Unmittelbarer (oder mittelbarer, § 869 S. 1 BGB) Besitz des Anspruchstellers\n  1. Bestehender Besitz im Zeitpunkt der Störung\n\nII. Besitzstörung durch verbotene Eigenmacht (§ 858 Abs. 1 BGB)\n  1. Beeinträchtigung der tatsächlichen Sachherrschaft (anders als vollständige Entziehung → § 861 BGB)\n  2. Ohne den Willen des Besitzers und ohne gesetzliche Gestattung (z. B. Zuparken einer Ausfahrt, unbefugtes Betreten)\n\nIII. Anspruchsgegner ist Störer (§ 862 Abs. 1 BGB)\n  1. Handlungs- oder Zustandsstörer\n\nIV. Kein Ausschluss des Anspruchs\n  1. Keine Fehlerhaftigkeit des Besitzes des Anspruchstellers gegenüber dem Störer innerhalb des letzten Jahres (§ 862 Abs. 2 BGB)\n  2. Kein Erlöschen durch Jahresfrist (§ 864 Abs. 1 BGB) oder rechtskräftiges Urteil (§ 864 Abs. 2 BGB)\n  3. Petitorische Einwendungen (Recht zum Besitz/Eigentum) sind wegen § 863 BGB ausgeschlossen!\n\nV. Rechtsfolgen (§ 862 Abs. 1 S. 1, 2 BGB)\n  1. Anspruch auf Beseitigung der fortdauernden Störung (§ 862 Abs. 1 S. 1 BGB)\n  2. Anspruch auf Unterlassung bei Besorgnis weiterer Störungen (§ 862 Abs. 1 S. 2 BGB)",
      "source": "§§ 858, 862–864, 869 BGB; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 1 (S. 12–13); Grüneberg, BGB, § 862"
    },
    {
      "id": "sr_sc_07",
      "title": "Besitzwehr – Prüfung des Selbsthilferechts bei Besitzstörung (§ 859 Abs. 1 BGB)",
      "body": "I. Unmittelbarer Besitz des Handelnden (§ 854 Abs. 1 BGB)\n  1. Gilt für bewegliche Sachen und Grundstücke; auch für den Besitzdiener (§ 860 BGB)\n\nII. Gegenwärtige verbotene Eigenmacht (§ 858 Abs. 1 BGB)\n  1. Drohende oder noch andauernde Besitzentziehung oder Besitzstörung ohne Willen des Besitzers und ohne gesetzliche Gestattung (solange die Entziehung noch nicht vollendet ist!)\n\nIII. Erforderliche Gewaltanwendung (§ 859 Abs. 1 BGB)\n  1. Abwehr der verbotenen Eigenmacht mit dem erforderlichen, verhältnismäßigen Maß an Gewalt\n\nIV. Rechtsfolge\n  1. Rechtfertigungsgrund für die zur Abwehr erforderliche Gewaltanwendung",
      "source": "§§ 858 Abs. 1, 859 Abs. 1, 860 BGB; Grüneberg, BGB, § 859; Vieweg/Lorz, Sachenrecht, § 2"
    },
    {
      "id": "sr_sc_08",
      "title": "Duldungspflicht beim entschuldigten Überbau – Prüfschema und Voraussetzungen (§ 912 BGB)",
      "body": "I. Errichtung eines Gebäudes über die Grundstücksgrenze (§ 912 Abs. 1 BGB)\n  1. Bauender ist Eigentümer des Stammgrundstücks (oder dinglich Nutzungsberechtigter)\n  2. Errichtung eines einheitlichen Gebäudes über die Grenze auf das Nachbargrundstück (Überbau)\n\nII. Kein Vorsatz und keine grobe Fahrlässigkeit des Überbauenden (§ 912 Abs. 1 BGB)\n  1. Entschuldigter Überbau (leichte Fahrlässigkeit schadet nicht; Verschulden des Architekten/Bauunternehmers wird nach h.M. zugerechnet)\n\nIII. Kein rechtzeitiger Widerspruch des Nachbarn (§ 912 Abs. 1 BGB)\n  1. Nachbar hat nicht vor oder sofort nach der Grenzüberschreitung widersprochen\n\nIV. Rechtsfolgen\n  1. Duldungspflicht des Nachbarn (§ 912 Abs. 1 BGB → schließt § 1004 Abs. 1 BGB nach § 1004 Abs. 2 BGB aus!)\n  2. Eigentum am Überbau: Nach h.M. bleibt der Überbau analog § 95 Abs. 1 S. 2 BGB Scheinbestandteil und steht im Eigentum des Stammgrundstückseigentümers\n  3. Ausgleich für den Nachbarn: Geldrente (Überbaurente, §§ 912 Abs. 2, 913, 914 BGB) oder Abkaufverlangen des überbauten Grundstücksteils (§ 915 BGB)",
      "source": "§§ 912–915, 95 Abs. 1 S. 2 analog, 1004 Abs. 2 BGB; Repetitorium Hofmann, Skript Sachenrecht 1 (S. 7); Grüneberg, BGB, § 912"
    },
    {
      "id": "sr_sc_44",
      "title": "Durchsetzung der Hypothek (§ 1147 BGB) & Vollstreckungsabwehrklage (§§ 794 Abs. 1 Nr. 5, 795, 767 ZPO)",
      "body": "I. Anspruch auf Duldung der Zwangsvollstreckung (§ 1147 BGB)\n  1. Wirksamer Erwerb der Hypothek durch den Anspruchsteller (Erst- oder Zweiterwerb, ggf. historisch-chronologisch prüfen)\n  2. Fälligkeit der Hypothek (§ 1141 BGB – Kündigung der Hypothek bzw. Fälligkeit der Forderung)\n  3. Keine entgegenstehenden Einwendungen oder Einreden:\n    a) Forderungsbezogene Einreden des persönlichen Schuldners (§ 1137 BGB – bei Zweiterwerber ggf. gutgläubiger lastenfreier Erwerb nach § 1138 BGB!)\n    b) Hypothekenbezogene Einreden gegen die Hypothek selbst (z. B. Stundung – beim Zweiterwerber § 1157 S. 1 BGB, ggf. gutgläubiger lastenfreier Erwerb nach § 1157 S. 2 BGB!)\n    c) Vorlage des Hypothekenbriefs bei Briefhypothek (§ 1160 BGB; für die Forderung § 1161 BGB!)\n\nII. Vollstreckungsabwehrklage gegen notarielle Unterwerfungsurkunde (§§ 794 Abs. 1 Nr. 5, 795, 767 ZPO)\n  1. Zulässigkeit der Klage:\n    a) Statthafte Klageart: Vollstreckungsabwehrklage (§§ 794 Abs. 1 Nr. 5, 795, 767 ZPO; Wirkung auch gegen Sonderrechtsnachfolger bei Grundbucheintragung nach § 800 ZPO)\n    b) Zuständiges Gericht: Örtlich Wohnsitz des Schuldners (§§ 797 Abs. 5, 802 ZPO); sachlich streitwertabhängig (§§ 23, 71 GVG)\n    c) Rechtsschutzbedürfnis: Besteht bereits vor Beginn der Zwangsvollstreckung bis zu deren Beendigung\n  2. Begründetheit der Klage:\n    a) Bestehen materiell-rechtlicher Einwendungen gegen die Hypothek (wie unter I. 3.!)\n    b) Keine Präklusion nach § 767 Abs. 2 ZPO: Bei notariellen Urkunden gilt § 767 Abs. 2 ZPO wegen § 797 Abs. 4 ZPO nicht!",
      "source": "§§ 1137, 1138, 1141, 1147, 1157, 1160 BGB, §§ 767, 794 Abs. 1 Nr. 5, 795, 797, 800 ZPO; Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 3 (S. 27–29)"
    },
    {
      "id": "sr_sc_09",
      "title": "Eigentumserwerb an einem Grundstück (§§ 873, 925 BGB)",
      "body": "I. Dingliche Einigung = Auflassung (§§ 873 Abs. 1, 925 Abs. 1 BGB)\n  1. Zwei übereinstimmende Willenserklärungen über den Eigentumsübergang (§§ 145 ff. BGB; Abstraktionsprinzip!)\n  2. Form (§ 925 Abs. 1 BGB): Erklärung bei gleichzeitiger Anwesenheit beider Teile (Stellvertretung zulässig!) vor einer zuständigen Stelle (insb. Notar)\n  3. Bedingungs- und Befristungsfeindlichkeit (§ 925 Abs. 2 BGB – kein Grundstückskauf unter Eigentumsvorbehalt!)\n\nII. Eintragung des Erwerbers im Grundbuch (§ 873 Abs. 1 BGB)\n  1. Ordnungsgemäße Eintragung auf Antrag (§ 13 GBO) und Bewilligung (§ 19 GBO)\n\nIII. Einigsein im Zeitpunkt der Eintragung (§ 873 Abs. 2 BGB)\n  1. Grundsatz: Einigung bis zur Eintragung frei widerruflich\n  2. Bindungswirkung nach § 873 Abs. 2 BGB: Insbesondere bei notarieller Beurkundung der Auflassung (im Regelfall gegeben!)\n\nIV. Berechtigung des Veräußerers\n  1. Eigentümer ohne Verfügungsbeschränkung (z. B. §§ 80, 81 InsO) oder Ermächtigung nach § 185 BGB\n  2. Bei fehlender Berechtigung: Gutgläubiger Erwerb nach § 892 BGB prüfen!\n    a) Rechtsgeschäft i.S.e. Verkehrsgeschäfts\n    b) Unrichtigkeit des Grundbuchs (Veräußerer als Eigentümer eingetragen)\n    c) Keine positive Kenntnis des Erwerbers von der Unrichtigkeit (§ 892 Abs. 1 S. 1 BGB – grobe Fahrlässigkeit schadet im Grundstücksrecht nicht! Maßgeblicher Zeitpunkt: Antragstellung beim Grundbuchamt, § 892 Abs. 2 BGB)\n    d) Kein Widerspruch im Grundbuch eingetragen (§ 892 Abs. 1 S. 1 BGB)",
      "source": "§§ 873, 925, 892 BGB; Grüneberg, BGB, §§ 873, 892, 925; Vieweg/Lorz, Sachenrecht, § 13"
    },
    {
      "id": "sr_sc_10",
      "title": "Eigentumserwerb durch Fund (§ 973 Abs. 1 S. 1 BGB)",
      "body": "I. Vorliegen eines Fundes (§ 965 Abs. 1 BGB)\n  1. Verlorene Sache: Bewegliche, nicht herrenlose Sache, die besitzlos geworden ist (nicht bloß verlegt!)\n  2. Finden und Ansichnehmen: Entdeckung und Begründung unmittelbaren Besitzes durch den Finder (nicht bloßes Sehen)\n\nII. Anzeige des Fundes bei der zuständigen Behörde (§ 965 Abs. 2 BGB)\n  1. Bei Sachen über 10 € Wert: Anzeige bei der zuständigen Behörde (Fundbüro), sofern Empfangsberechtigter unbekannt\n\nIII. Ablauf der sechsmonatigen Frist (§ 973 Abs. 1 S. 1 BGB)\n  1. Ablauf von 6 Monaten nach der Anzeige des Fundes bei der Behörde (bei Wert bis 10 € ab dem Fund, § 973 Abs. 2 BGB)\n  2. Innerhalb der Frist ist dem Finder kein Empfangsberechtigter bekannt geworden und hat kein Berechtigter sein Recht bei der Behörde angemeldet\n\nIV. Kein Ausschluss\n  1. Kein Verzicht des Finders auf den Eigentumserwerb (§ 976 Abs. 1 BGB) und kein Verheimlichen des Fundes auf Nachfrage (§ 973 Abs. 2 S. 2 BGB)\n  2. Kein Behörden-/Verkehrsfund (§ 978 BGB – dort kein Eigentumserwerb des Finders!)\n\nV. Rechtsfolgen\n  1. Gesetzlicher Eigentumserwerb des Finders und Erlöschen sonstiger Rechte an der Sache (§ 973 Abs. 1 S. 2 BGB)\n  2. Ausgleichsanspruch des früheren Eigentümers gegen den Finder nach Bereicherungsrecht (§ 977 BGB – erlischt 3 Jahre nach Eigentumsübergang)",
      "source": "§§ 965, 973, 976–978 BGB; Grüneberg, BGB, §§ 965, 973"
    },
    {
      "id": "sr_sc_11",
      "title": "Eigentumsherausgabeanspruch (§ 985 BGB)",
      "body": "I. Eigentum des Anspruchstellers (§ 985 BGB)\n  1. Historisch-chronologische Prüfung des Eigentumserwerbs und -verlusts (Ausgangspunkt: ursprünglicher Eigentümer → alle dinglichen Vorgänge in zeitlicher Reihenfolge; ggf. Vermutung des § 1006 BGB bei beweglichen Sachen oder § 891 BGB bei Grundstücken)\n\nII. Besitz des Anspruchsgegners (§ 985 BGB)\n  1. Unmittelbarer Besitz (§ 854 Abs. 1 BGB) oder mittelbarer Besitz (§ 868 BGB – Herausgabe dann durch Abtretung des Herausgabeanspruchs gegen Besitzmittler)\n  2. Kein bloßer Besitzdiener (§ 855 BGB)\n\nIII. Kein Recht zum Besitz des Anspruchsgegners (§ 986 Abs. 1 BGB – rechtshindernde Einwendung!)\n  1. Eigenes dingliches (z. B. Nießbrauch § 1036, Pfandrecht § 1205) oder schuldrechtliches Besitzrecht (z. B. Miet-, Pacht-, Leihvertrag, Kaufvertrag mit EV, berechtigte GoA bei Inbesitznahme)\n  2. Abgeleitetes Besitzrecht (§ 986 Abs. 1 S. 1 Alt. 2 BGB – Besitzkette bei berechtigter Weiterüberlassung) oder Besitzrecht gegen Alt-Eigentümer bei § 931 BGB (§ 986 Abs. 2 BGB)\n  3. Streitpunkte: Zurückbehaltungsrecht (§§ 273, 1000 BGB – nach h.M. kein Recht zum Besitz, sondern Einrede!); Anwartschaftsrecht (nach BGH kein Recht zum Besitz ggü. Dritt-Eigentümer, aber § 242 BGB bei letzter Rate)\n\nIV. Durchsetzbarkeit & Rechtsfolge\n  1. Keine Einreden (insb. Zurückbehaltungsrecht nach § 1000 BGB wegen Verwendungen; Verjährung erst nach 30 Jahren, § 197 Abs. 1 Nr. 2 BGB!)\n  2. Rechtsfolge: Herausgabe (Verschaffung des unmittelbaren Besitzes) an den Eigentümer (bei § 986 Abs. 1 S. 2 BGB an den mittelbaren Besitzer)\n  3. Hinweis: Neben § 985 BGB immer auch an §§ 1007 Abs. 1, Abs. 2 und § 861 BGB denken!",
      "source": "§§ 985, 986, 1000 BGB; Repetitorium Hofmann, Skript Sachenrecht 2 (5. Aufl. 2023), Lerneinheit 1 (S. 5–10)"
    },
    {
      "id": "sr_sc_45",
      "title": "Ersterwerb der Grundschuld (§§ 1191, 1192, 873, 1116, 1117 BGB)",
      "body": "I. Dingliche Einigung (§§ 1191, 873 Abs. 1 BGB)\n  1. Zwei übereinstimmende Willenserklärungen über die Bestellung einer Grundschuld (strenge Trennung von Darlehensvertrag § 488 BGB und schuldrechtlichem Sicherungsvertrag §§ 311, 241 BGB!)\n  2. Keine Akzessorietät: Das Bestehen einer zu sichernden Forderung ist keine Entstehungsvoraussetzung (auch nicht über § 158 BGB als Bedingung vereinbar – Typenzwang!)\n\nII. Eintragung im Grundbuch (§ 873 Abs. 1, § 1192 Abs. 1, § 1115 BGB)\n  1. Eintragung der Grundschuld (bei Buchgrundschuld zusätzlich Vermerk des Briefausschlusses nach §§ 1192 Abs. 1, 1116 Abs. 2 BGB)\n\nIII. Einigsein im Zeitpunkt der Eintragung (§ 873 Abs. 2 BGB)\n  1. Bindungswirkung insb. bei notarieller Beurkundung oder Eintragungsbewilligung\n\nIV. Berechtigung des Bestellers\n  1. Eigentümer des Grundstücks ohne Verfügungsbeschränkung oder Ermächtigung (§ 185 BGB)\n  2. Bei fehlender Berechtigung: Gutgläubiger Erwerb nach § 892 BGB (Verkehrsgeschäft, unrichtiges Grundbuch, keine positive Kenntnis, kein Widerspruch)\n\nV. Briefübergabe oder Ausschluss der Brieferteilung (§§ 1192 Abs. 1, 1116, 1117 BGB)\n  1. Regelfall Briefgrundschuld: Übergabe des Grundschuldbriefs (§ 1117 Abs. 1 BGB) oder Vereinbarung der Aushändigung durch das Grundbuchamt (§ 1117 Abs. 2 BGB – Eigentum am Brief folgt dem Recht, § 952 Abs. 2 BGB!)\n  2. Buchgrundschuld: Einigung über Briefausschluss + Eintragung im Grundbuch (§ 1116 Abs. 2 BGB)",
      "source": "§§ 1191, 1192, 873, 1115–1117 BGB; Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 5 (S. 37–40)"
    },
    {
      "id": "sr_sc_12",
      "title": "Ersterwerb der Hypothek (§§ 873, 1113, 1115, 1117 BGB)",
      "body": "I. Dingliche Einigung zwischen Grundstückseigentümer und Gläubiger (§§ 873 Abs. 1, 1113 Abs. 1 BGB)\n  1. Einigung über die Bestellung einer Hypothek zur Sicherung einer bestimmten Forderung (formfrei)\n\nII. Eintragung im Grundbuch (§§ 873 Abs. 1, 1115 Abs. 1 BGB)\n  1. Angabe von Gläubiger, Geldbetrag der Forderung und ggf. Zinssatz (§ 1115 Abs. 1 BGB)\n  2. Bei Buchhypothek zusätzlich Eintragung des Briefausschlusses (§ 1116 Abs. 2 BGB)\n\nIII. Einigsein im Zeitpunkt der Eintragung (§ 873 Abs. 2 BGB)\n\nIV. Übergabe des Hypothekenbriefs bei der Briefhypothek (§ 1117 Abs. 1 BGB)\n  1. Grundsatz (gesetzlicher Regelfall): Übergabe des Briefs durch den Eigentümer an den Gläubiger (oder Ersatzvereinbarung nach § 1117 Abs. 2 BGB: Ermächtigung zur Aushändigung durch das Grundbuchamt)\n  2. Bis zur Briefübergabe steht die Hypothek dem Eigentümer als vorläufige Eigentümergrundschuld zu (§ 1163 Abs. 2 BGB)\n\nV. Bestehen der zu sichernden Forderung (§ 1113 Abs. 1, § 1163 Abs. 1 S. 1 BGB – Akzessorietät!)\n  1. Wirksame Entstehung der Forderung (auch künftige oder bedingte Forderung, § 1113 Abs. 2 BGB)\n  2. Solange die Forderung (z. B. Darlehensvalutierung) nicht entstanden ist, steht dem Eigentümer eine Eigentümergrundschuld zu (§§ 1163 Abs. 1 S. 1, 1177 Abs. 1 BGB; Gläubiger hat ggf. Anwartschaftsrecht!)\n\nVI. Berechtigung des Bestellers (§ 873 BGB)\n  1. Eigentümer ohne Verfügungsbeschränkung oder Ermächtigung (§ 185 BGB)\n  2. Bei fehlender Berechtigung: Gutgläubiger Ersterwerb der Hypothek nach § 892 BGB (erfordert wirksame Forderung – kein gutgläubiger Erwerb einer nicht existenten Forderung!)",
      "source": "§§ 873, 892, 1113–1117, 1163 BGB; Grüneberg, BGB, §§ 1113, 1117; Vieweg/Lorz, Sachenrecht, § 15"
    },
    {
      "id": "sr_sc_13",
      "title": "Ersterwerb der Vormerkung (§§ 883, 885 BGB)",
      "body": "I. Bestehen eines vormerkungsfähigen, zu sichernden Anspruchs (§ 883 Abs. 1 BGB – Akzessorietät!)\n  1. Schuldrechtlicher Anspruch auf Einräumung, Aufhebung oder Inhalts-/Rangänderung eines dinglichen Rechts an einem Grundstück (z. B. Auflassungsanspruch aus formwirksamem Grundstückskaufvertrag, §§ 433 Abs. 1 S. 1, 311b Abs. 1 BGB)\n  2. Auch künftige oder bedingte Ansprüche sind sicherbar (§ 883 Abs. 1 S. 2 BGB), sofern der Rechtsboden bereits hinreichend gelegt ist\n\nII. Bewilligung des Betroffenen oder einstweilige Verfügung (§ 885 Abs. 1 S. 1 BGB)\n  1. Einseitige empfangsbedürftige Willenserklärung des vom betroffenen Recht Inhabenden (Eigentümer) gegenüber dem Erwerber oder dem Grundbuchamt (materiell-rechtliche Bewilligung; formfrei!) oder\n  2. Einstweilige Verfügung des Gerichts (Glaubhaftmachung einer Gefährdung ist nicht erforderlich, § 885 Abs. 1 S. 2 BGB!)\n\nIII. Eintragung der Vormerkung im Grundbuch (§ 883 Abs. 1, § 885 Abs. 2 BGB)\n  1. Ordnungsgemäße Eintragung im Grundbuch (Bezugnahme auf Bewilligung zulässig, § 885 Abs. 2 BGB)\n\nIV. Berechtigung des Bewilligenden\n  1. Eigentümer / Rechtsinhaber ohne Verfügungsbeschränkung oder Ermächtigung (§ 185 BGB)\n  2. Bei fehlender Berechtigung: Gutgläubiger Ersterwerb der Vormerkung nach §§ 893 Alt. 2, 892 BGB (Vormerkung ist verfügungsähnliche Belastung → Rechtsgeschäft i.S.e. Verkehrsgeschäfts, Grundbuchunrichtigkeit, keine positive Kenntnis, kein Widerspruch)",
      "source": "§§ 883, 885, 892, 893 BGB; Grüneberg, BGB, §§ 883, 885; Vieweg/Lorz, Sachenrecht, § 14"
    },
    {
      "id": "sr_sc_14",
      "title": "Ersterwerb des Anwartschaftsrechts (§§ 929 S. 1, 158 Abs. 1 BGB)",
      "body": "I. Mehraktiger Eigentumserwerbstatbestand unter aufschiebender Bedingung (§§ 929 S. 1, 158 Abs. 1 BGB)\n  1. Aufschiebend bedingte dingliche Einigung (§ 929 S. 1, § 158 Abs. 1 BGB): Typischerweise Kauf unter Eigentumsvorbehalt (§ 449 Abs. 1 BGB) – Eigentumsübergang unter Bedingung vollständiger Kaufpreiszahlung\n  2. Übergabe der beweglichen Sache (oder Übergabesurrogat nach §§ 929 S. 2, 930, 931 BGB)\n  3. Einigsein im Zeitpunkt der Übergabe (Achtung: einseitiger EV auf Lieferschein!)\n  4. Gesicherte, einseitig nicht mehr zerstörbare Erwerbsposition (Bedingungseintritt hängt nur noch vom Erwerber ab – Kaufpreiszahlung; Bedingung darf noch nicht endgültig ausgefallen sein!)\n\nII. Berechtigung des Veräußerers\n  1. Eigentümer oder Ermächtigter (§ 185 BGB)\n  2. Bei fehlender Berechtigung: Gutgläubiger Ersterwerb des Anwartschaftsrechts nach §§ 929 S. 1, 158 Abs. 1, 932 ff. BGB (Rechtsgeschäft i.S.e. Verkehrsgeschäfts, Rechtsschein des Besitzes, guter Glaube an Eigentum im Zeitpunkt der Übergabe, kein Abhandenkommen § 935 BGB)\n\nIII. Wirksame schuldrechtliche Grundlage (Akzessorietät!)\n  1. Bestand des zugrunde liegenden Kaufvertrags (bei Rücktritt oder Anfechtung erlischt das Anwartschaftsrecht!)",
      "source": "§§ 929, 158 Abs. 1, 449, 932 ff. BGB; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 3 (S. 28–33)"
    },
    {
      "id": "sr_sc_15",
      "title": "Erwerb vom Berechtigten (§§ 929 ff. BGB – Gesamtüberblick)",
      "body": "I. Dingliche Einigung über den Eigentumsübergang (§ 929 S. 1 BGB)\n  1. Zwei übereinstimmende Willenserklärungen (§§ 145 ff. BGB; Geschäftsfähigkeit §§ 104 ff. BGB; Abstraktionsprinzip beachten!)\n  2. Wahrung des sachenrechtlichen Bestimmtheitsgrundsatzes (Spezialität – ggf. auch antizipierte Einigung)\n\nII. Übergabe oder Übergabesurrogat\n  1. Grundtatbestand (§ 929 S. 1 BGB): Vollständiger Besitzverlust auf Veräußererseite, irgendein Besitzerwerb auf Erwerberseite, auf Veranlassung des Veräußerers (auch über Geheißpersonen / Streckengeschäft)\n  2. Übereignung kurzer Hand (§ 929 S. 2 BGB): Erwerber ist bereits im Besitz der Sache\n  3. Besitzkonstitut (§ 930 BGB): Vereinbarung eines Besitzmittlungsverhältnisses (§ 868 BGB), durch das der Erwerber mittelbaren Besitz erlangt\n  4. Abtretung des Herausgabeanspruchs (§ 931 BGB): Sache im Besitz eines Dritten → Abtretung des (schuldrechtlichen/gesetzlichen, nicht § 985!) Herausgabeanspruchs\n\nIII. Einigsein im Zeitpunkt der Übergabe bzw. des Surrogats\n  1. Einigung darf bis zur Vollendung des Übergabeakts nicht einseitig widerrufen worden sein\n\nIV. Berechtigung des Veräußerers\n  1. Eigentümer der Sache (ohne Verfügungsbeschränkung, z. B. §§ 80, 81 InsO) oder\n  2. Verfügungsbefugter Nichteigentümer kraft Einwilligung oder Genehmigung (§ 185 BGB)",
      "source": "§§ 929–931, 185 BGB; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 2 (S. 14–18)"
    },
    {
      "id": "sr_sc_46",
      "title": "Formelles Grundbuchrecht – Voraussetzungen einer Grundbucheintragung (§§ 13, 19, 20, 29, 39 GBO)",
      "body": "I. Klausurhinweis (Wann prüfen?)\n  1. Für die materielle Rechtsänderung nach § 873 BGB ist die GBO egal (es genügt die tatsächliche Eintragung!). Die GBO wird nur geprüft, wenn gefragt ist, ob das Grundbuchamt / der Grundbuchbeamte die Eintragung vornehmen darf bzw. muss (Merkspruch: „13 und dann dreimal die 9“!)\n\nII. Eintragungsantrag (§ 13 GBO)\n  1. Antragsgrundsatz: Das Grundbuchamt wird grundsätzlich nur auf Antrag eines Antragsberechtigten (Begünstigter oder Betroffener, § 13 Abs. 1 S. 2 GBO) tätig\n\nIII. Bewilligung des Betroffenen (§ 19 GBO) bzw. materielle Einigung (§ 20 GBO)\n  1. Formelles Konsensprinzip (§ 19 GBO): Grundbuchamt prüft nicht die materielle Rechtslage, sondern nur das Vorliegen der einseitigen Eintragungsbewilligung desjenigen, dessen Recht von der Eintragung betroffen wird\n  2. Ausnahme – Materielles Konsensprinzip (§ 20 GBO): Bei Auflassung eines Grundstücks (§ 925 BGB) und Erbbaurecht muss die materielle Einigung selbst nachgewiesen werden!\n\nIV. Form der Nachweise (§ 29 GBO)\n  1. Bewilligung und sonstige Eintragungsvoraussetzungen müssen durch öffentliche oder öffentlich beglaubigte Urkunden (Notar) nachgewiesen werden (§ 29 Abs. 1 GBO)\n\nV. Voreintragung des Betroffenen (§ 39 GBO)\n  1. Der von der Eintragung Betroffene muss selbst im Grundbuch als Berechtigter eingetragen sein (§ 39 Abs. 1 GBO)\n  2. Ausnahme (§ 40 GBO): Bei Übertragung/Aufhebung durch Erben des eingetragenen Berechtigten ist eine vorherige Zwischeneintragung der Erben entbehrlich!",
      "source": "§§ 13, 19, 20, 29, 39, 40 GBO; Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 2 (S. 12–13)"
    },
    {
      "id": "sr_sc_16",
      "title": "Gesetzlicher Eigentumserwerb durch Verbindung, Vermischung und Verarbeitung (§§ 946–951 BGB)",
      "body": "I. Verbindung mit einem Grundstück (§ 946 BGB)\n  1. Bewegliche Sache wird wesentlicher Bestandteil eines Grundstücks (§ 94 BGB – nicht bloßer Scheinbestandteil nach § 95 BGB!)\n  2. Rechtsfolge: Grundstückseigentümer wird Alleineigentümer der verbundenen Sache\n\nII. Verbindung und Vermischung/Vermengung beweglicher Sachen (§§ 947, 948 BGB)\n  1. Bewegliche Sachen werden untrennbar bzw. nur mit unverhältnismäßigen Kosten trennbar verbunden (§ 947) oder vermischt/vermengt (§ 948 BGB)\n  2. Grundsatz (§ 947 Abs. 1 BGB): Miteigentum nach Wertverhältnis (auch bei Geldvermengung nach h.M.!)\n  3. Ausnahme (§ 947 Abs. 2 BGB): Ist eine Sache Hauptsache, erwirbt deren Eigentümer Alleineigentum (nicht bei Geld!)\n\nIII. Verarbeitung (§ 950 BGB)\n  1. Herstellung einer neuen beweglichen Sache (Verkehrsauffassung; Indiz: neuer Name)\n  2. Verarbeitungswert (Wert der neuen Sache minus Stoffwert) bleibt nicht erheblich hinter dem Stoffwert zurück (Faustformel: mind. 60 % des Stoffwerts)\n  3. Hersteller: Wer den Herstellungsprozess steuert (bei Werkvertrag der Besteller; Herstellervereinbarung durch Verarbeitungsklausel nach h.M. zulässig!)\n  4. Rechtsfolge: Originärer Eigentumserwerb des Herstellers (unabhängig von Gutgläubigkeit!)\n\nIV. Ausgleich für Rechtsverlust (§ 951 Abs. 1 S. 1 BGB i.V.m. §§ 812 ff. BGB)\n  1. Rechtsverlust infolge §§ 946–950 BGB\n  2. Rechtsgrundverweisung auf §§ 812 ff. BGB (Leistungs- oder Nichtleistungskondiktion; Subsidiarität im Dreipersonenverhältnis beachten!)\n  3. Rechtsfolge: Wertersatz in Geld (keine Wiederherstellung des früheren Zustands, § 951 Abs. 1 S. 2 BGB; Wegnahmerecht § 997 über § 951 Abs. 2 S. 2 BGB)",
      "source": "§§ 946–951 BGB; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 5 (S. 40–45)"
    },
    {
      "id": "sr_sc_17",
      "title": "Grundbuchberichtigungsanspruch (§ 894 BGB)",
      "body": "I. Unrichtigkeit des Grundbuchs (§ 894 BGB)\n  1. Abweichung der formellen Grundbuchlage (eingetragenes Recht) von der materiellen (wahren) dinglichen Rechtslage in Bezug auf ein eintragungsfähiges Recht (z. B. fehlende/unwirksame Auflassung, Erbfall ohne Grundbuchumschreibung, unwirksame Hypothek)\n\nII. Anspruchsberechtigter (Aktivlegitimation)\n  1. Derjenige, dessen wahres dingliches Recht nicht oder nicht richtig eingetragen oder durch die Eintragung einer nicht bestehenden Belastung oder Beschränkung beeinträchtigt ist\n\nIII. Anspruchsgegner (Passivlegitimation)\n  1. Der Buchberechtigte – also derjenige, dessen (formelles) Recht im Grundbuch durch die Berichtigung betroffen ist (der zu Unrecht Eingetragene)\n\nIV. Rechtsfolge\n  1. Dinglicher Anspruch auf Erteilung der formellen Berichtigungsbewilligung (§ 19 GBO – kein Verschulden erforderlich!)\n  2. Unverjährbarkeit (§ 898 BGB); vorläufige Sicherung durch Eintragung eines Widerspruchs (§ 899 BGB)",
      "source": "§§ 894, 898, 899 BGB, § 19 GBO; Grüneberg, BGB, § 894; Vieweg/Lorz, Sachenrecht, § 13"
    },
    {
      "id": "sr_sc_18",
      "title": "Gutgläubiger Ersterwerb an Grundstücken: Prüfungsaufbau und Anforderungen (§ 892 BGB)",
      "body": "I. Rechtsgeschäftlicher Erwerb eines Grundstücks oder Grundstücksrechts (§§ 873, 925 / 1113 / 885 BGB)\n  1. Vollständiger Erwerbstatbestand (Einigung/Bewilligung, Eintragung im Grundbuch, Einigsein) bis auf die fehlende Berechtigung des Veräußerers\n\nII. Rechtsgeschäft im Sinne eines Verkehrsgeschäfts\n  1. Kein Erwerb kraft Gesetzes (z. B. Erbfall § 1922) oder Hoheitsakts (Zwangsversteigerung)\n  2. Wirtschaftliche Personenverschiedenheit von Veräußerer und Erwerber\n\nIII. Legitimation des Veräußerers durch das unrichtige Grundbuch (§ 892 Abs. 1 S. 1 BGB)\n  1. Veräußerer ist fälschlicherweise als Berechtigter im Grundbuch eingetragen (Rechtsscheinträger)\n\nIV. Gutgläubigkeit des Erwerbers (§ 892 Abs. 1 S. 1, Abs. 2 BGB)\n  1. Keine positive Kenntnis von der Unrichtigkeit des Grundbuchs (grobe Fahrlässigkeit schadet bei § 892 BGB nicht!)\n  2. Maßgeblicher Zeitpunkt: Vollendung des Erwerbs (Eintragung) bzw. vorverlagert auf den Zeitpunkt der Antragstellung beim Grundbuchamt, sofern Einigung bereits vorliegt (§ 892 Abs. 2 BGB)\n\nV. Kein eingetragener Widerspruch (§ 892 Abs. 1 S. 1 BGB)\n  1. Kein Widerspruch gegen die Richtigkeit des Grundbuchs (§ 899 BGB) eingetragen (zerstört den öffentlichen Glauben!)\n\nVI. Rechtsfolge\n  1. Wirksamer gutgläubiger Erwerb des Grundstückseigentums bzw. beschränkt dinglichen Rechts (kondiktionsfest bei Entgeltlichkeit; bei Unentgeltlichkeit § 816 Abs. 1 S. 2 BGB!)",
      "source": "§§ 892, 893, 899 BGB; Grüneberg, BGB, § 892; Vieweg/Lorz, Sachenrecht, § 13"
    },
    {
      "id": "sr_sc_19",
      "title": "Gutgläubiger Erwerb (§§ 929 S. 1, 932 BGB)",
      "body": "I. Vorliegen der Voraussetzungen des § 929 S. 1 BGB (bis auf die Berechtigung)\n  1. Wirksame dingliche Einigung (§ 929 S. 1 BGB)\n  2. Übergabe der beweglichen Sache (vollständiger Besitzverlust beim Veräußerer, Besitzerwerb beim Erwerber auf Veranlassung des Veräußerers)\n  3. Einigsein bei Übergabe\n  4. Fehlende Berechtigung des Veräußerers (weder Eigentümer noch nach § 185 BGB ermächtigt)\n\nII. Voraussetzungen des gutgläubigen Erwerbs (§§ 932, 935 BGB)\n  1. Rechtsgeschäft im Sinne eines Verkehrsgeschäfts (wirtschaftliche Personenverschiedenheit von Veräußerer und Erwerber)\n  2. Rechtsscheintatbestand des Besitzes (§ 932 Abs. 1 S. 1, § 1006 BGB): Veräußerer übergibt die Sache aus seinem Besitz (Sonderproblem: Scheingeheißperson)\n  3. Gutgläubigkeit des Erwerbers im Zeitpunkt der Übergabe (§ 932 Abs. 2 BGB): Keine positive Kenntnis und keine grob fahrlässige Unkenntnis vom fehlenden Eigentum (guter Glaube an Verfügungsbefugnis nur unter Kaufleuten, § 366 HGB!)\n  4. Kein Abhandenkommen der Sache (§ 935 Abs. 1 BGB): Kein unfreiwilliger Verlust des unmittelbaren Besitzes beim Eigentümer oder dessen Besitzmittler (Achtung: § 857 BGB Erbenbesitz, § 855 BGB Besitzdiener; Ausnahme für Geld, Inhaberpapiere und öffentliche Versteigerung, § 935 Abs. 2 BGB!)\n\nIII. Rechtsfolge\n  1. Wirksamer gutgläubiger Eigentumserwerb des Erwerbers (Alt-Eigentümer hat ggf. Ansprüche gegen den Veräußerer aus §§ 816 Abs. 1 S. 1, 823 Abs. 1, 687 Abs. 2 BGB bzw. bei Unentgeltlichkeit gegen den Erwerber aus § 816 Abs. 1 S. 2 BGB)",
      "source": "§§ 929 S. 1, 932, 935 BGB, § 366 HGB; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 2 (S. 18–23)"
    },
    {
      "id": "sr_sc_20",
      "title": "Gutgläubiger Erwerb einer beweglichen Sache unter dem Besitzmittlungsverhältnis (§§ 929 S. 1, 930, 933 BGB)",
      "body": "I. Vorliegen der Voraussetzungen der §§ 929 S. 1, 930 BGB (bis auf die Berechtigung)\n  1. Wirksame dingliche Einigung (§ 929 S. 1 BGB)\n  2. Vereinbarung eines konkreten Besitzmittlungsverhältnisses / Besitzkonstituts (§§ 930, 868 BGB)\n  3. Einigsein\n  4. Fehlende Berechtigung des Veräußerers\n\nII. Besondere Voraussetzungen des § 933 BGB\n  1. Rechtsgeschäft im Sinne eines Verkehrsgeschäfts\n  2. Nachträgliche tatsächliche Übergabe der Sache vom Veräußerer an den Erwerber (§ 933 BGB – bloßes Besitzkonstitut genügt für den gutgläubigen Erwerb nicht! Vollständige Besitzaufgabe beim Veräußerer erforderlich)\n  3. Gutgläubigkeit des Erwerbers noch im Zeitpunkt dieser tatsächlichen Übergabe (§ 933 i.V.m. § 932 Abs. 2 BGB)\n  4. Kein Abhandenkommen der Sache (§ 935 Abs. 1 BGB)\n\nIII. Klausurhinweis (Auffangprüfung!)\n  1. Scheitert § 933 BGB mangels Übergabe, immer prüfen, ob dem Veräußerer wenigstens ein Anwartschaftsrecht zustand → dann Umdeutung (§ 140 BGB) in eine wirksame Übertragung des Anwartschaftsrechts vom Berechtigten nach §§ 929, 930 BGB!",
      "source": "§§ 929 S. 1, 930, 933, 935 BGB; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 2 & 3 (S. 20, 30)"
    },
    {
      "id": "sr_sc_47",
      "title": "Haftungsverband der Hypothek / Grundschuld und Enthaftung (§§ 1120–1122 BGB, §§ 20, 23, 55, 90 ZVG)",
      "body": "I. Gelangen des Gegenstands in den Haftungsverband (§ 1120 BGB; bei Grundschuld i.V.m. § 1192 Abs. 1 BGB)\n  1. Bestehen einer wirksamen Hypothek oder Grundschuld am Grundstück\n  2. Erfasste Gegenstände (§ 1120 BGB):\n    a) Vom Grundstück getrennte Erzeugnisse (natürliche Produkte, z. B. Obst, Bäume, Bodenschätze)\n    b) Ungetrennte sowie getrennte sonstige Bestandteile (§§ 93, 94 BGB, soweit kein Dritter nach §§ 954 ff. BGB Eigentum erwarb – nicht Scheinbestandteile nach § 95 BGB!)\n    c) Zubehör des Grundstücks (§§ 97, 98 BGB), sofern es irgendwann in das Eigentum des Grundstückseigentümers gelangt ist (nach h.M. analog § 1120 BGB auch das Anwartschaftsrecht des Eigentümers als „wesensgleiches Minus“!)\n    d) Miet- und Pachtforderungen (§§ 1123 ff. BGB)\n\nII. Keine wirksame Enthaftung (§§ 1121, 1122 BGB)\n  1. Enthaftung durch Veräußerung und Entfernung (§ 1121 BGB):\n    a) Veräußerung UND tatsächliche Entfernung vom Grundstück vor Beschlagnahme (§ 20 ZVG = Zwangsversteigerungsbeschluss) → bloße Sicherungsübereignung nach §§ 929, 930 BGB ohne Entfernung genügt nicht! (Kein gutgläubiger lastenfreier Erwerb bzgl. Hypothek, § 1121 Abs. 2 S. 1 BGB)\n    b) Veräußerung vor, Entfernung erst nach Beschlagnahme (§ 1121 Abs. 2 S. 2 BGB): Enthaftung nur bei Gutgläubigkeit bzgl. der Beschlagnahme – aber unwiderlegliche Bösgläubigkeitsfiktion nach § 23 Abs. 2 S. 2 ZVG ab Eintragung des Zwangsversteigerungsvermerks im Grundbuch!\n    c) Veräußerung und Entfernung erst nach Beschlagnahme: Nur im Rahmen ordnungsgemäßer Wirtschaft (§ 23 Abs. 1 S. 2 ZVG) oder gutgläubiger Erwerb (§ 23 Abs. 1 S. 1 ZVG, §§ 136, 135 Abs. 2, 932 BGB i.V.m. § 23 Abs. 2 S. 2 ZVG)\n  2. Enthaftung ohne Veräußerung vor Beschlagnahme (§ 1122 BGB):\n    a) Erzeugnisse/Bestandteile: Trennung und Entfernung im Rahmen ordnungsgemäßer Wirtschaft (§ 1122 Abs. 1 BGB)\n    b) Zubehör: Aufhebung der Zubehöreigenschaft im Rahmen ordnungsgemäßer Wirtschaft (§ 1122 Abs. 2 BGB)\n\nIII. Typische Klausuransprüche rund um den Haftungsverband\n  1. Vollstreckungszugriff des Gläubigers: §§ 1147, 1120 BGB (Erwerb durch Ersteigerer über Zuschlag: §§ 90 Abs. 2, 55 Abs. 1, 20 Abs. 2 ZVG, §§ 1120 ff. BGB!)\n  2. Unterlassung / Rückschaffung bei drohender oder erfolgter Verschlechterung: §§ 1134, 1135 BGB (sowie Schadensersatz nach § 823 Abs. 1 und § 823 Abs. 2 i.V.m. §§ 1134, 1135 BGB)\n  3. Drittwiderspruchsklage des Sicherungseigentümers (§ 771 ZPO) bzw. nach Versteigerung § 812 Abs. 1 S. 1 Alt. 2 BGB",
      "source": "§§ 1120–1122, 1134, 1135, 1147 BGB, §§ 19, 20, 23, 55, 90 ZVG; Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 4 (S. 30–36)"
    },
    {
      "id": "sr_sc_21",
      "title": "Nutzungsherausgabe im EBV bei unentgeltlichem Erwerb (§ 988 BGB) & Übermaßfrüchten (§ 993 Abs. 1 BGB)",
      "body": "I. Nutzungsherausgabe des unentgeltlichen redlichen Besitzers (§ 988 BGB)\n  1. Vindikationslage (§§ 985, 986 BGB) im Zeitpunkt der Nutzungsziehung\n  2. Redlichkeit des Besitzers: Gutgläubig und unverklagt (sonst §§ 987, 990 BGB!)\n  3. Eigenbesitzer oder Fremdbesitzer mit (vermeintlichem) Nutzungsrecht\n  4. Unentgeltlicher Besitzerwerb (nach h.M. analog anwendbar auf den rechtsgrundlosen Besitzerwerb bei Doppelmangel!)\n  5. Tatsächliche Ziehung von Nutzungen (§ 100 BGB)\n  6. Rechtsfolge: Herausgabe der Nutzungen nach Bereicherungsrecht (§§ 818 ff. BGB – Rechtsfolgenverweisung, inkl. § 818 Abs. 3 BGB!)\n\nII. Herausgabe von Übermaßfrüchten durch den redlichen entgeltlichen Besitzer (§ 993 Abs. 1 Hs. 1 BGB)\n  1. Vindikationslage im Zeitpunkt der Fruchtziehung\n  2. Redlicher, entgeltlicher Besitzer\n  3. Ziehung von Übermaßfrüchten: Früchte (§ 99 BGB), die nach den Regeln einer ordnungsgemäßen Wirtschaft nicht als Ertrag der Sache anzusehen sind (Raubbau an der Substanz)\n  4. Rechtsfolge: Herausgabe nach Bereicherungsrecht (§§ 818 ff. BGB)",
      "source": "§§ 988, 993 Abs. 1, 99, 100 BGB; Repetitorium Hofmann, Skript Sachenrecht 2 (5. Aufl. 2023), Lerneinheit 2 & Anhang (S. 14, 18–19, 22)"
    },
    {
      "id": "sr_sc_22",
      "title": "Petitorischer Herausgabeanspruch gegen gutgläubigen Besitzer (§ 1007 Abs. 2 S. 1 BGB)",
      "body": "I. Bewegliche Sache (§ 1007 Abs. 1, 2 BGB – nicht für Grundstücke!)\n\nII. Früherer Besitz des Anspruchstellers (§ 1007 Abs. 1, 2 BGB)\n  1. Unmittelbarer oder mittelbarer Besitz (Eigentumsnachweis ist nicht erforderlich!)\n\nIII. Gegenwärtiger Besitz des Anspruchsgegners\n\nIV. Abhandenkommen beim Anspruchsteller (§ 1007 Abs. 2 S. 1 BGB)\n  1. Sache wurde dem früheren Besitzer gestohlen, ist verloren gegangen oder sonst abhandengekommen (unfreiwilliger Verlust des unmittelbaren Besitzes wie bei § 935 Abs. 1 BGB)\n  2. Ausnahmen (§ 1007 Abs. 2 S. 2 BGB): Geld und Inhaberpapiere\n\nV. Kein Ausschluss des Anspruchs\n  1. Anspruchsgegner ist nicht Eigentümer geworden (§ 1007 Abs. 2 S. 1 Hs. 2 BGB) und Sache war ihm nicht selbst vor dem Besitz des Anspruchstellers abhandengekommen\n  2. Anspruchsteller war beim eigenen Besitzerwerb nicht bösgläubig und hat den Besitz nicht freiwillig aufgegeben (§ 1007 Abs. 3 S. 1 BGB)\n  3. Anspruchsgegner hat kein Recht zum Besitz (§ 1007 Abs. 3 S. 2 i.V.m. § 986 BGB)\n\nVI. Rechtsfolge\n  1. Anspruch auf Herausgabe der beweglichen Sache (EBV-Vorschriften §§ 986–1003 BGB gelten entsprechend, § 1007 Abs. 3 S. 2 BGB)",
      "source": "§ 1007 Abs. 2, 3 BGB; Repetitorium Hofmann, Skript Sachenrecht 2 (5. Aufl. 2023), Lerneinheit 1 (S. 8–9); Grüneberg, BGB, § 1007"
    },
    {
      "id": "sr_sc_23",
      "title": "Possessorischer Anspruch wegen Besitzentziehung (§ 861 Abs. 1 BGB)",
      "body": "I. Früherer unmittelbarer (oder mittelbarer, § 869 S. 1 BGB) Besitz des Anspruchstellers\n  1. Besitz bestand unmittelbar vor der Entziehung\n\nII. Besitzentziehung durch verbotene Eigenmacht (§ 858 Abs. 1 BGB)\n  1. Vollständiger Entzug des unmittelbaren Besitzes ohne Willen des Besitzers und ohne gesetzliche Gestattung (z. B. Diebstahl, eigenmächtige Wegnahme durch Eigentümer)\n\nIII. Fehlerhafter Besitz des Anspruchsgegners (§ 861 Abs. 1, § 858 Abs. 2 BGB)\n  1. Anspruchsgegner ist entweder selbst der Täter der verbotenen Eigenmacht oder dessen Erbe bzw. bösgläubiger Besitznachfolger (§ 858 Abs. 2 S. 2 BGB)\n\nIV. Kein Ausschluss des Anspruchs\n  1. Keine Fehlerhaftigkeit des früheren Besitzes des Anspruchstellers gegenüber dem Anspruchsgegner innerhalb des letzten Jahres vor der Entziehung (§ 861 Abs. 2 BGB)\n  2. Kein Erlöschen durch Jahresfrist (§ 864 Abs. 1 BGB) oder rechtskräftiges Urteil (§ 864 Abs. 2 BGB)\n  3. Petitorische Einwendungen (z. B. Eigentum) sind nach § 863 BGB ausgeschlossen (aber petitorische Widerklage zulässig!)\n\nV. Rechtsfolge\n  1. Anspruch auf Wiedereinräumung des Besitzes an den Anspruchsteller (bei § 869 S. 2 BGB an den unmittelbaren Besitzer)",
      "source": "§§ 858, 861, 863, 864, 869 BGB; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 1 (S. 12–13); Grüneberg, BGB, § 861"
    },
    {
      "id": "sr_sc_24",
      "title": "Prüfung der Übereignung ohne unmittelbare Übergabe (§ 929 S. 2 BGB – brevi manu traditio)",
      "body": "I. Dingliche Einigung über den Eigentumsübergang (§ 929 S. 1, 2 BGB)\n  1. Zwei übereinstimmende Willenserklärungen (§§ 145 ff. BGB; Bestimmtheitsgrundsatz; Abstraktionsprinzip)\n\nII. Bestehender Besitz des Erwerbers (§ 929 S. 2 BGB)\n  1. Erwerber ist bereits unmittelbarer oder mittelbarer Besitzer der beweglichen Sache (z. B. Mieter oder Entleiher kauft die bereits in seinem Besitz befindliche Sache → erneute Übergabe wäre bloße Förmelei!)\n  2. Vollständiger Besitzverlust auf Seiten des Veräußerers (Ende eines etwaigen mittelbaren Besitzes des Veräußerers)\n\nIII. Berechtigung des Veräußerers\n  1. Eigentümer ohne Verfügungsbeschränkung oder Ermächtigung nach § 185 BGB\n  2. Bei fehlender Berechtigung: Gutgläubiger Erwerb nach §§ 929 S. 2, 932 Abs. 1 S. 2 BGB prüfen!",
      "source": "§ 929 S. 2 BGB; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 2 (S. 17)"
    },
    {
      "id": "sr_sc_25",
      "title": "Prüfung des nachbarrechtlichen Ausgleichsanspruchs (§ 906 Abs. 2 S. 2 BGB direkt / analog)",
      "body": "I. Direkt anwendbar (§ 906 Abs. 2 S. 2 BGB)\n  1. Grundstücksbezogene Einwirkung durch Immissionen (§ 906 Abs. 1 BGB – Gase, Dämpfe, Gerüche, Rauch, Ruß, Wärme, Geräusch, Erschütterungen) von einem anderen Grundstück\n  2. Wesentliche Beeinträchtigung der Benutzung des betroffenen Grundstücks (§ 906 Abs. 1 BGB)\n  3. Duldungspflicht des Eigentümers nach § 906 Abs. 2 S. 1 BGB: Ortsübliche Benutzung des emittierenden Grundstücks und keine wirtschaftlich zumutbare Verhinderungsmöglichkeit\n  4. Unzumutbare Beeinträchtigung einer ortsüblichen Benutzung des betroffenen Grundstücks oder dessen Ertrags über das zumutbare Maß hinaus\n\nII. Analoge Anwendung (§ 906 Abs. 2 S. 2 BGB analog – „faktischer Duldungszwang“)\n  1. Rechtswidrige Einwirkung von einem Nachbargrundstück auf das Eigentum (oder berechtigten Besitz) des Nachbarn (z. B. Wasserrohrbruch, Brandübergreifen, Zufahrtsblockade durch Baustelle)\n  2. Eigentlich bestehender Abwehranspruch aus § 1004 Abs. 1 BGB war aus tatsächlichen oder rechtlichen Gründen nicht rechtzeitig durchsetzbar (faktischer Duldungszwang – z. B. plötzlicher unbemerkter Wasserrohrbruch!)\n  3. Störereigenschaft des Nachbarn (Zurechenbarkeit der Gefahr, nicht bloß höhere Gewalt)\n  4. Unzumutbarer, das normale Maß übersteigender Nachteil (Sonderopfer)\n\nIII. Rechtsfolge\n  1. Verschuldensunabhängiger Anspruch auf angemessenen Ausgleich in Geld (entsprechend den Grundsätzen der Enteignungsentschädigung; kein voller Schadensersatz nach §§ 249 ff. BGB, aber Mitverschulden nach § 254 BGB anrechenbar)",
      "source": "§ 906 Abs. 2 S. 2 BGB direkt/analog; BGHZ 142, 66; Grüneberg, BGB, § 906; Vieweg/Lorz, Sachenrecht, § 9"
    },
    {
      "id": "sr_sc_26",
      "title": "Prüfungsaufbau des gutgläubigen Erwerbs nach §§ 929 S. 2, 932 Abs. 1 S. 2 BGB",
      "body": "I. Vorliegen der Voraussetzungen des § 929 S. 2 BGB (bis auf die Berechtigung)\n  1. Wirksame dingliche Einigung über den Eigentumsübergang\n  2. Erwerber befindet sich bereits im Besitz der beweglichen Sache\n  3. Fehlende Berechtigung des Veräußerers\n\nII. Voraussetzungen des gutgläubigen Erwerbs (§ 932 Abs. 1 S. 2, Abs. 2, § 935 BGB)\n  1. Rechtsgeschäft im Sinne eines Verkehrsgeschäfts\n  2. Qualifizierter Rechtsschein des Besitzes (§ 932 Abs. 1 S. 2 BGB): Der Erwerber muss den Besitz an der Sache gerade vom Veräußerer erlangt haben! (Fehlt, wenn der Erwerber den Besitz vom wahren Eigentümer oder einem Dritten erhalten hat)\n  3. Gutgläubigkeit des Erwerbers im Zeitpunkt der Einigung (§ 932 Abs. 2 BGB – keine Kenntnis, keine grobe Fahrlässigkeit)\n  4. Kein Abhandenkommen der Sache (§ 935 Abs. 1 BGB)\n\nIII. Rechtsfolge\n  1. Wirksamer gutgläubiger Eigentumserwerb des Erwerbers",
      "source": "§§ 929 S. 2, 932 Abs. 1 S. 2, Abs. 2, 935 BGB; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 2 (S. 20)"
    },
    {
      "id": "sr_sc_27",
      "title": "Rechtsgeschäftliches Pfandrecht an beweglichen Sachen (§§ 1204, 1205, 1207 BGB)",
      "body": "I. Bestehen einer zu sichernden Forderung (§ 1204 Abs. 1 BGB – Akzessorietät!)\n  1. Wirksame Forderung (auch künftige oder bedingte Forderung, § 1204 Abs. 2 BGB)\n\nII. Dingliche Einigung über die Bestellung des Pfandrechts (§ 1205 Abs. 1 S. 1 BGB)\n  1. Einigung zwischen Eigentümer (Verpfänder) und Gläubiger über die Begründung des Pfandrechts (formfrei)\n\nIII. Übergabe der Pfandsache (§ 1205 Abs. 1 S. 1 BGB – Faustpfandprinzip!)\n  1. Vollständige Besitzaufgabe beim Verpfänder (kein Besitzkonstitut nach § 930 BGB zulässig!)\n  2. Surrogate: Brevi manu traditio (§ 1205 Abs. 1 S. 2), Abtretung des Herausgabeanspruchs + Anzeige an den Dritten (§ 1205 Abs. 2) oder Einräumung qualifizierten Mitbesitzes (§ 1206 BGB)\n\nIV. Einigsein bei Übergabe\n\nV. Berechtigung des Verpfänders\n  1. Eigentümer oder Ermächtigung (§ 185 BGB)\n  2. Bei fehlender Berechtigung: Gutgläubiger Erwerb nach §§ 1207, 932, 934, 935 BGB (gilt aber nach h.M. nicht für gesetzliche Pfandrechte nach § 1257 BGB oder Pfändungspfandrechte!)\n\nVI. Rechtsfolgen\n  1. Verwertungsrecht bei Pfandreife (§§ 1228 ff. BGB); Schutz wie Eigentum (§ 1227 BGB); automatischer Übergang bei Forderungsabtretung (§§ 1250, 401 BGB)",
      "source": "§§ 1204–1207, 1227, 1250, 1257 BGB; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 5 (S. 47–49)"
    },
    {
      "id": "sr_sc_28",
      "title": "Schadensersatz nach §§ 989, 990 Abs. 1 BGB – maßgebende Voraussetzungen",
      "body": "I. Vindikationslage im Zeitpunkt des schädigenden Ereignisses (§§ 985, 986 BGB)\n  1. Anspruchsteller war Eigentümer, Anspruchsgegner war unberechtigter Besitzer (rückprojizierte Prüfung auf den Schädigungszeitpunkt!)\n\nII. Bösgläubigkeit des Besitzers (§ 990 Abs. 1 BGB)\n  1. Bei Besitzerwerb (§ 990 Abs. 1 S. 1 BGB): Positive Kenntnis oder grob fahrlässige Unkenntnis vom fehlenden Besitzrecht (analog § 932 Abs. 2 BGB – auch bei Grundstücken!)\n  2. Nach Besitzerwerb (§ 990 Abs. 1 S. 2 BGB): Nur noch positive Kenntnis schadet!\n  3. Sonderprobleme: Zurechnung bei Hilfspersonen (§ 166 Abs. 1 vs. § 831 BGB analog; niemals § 278 BGB!) und bei Minderjährigen (Leistung: §§ 106 ff.; Eingriff: § 828 BGB analog)\n\nIII. Verschlechterung, Untergang oder anderweitige Unmöglichkeit der Herausgabe (§ 989 BGB)\n  1. Tatsächliche Beschädigung, Zerstörung oder rechtliche Unmöglichkeit der Herausgabe (z. B. gutgläubiger Erwerb Dritter)\n\nIV. Verschulden des Besitzers (§ 989 BGB i.V.m. §§ 276, 278 BGB)\n  1. Vorsatz oder Fahrlässigkeit hinsichtlich der Verschlechterung/Unmöglichkeit (hier ist § 278 BGB anwendbar, da das EBV als gesetzliches Schuldverhältnis bereits besteht!)\n\nV. Kausaler Schaden (§§ 249 ff. BGB)\n  1. Ersatz des Substanz-/Unmöglichkeitsschadens (nicht Vorenthaltungsschaden → dafür §§ 990 Abs. 2, 280 Abs. 1, 2, 286 BGB bei Verzug!)",
      "source": "§§ 989, 990 Abs. 1, 2 BGB; Repetitorium Hofmann, Skript Sachenrecht 2 (5. Aufl. 2023), Lerneinheit 2 & Anhang (S. 11–12, 16–18, 21)"
    },
    {
      "id": "sr_sc_29",
      "title": "Schadensersatzanspruch des Eigentümers gegen deliktischen Besitzer (§§ 992, 823 ff. BGB)",
      "body": "I. Vindikationslage im Zeitpunkt des schädigenden Ereignisses (§§ 985, 986 BGB)\n  1. Eigentümer-Besitzer-Verhältnis\n\nII. Deliktische Besitzverschaffung (§ 992 BGB)\n  1. Durch eine Straftat (z. B. Diebstahl § 242, Raub § 249, Betrug § 263, Erpressung § 253 StGB – Unterschlagung § 246 StGB nur, wenn erst dadurch Besitz erlangt wird!) oder\n  2. Durch schuldhafte verbotene Eigenmacht (§ 858 Abs. 1 BGB – nach h.M. Verschulden erforderlich!)\n\nIII. Voraussetzungen der jeweiligen Deliktsnorm (§§ 823 Abs. 1, 823 Abs. 2, 826 BGB)\n  1. § 992 BGB ist nach h.M. eine Rechtsgrundverweisung auf die §§ 823 ff. BGB (alle Tatbestandsmerkmale des Deliktsrechts sind zu prüfen!)\n\nIV. Rechtsfolgen\n  1. Durchbrechung der Sperrwirkung des EBV → volle Deliktshaftung (erfasst auch Vorenthaltungsschäden, entgangenen Gewinn, alle Nutzungen sowie Zufallshaftung nach § 848 BGB!)\n  2. Hinweis: Daneben bleiben §§ 989, 990 BGB anwendbar (wichtig für Erfüllungsgehilfenhaftung nach § 278 BGB!)",
      "source": "§§ 992, 823 ff., 848 BGB; Repetitorium Hofmann, Skript Sachenrecht 2 (5. Aufl. 2023), Lerneinheit 2 & Anhang (S. 16, 21)"
    },
    {
      "id": "sr_sc_30",
      "title": "Schadensersatzanspruch nach Rechtshängigkeit im EBV (§ 989 BGB)",
      "body": "I. Vindikationslage im Zeitpunkt des schädigenden Ereignisses (§§ 985, 986 BGB)\n  1. Anspruchsteller war Eigentümer, Anspruchsgegner war unberechtigter Besitzer\n\nII. Rechtshängigkeit des Herausgabeanspruchs aus § 985 BGB (§ 989 BGB)\n  1. Zustellung der Herausgabeklage (§§ 253 Abs. 1, 261 Abs. 1 ZPO – „Prozessbesitzer“) vor dem schädigenden Ereignis\n\nIII. Verschlechterung, Untergang oder sonstige Unmöglichkeit der Herausgabe (§ 989 BGB)\n  1. Nach Eintritt der Rechtshängigkeit eingetreten\n\nIV. Verschulden des Besitzers (§ 989 i.V.m. §§ 276, 278 BGB)\n  1. Vorsatz oder Fahrlässigkeit (Beweislast beim Eigentümer; § 278 BGB anwendbar)\n\nV. Rechtsfolge\n  1. Ersatz des aus der Verschlechterung/Unmöglichkeit entstehenden Schadens (§§ 249 ff. BGB; kein Vorenthaltungsschaden, da § 990 Abs. 2 BGB nur für den bösgläubigen Besitzer gilt!)",
      "source": "§ 989 BGB, §§ 253, 261 ZPO; Repetitorium Hofmann, Skript Sachenrecht 2 (5. Aufl. 2023), Anhang (S. 21)"
    },
    {
      "id": "sr_sc_31",
      "title": "Sicherungsübereignung (§§ 929 S. 1, 930 BGB)",
      "body": "I. Trennung der drei Rechtsverhältnisse beachten!\n  1. Zu sichernde Forderung (z. B. Darlehen § 488 BGB)\n  2. Sicherungsvertrag / Sicherungsabrede (§ 311 Abs. 1 BGB – Kausalgeschäft, häufig konkludent)\n  3. Dingliche Sicherungsübereignung (§§ 929 S. 1, 930 BGB – Verfügungsgeschäft)\n\nII. Dingliche Einigung über den Eigentumsübergang (§ 929 S. 1 BGB)\n  1. Zwei übereinstimmende Willenserklärungen (grundsätzlich unbedingt, nicht auflösend bedingt bei Banken!)\n  2. Bestimmtheitsgrundsatz (insb. bei Raumsicherungsverträgen / revolvierenden Sicherheiten: Dritter muss allein anhand der Vereinbarung ohne Einsicht in Bücher erkennen können, welche Sachen erfasst sind!)\n  3. Keine Nichtigkeit wegen anfänglicher Übersicherung oder Knebelung (§ 138 Abs. 1, § 307 BGB; bei nachträglicher Übersicherung gilt der immanente ermessensunabhängige Freigabeanspruch ab 110 % Deckungsgrenze!)\n\nIII. Vereinbarung eines Besitzkonstituts (§§ 930, 868 BGB)\n  1. Konkretes Besitzmittlungsverhältnis (Sicherungsvertrag bzw. konkludente Leihe/Verwahrung), durch das der Sicherungsnehmer mittelbarer Besitzer wird, während der Sicherungsgeber im unmittelbaren Besitz bleibt\n  2. Auch antizipiertes Besitzkonstitut für künftig eingehende Waren zulässig\n\nIV. Einigsein und Berechtigung des Sicherungsgebers\n  1. Eigentümer oder Ermächtigung (§ 185 BGB)\n  2. Gutgläubiger Erwerb nach § 933 BGB scheitert mangels Übergabe (ggf. Umdeutung § 140 BGB in Übertragung eines Anwartschaftsrechts!)",
      "source": "§§ 929 S. 1, 930, 868, 138, 307 BGB; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 4 (S. 34–39)"
    },
    {
      "id": "sr_sc_32",
      "title": "Übereignung nach §§ 929 S. 1, 931 BGB",
      "body": "I. Dingliche Einigung über den Eigentumsübergang (§ 929 S. 1 BGB)\n  1. Zwei übereinstimmende Willenserklärungen (§§ 145 ff. BGB; Bestimmtheitsgrundsatz)\n\nII. Besitz eines Dritten an der Sache (§ 931 BGB)\n  1. Sache befindet sich weder im unmittelbaren Besitz des Veräußerers noch des Erwerbers, sondern bei einem Dritten (z. B. Reparaturwerkstatt, Mieter, Entleiher)\n\nIII. Abtretung des Herausgabeanspruchs gegen den Dritten (§§ 931, 398 BGB)\n  1. Wirksame Abtretung eines schuldrechtlichen oder gesetzlichen Herausgabeanspruchs (z. B. aus §§ 546, 604, 631, 812, 823 BGB – nicht § 985 BGB, da untrennbar mit dem Eigentum!)\n  2. Ist der Veräußerer nicht mittelbarer Besitzer und besteht kein Herausgabeanspruch (z. B. Dieb besitzt), genügt nach h.M. die bloße Einigung (teleologische Reduktion des § 931 BGB)\n\nIV. Einigsein und Berechtigung des Veräußerers\n  1. Eigentümer oder Ermächtigung (§ 185 BGB)\n  2. Schutz des besitzenden Dritten: Behält seine Einwendungen gegen den neuen Eigentümer (§ 986 Abs. 2 BGB!)",
      "source": "§§ 929 S. 1, 931, 398, 986 Abs. 2 BGB; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 2 (S. 17–18)"
    },
    {
      "id": "sr_sc_33",
      "title": "Übereignung nach §§ 929 S. 1, 931, 934 BGB (gutgläubiger Erwerb)",
      "body": "I. Voraussetzungen der §§ 929 S. 1, 931 BGB (bis auf die Berechtigung)\n  1. Wirksame dingliche Einigung (§ 929 S. 1 BGB)\n  2. Besitz eines Dritten an der beweglichen Sache\n  3. Abtretung des (vermeintlichen) Herausgabeanspruchs (§§ 931, 398 BGB)\n  4. Fehlende Berechtigung des Veräußerers\n\nII. Voraussetzungen des gutgläubigen Erwerbs (§§ 934, 932 Abs. 2, 935 BGB)\n  1. Rechtsgeschäft im Sinne eines Verkehrsgeschäfts\n  2. Rechtsscheintatbestand (§ 934 BGB – zwingende Differenzierung!):\n    a) § 934 Alt. 1 BGB: Veräußerer ist mittelbarer Besitzer (§ 868 BGB) → sofortiger Eigentumserwerb bereits mit Abtretung des Herausgabeanspruchs! (Streitproblem: „Doppelspiel des Besitzmittlers“ / mittelbarer Nebenbesitz – nach h.M. unschädlich!)\n    b) § 934 Alt. 2 BGB: Veräußerer ist nicht mittelbarer Besitzer → Eigentumserwerb erst, wenn der Erwerber den tatsächlichen Besitz von dem Dritten erlangt!\n  3. Gutgläubigkeit des Erwerbers im maßgeblichen Vollendungszeitpunkt (§ 932 Abs. 2 BGB)\n  4. Kein Abhandenkommen der Sache (§ 935 Abs. 1 BGB)",
      "source": "§§ 929 S. 1, 931, 934, 935 BGB; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 2 (S. 20–21)"
    },
    {
      "id": "sr_sc_34",
      "title": "Unterlassungsanspruch (§ 1004 Abs. 1 S. 2 BGB)",
      "body": "I. Eigentum des Anspruchstellers (§ 903 BGB)\n\nII. Beeinträchtigung des Eigentums (nicht bloß Besitzentziehung/-vorenthaltung)\n  1. Wiederholungsgefahr (nach bereits erfolgter rechtswidriger Beeinträchtigung widerlegbar vermutet) oder\n  2. Erstbegehungsgefahr (konkrete, unmittelbar bevorstehende erstmalige Beeinträchtigung)\n\nIII. Anspruchsgegner ist Störer\n  1. Handlungs- oder Zustandsstörer\n\nIV. Rechtswidrigkeit – keine Duldungspflicht (§ 1004 Abs. 2 BGB)\n  1. Insb. keine Duldungspflicht nach §§ 906, 912, 917 BGB oder Vertrag\n\nV. Rechtsfolge (verschuldensunabhängig!)\n  1. Anspruch auf Unterlassung künftiger Eigentumsbeeinträchtigungen",
      "source": "§ 1004 Abs. 1 S. 2, Abs. 2 BGB; Grüneberg, BGB, § 1004; Vieweg/Lorz, Sachenrecht, § 9"
    },
    {
      "id": "sr_sc_35",
      "title": "Unterlassungsanspruch bei drohender Rechtsgutsverletzung (§ 1004 Abs. 1 S. 2 BGB analog)",
      "body": "I. Anwendbarkeit (§ 1004 Abs. 1 S. 2 BGB analog – quasinegatorischer Rechtsschutz)\n  1. Analoge Anwendung zum Schutz aller sonstigen in § 823 Abs. 1 BGB geschützten Rechte/Rechtsgüter (z. B. Anwartschaftsrecht, allgemeines Persönlichkeitsrecht, Gewerbebetrieb) sowie der Schutzgesetze des § 823 Abs. 2 BGB\n\nII. Drohende Beeinträchtigung des geschützten Rechtsguts\n  1. Wiederholungsgefahr (durch vorangegangene Verletzung indiziert) oder konkrete Erstbegehungsgefahr\n\nIII. Anspruchsgegner ist Störer (Handlungs- oder Zustandsstörer)\n\nIV. Rechtswidrigkeit (keine Duldungspflicht, § 1004 Abs. 2 BGB)\n  1. Bei Rahmenrechten umfassende Güter- und Interessenabwägung (z. B. Art. 2 Abs. 1, Art. 1 Abs. 1 GG vs. Art. 5 GG)\n\nV. Rechtsfolge (verschuldensunabhängig!)\n  1. Unterlassung der drohenden Rechtsgutsverletzung für die Zukunft",
      "source": "§ 1004 Abs. 1 S. 2 BGB analog i.V.m. § 823 Abs. 1, 2 BGB; Repetitorium Hofmann, Skript Sachenrecht 1 (S. 30) & Schuldrecht BT 2 (S. 69–71)"
    },
    {
      "id": "sr_sc_36",
      "title": "Voraussetzungen der Herausgabe gezogener Nutzungen (§ 987 Abs. 1 BGB / §§ 987 Abs. 1, 990 Abs. 1 BGB)",
      "body": "I. Vindikationslage im Zeitpunkt der Nutzungsziehung (§§ 985, 986 BGB)\n  1. Anspruchsteller war Eigentümer, Anspruchsgegner war unberechtigter Besitzer (rückprojiziert auf den Zeitpunkt der Nutzungsziehung!)\n\nII. Rechtshängigkeit (§ 987 Abs. 1 BGB) oder Bösgläubigkeit (§ 990 Abs. 1 BGB)\n  1. Zustellung der Herausgabeklage (§§ 253, 261 ZPO) oder\n  2. Bösgläubigkeit bei Besitzerwerb (Kenntnis / grobe Fahrlässigkeit, § 990 Abs. 1 S. 1) bzw. nachträgliche positive Kenntnis (§ 990 Abs. 1 S. 2 BGB)\n\nIII. Tatsächliche Ziehung von Nutzungen (§ 100 BGB)\n  1. Ziehung von Sach-/Rechtsfrüchten (§ 99 BGB) oder Gebrauchsvorteilen nach Eintritt der Rechtshängigkeit bzw. Bösgläubigkeit\n  2. Unabhängig von der sachenrechtlichen Eigentumslage an den Früchten (§§ 953 ff. BGB)!\n\nIV. Rechtsfolge\n  1. Herausgabe der tatsächlich gezogenen Nutzungen in Natur; bei Gebrauchsvorteilen oder Unmöglichkeit Wertersatz (analog § 818 Abs. 2 BGB bzw. § 989 BGB; keine Berufung auf § 818 Abs. 3 BGB!)",
      "source": "§§ 987 Abs. 1, 990 Abs. 1, 99, 100 BGB; Repetitorium Hofmann, Skript Sachenrecht 2 (5. Aufl. 2023), Lerneinheit 1 & Anhang (S. 11, 22)"
    },
    {
      "id": "sr_sc_37",
      "title": "Voraussetzungen der Übereignung durch Besitzkonstitut (§§ 929 S. 1, 930 BGB)",
      "body": "I. Dingliche Einigung über den Eigentumsübergang (§ 929 S. 1 BGB)\n  1. Zwei übereinstimmende Willenserklärungen (Bestimmtheitsgrundsatz beachten!)\n\nII. Besitz des Veräußerers an der beweglichen Sache\n  1. Veräußerer ist unmittelbarer (oder mittelbarer) Besitzer und bleibt im Besitz der Sache\n\nIII. Vereinbarung eines Besitzkonstituts (§§ 930, 868 BGB)\n  1. Konkretes Besitzmittlungsverhältnis (z. B. Leihe, Verwahrung, Miete, Sicherungsvertrag – abstraktes Konstitut genügt nicht!)\n  2. Fremdbesitzerwille (Besitzmittlungswille) des Veräußerers und (zumindest künftiger/bedingter) Herausgabeanspruch des Erwerbers\n\nIV. Einigsein im Zeitpunkt der Vereinbarung des Besitzkonstituts\n\nV. Berechtigung des Veräußerers\n  1. Eigentümer oder Ermächtigung (§ 185 BGB)\n  2. Bei fehlender Berechtigung: Gutgläubiger Erwerb nur unter den engen Voraussetzungen des § 933 BGB (tatsächliche Übergabe erforderlich!)",
      "source": "§§ 929 S. 1, 930, 868 BGB; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 2 & 4 (S. 17, 34–35)"
    },
    {
      "id": "sr_sc_38",
      "title": "Voraussetzungen der Übereignung nach § 929 S. 1 BGB",
      "body": "I. Dingliche Einigung (§ 929 S. 1 BGB)\n  1. Zwei übereinstimmende Willenserklärungen über den Eigentumsübergang (§§ 145 ff. BGB; Abstraktionsprinzip!)\n  2. Bestimmtheit des Übereignungsgegenstands (Spezialitätsgrundsatz)\n\nII. Übergabe der beweglichen Sache (§ 929 S. 1 BGB)\n  1. Vollständiger Besitzverlust auf Veräußererseite (kein Restbesitz!)\n  2. Irgendein Besitzerwerb (unmittelbar oder mittelbar) auf Erwerberseite\n  3. Auf Veranlassung des Veräußerers (auch durch Besitzmittler, Besitzdiener oder Geheißpersonen)\n\nIII. Einigsein im Zeitpunkt der Übergabe\n  1. Dingliche Einigung besteht im Moment der Übergabe noch fort (kein einseitiger Widerruf!)\n\nIV. Berechtigung des Veräußerers\n  1. Eigentümer ohne Verfügungsbeschränkung oder Ermächtigung (§ 185 BGB)\n  2. Fehlt die Berechtigung: Gutgläubiger Erwerb nach §§ 932, 935 BGB prüfen",
      "source": "§ 929 S. 1 BGB; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 2 (S. 14–18)"
    },
    {
      "id": "sr_sc_39",
      "title": "Voraussetzungen des Anspruchs auf Ersatz notwendiger Verwendungen (§ 994 Abs. 1 & Abs. 2 BGB)",
      "body": "I. Vindikationslage im Zeitpunkt der Verwendungsvornahme (§§ 985, 986 BGB)\n  1. Ausnahme nach h.M. beim „nicht-mehr-berechtigten Besitzer“ (z. B. Werkunternehmer repariert Vorbehalts-Pkw vor Rücktritt): Vindikationslage im Zeitpunkt des Herausgabeverlangens genügt!\n\nII. Notwendige Verwendungen auf die Sache (§ 994 BGB)\n  1. Verwendung: Gegenstandsbezogene Vermögensaufwendung zur Erhaltung, Wiederherstellung oder Verbesserung der Sache ohne grundlegende Änderung ihrer Zweckbestimmung (enger Verwendungsbegriff des BGH: keine Neubebauung eines Grundstücks!)\n  2. Notwendigkeit: Objektiv zur Erhaltung oder ordnungsgemäßen Bewirtschaftung der Sache erforderlich (z. B. Fütterung eines Tieres, zwingende Reparatur)\n\nIII. Differenzierung nach Redlichkeit des Besitzers\n  1. Redlicher Besitzer (§ 994 Abs. 1 BGB): Unmittelbarer Ersatzanspruch (Ausnahme § 994 Abs. 1 S. 2 BGB: keine gewöhnlichen Erhaltungskosten für die Zeit, in der dem Besitzer die Nutzungen verbleiben!)\n  2. Bösgläubiger oder verklagter Besitzer (§ 994 Abs. 2 BGB): Rechtsgrundverweisung auf die GoA → Ersatz nur nach §§ 683, 670 BGB (Interesse + Wille) oder § 684 S. 1 i.V.m. §§ 818 ff. BGB\n\nIV. Durchsetzbarkeit & Geltendmachung (§§ 1000–1003 BGB)\n  1. Zurückbehaltungsrecht gegen § 985 BGB (§ 1000 S. 1 BGB – außer bei vorsätzlichem Delikt, § 1000 S. 2 BGB)\n  2. Klagbarer Zahlungsanspruch erst ab Wiedererlangung der Sache durch den Eigentümer oder Genehmigung (§ 1001 S. 1 BGB; Erlöschensfrist nach Herausgabe: 1 Monat bei beweglichen Sachen / 6 Monate bei Grundstücken, § 1002 BGB)",
      "source": "§§ 994, 1000–1003 BGB; Repetitorium Hofmann, Skript Sachenrecht 2 (5. Aufl. 2023), Lerneinheit 2 & Anhang (S. 19–20, 22–23)"
    },
    {
      "id": "sr_sc_40",
      "title": "Voraussetzungen des Ersatzes nützlicher Verwendungen (§ 996 BGB)",
      "body": "I. Vindikationslage im Zeitpunkt der Verwendungsvornahme (§§ 985, 986 BGB)\n  1. Ggf. Ausnahme beim „nicht-mehr-berechtigten Besitzer“ (h.M.)\n\nII. Redlichkeit des Besitzers im Zeitpunkt der Verwendungsvornahme (§ 996 BGB)\n  1. Besitzer muss gutgläubig und unverklagt sein (bösgläubiger/verklagter Besitzer erhält für bloß nützliche Verwendungen keinen Ersatz – nur Wegnahmerecht nach § 997 BGB!)\n\nIII. Nützliche (andere als notwendige) Verwendungen (§ 996 BGB)\n  1. Freiwillige Vermögensaufwendungen, die der Sache zugutekommen, indem sie ihren Wert steigern oder ihre Gebrauchstauglichkeit erhöhen (ohne Änderung der Zweckbestimmung – enger Verwendungsbegriff des BGH!)\n\nIV. Fortbestehende Werterhöhung (§ 996 BGB)\n  1. Der Wert der Sache muss im Zeitpunkt, in dem der Eigentümer die Sache wiedererlangt, durch die Verwendung noch objektiv erhöht sein\n\nV. Durchsetzbarkeit & Rechtsfolge (§§ 1000–1003 BGB)\n  1. Zurückbehaltungsrecht nach § 1000 BGB; klagbar erst ab Wiedererlangung oder Genehmigung (§ 1001 BGB; Frist § 1002 BGB)",
      "source": "§§ 996, 997, 1000–1002 BGB; Repetitorium Hofmann, Skript Sachenrecht 2 (5. Aufl. 2023), Anhang (S. 22–23)"
    },
    {
      "id": "sr_sc_41",
      "title": "Voraussetzungen des petitorischen Herausgabeanspruchs gegen bösgläubigen Besitzer (§ 1007 Abs. 1 BGB)",
      "body": "I. Bewegliche Sache (§ 1007 Abs. 1 BGB – nicht für Grundstücke!)\n\nII. Früherer Besitz des Anspruchstellers (§ 1007 Abs. 1 BGB)\n  1. Unmittelbarer oder mittelbarer Besitz (kein Eigentumsnachweis erforderlich!)\n\nIII. Gegenwärtiger Besitz des Anspruchsgegners\n\nIV. Bösgläubigkeit des Anspruchsgegners beim Besitzerwerb (§ 1007 Abs. 1 BGB)\n  1. Anspruchsgegner wusste beim Erwerb des Besitzes oder verkannte infolge grober Fahrlässigkeit (§ 932 Abs. 2 BGB analog), dass er kein Recht zum Besitz hat (nachträgliche Bösgläubigkeit genügt bei § 1007 Abs. 1 BGB nicht!)\n\nV. Kein Ausschluss des Anspruchs (§ 1007 Abs. 3 BGB)\n  1. Anspruchsteller war beim eigenen Besitzerwerb nicht selbst bösgläubig und hat den Besitz nicht freiwillig aufgegeben (§ 1007 Abs. 3 S. 1 BGB)\n  2. Anspruchsgegner hat kein Recht zum Besitz (§ 1007 Abs. 3 S. 2 i.V.m. § 986 BGB)\n\nVI. Rechtsfolge\n  1. Herausgabe der beweglichen Sache an den früheren Besitzer (entsprechende Anwendung der §§ 986–1003 BGB, § 1007 Abs. 3 S. 2 BGB)",
      "source": "§ 1007 Abs. 1, 3 BGB; Repetitorium Hofmann, Skript Sachenrecht 2 (5. Aufl. 2023), Lerneinheit 1 (S. 8–9); Grüneberg, BGB, § 1007"
    },
    {
      "id": "sr_sc_42",
      "title": "Voraussetzungen des Wertersatzanspruchs bei schuldhaft nicht gezogenen Nutzungen (§ 987 Abs. 2 BGB / §§ 987 Abs. 2, 990 Abs. 1 BGB)",
      "body": "I. Vindikationslage im maßgeblichen Zeitraum (§§ 985, 986 BGB)\n  1. Anspruchsteller war Eigentümer, Anspruchsgegner war unberechtigter Besitzer\n\nII. Rechtshängigkeit (§ 987 Abs. 2 BGB) oder Bösgläubigkeit (§ 990 Abs. 1 BGB)\n  1. Eintritt der Rechtshängigkeit (§§ 253, 261 ZPO) oder Bösgläubigkeit bei/nach Besitzerwerb (§ 990 Abs. 1 BGB)\n\nIII. Nichtziehung von Nutzungen entgegen den Regeln einer ordnungsgemäßen Wirtschaft (§ 987 Abs. 2 BGB)\n  1. Nutzungen (§ 100 BGB), die nach den Regeln einer ordnungsgemäßen Wirtschaft hätten gezogen werden können (z. B. unterlassene Ernte, Leerstehenlassen einer vermietbaren Wohnung)\n\nIV. Verschulden des Besitzers (§ 987 Abs. 2 i.V.m. §§ 276, 278 BGB)\n  1. Besitzer hat die Nichtziehung zu vertreten (Vorsatz oder Fahrlässigkeit; Zurechnung von Gehilfen nach § 278 BGB)\n\nV. Rechtsfolge\n  1. Verpflichtung des Besitzers zum Wertersatz in Geld für die schuldhaft nicht gezogenen Nutzungen",
      "source": "§§ 987 Abs. 2, 990 Abs. 1 BGB; Repetitorium Hofmann, Skript Sachenrecht 2 (5. Aufl. 2023), Anhang (S. 22); Grüneberg, BGB, § 987"
    },
    {
      "id": "sr_sc_48",
      "title": "Zahlung auf die Hypothek – Fallgruppen und Rechtsfolgen (§§ 1143, 1163, 1164, 1177, 1150, 268 BGB)",
      "body": "I. Fall 1: Eigentümer ist zugleich persönlicher Schuldner\n  1. Zahlung tilgt die persönliche Forderung (§ 362 Abs. 1 BGB)\n  2. Hypothek erlischt nicht, sondern verwandelt sich kraft Gesetzes in eine Eigentümergrundschuld (§§ 1163 Abs. 1 S. 2, 1177 Abs. 1 BGB – Rangwahrung; ggf. Löschungsanspruch nachrangiger Gläubiger nach § 1179a BGB)\n\nII. Fall 2: Eigentümer und persönlicher Schuldner sind personenverschieden\n  1. Persönlicher Schuldner zahlt (im Zweifel auf die Forderung):\n    a) Regelfall: Forderung erlischt (§ 362 Abs. 1 BGB); Hypothek wird Eigentümergrundschuld des Eigentümers (§§ 1163 Abs. 1 S. 2, 1177 Abs. 1 BGB)\n    b) Ausnahme bei Regressanspruch des Schuldners gegen den Eigentümer (z. B. fehlgeschlagene Schuldübernahme, § 415 Abs. 3 BGB): Hypothek geht nach § 1164 BGB auf den zahlenden Schuldner über!\n  2. Eigentümer zahlt (im Zweifel auf die Hypothek):\n    a) Regelfall: Persönliche Forderung geht nach § 1143 Abs. 1 BGB auf den Eigentümer über; Hypothek folgt akzessorisch (§§ 401, 1153 BGB) und wird zur Eigentümerhypothek (§ 1177 Abs. 2 BGB)\n    b) Ausnahme bei interner Tilgungspflicht des Eigentümers: Forderung erlischt (§§ 362 Abs. 1, 267 Abs. 1 BGB) → Eigentümergrundschuld (§§ 1163 Abs. 1 S. 2, 1177 Abs. 1 BGB)\n\nIII. Fall 3: Ablösungsberechtigter Dritter zahlt (§§ 1150, 268 BGB)\n  1. Dritter läuft Gefahr, durch Zwangsvollstreckung ein Recht am Grundstück oder dessen Besitz zu verlieren (z. B. Mieter, nachrangiger Gläubiger)\n  2. Rechtsfolge: Forderung geht nach § 268 Abs. 3 BGB auf den Dritten über; Hypothek folgt kraft Gesetzes (§§ 412, 401, 1153 BGB – kein gutgläubiger Erwerb mangels Rechtsgeschäfts!)\n\nIV. Fall 4: Zahlung an einen Nichtberechtigten (nach Abtretung)\n  1. Hinsichtlich der Forderung: Schuldnerschutz nach § 407 BGB\n  2. Hinsichtlich der Hypothek: §§ 406–408 BGB gelten wegen § 1156 BGB nicht! Befreiung nur bei Vorlage des Briefes/Registerlegitimation nach §§ 893, 1155 BGB",
      "source": "§§ 1143, 1150, 1153, 1155, 1156, 1163, 1164, 1177, 268 BGB; Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 3 (S. 24–27)"
    },
    {
      "id": "sr_sc_49",
      "title": "Zahlung auf die Sicherungsgrundschuld und Einreden (§§ 1192 Abs. 1, Abs. 1a, 1157, 1143 BGB analog)",
      "body": "I. Folgen der Zahlung auf die Sicherungsgrundschuld (h.M.)\n  1. Eigentümer = persönlicher Schuldner:\n    a) Einmalige Gesamtzahlung: Zahlung im Zweifel auf Forderung (§ 362 BGB) UND Grundschuld → Grundschuld geht nach § 1143 BGB analog automatisch auf den Eigentümer über (Eigentümergrundschuld)\n    b) Ratenzahlung (inkl. letzter Rate!) oder Bank-AGB: Zahlung im Zweifel nur auf die Forderung → Grundschuld verbleibt beim Gläubiger; Eigentümer hat nur schuldrechtlichen Rückübertragungsanspruch aus dem Sicherungsvertrag (bzw. § 812 Abs. 1 S. 2 Alt. 1 BGB)\n  2. Eigentümer und persönlicher Schuldner personenverschieden:\n    a) Schuldner zahlt: Nur auf Forderung (§ 362 BGB) → Eigentümer erhält Rückübertragungsanspruch aus Sicherungsvertrag (kein § 1143 BGB analog!)\n    b) Eigentümer zahlt: Nur auf Grundschuld → Grundschuld geht nach § 1143 BGB analog auf Eigentümer über + Anspruch auf rechtsgeschäftliche Abtretung der Forderung (§ 1143 BGB analog; kein automatischer Forderungsübergang!)\n\nII. Einreden gegen die Sicherungsgrundschuld (§§ 1192 Abs. 1, Abs. 1a, 1157 BGB)\n  1. Keine forderungsbezogenen Einreden aus § 1137 BGB (wegen fehlender Akzessorietät!)\n  2. Wohl aber Einreden gegen die Grundschuld selbst (insb. aus dem Sicherungsvertrag: Nichtvalutierungseinrede, Tilgungseinrede, Verwertung erst im Sicherungsfall)\n  3. Wirkung gegenüber Zweiterwerber der Grundschuld:\n    a) Einreden gelten auch gegenüber Erwerber (§§ 1192 Abs. 1, 1157 S. 1 BGB)\n    b) Ausschluss des gutgläubigen einredefreien Erwerbs bei Sicherungsgrundschuld (§ 1192 Abs. 1a S. 1 Hs. 2 BGB): § 1157 S. 2 BGB ist bei Einreden aus dem Sicherungsvertrag unanwendbar!",
      "source": "§§ 1191, 1192 Abs. 1, Abs. 1a, 1157, 1143 BGB analog; Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 5 (S. 41–45)"
    },
    {
      "id": "sr_sc_50",
      "title": "Zweiterwerb der Grundschuld – Brief- und Buchgrundschuld (§§ 1192 Abs. 1, 1154, 873 BGB)",
      "body": "I. Grundsatz (keine Akzessorietät!)\n  1. Anders als bei der Hypothek zieht die Grundschuld bei Abtretung der Forderung nicht nach §§ 401, 1153 BGB mit, sondern muss selbstständig übertragen werden!\n\nII. Übertragung der Briefgrundschuld (§§ 1192 Abs. 1, 1154 Abs. 1 BGB analog)\n  1. Einigung über die Übertragung der Grundschuld (§§ 413, 398 BGB oder § 873 BGB – Streit praktisch unerheblich)\n  2. Form des § 1154 Abs. 1 BGB analog: Schriftliche Abtretungserklärung (oder Grundbucheintragung) UND Übergabe des Grundschuldbriefs (§ 1117 BGB)\n  3. Kein dinglicher Übertragungsausschluss (§ 399 Alt. 2 BGB – erfordert Eintragung im Grundbuch nach § 877 BGB; bloßes Trennungsverbot im Sicherungsvertrag wirkt nur schuldrechtlich, § 137 BGB!)\n  4. Berechtigung des Veräußerers (oder gutgläubiger Erwerb nach §§ 892, 1155, 1140 BGB)\n\nIII. Übertragung der Buchgrundschuld (§§ 1192 Abs. 1, 1154 Abs. 3, 873 Abs. 1 BGB)\n  1. Dingliche Einigung über die Übertragung der Grundschuld\n  2. Eintragung des neuen Gläubigers im Grundbuch\n  3. Einigsein im Zeitpunkt der Eintragung (§ 873 Abs. 2 BGB)\n  4. Kein dinglicher Ausschluss (§ 399 Alt. 2, § 877 BGB)\n  5. Berechtigung des Veräußerers (oder gutgläubiger Erwerb nach § 892 BGB)",
      "source": "§§ 1192 Abs. 1, 1154, 873, 398, 399 Alt. 2, 413, 137 BGB; Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 5 (S. 40–41)"
    },
    {
      "id": "sr_sc_43",
      "title": "Zweiterwerb der Hypothek (§§ 398, 1153, 1154 BGB)",
      "body": "I. Wirksame Abtretung der gesicherten Forderung (§§ 398, 1153, 1154 BGB – Akzessorietät!)\n  1. Grundsatz (§ 1153 Abs. 1, 2 BGB): Die Hypothek kann nicht ohne die Forderung und die Forderung nicht ohne die Hypothek übertragen werden; mit Abtretung der Forderung geht die Hypothek kraft Gesetzes über!\n  2. Bestehen der gesicherten Forderung (bei Nichtbestehen der Forderung → gutgläubiger forderungsentkleideter Erwerb nur über § 1138 Alt. 1 i.V.m. § 892 BGB für die Hypothek!)\n  3. Besondere Form der Abtretung (§ 1154 BGB):\n    a) Briefhypothek (§ 1154 Abs. 1 BGB): Schriftliche Abtretungserklärung (§ 126 BGB) + Übergabe des Hypothekenbriefs (§ 1117 BGB) – kein Grundbucheintrag erforderlich! (Ersetzt werden kann die Schriftform durch Eintragung im Grundbuch, § 1154 Abs. 2 BGB)\n    b) Buchhypothek (§ 1154 Abs. 3 i.V.m. § 873 BGB): Einigung über Abtretung + Eintragung der Abtretung im Grundbuch\n\nII. Berechtigung des Zedenten\n  1. Zedent ist Inhaber von Forderung und Hypothek (bei fehlender Berechtigung: gutgläubiger Zweiterwerb der Hypothek nach §§ 892, 1138, 1155 BGB!)\n  2. Sonderfall § 1155 BGB bei Briefhypothek: Eine zusammenhängende, auf einen eingetragenen Gläubiger zurückführende Reihe öffentlich beglaubigter Abtretungserklärungen steht der Grundbucheintragung gleich\n\nIII. Einreden des Eigentümers (§§ 1137, 1138, 1157 BGB)\n  1. Forderungsbezogene Einreden (§ 1137 BGB) und hypothekenbezogene Einreden (§ 1157 S. 1 BGB) bleiben grundsätzlich erhalten, können aber gutgläubig einredefrei wegerworben werden (§ 1138 Alt. 2, § 1157 S. 2 i.V.m. § 892 BGB)!",
      "source": "§§ 398, 1137, 1138, 1153–1155, 1157, 892 BGB; Grüneberg, BGB, §§ 1153, 1154; Vieweg/Lorz, Sachenrecht, § 15"
    },
    {
      "id": "sr_sc_51",
      "title": "Zweiterwerb der Vormerkung (§§ 398, 401 BGB analog)",
      "body": "I. Wirksame Abtretung des gesicherten Anspruchs (§ 398 BGB)\n  1. Bestehen des zu sichernden schuldrechtlichen Anspruchs (z. B. Übereignungsanspruch aus § 433 Abs. 1 S. 1 BGB – streng akzessorisch!)\n  2. Wirksamer Abtretungsvertrag zwischen Zedent und Zessionar (formfrei), Berechtigung des Zedenten, kein Abtretungsausschluss (§§ 399, 400 BGB)\n\nII. Automatischer Übergang der Vormerkung (§ 401 Abs. 1 BGB analog)\n  1. Als streng akzessorisches Sicherungsmittel geht die Vormerkung mit der Abtretung des gesicherten Anspruchs kraft Gesetzes auf den Zessionar über (keine Grundbucheintragung erforderlich!)\n\nIII. Sonderfall: Gutgläubiger Zweiterwerb der Vormerkung (§§ 892, 893 BGB analog)\n  1. Bestehen der gesicherten Forderung (unabdingbar! Bei fehlender Forderung nach einhelliger Meinung kein gutgläubiger Zweiterwerb der Vormerkung!)\n  2. Mangel liegt allein bei der Vormerkung selbst (z. B. Bewilligung des Nichtberechtigten ohne gutgläubigen Ersterwerb oder wirksame Aufhebung ohne Löschung)\n  3. Meinungsstreit: Nach h.M. trotz gesetzlichen Übergangs (§ 401 analog) möglich, da der Erwerb auf dem Verkehrsgeschäft der Forderungsabtretung beruht (a.A.: mangels Rechtsgeschäfts ausgeschlossen)\n  4. Voraussetzungen der §§ 892, 893 BGB analog: Verkehrsgeschäft, unrichtiges Grundbuch (Vormerkung eingetragen), keine positive Kenntnis des Zessionars, kein Widerspruch",
      "source": "§§ 398, 401 analog, 883, 892, 893 BGB analog; Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 2 (S. 18–19)"
    }
  ],
  "definitionen": [
    {
      "id": "sr_def_01",
      "title": "Abhandenkommen (§ 935 Abs. 1 BGB)",
      "body": "Der unfreiwillige Verlust des unmittelbaren Besitzes (maßgeblich ist der unmittelbare Besitzer – beim Besitzdiener nach h.M. der Besitzherr, beim Erbfall der Erbe kraft § 857 BGB; eine täuschungsbedingte Weggabe ist noch freiwillig!).",
      "source": "§ 935 Abs. 1 BGB; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 2 (S. 21–22)"
    },
    {
      "id": "sr_def_02",
      "title": "Absolutheit (vor § 854 BGB)",
      "body": "Sachenrechtliches Grundprinzip: Dingliche Rechte wirken im Gegensatz zu bloß relativen schuldrechtlichen Forderungen absolut – also gegenüber jedermann (umfassender Herausgabe-, Abwehr- und Deliktsschutz nach §§ 985, 1004, 823 Abs. 1 BGB).",
      "source": "vor § 854 BGB; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 1 (S. 4)"
    },
    {
      "id": "sr_def_03",
      "title": "Abstraktions- und Trennungsprinzip (§§ 433, 929 ff. BGB)",
      "body": "Trennungsprinzip: Schuldrechtliches Verpflichtungsgeschäft (z. B. Kaufvertrag § 433 BGB) und dingliches Verfügungsgeschäft (z. B. Übereignung § 929 BGB) sind rechtlich strikt zu trennen. Abstraktionsprinzip: Beide Geschäfte sind in ihrer rechtlichen Wirksamkeit voneinander unabhängig (Ausnahme: Fehleridentität, z. B. bei § 123 BGB).",
      "source": "§§ 433, 929 ff., 873 BGB; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 1 (S. 5)"
    },
    {
      "id": "sr_def_04",
      "title": "Anspruchsberechtigter Grundbuchberichtigung (§ 894 BGB)",
      "body": "Aktivlegitimiert für § 894 BGB ist derjenige, dessen wirklich bestehendes dingliches Recht am Grundstück im Grundbuch nicht oder nicht richtig eingetragen oder durch die Eintragung einer nicht bestehenden Belastung oder Beschränkung beeinträchtigt ist.",
      "source": "§ 894 BGB; Grüneberg, BGB, § 894; Vieweg/Lorz, Sachenrecht, § 13"
    },
    {
      "id": "sr_def_05",
      "title": "Anspruchsgegner (§ 894 BGB)",
      "body": "Passivlegitimiert (Buchberechtigter) für den Grundbuchberichtigungsanspruch ist derjenige, dessen formelle Buchposition im Grundbuch durch die Berichtigung beeinträchtigt wird (der zu Unrecht Eingetragene).",
      "source": "§ 894 BGB; Grüneberg, BGB, § 894; Vieweg/Lorz, Sachenrecht, § 13"
    },
    {
      "id": "sr_def_06",
      "title": "Anwartschaftsrecht",
      "body": "Eine gewohnheitsrechtlich anerkannte, als wesensgleiches Minus zum Vollrecht behandelte dingliche Rechtsposition, die entsteht, wenn von einem mehraktigen Erwerbstatbestand bereits so viele Merkmale erfüllt sind, dass der Veräußerer die Erwerbsposition des Erwerbers nicht mehr einseitig zerstören kann (Hauptfall: Kauf unter Eigentumsvorbehalt §§ 929, 158 Abs. 1 BGB).",
      "source": "§§ 929, 158 Abs. 1, 449 BGB; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 3 (S. 28–30)"
    },
    {
      "id": "sr_def_07",
      "title": "Auflassung (§ 925 Abs. 1 S. 1 BGB)",
      "body": "Die zur Übertragung des Eigentums an einem Grundstück nach § 873 BGB erforderliche dingliche Einigung zwischen Veräußerer und Erwerber, die bei gleichzeitiger Anwesenheit beider Teile vor einer zuständigen Stelle (insb. Notar) bedingungs- und befristungsfeindlich (§ 925 Abs. 2 BGB) erklärt werden muss.",
      "source": "§ 925 Abs. 1 S. 1, Abs. 2 BGB (Legaldefinition); Grüneberg, BGB, § 925"
    },
    {
      "id": "sr_def_08",
      "title": "Beeinträchtigung, ortsübliche (§ 906 Abs. 2 S. 1 BGB)",
      "body": "Eine wesentliche Einwirkung (Immission), die durch eine Benutzung des anderen Grundstücks herbeigeführt wird, welche nach den konkreten Verhältnissen in dem jeweiligen Gebiet/Vergleichsbezirk (z. B. Industrie- vs. Wohngebiet) üblich ist.",
      "source": "§ 906 Abs. 2 S. 1 BGB; Grüneberg, BGB, § 906; Vieweg/Lorz, Sachenrecht, § 9"
    },
    {
      "id": "sr_def_09",
      "title": "Beeinträchtigung, unwesentlich (§ 906 Abs. 1 BGB)",
      "body": "Eine Einwirkung, die nach dem Empfinden eines verständigen Durchschnittsmenschen (objektivierter Maßstab unter Berücksichtigung von Natur und Zweckbestimmung des Grundstücks sowie öffentlich-rechtlicher Grenzwerte, § 906 Abs. 1 S. 2, 3 BGB) die Benutzung des Grundstücks gar nicht oder nur unerheblich beeinträchtigt → Duldungspflicht!",
      "source": "§ 906 Abs. 1 BGB; Grüneberg, BGB, § 906; Vieweg/Lorz, Sachenrecht, § 9"
    },
    {
      "id": "sr_def_10",
      "title": "Beeinträchtigung, wesentlich (§ 906 BGB)",
      "body": "Eine Einwirkung, die nach dem Maßstab eines verständigen Durchschnittsmenschen die normale Nutzung des betroffenen Grundstücks spürbar und nicht nur unerheblich stört (Indiz: Überschreitung öffentlich-rechtlicher Grenz- oder Richtwerte nach § 906 Abs. 1 S. 2, 3 BGB).",
      "source": "§ 906 Abs. 1 BGB; Grüneberg, BGB, § 906; Vieweg/Lorz, Sachenrecht, § 9"
    },
    {
      "id": "sr_def_49",
      "title": "Beschränkte persönliche Dienstbarkeit (§ 1090 BGB) & Wohnrecht (§ 1093 BGB)",
      "body": "Subjektiv-persönliche dingliche Belastung eines Grundstücks zugunsten einer bestimmten natürlichen oder juristischen Person, das Grundstück in einzelnen Beziehungen zu nutzen oder bestimmte Handlungen zu untersagen (unübertragbar, § 1092 BGB; wichtiger Unterfall: dingliches Wohnungsrecht nach § 1093 BGB).",
      "source": "§§ 1090–1093 BGB; Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 5 (S. 51–52)"
    },
    {
      "id": "sr_def_11",
      "title": "Besitz, unmittelbarer (§ 854 Abs. 1 BGB)",
      "body": "Die vom Rechtsverkehr anerkannte tatsächliche Sachherrschaft über eine Sache, getragen von einem natürlichen (auch generellen) Besitzwillen (Geschäftsfähigkeit nicht erforderlich!).",
      "source": "§ 854 Abs. 1 BGB; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 1 (S. 9–10)"
    },
    {
      "id": "sr_def_12",
      "title": "Besitzdiener (§ 855 BGB)",
      "body": "Wer die tatsächliche Gewalt über eine Sache für einen anderen in dessen Haushalt oder Erwerbsgeschäft oder in einem ähnlichen sozialen Abhängigkeitsverhältnis ausübt, vermöge dessen er den auf die Sache bezogenen Weisungen des anderen Folge zu leisten hat (Besitzer ist allein der Besitzherr!).",
      "source": "§ 855 BGB (Legaldefinition); Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 1 (S. 10)"
    },
    {
      "id": "sr_def_13",
      "title": "Bösgläubiger Besitzer (§ 990 Abs. 1 BGB)",
      "body": "Ein unberechtigter Besitzer, der bei dem Erwerb des Besitzes positiv weiß oder infolge grober Fahrlässigkeit nicht weiß (analog § 932 Abs. 2 BGB – auch bei Grundstücken!), dass er zum Besitz nicht berechtigt ist (§ 990 Abs. 1 S. 1), oder der dies später positiv erfährt (§ 990 Abs. 1 S. 2 BGB).",
      "source": "§ 990 Abs. 1 BGB; Repetitorium Hofmann, Skript Sachenrecht 2 (5. Aufl. 2023), Lerneinheit 2 (S. 16)"
    },
    {
      "id": "sr_def_50",
      "title": "Brief- vs. Buchhypothek / Brief- vs. Buchgrundschuld (§§ 1116, 1117, 1192 BGB)",
      "body": "Gesetzlicher Regelfall ist das Briefrecht (§ 1116 Abs. 1 BGB), bei dem ein Hypotheken- bzw. Grundschuldbrief (Schuldurkunde, § 952 Abs. 2 BGB) erteilt wird und für Ersterwerb (§ 1117) sowie Übertragung (§ 1154 Abs. 1) übergeben werden muss. Beim Buchrecht (§ 1116 Abs. 2 BGB) wird die Brieferteilung durch Einigung und Grundbucheintragung ausgeschlossen (Übertragung dann nach §§ 1154 Abs. 3, 873 BGB).",
      "source": "§§ 1116, 1117, 1154, 1192 Abs. 1, 952 Abs. 2 BGB; Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 3 & 5 (S. 20–21, 39–41)"
    },
    {
      "id": "sr_def_14",
      "title": "Eigenbesitz und Fremdbesitz (§ 872 BGB)",
      "body": "Eigenbesitzer ist, wer eine Sache als ihm selbst gehörend besitzt (§ 872 BGB). Fremdbesitzer ist, wer eine Sache in Anerkennung eines übergeordneten Rechts für einen anderen besitzt (z. B. Mieter, Entleiher, Verwahrer).",
      "source": "§ 872 BGB; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 1 (S. 11–12)"
    },
    {
      "id": "sr_def_16",
      "title": "Eigentümer-Besitzer-Verhältnis (EBV – §§ 987 ff. BGB)",
      "body": "Das gesetzliche Schuldverhältnis zwischen dem Eigentümer und dem nicht zum Besitz berechtigten Besitzer (bestehende Vindikationslage nach §§ 985, 986 BGB), das die gegenseitigen Ansprüche auf Nutzungen, Schadensersatz und Verwendungsersatz grundsätzlich abschließend (Sperrwirkung, § 993 Abs. 1 Hs. 2 BGB) regelt.",
      "source": "§§ 985–1003 BGB; Repetitorium Hofmann, Skript Sachenrecht 2 (5. Aufl. 2023), Lerneinheit 1 (S. 3–4, 11)"
    },
    {
      "id": "sr_def_51",
      "title": "Eigentümergrundschuld (§§ 1163, 1177, 1196 BGB) & Eigentümerhypothek (§ 1177 Abs. 2 BGB)",
      "body": "Eigentümergrundschuld: Grundpfandrecht des Grundstückseigentümers am eigenen Grundstück – entsteht ursprünglich nach § 1196 BGB (Rangfreihaltung) oder kraft Gesetzes aus einer Hypothek bei fehlender/erloschener Forderung (§§ 1163 Abs. 1, 1177 Abs. 1 BGB). Eigentümerhypothek (§ 1177 Abs. 2 BGB): Entsteht, wenn dem Eigentümer zugleich die besicherte Forderung zusteht (z. B. nach Zahlung auf fremde Schuld, § 1143 BGB).",
      "source": "§§ 1163, 1177, 1196 BGB; Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 3 & 5 (S. 21–22, 24–26, 39)"
    },
    {
      "id": "sr_def_15",
      "title": "Eigentum (§ 903 BGB)",
      "body": "Das umfassendste dingliche Vollrecht an einer Sache, das dem Eigentümer erlaubt, mit der Sache nach Belieben zu verfahren und andere von jeder Einwirkung auszuschließen, soweit nicht das Gesetz oder Rechte Dritter entgegenstehen.",
      "source": "§ 903 S. 1 BGB (Legaldefinition); Grüneberg, BGB, § 903"
    },
    {
      "id": "sr_def_17",
      "title": "Eigentumsvorbehalt (§ 449 Abs. 1 BGB)",
      "body": "Vereinbarung beim Kauf beweglicher Sachen, dass die dingliche Übereignung (§ 929 S. 1 BGB) unter der aufschiebenden Bedingung (§ 158 Abs. 1 BGB) der vollständigen Zahlung des Kaufpreises erfolgt (der Käufer erwirbt bis dahin ein Anwartschaftsrecht).",
      "source": "§§ 449 Abs. 1, 929 S. 1, 158 Abs. 1 BGB; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 3 (S. 24)"
    },
    {
      "id": "sr_def_52",
      "title": "Enthaftung im Haftungsverband (§§ 1121, 1122 BGB)",
      "body": "Das Ausscheiden von Erzeugnissen, Bestandteilen oder Zubehör aus dem Haftungsverband einer Hypothek oder Grundschuld – entweder durch Veräußerung und tatsächliche Entfernung vom Grundstück vor Beschlagnahme (§ 1121 BGB) oder ohne Veräußerung durch Entfernung bzw. Aufhebung der Zubehöreigenschaft im Rahmen ordnungsgemäßer Wirtschaft (§ 1122 BGB).",
      "source": "§§ 1121, 1122 BGB; Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 4 (S. 34–36)"
    },
    {
      "id": "sr_def_18",
      "title": "Faktischer Duldungszwang – Erkennen der Fallgruppe „Unmöglichkeit der Störerabwehr“ (§ 906 Abs. 2 S. 2 BGB analog)",
      "body": "Fallgruppe des nachbarrechtlichen Ausgleichsanspruchs analog § 906 Abs. 2 S. 2 BGB: Ein Grundstückseigentümer erleidet durch eine rechtswidrige Einwirkung vom Nachbargrundstück (z. B. plötzlicher Wasserrohrbruch, Brand) einen unzumutbaren Schaden, den er rechtlich nicht hätte dulden müssen, gegen den er aber mangels rechtzeitiger Kenntnis oder faktischer Abwehrmöglichkeit keinen Abwehranspruch (§ 1004 Abs. 1 BGB) geltend machen konnte.",
      "source": "§ 906 Abs. 2 S. 2 BGB analog; BGHZ 142, 66; Grüneberg, BGB, § 906"
    },
    {
      "id": "sr_def_53",
      "title": "Formelles vs. materielles Konsensprinzip (§§ 19, 20 GBO)",
      "body": "Formelles Konsensprinzip (§ 19 GBO): Der Grundbuchbeamte prüft grundsätzlich nicht die materielle Rechtslage, sondern lässt die einseitige Eintragungsbewilligung des Betroffenen genügen. Materielles Konsensprinzip (§ 20 GBO): Ausnahme für Auflassung (§ 925 BGB) und Erbbaurecht, bei denen die materielle Einigung beider Teile nachgewiesen werden muss.",
      "source": "§§ 19, 20 GBO; Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 2 (S. 13)"
    },
    {
      "id": "sr_def_19",
      "title": "Fremdbesitzerexzess – Begriff und Bedeutung",
      "body": "Ein zwar unberechtigter, aber gutgläubiger Fremdbesitzer (z. B. Mieter aus einem nichtigen Mietvertrag) überschreitet die Grenzen seines vermeintlichen Besitzrechts und beschädigt die Sache schuldhaft. Um zu verhindern, dass er über die Sperrwirkung des EBV besser steht als bei einem wirksamen Vertrag, wird die Sperrwirkung des EBV nach h.M. durchbrochen (Haftung aus § 823 Abs. 1 BGB; a.A.: § 991 Abs. 2 BGB analog).",
      "source": "§§ 989, 990, 991 Abs. 2, 823 Abs. 1 BGB; Repetitorium Hofmann, Skript Sachenrecht 2 (5. Aufl. 2023), Lerneinheit 2 (S. 15–16)"
    },
    {
      "id": "sr_def_20",
      "title": "Früchte und Nutzungen (§§ 99, 100 BGB)",
      "body": "Früchte (§ 99 BGB) sind die organischen Erzeugnisse (z. B. Äpfel, Eier) und die sonstige bestimmungsgemäße Ausbeute einer Sache oder eines Rechts (z. B. Zinsen). Nutzungen (§ 100 BGB) sind die Früchte sowie die sonstigen Gebrauchsvorteile, die der Gebrauch der Sache oder des Rechts gewährt (die Muttersache muss erhalten bleiben!).",
      "source": "§§ 99, 100 BGB (Legaldefinitionen); Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 1 (S. 7–8)"
    },
    {
      "id": "sr_def_21",
      "title": "Geheißperson (§ 929 S. 1 BGB)",
      "body": "Wer weder Besitzmittler (§ 868 BGB) noch Besitzdiener (§ 855 BGB) ist, aber sich tatsächlich den auf die Sache bezogenen Liefer- oder Herausgabeweisungen des Veräußerers oder Erwerbers unterordnet (z. B. beim Streckengeschäft).",
      "source": "§ 929 S. 1 BGB; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 2 (S. 16–17)"
    },
    {
      "id": "sr_def_54",
      "title": "Grunddienstbarkeit (§ 1018 BGB)",
      "body": "Subjektiv-dingliche Belastung eines Grundstücks (dienendes Grundstück) zugunsten des jeweiligen Eigentümers eines anderen Grundstücks (herrschendes Grundstück), dieses in einzelnen Beziehungen zu nutzen (z. B. Wegerecht), bestimmte Handlungen zu untersagen (z. B. Bauverbot) oder Rechtsausübungen auszuschließen (gilt als Bestandteil des herrschenden Grundstücks, § 96 BGB).",
      "source": "§§ 1018, 96 BGB; Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 5 (S. 51–52)"
    },
    {
      "id": "sr_def_22",
      "title": "Grundsatz der Publizität (vor § 854 BGB)",
      "body": "Offenkundigkeitsprinzip des Sachenrechts: Die Zuordnung und Änderung dinglicher Rechte muss nach außen durch einen Publizitätsträger erkennbar sein – bei beweglichen Sachen durch den Besitz (§§ 854, 929, 1006 BGB), bei Grundstücken durch das Grundbuch (§§ 873, 891, 892 BGB).",
      "source": "vor § 854 BGB; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 1 (S. 4)"
    },
    {
      "id": "sr_def_23",
      "title": "Grundsatz der Spezialität (§ 854 BGB)",
      "body": "Bestimmtheitsgrundsatz: Dingliche Rechte können nur an einzelnen, konkret bestimmten Sachen bestehen, und im Zeitpunkt der Verfügung muss für einen objektiven Dritten allein anhand der Parteivereinbarung (ohne Heranziehung externer Unterlagen/Bücher) eindeutig erkennbar sein, welche konkreten Sachen erfasst sind.",
      "source": "vor § 854 BGB; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 1, 2 & 4 (S. 4–5, 15, 35–36)"
    },
    {
      "id": "sr_def_55",
      "title": "Grundschuld (§ 1191 BGB) & Sicherungsgrundschuld (§ 1192 Abs. 1a BGB)",
      "body": "Grundschuld (§ 1191 Abs. 1 BGB): Selbstständiges, nicht-akzessorisches Grundpfandrecht zur Zahlung einer bestimmten Geldsumme aus dem Grundstück. Sicherungsgrundschuld (§ 1192 Abs. 1a S. 1 BGB): Grundschuld, die dem Gläubiger aufgrund eines schuldrechtlichen Sicherungsvertrags (§§ 311, 241 BGB) zur Sicherung einer Forderung verschafft worden ist.",
      "source": "§§ 1191, 1192 Abs. 1a BGB (Legaldefinitionen); Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 5 (S. 37–39)"
    },
    {
      "id": "sr_def_56",
      "title": "Haftungsverband der Hypothek / Grundschuld (§§ 1120 ff. BGB)",
      "body": "Die gesetzliche Erstreckung eines Grundpfandrechts über das Grundstück selbst hinaus auf getrennte Erzeugnisse, Bestandteile, im Eigentum des Grundstückseigentümers stehendes Zubehör (§ 1120 BGB; analog auch dessen Anwartschaftsrecht) sowie Miet- und Pachtforderungen (§§ 1123 ff. BGB), die bei der Zwangsversteigerung mit versteigert werden (§§ 90 Abs. 2, 55 Abs. 1, 20 Abs. 2 ZVG).",
      "source": "§§ 1120–1123 BGB, §§ 20, 55, 90 ZVG; Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 4 (S. 30–33)"
    },
    {
      "id": "sr_def_24",
      "title": "Handlungsstörer (§ 1004 BGB)",
      "body": "Wer die Eigentums- oder Rechtsbeeinträchtigung unmittelbar durch eigenes Verhalten (positives Tun oder pflichtwidriges Unterlassen) adäquat verursacht hat.",
      "source": "§ 1004 Abs. 1 BGB; Grüneberg, BGB, § 1004; Vieweg/Lorz, Sachenrecht, § 9"
    },
    {
      "id": "sr_def_25",
      "title": "Handlungsstörer, mittelbarer (§ 1004 BGB)",
      "body": "Wer eine Rechtsbeeinträchtigung zwar nicht unmittelbar selbst ausführt, aber durch sein Verhalten in adäquat kausaler Weise die unmittelbare Störung durch einen Dritten veranlasst, ermöglicht oder fördert und rechtlich sowie tatsächlich in der Lage ist, diese zu verhindern (z. B. Vermieter bei absehbarer Störung durch Mieter).",
      "source": "§ 1004 Abs. 1 BGB; BGHZ 144, 200; Grüneberg, BGB, § 1004"
    },
    {
      "id": "sr_def_26",
      "title": "Hauptsache (§ 947 Abs. 2 BGB) & Neue Sache (§ 950 BGB)",
      "body": "Hauptsache (§ 947 Abs. 2 BGB) ist diejenige verbundene Sache, bei der die übrigen Bestandteile fehlen könnten, ohne dass das Wesen der Sache beeinträchtigt würde (z. B. Pkw gegenüber Schrauben). Neue Sache (§ 950 BGB) entsteht nach der Verkehrsauffassung bei neuer wirtschaftlicher Zweckbestimmung (wichtiges Indiz: neuer Name, z. B. Stoff → Jacke).",
      "source": "§§ 947 Abs. 2, 950 BGB; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 1 & 5 (S. 8, 42)"
    },
    {
      "id": "sr_def_57",
      "title": "Hypothek (§ 1113 BGB)",
      "body": "Streng akzessorisches Grundpfandrecht: Belastung eines Grundstücks in der Weise, dass an den Gläubiger eine bestimmte Geldsumme zur Befriedigung wegen einer ihm zustehenden Geldforderung aus dem Grundstück zu zahlen ist (Durchsetzung durch Duldung der Zwangsvollstreckung, § 1147 BGB).",
      "source": "§§ 1113, 1147 BGB (Legaldefinition); Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 3 (S. 20–21, 28)"
    },
    {
      "id": "sr_def_27",
      "title": "Immission (§ 906 BGB)",
      "body": "Die Zuführung von unwägbaren Stoffen (Gase, Dämpfe, Gerüche, Rauch, Ruß, Wärme, Geräusch, Erschütterungen und ähnliche von einem anderen Grundstück ausgehende Einwirkungen – keine Grobimmissionen wie Steine/Bälle und keine bloß negativen Einwirkungen wie Lichtentzug!).",
      "source": "§ 906 Abs. 1 S. 1 BGB; Grüneberg, BGB, § 906; Vieweg/Lorz, Sachenrecht, § 9"
    },
    {
      "id": "sr_def_58",
      "title": "Imponderabilien vs. Ponderabilien (§ 906 BGB)",
      "body": "Imponderabilien (unwägbare Stoffe i.S.v. § 906 BGB): Gase, Dämpfe, Gerüche, Rauch, Ruß, Wärme, Geräusche, Erschütterungen und ähnliche Einwirkungen (inkl. Laub, Kleinstkörper, Kleintiere). Ponderabilien (grobkörperliche Immissionen wie Steinschlag, umfallende Bäume, größere Tiere): Fallen nicht unter § 906 BGB, sondern sind grundsätzlich voll über § 1004 Abs. 1 BGB abwehrbar.",
      "source": "§§ 906, 1004 BGB; Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 5 (S. 47–48)"
    },
    {
      "id": "sr_def_28",
      "title": "Mittelbarer Besitz (§ 868 BGB)",
      "body": "Geistige Sachherrschaft über eine Sache aufgrund eines konkreten Besitzmittlungsverhältnisses (z. B. Miete, Leihe, Verwahrung, Sicherungsvertrag), eines (zumindest künftigen/bedingten) Herausgabeanspruchs gegen den unmittelbaren Besitzer und dessen nach außen erkennbaren Fremdbesitzer-/Besitzmittlungswillens.",
      "source": "§ 868 BGB; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 1 (S. 10–11)"
    },
    {
      "id": "sr_def_59",
      "title": "Nachbarschaftliches Gemeinschaftsverhältnis (§ 242 BGB)",
      "body": "Aus Treu und Glauben (§ 242 BGB) abgeleitete Generalklausel des Nachbarrechts, die außerhalb des abschließenden Anwendungsbereichs von § 906 BGB aus zwingenden Gründen ausnahmsweise Duldungspflichten (z. B. bei geringfügigen Ponderabilien) oder Ausgleichsansprüche zwischen Grundstücksnachbarn begründen kann.",
      "source": "§ 242 BGB; Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 5 (S. 48)"
    },
    {
      "id": "sr_def_29",
      "title": "Nicht-mehr-berechtigter Besitzer bei Besitzverlust / Wegfall des Besitzrechts (§§ 987 ff. BGB)",
      "body": "Ein Besitzer, der im Zeitpunkt der Vornahme von Verwendungen noch zum Besitz berechtigt war, dessen Besitzrecht aber später weggefallen ist (z. B. Werkstatt repariert Vorbehalts-Pkw, bevor Verkäufer vom Kaufvertrag zurücktritt). Nach h.M. sind §§ 994 ff. BGB dennoch anwendbar, wenn im Zeitpunkt des Herausgabeverlangens eine Vindikationslage besteht.",
      "source": "§§ 994 ff. BGB; Repetitorium Hofmann, Skript Sachenrecht 2 (5. Aufl. 2023), Lerneinheit 2 (S. 19–20)"
    },
    {
      "id": "sr_def_30",
      "title": "Nicht-so-berechtigter Besitzer bei Berechtigungsüberschreitung (§§ 987 ff. BGB)",
      "body": "Ein an sich zum Besitz berechtigter Besitzer (z. B. Mieter mit wirksamem Mietvertrag), der die inhaltlichen Grenzen seines Besitzrechts überschreitet (z. B. unbefugte Untervermietung oder Beschädigung). Nach h.M. liegt kein EBV vor (Ausnahme: Aufschwung zum Eigenbesitzer – „Aufschwungexzess“), sodass Vertrag und Delikt direkt anwendbar bleiben.",
      "source": "§§ 986, 987 ff. BGB; Repetitorium Hofmann, Skript Sachenrecht 2 (5. Aufl. 2023), Lerneinheit 1 (S. 10)"
    },
    {
      "id": "sr_def_60",
      "title": "Nießbrauch (§ 1030 BGB)",
      "body": "Umfassendes, höchstpersönliches und unübertragbares (§ 1059 BGB – Ausübungsüberlassung aber möglich) dingliches Besitz- und Nutzungsrecht an einer Sache oder einem Recht (§ 1068 BGB), das dem Nießbraucher die Ziehung aller Nutzungen unter Erhaltung der wirtschaftlichen Bestimmung gewährt und grundsätzlich mit seinem Tod erlischt (§ 1061 BGB).",
      "source": "§§ 1030, 1036, 1059, 1061, 1065, 1068 BGB; Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 5 (S. 50–51)"
    },
    {
      "id": "sr_def_31",
      "title": "Nützliche Verwendung (§ 996 BGB)",
      "body": "Jede nicht notwendige, gegenstandsbezogene Vermögensaufwendung auf eine Sache, die deren objektiven Wert steigert oder ihre Gebrauchstauglichkeit erhöht (ohne die Zweckbestimmung der Sache grundlegend zu verändern; ersatzfähig nur für den redlichen Besitzer bei noch bestehender Wertsteigerung).",
      "source": "§ 996 BGB; Repetitorium Hofmann, Skript Sachenrecht 2 (5. Aufl. 2023), Anhang (S. 22–23)"
    },
    {
      "id": "sr_def_61",
      "title": "Öffentlicher Glaube des Grundbuchs (§ 892 BGB) & Widerspruch (§ 899 BGB)",
      "body": "Öffentlicher Glaube (§ 892 BGB): Rechtsscheinswirkung des Grundbuchs zugunsten des rechtsgeschäftlichen Verkehrsgeschäfts, wonach der Inhalt des Grundbuchs als richtig gilt, es sei denn, der Erwerber hat positive Kenntnis von der Unrichtigkeit (grobe Fahrlässigkeit schadet nicht!) oder es ist ein Widerspruch (§ 899 BGB; ebenso Versteigerungs-/Insolvenzvermerk) eingetragen.",
      "source": "§§ 892, 899 BGB; Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 1 (S. 6–8)"
    },
    {
      "id": "sr_def_62",
      "title": "Reallast (§ 1105 BGB)",
      "body": "Dingliche Belastung eines Grundstücks in der Weise, dass an den Berechtigten wiederkehrende Leistungen (Geld, Naturalien oder Dienstleistungen) aus dem Grundstück zu entrichten sind; Besonderheit ist die zusätzliche persönliche Haftung des jeweiligen Grundstückseigentümers nach § 1108 BGB (rechtlicher Nachteil bei Minderjährigen!).",
      "source": "§§ 1105, 1108 BGB; Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 5 (S. 49–50)"
    },
    {
      "id": "sr_def_63",
      "title": "Relative Unwirksamkeit (§ 883 Abs. 2 BGB)",
      "body": "Wirkungsweise der Vormerkung: Eine nach Eintragung der Vormerkung getroffene Verfügung über das Grundstück ist nicht absolut nichtig (keine Grundbuchsperre – der Dritterwerber wird zunächst Eigentümer!), sondern nur im Verhältnis zum Vormerkungsberechtigten unwirksam, soweit sie dessen Anspruch vereitelt oder beeinträchtigt (Durchsetzung über § 888 Abs. 1 BGB).",
      "source": "§§ 883 Abs. 2, 888 Abs. 1 BGB; Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 2 (S. 14–15)"
    },
    {
      "id": "sr_def_32",
      "title": "Sache, wesentlicher Bestandteil, Scheinbestandteil & Zubehör (§§ 90, 93–95, 97 BGB)",
      "body": "Sache (§ 90): Körperlicher Gegenstand. Wesentlicher Bestandteil (§§ 93, 94): Kann nicht getrennt werden, ohne dass ein Teil zerstört oder in seinem Wesen verändert wird (bei Grundstücken fest verbundene Sachen/Gebäude) – nicht sonderrechtsfähig! Scheinbestandteil (§ 95): Nur zu vorübergehendem Zweck verbunden (bleibt sonderrechtsfähig). Zubehör (§ 97): Bewegliche Sache, die dem wirtschaftlichen Zweck der Hauptsache dient und in entsprechendem räumlichem Verhältnis steht.",
      "source": "§§ 90, 93–95, 97 BGB; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 1 (S. 6–7)"
    },
    {
      "id": "sr_def_33",
      "title": "Sachherrschaft, tatsächliche (§ 854 Abs. 1 BGB)",
      "body": "Eine nach der Verkehrsanschauung bestehende, auf gewisse Dauer angelegte räumlich-physische Einwirkungsmöglichkeit auf eine Sache, die eine faktische Beherrschung ermöglicht und Dritte typischerweise ausschließt.",
      "source": "§ 854 Abs. 1 BGB; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 1 (S. 9–10); Grüneberg, BGB, § 854"
    },
    {
      "id": "sr_def_34",
      "title": "Sicherungsübereignung (§§ 929 S. 1, 930 BGB)",
      "body": "Treuhänderische Übertragung des Volleigentums an einer beweglichen Sache durch den Sicherungsgeber an den Sicherungsnehmer zur Besicherung einer Forderung unter Vereinbarung eines Besitzkonstituts (§ 930 BGB), sodass der Sicherungsgeber die Sache weiterhin unmittelbar besitzen und nutzen kann.",
      "source": "§§ 929 S. 1, 930 BGB; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 4 (S. 34–35)"
    },
    {
      "id": "sr_def_64",
      "title": "Sicherungsvertrag (§§ 311, 241 BGB)",
      "body": "Schuldrechtlicher Vertrag zwischen Sicherungsgeber (Grundstückseigentümer) und Sicherungsnehmer (Gläubiger), der die nicht-akzessorische Sicherungsgrundschuld mit der gesicherten Forderung verknüpft (regelt Bestellungs-, Verwertungs- und Rückübertragungspflichten und bildet gemeinsam mit der Forderung den Rechtsgrund der Grundschuld).",
      "source": "§§ 311, 241, 1192 Abs. 1a BGB; Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 5 (S. 38–39)"
    },
    {
      "id": "sr_def_35",
      "title": "Typenzwang (§ 854 BGB)",
      "body": "Numerus clausus der Sachenrechte: Die Parteien sind im Sachenrecht auf die im Gesetz abschließend geregelten dinglichen Rechtstypen (Typenzwang) und deren zwingend festgelegten Inhalt (Typenfixierung) beschränkt und können keine neuen dinglichen Rechte erfinden (einzige gewohnheitsrechtliche Ausnahme: Anwartschaftsrecht).",
      "source": "vor § 854 BGB; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 1 (S. 5)"
    },
    {
      "id": "sr_def_36",
      "title": "Überbau (§ 912 BGB)",
      "body": "Ein einheitliches Gebäude, das vom Stammgrundstück aus über die Grundstücksgrenze hinweg teilweise auf das Nachbargrundstück errichtet wird (bei fehlendem Vorsatz/grober Fahrlässigkeit und fehlendem sofortigen Widerspruch als entschuldigter Überbau zu dulden; analog § 95 Abs. 1 S. 2 BGB Scheinbestandteil).",
      "source": "§ 912 Abs. 1 BGB; Repetitorium Hofmann, Skript Sachenrecht 1 (S. 7); Grüneberg, BGB, § 912"
    },
    {
      "id": "sr_def_37",
      "title": "Übermaßfrüchte (§ 993 Abs. 1 BGB)",
      "body": "Früchte einer Sache, die nach den Regeln einer ordnungsgemäßen Wirtschaft nicht als Ertrag der Sache anzusehen sind, weil ihre Ziehung die Substanz der Muttersache angreift (z. B. Raubbau an einem Acker durch extreme Überdüngung); sie sind selbst vom redlichen, entgeltlichen Besitzer nach Bereicherungsrecht herauszugeben.",
      "source": "§ 993 Abs. 1 Hs. 1 BGB; Repetitorium Hofmann, Skript Sachenrecht 2 (5. Aufl. 2023), Lerneinheit 2 (S. 14)"
    },
    {
      "id": "sr_def_38",
      "title": "Unrichtigkeit des Grundbuchs (§ 894 BGB)",
      "body": "Jedes Auseinanderfallen zwischen der formellen Grundbuchlage (Buchrechtslage) und der wahren materiellen dinglichen Rechtslage in Bezug auf ein eintragungsfähiges Recht am Grundstück.",
      "source": "§ 894 BGB; Grüneberg, BGB, § 894; Vieweg/Lorz, Sachenrecht, § 13"
    },
    {
      "id": "sr_def_39",
      "title": "Verbotene Eigenmacht (§ 858 Abs. 1 BGB)",
      "body": "Jede widerrechtliche Entziehung oder Störung des unmittelbaren Besitzes ohne den Willen des Besitzers, sofern das Gesetz die Entziehung oder Störung nicht ausnahmsweise gestattet (Verschulden ist nicht erforderlich!).",
      "source": "§ 858 Abs. 1 BGB (Legaldefinition); Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 1 (S. 12)"
    },
    {
      "id": "sr_def_40",
      "title": "Verfügung",
      "body": "Jedes dingliche Rechtsgeschäft, das unmittelbar auf ein bestehendes Recht einwirkt, indem es dieses überträgt, belastet, inhaltlich ändert oder aufhebt (z. B. §§ 929, 873, 398, 397 BGB).",
      "source": "vor § 854, § 185 BGB; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 1 (S. 9)"
    },
    {
      "id": "sr_def_41",
      "title": "Verfügungsmacht (§ 185 BGB)",
      "body": "Die rechtliche Befugnis (Berechtigung), wirksam über ein bestimmtes Recht zu verfügen – sie steht grundsätzlich dem Rechtsinhaber (ohne Verfügungsbeschränkung) oder einem Nichteigentümer kraft Einwilligung (§ 185 Abs. 1) bzw. nachträglicher Genehmigung (§ 185 Abs. 2 BGB) des Berechtigten zu.",
      "source": "§ 185 BGB; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 2 (S. 18); Grüneberg, BGB, § 185"
    },
    {
      "id": "sr_def_42",
      "title": "Verkehrsgeschäft (§§ 932 ff., 892 BGB)",
      "body": "Ungeschriebene Voraussetzung jedes gutgläubigen Erwerbs: Ein rechtsgeschäftlicher Erwerb (kein gesetzlicher Erwerb oder Hoheitsakt), bei dem Veräußerer und Erwerber nicht nur rechtlich, sondern auch wirtschaftlich personenverschieden sind (Ausschluss von „Mauschelgeschäften“).",
      "source": "§§ 932, 892 BGB; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 2 (S. 23)"
    },
    {
      "id": "sr_def_43",
      "title": "Verlängerter Eigentumsvorbehalt (§§ 929 S. 1, 158 Abs. 1, 185 Abs. 1, 398 BGB)",
      "body": "Eigentumsvorbehalt verbunden mit drei Abreden: (1) Ermächtigung des Käufers zur Weiterveräußerung im ordnungsgemäßen Geschäftsgang (§ 185 Abs. 1 BGB), (2) Vorausabtretung der künftigen Kundenforderungen an den Vorbehaltsverkäufer (§ 398 BGB) und (3) Einziehungsermächtigung des Käufers (§ 185 Abs. 1 BGB).",
      "source": "§§ 929 S. 1, 158 Abs. 1, 185 Abs. 1, 398 BGB; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 3 (S. 24–26)"
    },
    {
      "id": "sr_def_44",
      "title": "Verwendung (§§ 994 ff. BGB)",
      "body": "Nach dem engen Verwendungsbegriff des BGH: Gegenstandsbezogene Vermögensaufwendungen, die der Sache zugutekommen, indem sie diese erhalten, wiederherstellen oder verbessern, ohne die Zweckbestimmung der Sache grundlegend zu verändern (daher nach BGH keine Neubebauung eines Grundstücks!).",
      "source": "§§ 994 ff. BGB; Repetitorium Hofmann, Skript Sachenrecht 2 (5. Aufl. 2023), Lerneinheit 2 (S. 20)"
    },
    {
      "id": "sr_def_45",
      "title": "Verwendung, notwendige (§ 994 BGB)",
      "body": "Eine gegenstandsbezogene Vermögensaufwendung, die nach objektivem Maßstab zur Erhaltung der Sache in ihrem Bestand oder zur ordnungsgemäßen Bewirtschaftung erforderlich ist und nicht bloß den Sonderzwecken des Besitzers dient (z. B. Fütterung eines Tieres, zwingende Reparatur).",
      "source": "§ 994 BGB; Repetitorium Hofmann, Skript Sachenrecht 2 (5. Aufl. 2023), Lerneinheit 2 & Anhang (S. 20, 22)"
    },
    {
      "id": "sr_def_46",
      "title": "Vindikationsanspruch (§ 985 BGB)",
      "body": "Der dingliche Herausgabeanspruch des Eigentümers gegen den nicht zum Besitz berechtigten Besitzer auf Verschaffung des Besitzes an der Sache (beweglich oder unbeweglich).",
      "source": "§ 985 BGB; Repetitorium Hofmann, Skript Sachenrecht 2 (5. Aufl. 2023), Lerneinheit 1 (S. 3, 5)"
    },
    {
      "id": "sr_def_47",
      "title": "Vindikationslage (§§ 985, 986 BGB)",
      "body": "Das Bestehen eines Eigentümer-Besitzer-Verhältnisses: Anspruchsteller ist Eigentümer, Anspruchsgegner ist Besitzer und hat dem Eigentümer gegenüber kein Recht zum Besitz (§ 986 BGB). Sie muss bei §§ 987 ff. BGB im Zeitpunkt des jeweiligen Ereignisses vorliegen.",
      "source": "§§ 985, 986 BGB; Repetitorium Hofmann, Skript Sachenrecht 2 (5. Aufl. 2023), Lerneinheit 1 (S. 3, 11–12)"
    },
    {
      "id": "sr_def_65",
      "title": "Vormerkung (§ 883 BGB)",
      "body": "Streng akzessorisches, im Grundbuch einzutragendes Sicherungsmittel eigener Art zur Sicherung eines schuldrechtlichen Anspruchs auf dingliche Rechtsänderung an einem Grundstück gegen Zwischenverfügungen (§ 883 Abs. 2), Insolvenz (§ 106 InsO) und sonstige Erwerbshindernisse sowie zur Rangwahrung (§ 883 Abs. 3 BGB).",
      "source": "§§ 883, 885, 888 BGB; Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 2 (S. 13–17)"
    },
    {
      "id": "sr_def_48",
      "title": "Zustandsstörer (§ 1004 BGB)",
      "body": "Wer zwar nicht durch eigenes Handeln stört, aber als Eigentümer oder Besitzer die tatsächliche Sachherrschaft über die störende Sache ausübt, sofern die Beeinträchtigung zumindest mittelbar auf seinem Willen beruht (z. B. herüberwachsende Baumwurzeln/Äste).",
      "source": "§ 1004 Abs. 1 BGB; Grüneberg, BGB, § 1004; Vieweg/Lorz, Sachenrecht, § 9"
    }
  ],
  "streits": [
    {
      "id": "sr_st_01",
      "title": "Scheingeheißperson beim gutgläubigen Erwerb (§§ 929 S. 1, 932 BGB)",
      "body": "Problem: Genügt für die Übergabe i.S.v. §§ 929 S. 1, 932 BGB, dass der Eigentümer/Lieferant die Sache dem Erwerber übergibt, ohne sich dem Veräußerer tatsächlich als Geheißperson unterordnen zu wollen (er liefert z. B. nur zur Probe), während es aus Sicht des gutgläubigen Erwerbers wie eine Lieferung auf Geheiß des Veräußerers aussieht?\n\n1. Rechtsprechung (BGH – Bejahung):\nDer gute Glaube des Erwerbers ist schutzwürdig, da der Veräußerer aus seiner Sicht über die Besitzverschaffungsmacht verfügt; es liegt eine wirksame Übergabe über eine „Scheingeheißperson“ vor.\n\n2. Herrschende Literatur (Ablehnung):\nKein gutgläubiger Erwerb! Der Veräußerer hat keinen eigenen Besitzrechtsschein inne, sondern erzeugt den Anschein bloß durch geschickte Täuschung („Gerede“), was für § 932 BGB nicht genügt.",
      "source": "§§ 929 S. 1, 932 BGB; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 2 (S. 16)"
    },
    {
      "id": "sr_st_02",
      "title": "„Doppelspiel des Besitzmittlers“ & mittelbarer Nebenbesitz (§ 934 Alt. 1 BGB)",
      "body": "Problem: Vorbehaltskäufer K übereignet eine Maschine nach §§ 929, 930 BGB an X (scheitert an § 933 BGB mangels Übergabe); X veräußert weiter nach §§ 929, 931 BGB an den gutgläubigen Y. Erwirbt Y nach § 934 Alt. 1 BGB Eigentum, obwohl K zugleich noch dem Vorbehaltsverkäufer V den Besitz mittelt?\n\n1. Lehre vom mittelbaren Nebenbesitz (Mindermeinung in der Lit.):\nKein gutgläubiger Erwerb nach § 934 Alt. 1 BGB! Da K ein „Doppelspiel“ treibt und sowohl V als auch X den Besitz mittelt, verliert V seinen mittelbaren Besitz nicht; ein bloßer „mittelbarer Nebenbesitz“ des X reiche als Rechtsschein nicht aus.\n\n2. Herrschende Meinung & BGH:\nWirksamer gutgläubiger Erwerb des Y nach §§ 929, 931, 934 Alt. 1 BGB! Das Gesetz kennt keinen „mittelbaren Nebenbesitz“; K bricht sein Besitzmittlungsverhältnis zu V bereits durch die Zueignung zugunsten des X ab, sodass allein X mittelbarer Besitzer ist (klares Wortlaut- und Rechtssicherheitsargument).",
      "source": "§§ 929, 931, 934 Alt. 1, 868 BGB; BGHZ 50, 45; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 2 (S. 20–21)"
    },
    {
      "id": "sr_st_03",
      "title": "Abhandenkommen bei Weggabe durch Besitzdiener (§§ 935, 855 BGB) & Erbenbesitz (§ 857 BGB)",
      "body": "Problem: Kommt eine Sache dem Eigentümer i.S.v. § 935 Abs. 1 BGB abhanden, wenn sein Besitzdiener (z. B. Hausangestellte, Verkäufer) sie eigenmächtig veräußert oder wenn ein Scheinerbe Nachlasssachen veräußert?\n\n1. Besitzdiener (§ 855 BGB):\na) Herrschende Meinung: Ja, Abhandenkommen! Allein der Besitzherr ist unmittelbarer Besitzer (§ 855 BGB), sodass er durch die eigenmächtige Weggabe des Besitzdieners unfreiwillig seinen unmittelbaren Besitz verliert.\nb) Mindermeinung: Differenziert nach Rechtsschein / Auftreten im Geschäftsverkehr (kein Abhandenkommen, wenn der Besitzdiener nach außen wie ein Besitzmittler auftritt).\n\n2. Erbfall (§ 857 BGB):\nMit dem Tod geht der unmittelbare Besitz kraft Gesetzes auf den wahren Erben über (§ 857 BGB) → veräußert ein Scheinerbe Nachlasssachen, sind sie dem Erben abhandengekommen (§ 935 Abs. 1 BGB), außer der Scheinerbe ist durch einen Erbschein legitimiert (§ 2366 BGB).",
      "source": "§§ 935 Abs. 1, 855, 857, 2366 BGB; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 2 (S. 22)"
    },
    {
      "id": "sr_st_04",
      "title": "Kollision verlängerter Eigentumsvorbehalt mit Globalzession & Factoring (§ 138 Abs. 1 BGB)",
      "body": "Problem: Ein Händler tritt sämtliche künftigen Kundenforderungen im Voraus an seine Bank (Globalzession) ab und bezieht später Waren unter verlängertem Eigentumsvorbehalt (ebenfalls mit Vorausabtretung). Wer erwirbt die Kundenforderungen?\n\n1. Grundsatz (Prioritätsprinzip):\nDie zeitlich frühere Globalzession ginge der späteren Vorausabtretung an den Lieferanten vor.\n\n2. Lösung der h.M. & BGH (Vertragsbruchstheorie, § 138 Abs. 1 BGB):\nDie Globalzession an die Bank ist wegen Verleitung zum Vertragsbruch sittenwidrig und nichtig (§ 138 Abs. 1 BGB), soweit sie nicht von vornherein durch eine dingliche Teilverzichtsklausel diejenigen Forderungen ausnimmt, die üblicherweise unter verlängertem Eigentumsvorbehalt an Warenlieferanten abgetreten werden (eine bloß schuldrechtliche Freigabepflicht genügt nicht!).\n\n3. Factoring:\nBei unechtem Factoring (Kreditfunktion) gilt dasselbe wie bei der Globalzession; bei echtem Factoring (endgültiger Forderungskauf) liegt nach h.M. keine Kollision vor, da der Händler endgültige Liquidität als gleichwertigen Gegenwert erhält.",
      "source": "§§ 398, 138 Abs. 1, 449, 816 Abs. 2 BGB; BGHZ 30, 149; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 3 (S. 26–27)"
    },
    {
      "id": "sr_st_05",
      "title": "Anwartschaftsrecht: Direkterwerb vs. Durchgangserwerb bei Bedingungseintritt",
      "body": "Problem: Erstarkt ein weiterübertragenes Anwartschaftsrecht bei Zahlung der letzten Rate direkt beim Zweiterwerber zum Vollrecht (Direkterwerb) oder geht das Eigentum für eine juristische Sekunde durch das Vermögen des Erstkäufers (Durchgangserwerb – mit der Folge, dass Gläubigerpfandrechte beim Erstkäufer das Vollrecht erfassen)?\n\n1. Herrschende Meinung & BGH (Direkterwerb):\nDirekterwerb beim Zweiterwerber! Das Eigentum erstarkt unmittelbar beim aktuellen Inhaber des Anwartschaftsrechts, sodass zwischenzeitliche Pfändungen gegen den Erstkäufer ins Leere gehen.\n\n2. Wichtige Ausnahmen:\nEin bereits am Anwartschaftsrecht entstandener Grundpfand-Haftungsverband (§ 1120 BGB analog) sowie ein Vermieterpfandrecht (§ 562 BGB) setzen sich trotz Direkterwerbs am erstarkten Vollrecht fort (sofern keine wirksame Enthaftung nach §§ 1121 f. BGB erfolgt ist).",
      "source": "§§ 929, 158 Abs. 1, 1120, 562 BGB; BGHZ 20, 88; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 3 (S. 30–31)"
    },
    {
      "id": "sr_st_06",
      "title": "Gutgläubiger Zweiterwerb eines Anwartschaftsrechts (§§ 929, 932 ff. BGB analog)",
      "body": "Problem: Kann jemand, dem der Veräußerer ausdrücklich nur ein „Anwartschaftsrecht“ überträgt, dieses gutgläubig analog §§ 932 ff. BGB erwerben?\n\n1. Existentes Anwartschaftsrecht (Veräußerer ist nur nicht Inhaber, z. B. Werkstatt veräußert das AWR des Vorbehaltskäufers):\na) Herrschende Meinung & BGH: Gutgläubiger Zweiterwerb analog §§ 932 ff. BGB möglich, da das AWR als wesensgleiches Minus real existiert.\nb) Mindermeinung: Kein gutgläubiger Zweiterwerb, da der Besitz nur den Rechtsschein für Eigentum (§ 1006 BGB), nicht aber für ein Anwartschaftsrecht begründe.\n\n2. Nicht existentes Anwartschaftsrecht (z. B. Entleiher gibt sich wahrheitswidrig als Vorbehaltskäufer aus):\nEinigkeit im Ergebnis (h.M.): Kein gutgläubiger Erwerb! Ein nicht bestehendes Anwartschaftsrecht kann nicht „aus dem Nichts“ gutgläubig erschaffen werden.",
      "source": "§§ 929, 932 ff. BGB analog; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 3 (S. 31–32)"
    },
    {
      "id": "sr_st_07",
      "title": "Anwartschaftsrecht als Recht zum Besitz i.S.v. § 986 Abs. 1 BGB?",
      "body": "Problem: Gewährt ein (z. B. gutgläubig vom Nichtberechtigten erworbenes) Anwartschaftsrecht dem Vorbehaltskäufer gegenüber dem Herausgabeverlangen des wahren Eigentümers (§ 985 BGB) ein dingliches Recht zum Besitz nach § 986 Abs. 1 BGB?\n\n1. Herrschende Literatur (Bejahung):\nAls wesensgleiches Minus zum Vollrecht gibt das Anwartschaftsrecht ein eigenes dingliches Recht zum Besitz nach § 986 Abs. 1 BGB.\n\n2. Rechtsprechung (BGH – Ablehnung mit § 242-Korrektur):\nKein Recht zum Besitz nach § 986 Abs. 1 BGB! Das Anwartschaftsrecht schütze nur die künftige Erwerbsposition, nicht den gegenwärtigen Besitz. Korrektur: Steht nur noch die letzte Rate aus, greift zugunsten des Erwerbers die dolo-agit-Einrede (§ 242 BGB).",
      "source": "§§ 985, 986 Abs. 1, 242 BGB; BGHZ 10, 69; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 3 (S. 32–33)"
    },
    {
      "id": "sr_st_08",
      "title": "Sicherungsübereignung: Anfängliche vs. nachträgliche Übersicherung & Freigabeklausel",
      "body": "Problem: Ist eine revolvierende Sicherungsübereignung (Raumsicherungsvertrag) nichtig nach § 138 Abs. 1 / § 307 BGB, wenn sie keine ausdrückliche Freigabeklausel enthält oder eine Übersicherung eintritt?\n\n1. Anfängliche Übersicherung:\nBesteht bereits bei Vertragsschluss ein auffälliges Missverhältnis zwischen Sicherungswert und gesicherter Forderung, sind Sicherungsvertrag und (nach h.M.) auch die dingliche Sicherungsübereignung nach § 138 Abs. 1 BGB nichtig.\n\n2. Nachträgliche Übersicherung (BGH GS, BGHZ 137, 212):\nFehlt eine Freigabeklausel oder ist sie unwirksam, bleibt die Sicherungsübereignung wirksam! Aus der Treuhandnatur der Sicherungsabrede (§§ 133, 157, 242 BGB) folgt kraft Gesetzes ein ermessensunabhängiger Freigabeanspruch ab einer Deckungsgrenze von 110 % des realisierbaren Werts (bzw. 150 % Schätzwert).",
      "source": "§§ 929, 930, 138 Abs. 1, 307, 242 BGB; BGHZ 137, 212 (GS); Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 4 (S. 36–37)"
    },
    {
      "id": "sr_st_09",
      "title": "Sicherungsübereignung: Rückfall des Eigentums (auflösende Bedingung vs. Rückübertragung) & Zwangsvollstreckung",
      "body": "Problem 1: Fällt das Sicherungseigentum bei Tilgung des Kredits automatisch an den Sicherungsgeber zurück (auflösende Bedingung § 158 Abs. 2 BGB → Anwartschaftsrecht)?\nLösung (h.M.): Bei Bankkrediten im Zweifel nein! Im Interesse der Rechtsklarheit lassen sich Banken unbedingt übereignen; nach Tilgung hat der Sicherungsgeber lediglich einen schuldrechtlichen Rückübertragungsanspruch aus der Sicherungsabrede (Vollzug nach § 929 S. 2 BGB).\n\nProblem 2: Welcher Rechtsbehelf steht dem Sicherungsnehmer bei Pfändung des Sicherungsguts durch Gläubiger des Sicherungsgebers zu?\n1. Einzelzwangsvollstreckung: Drittwiderspruchsklage nach § 771 ZPO (h.M., da der Sicherungsgeber das Gut weiter zur Erwirtschaftung der Zinsen braucht; a.A.: nur § 805 ZPO).\n2. Insolvenz des Sicherungsgebers: Kein Aussonderungsrecht, sondern nur Absonderungsrecht (§ 51 Nr. 1 InsO).",
      "source": "§§ 929, 930, 158 Abs. 2 BGB, §§ 771, 805 ZPO, § 51 Nr. 1 InsO; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 4 (S. 38–39)"
    },
    {
      "id": "sr_st_10",
      "title": "Verarbeitungsklauseln im Rahmen des § 950 BGB",
      "body": "Problem: Können Vorbehaltsverkäufer und Käufer vereinbaren, dass bei Verarbeitung der unter Eigentumsvorbehalt gelieferten Rohstoffe (§ 950 BGB) nicht der Verarbeiter, sondern der Lieferant (Mit-)Eigentümer der neuen Sache wird?\n\n1. Strenge Ansicht (Unabdingbarkeit):\n§ 950 BGB ist zwingendes Sachenrecht; ein Eigentumserwerb des Lieferanten sei nur über eine (antizipierte) Sicherungsübereignung nach §§ 929, 930 BGB möglich (Nachteil: Durchgangserwerb beim Verarbeiter!).\n\n2. Mindermeinung (Dispositivität):\n§ 950 BGB sei frei abdingbar (widerspricht aber dem Typenzwang).\n\n3. Herrschende Meinung & BGH (Herstellervereinbarung):\n§ 950 BGB ist zwar zwingend, aber wer als „Hersteller“ anzusehen ist, bestimmt sich nach der Verkehrsauffassung und ist einer Parteivereinbarung zugänglich! Durch die Verarbeitungsklausel wird der Lieferant unmittelbar Hersteller und originärer (Mit-)Eigentümer (Grenze: anteilige Beschränkung auf den Rohstoffwert, sonst Übersicherung nach §§ 138, 307 BGB).",
      "source": "§ 950 BGB; BGHZ 20, 159; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 5 (S. 43–44)"
    },
    {
      "id": "sr_st_11",
      "title": "Vermengung von Geld (§§ 947, 948 BGB) vs. Geldwertvindikation",
      "body": "Problem: Finden die Vorschriften über Verbindung und Vermengung (§§ 947, 948 BGB) auf Bargeld Anwendung, wenn fremde Geldscheine oder Münzen in eine fremde Kasse gelangen?\n\n1. Theorie der Geldwertvindikation (Mindermeinung):\nBei Geld komme es nicht auf den einzelnen Schein, sondern nur auf den Geldwert an → der Eigentümer könne den entsprechenden Geldbetrag unmittelbar nach § 985 BGB herausverlangen.\n\n2. Herrschende Meinung & BGH:\n§§ 947, 948 BGB gelten auch für Geld (da Geld eine bewegliche Sache ist, vgl. § 935 Abs. 2 BGB). Dabei findet § 947 Abs. 2 BGB (Hauptsache) auf Geld keine Anwendung, sodass stets Miteigentum nach Wertanteilen (§ 947 Abs. 1 BGB) entsteht (Auseinandersetzung nach §§ 749, 752 BGB).",
      "source": "§§ 947, 948, 985 BGB; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 5 (S. 41)"
    },
    {
      "id": "sr_st_12",
      "title": "Anwendbarkeit des allgemeinen Schuldrechts auf § 985 BGB (§ 285 BGB vs. §§ 280, 281 BGB)",
      "body": "Problem: Sind die Leistungsstörungsnormen des Schuldrechts AT (insb. § 285 BGB und §§ 280 Abs. 1, 3, 281 BGB) auf den dinglichen Herausgabeanspruch aus § 985 BGB anwendbar?\n\n1. § 285 BGB (stellvertretendes Commodum – h.M. lehnt ab):\nUnanwendbar auf § 985 BGB! Sonst droht eine Umgehung der Sperrwirkung des EBV (§ 993 Abs. 1 Hs. 2 BGB – verschuldensunabhängige Erlösherausgabe auch beim redlichen Besitzer) sowie bei unwirksamer Weiterveräußerung an bösgläubige Dritte ein „Doppelkassieren“ des Eigentümers.\n\n2. §§ 280 Abs. 1, 3, 281 BGB (Schadensersatz statt der Leistung):\na) Redlicher Besitzer: Unanwendbar (Umgehung von § 993 Abs. 1 Hs. 2 BGB).\nb) Bösgläubiger/verklagter Besitzer (BGH JuS 2016, 1024): Anwendbar, soweit auch §§ 989, 990 BGB eingreifen! Erleichtert dem Eigentümer den Übergang zum Schadensersatz nach erfolgloser Fristsetzung (a.A. in der Lit.: §§ 989, 990 BGB sind abschließend).",
      "source": "§§ 985, 989, 990, 993 Abs. 1, 280, 281, 285 BGB; BGHZ 209, 270 (JuS 2016, 1024); Repetitorium Hofmann, Skript Sachenrecht 2 (5. Aufl. 2023), Lerneinheit 1 (S. 6–7)"
    },
    {
      "id": "sr_st_13",
      "title": "Zurückbehaltungsrecht (§§ 273, 1000 BGB) als Recht zum Besitz i.S.v. § 986 Abs. 1 BGB?",
      "body": "Problem: Stellt ein Zurückbehaltungsrecht des Besitzers (insb. §§ 273, 1000 BGB) ein Recht zum Besitz nach § 986 Abs. 1 BGB dar (was die Vindikationslage und damit §§ 987 ff. BGB entfallen ließe) oder bloß eine dilatorische Einrede (Zug-um-Zug-Verurteilung nach § 274 BGB)?\n\n1. Mindermeinung (Recht zum Besitz):\nWegen der Wirkung des Zurückbehaltungsrechts stehe dem Besitzer ein Besitzrecht nach § 986 BGB zu.\n\n2. Herrschende Meinung & BGH (bloße Einrede):\nKein Recht zum Besitz nach § 986 Abs. 1 BGB! Andernfalls würde die Klage aus § 985 BGB vollständig abgewiesen (statt Zug-um-Zug-Verurteilung nach § 274 BGB) und der Eigentümer verlöre unbillig seine Folgeansprüche aus §§ 987 ff. BGB (z. B. Nutzungsherausgabe).",
      "source": "§§ 985, 986 Abs. 1, 273, 274, 1000 BGB; BGHZ 64, 122; Repetitorium Hofmann, Skript Sachenrecht 2 (5. Aufl. 2023), Lerneinheit 1 (S. 9)"
    },
    {
      "id": "sr_st_14",
      "title": "„Nicht-so-berechtigter“ Besitzer & Aufschwungexzess im EBV",
      "body": "Problem: Liegt eine Vindikationslage (§§ 985, 986 BGB) vor, wenn ein grundsätzlich berechtigter Besitzer (z. B. Mieter) sein Besitzrecht inhaltlich überschreitet (z. B. Wohnungsbeschädigung bei Party oder unbefugte Untervermietung)?\n\n1. Lehre vom „nicht-so-berechtigten“ Besitzer (Mindermeinung):\nWer die Sache vertragswidrig nutzt, besitzt „nicht so“ wie berechtigt → EBV sei anwendbar.\n\n2. Herrschende Meinung & BGH:\nKein EBV! § 986 Abs. 1 BGB fragt allein nach dem Bestehen eines Besitzrechts als solchem; bei bestehendem Vertrag greifen Vertragshaftung (§ 280 Abs. 1 BGB) und Delikt (§ 823 Abs. 1 BGB) direkt ein.\n\n3. Ausnahme („Aufschwungexzess“):\nSchwingt sich der Fremdbesitzer nach außen erkennbar zum Eigenbesitzer auf (Wesensänderung des Besitzes), ist nach h.M. ein EBV gegeben.",
      "source": "§§ 985, 986, 987 ff. BGB; Repetitorium Hofmann, Skript Sachenrecht 2 (5. Aufl. 2023), Lerneinheit 1 (S. 10)"
    },
    {
      "id": "sr_st_15",
      "title": "Ausnahmen von der Sperrwirkung des EBV: Rechtsfortwirkungsansprüche & Fremdbesitzerexzess",
      "body": "Problem: Wann darf trotz bestehender Vindikationslage (Sperrwirkung des § 993 Abs. 1 Hs. 2 BGB) auf Ansprüche außerhalb der §§ 987 ff. BGB (Bereicherungsrecht, Delikt, GoA) zurückgegriffen werden?\n\n1. Rechtsfortwirkungsansprüche („Ver“-Wörter: Veräußerung § 816 Abs. 1 S. 1, Verarbeitung §§ 950, 951, 812, Verbrauch § 812 Abs. 1 S. 1 Alt. 2 BGB):\nDas EBV regelt nur Nutzungen, Schadensersatz und Verwendungen, nicht aber die Verwertung der Sachsubstanz selbst (vgl. Wertung des § 993 Abs. 1 BGB bei Übermaßfrüchten) → Bereicherungsrecht bleibt neben dem EBV anwendbar!\n\n2. Fremdbesitzerexzess (gutgläubiger, unberechtigter Fremdbesitzer beschädigt Sache jenseits seines vermeintlichen Besitzrechts):\nSperrwirkung wird nach h.M. durchbrochen (Haftung nach § 823 Abs. 1 BGB; a.A.: § 991 Abs. 2 BGB analog), damit der unberechtigte Besitzer nicht besser steht als bei einem wirksamen Vertrag.\n\n3. Arglist / Bösgläubigkeit:\n§ 826 BGB und angemaßte Eigengeschäftsführung (§ 687 Abs. 2 BGB) gelten nach h.M. neben dem EBV (der Arglistige ist nicht schutzwürdig).",
      "source": "§§ 993 Abs. 1, 991 Abs. 2, 812, 816, 823, 826, 687 Abs. 2 BGB; Repetitorium Hofmann, Skript Sachenrecht 2 (5. Aufl. 2023), Lerneinheit 2 (S. 13–16)"
    },
    {
      "id": "sr_st_16",
      "title": "Zurechnung der Bösgläubigkeit bei § 990 Abs. 1 BGB (Hilfspersonen & Minderjährige)",
      "body": "Problem 1 (Hilfspersonen): Wonach wird dem Geschäftsherrn die Bösgläubigkeit einer Hilfsperson (z. B. Einkäufer/Besitzdiener) beim Besitzerwerb im Rahmen des § 990 Abs. 1 BGB zugerechnet?\n- § 278 BGB scheidet aus (EBV entsteht erst durch Besitzerwerb – anders beim Verschulden in § 989 BGB!).\n- Ansicht 1 (h.M.): § 166 Abs. 1 BGB analog („Wissensvertreter“), da es um die Zurechnung von Wissen geht und die Exkulpation in § 831 BGB rechtspolitisch verfehlt ist.\n- Ansicht 2: § 831 BGB analog (deliktsähnliche Struktur von §§ 989, 990 BGB).\n\nProblem 2 (Minderjährige): Kommt es auf die Kenntnis der Eltern (§§ 106 ff. BGB) oder auf die eigene Einsichtsfähigkeit des Minderjährigen (§ 828 Abs. 3 BGB analog) an?\n- Differenzierende h.M.: Bei Besitzerwerb durch (unwirksames) Rechtsgeschäft gelten §§ 106 ff. BGB (Kenntnis der Eltern entscheidend); bei deliktsähnlichem Besitzerwerb (z. B. Entwendung / Vorenthaltung gegenüber Drittem) gilt § 828 Abs. 3 BGB analog.",
      "source": "§§ 989, 990 Abs. 1, 166 Abs. 1, 831, 106 ff., 828 BGB; Repetitorium Hofmann, Skript Sachenrecht 2 (5. Aufl. 2023), Lerneinheit 2 (S. 16–18)"
    },
    {
      "id": "sr_st_17",
      "title": "Analoge Anwendung des § 988 BGB auf den rechtsgrundlosen Besitzerwerb",
      "body": "Problem: Schuldet der redliche Besitzer dem Eigentümer die gezogenen Nutzungen, wenn bei einem fehlgeschlagenen Vertrag nicht nur das Verpflichtungs-, sondern auch das Verfügungsgeschäft nichtig ist (z. B. Geschäftsunfähigkeit des Veräußerers – Doppelmangel)?\n\n1. Herrschende Meinung & BGH (§ 988 BGB analog):\nGleichstellung des rechtsgrundlosen mit dem unentgeltlichen Besitzerwerb → Nutzungsherausgabe nach § 988 BGB analog i.V.m. §§ 818 ff. BGB! Begründung: Der Besitzer darf bei einem gravierenden Doppelmangel nicht besser stehen als bei bloßer schuldrechtlicher Nichtigkeit (wo er Nutzungen nach §§ 812, 818 Abs. 1 BGB bzw. § 346 Abs. 1 BGB herausgeben müsste).\n\n2. Gegenansicht (Teil der Literatur):\nDurchbrechung der Sperrwirkung des EBV und direkte Anwendung der Leistungskondiktion (§§ 812 Abs. 1 S. 1 Alt. 1, 818 Abs. 1 BGB) neben dem EBV (im Ergebnis meist identisch).",
      "source": "§§ 988, 812, 818 BGB; BGHZ 71, 216; Repetitorium Hofmann, Skript Sachenrecht 2 (5. Aufl. 2023), Lerneinheit 2 (S. 18–19)"
    },
    {
      "id": "sr_st_18",
      "title": "Verwendungsersatz des „nicht-mehr-berechtigten“ Besitzers (§§ 994 ff. BGB)",
      "body": "Problem: Kann eine Werkstatt, die einen unter Eigentumsvorbehalt gekauften Pkw im Auftrag des Käufers repariert hat, dem später vom Kaufvertrag zurücktretenden Vorbehaltsverkäufer Verwendungsersatz (§§ 994, 1000 BGB) entgegenhalten, obwohl im Zeitpunkt der Reparatur noch keine Vindikationslage bestand?\n\n1. Strenge Wortlautansicht (Mindermeinung):\nKein Anspruch aus §§ 994 ff. BGB, da zum Zeitpunkt der Verwendungsvornahme ein Besitzrecht bestand (kein EBV); vertragliche Ansprüche bestehen nur gegen den (insolventen) Käufer.\n\n2. Herrschende Meinung & BGH:\nAusnahme vom Erfordernis der Vindikationslage im Verwendungszeitpunkt! Es genügt, dass im Zeitpunkt des Herausgabeverlangens ein EBV vorliegt. Andernfalls stünde der ursprünglich berechtigte Besitzer schlechter als ein von Anfang an unberechtigter Besitzer, und sein Schutz hinge vom Zufall des Rücktrittszeitpunkts ab.",
      "source": "§§ 994, 1000 BGB; BGHZ 34, 122; Repetitorium Hofmann, Skript Sachenrecht 2 (5. Aufl. 2023), Lerneinheit 2 (S. 19–20)"
    },
    {
      "id": "sr_st_19",
      "title": "Enger vs. weiter Verwendungsbegriff bei Grundstücksbebauung (§§ 994 ff. vs. §§ 951, 812 BGB)",
      "body": "Problem: Kann der unrechtmäßige Besitzer eines Grundstücks, der darauf ein Gebäude errichtet hat, Ersatz nach §§ 996, 1000 BGB oder §§ 946, 951, 812 BGB verlangen?\n\n1. Rechtsprechung (BGH – enger Verwendungsbegriff + Sperrwirkung):\nDie Bebauung eines unbebauten Grundstücks verändert dessen Zweckbestimmung grundlegend und ist daher keine „Verwendung“ i.S.v. §§ 994 ff. BGB. Zugleich sperrt das EBV aber auch den Ausgleich nach §§ 951, 812 BGB (Ausnahme nur in krassen Härtefällen über § 242 BGB).\n\n2. Herrschende Literatur (Kritik):\nLehnt diese doppelte Benachteiligung des besitzenden Verwenders (schlechter als ein Nichtbesitzer!) ab und gewährt Ersatz entweder über einen weiten Verwendungsbegriff (§ 996 BGB) oder durch Zulassung von §§ 951, 812 BGB neben dem EBV.",
      "source": "§§ 994, 996, 946, 951, 812 BGB; BGHZ 131, 220; Repetitorium Hofmann, Skript Sachenrecht 2 (5. Aufl. 2023), Lerneinheit 2 (S. 20)"
    },
    {
      "id": "sr_st_20",
      "title": "Rechtsnatur der Aneignungsgestattung (§ 956 BGB) & eigenes Wegnahmerecht nach § 951 Abs. 2 BGB",
      "body": "Problem 1 (§ 956 BGB): Ist die Aneignungsgestattung (z. B. beim Pachtvertrag) ein Fall der Übereignung (§ 929 BGB – Fortbestand der Einigung bei Trennung nötig) oder ein einseitiges Verfügungsgeschäft (spätere Geschäftsunfähigkeit des Eigentümers unschädlich)?\nLösung: Umstritten (Übertragungs- vs. Aneignungstheorie); bei Unwiderruflichkeit (§ 956 Abs. 1 S. 2 BGB) erwirbt der Berechtigte nach h.M. ein Anwartschaftsrecht.\n\nProblem 2 (§ 951 Abs. 2 BGB): Begründet § 951 Abs. 2 S. 1 BGB ein eigenständiges Wegnahmerecht?\nLösung (ganz h.M.): Nein! Dies widerspräche dem Ausschluss der Wiederherstellung in § 951 Abs. 1 S. 2 BGB. § 951 Abs. 2 BGB hat nur klarstellende Funktion und erweitert das Wegnahmerecht des § 997 BGB auf den Nichtbesitzer (§ 951 Abs. 2 S. 2 BGB).",
      "source": "§§ 951 Abs. 2, 956, 997 BGB; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 5 (S. 45–46)"
    },
    {
      "id": "sr_st_21",
      "title": "Gutgläubiger Erwerb von der GbR (§ 899a BGB a.F. / § 707a BGB n.F.): Durchschlagen auf den Kaufvertrag?",
      "body": "Problem: Erwirbt jemand ein Grundstück von einer GbR, bei der ein im Grundbuch (bzw. seit MoPeG im Gesellschaftsregister) noch eingetragener, tatsächlich aber ausgeschiedener Gesellschafter mitwirkt, greift der Gutglaubensschutz auf dinglicher Ebene (§ 899a BGB a.F. / § 707a Abs. 3 BGB i.V.m. § 15 HGB). Schlägt dies auch auf den schuldrechtlichen Kaufvertrag (§ 433 BGB) durch, um eine sofortige Rückforderung nach § 812 Abs. 1 S. 1 Alt. 1 BGB zu verhindern?\n\n1. Literaturansichten (z. T. Analogie / Anscheinsvollmacht):\nUm den Gutglaubensschutz nicht über § 812 BGB leerlaufen zu lassen, müsse der Rechtsschein auch das schuldrechtliche Verpflichtungsgeschäft umfassen (vgl. seit MoPeG 2024: § 707a Abs. 3 BGB i.V.m. § 15 Abs. 1 HGB gilt umfassend im Geschäftsverkehr und löst das alte Problem der eGbR!).\n\n2. Herrschende Meinung zu § 899a BGB a.F.:\nKein Durchschlagen auf den schuldrechtlichen Vertrag (Wortlaut: nur „in Ansehung des eingetragenen Rechts“); die Praxis half sich durch persönliche Mitverpflichtung der Gesellschafter. Zudem scheiterte mangels wirksamen Anspruchs auch ein gutgläubiger Erwerb einer Vormerkung.",
      "source": "§ 899a BGB a.F., § 707a Abs. 3 BGB n.F. (MoPeG), § 812 BGB; Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 1 (S. 8–10)"
    },
    {
      "id": "sr_st_22",
      "title": "Analoge Anwendung des EBV (§§ 986, 994, 1000 BGB) auf § 894 BGB und § 888 BGB",
      "body": "Problem: Kann der zu Unrecht im Grundbuch eingetragene Buchberechtigte gegenüber § 894 BGB (oder der vormerkungswidrige Zweiterwerber gegenüber § 888 Abs. 1 BGB) schuldrechtliche Einreden und Verwendungsersatzansprüche geltend machen?\n\n1. Grundbuchberichtigungsanspruch (§ 894 BGB):\nNach h.M. sind die §§ 986, 987 ff., 994, 1000 BGB analog anwendbar (vergleichbare Interessenlage wie bei § 985 BGB): Der Buchberechtigte kann sowohl ein schuldrechtliches „Recht auf die Grundbuchposition“ (§ 986 analog, z. B. wirksamer Kaufvertrag trotz nichtiger Auflassung) als auch ein Zurückbehaltungsrecht wegen notwendiger Verwendungen (§§ 994, 1000 BGB analog) entgegenhalten!\n\n2. Vormerkung (§ 888 Abs. 1 BGB):\nDer vormerkungswidrige Zweiterwerber kann dem Vormerkungsberechtigten sowohl die Einreden des Veräußerers (§ 768 BGB analog) als auch Verwendungsersatzansprüche (§§ 994, 1000 BGB analog) entgegenhalten.",
      "source": "§§ 888, 894, 986, 994, 1000, 768 BGB analog; Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 2 (S. 11–12, 15–16)"
    },
    {
      "id": "sr_st_23",
      "title": "Gutgläubiger Ersterwerb der Vormerkung (§§ 892, 893 BGB) & künftige Ansprüche (§ 883 Abs. 1 S. 2 BGB)",
      "body": "Problem 1 (Dogmatische Grundlage des gutgläubigen Ersterwerbs):\nDass eine Vormerkung vom Nichtberechtigten gutgläubig erworben werden kann, ist nahezu unstreitig; umstritten ist die Norm:\n- Mindermeinung: § 892 BGB direkt.\n- Herrschende Meinung: §§ 892, 893 BGB analog, da die Vormerkung selbst noch keine dingliche Verfügung ist, aber verfügungsähnliche Wirkung entfaltet.\n\nProblem 2 (Zeitpunkt der Gutgläubigkeit bei künftigem/bedingtem Anspruch, § 883 Abs. 1 S. 2 BGB):\n- Teil der Literatur: Der gute Glaube müsse auch noch bei Entstehung des künftigen Anspruchs vorliegen (§ 892 Abs. 2 BGB helfe nicht).\n- Gegenansicht (h.M. / Folgerichtigkeit): Gutgläubigkeit im Zeitpunkt der Vormerkungseintragung (bzw. Antragstellung) genügt, da die Vormerkung gerade vor allen späteren Erwerbshindernissen schützen soll.",
      "source": "§§ 883 Abs. 1 S. 2, 892, 893 BGB analog; Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 2 (S. 17–18)"
    },
    {
      "id": "sr_st_24",
      "title": "Gutgläubiger Zweiterwerb der Vormerkung (§§ 401, 892, 893 BGB analog)",
      "body": "Problem: Kann eine nicht bestehende Vormerkung (bei wirksam bestehender Forderung!) im Zuge der Forderungsabtretung (§ 398 BGB) gutgläubig von einem Dritten erworben werden?\n\n1. Mindermeinung (Ablehnung):\nEin gutgläubiger Erwerb nach § 892 BGB setzt zwingend ein rechtsgeschäftliches Verkehrsgeschäft voraus; die Vormerkung geht jedoch kraft Gesetzes (§ 401 BGB analog) über.\n\n2. Herrschende Meinung & BGH (Bejahung analog §§ 892, 893 BGB):\nZwar erfolgt der Übergang der Vormerkung über § 401 BGB analog, Grundlage ist aber das Rechtsgeschäft der Forderungsabtretung (§ 398 BGB). Zudem besteht ein dringendes Verkehrsbedürfnis, da Zessionare sonst stets eine neue Vormerkung eintragen lassen müssten.\n\nEinigkeit: Fehlt bereits die zu sichernde Forderung selbst, ist ein gutgläubiger Zweiterwerb wegen der strengen Akzessorietät stets ausgeschlossen!",
      "source": "§§ 398, 401 analog, 883, 892, 893 BGB analog; Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 2 (S. 18–19)"
    },
    {
      "id": "sr_st_25",
      "title": "Vormerkungsschutz bei formnichtigem, später nach § 311b Abs. 1 S. 2 BGB geheiltem Kaufvertrag & bei Vermietung",
      "body": "Problem 1 (Schwarzkauf / Heilung nach § 311b Abs. 1 S. 2 BGB):\nGeben Verkäufer und Käufer beim Notar einen zu niedrigen Kaufpreis an (§ 117 Abs. 1 BGB nichtig; verdeckter Vertrag mangels Beurkundung nichtig nach §§ 117 Abs. 2, 311b Abs. 1 S. 1 BGB), entsteht mangels wirksamen Anspruchs zunächst keine Vormerkung. Trägt der Verkäufer zwischenzeitlich eine Grundschuld für einen Dritten ein und wird der Vertrag später durch Auflassung + Eintragung nach § 311b Abs. 1 S. 2 BGB geheilt, wirkt die Heilung nach h.M. nicht zurück → die Vormerkung schützt den Käufer gegen die zwischenzeitliche Grundschuld nicht!\n\nProblem 2 (Zwischenzeitliche Vermietung/Verpachtung):\nNach h.M. schützt § 883 Abs. 2 BGB nicht gegen eine zwischenzeitliche Vermietung des Grundstücks (und damit § 566 BGB), da die Vermietung ein schuldrechtlicher Vertrag und keine dingliche „Verfügung“ ist.",
      "source": "§§ 117, 311b Abs. 1 S. 2, 883 Abs. 2, 566 BGB; Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 2 (S. 16–17)"
    },
    {
      "id": "sr_st_26",
      "title": "Forderungsauswechslung bei der Hypothek: Sichert sie bei nichtigem Darlehen den Anspruch aus § 812 BGB?",
      "body": "Problem: Ist der Darlehensvertrag (§ 488 BGB) unwirksam (z. B. wegen unerkannte Geisteskrankheit, §§ 104 Nr. 2, 105 Abs. 1 BGB), besteht statt des Darlehensrückzahlungsanspruchs ein Bereicherungsanspruch aus § 812 Abs. 1 S. 1 Alt. 1 BGB. Sichert die bestellte Hypothek nun diesen Bereicherungsanspruch?\n\n1. Strenge Ansicht (Ablehnung):\nWegen der strengen Akzessorietät (§ 1113 BGB) ist die Hypothek allein an die vertragliche Darlehensforderung gebunden; ohne sie entsteht nur eine Eigentümergrundschuld (§§ 1163 Abs. 1 S. 1, 1177 Abs. 1 BGB).\n\n2. Herrschende Meinung (Bejahung – Forderungsauswechslung):\nDie Hypothek sichert im Wege der Auslegung / Forderungsauswechslung auch den bereicherungsrechtlichen Rückzahlungsanspruch (§ 812 BGB), da eine Forderungsauswechslung dem Hypothekenrecht (vgl. § 1164 BGB) nicht fremd ist. Ausnahme: Der Nichtigkeitsgrund erfasst auch die Hypothekenbestellung selbst (insb. bei Wucher nach § 138 Abs. 2 BGB!).",
      "source": "§§ 1113, 1163, 1164, 812 BGB; Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 3 (S. 22–23)"
    },
    {
      "id": "sr_st_27",
      "title": "Gutgläubiger Zweiterwerb der Hypothek (§ 1138 BGB): „Forderungsentkleidete Hypothek“ vs. „Mitreißen der Forderung“",
      "body": "Problem: Welche Folgen hat die Forderungsfiktion des § 1138 BGB beim gutgläubigen Zweiterwerb einer Hypothek (§§ 398, 1154, 1138, 892 BGB)?\n\n1. Fall A – Die Forderung existiert gar nicht (z. B. Darlehensvertrag nichtig nach § 105 BGB):\nDa das BGB keinen gutgläubigen Forderungserwerb kennt (Ausnahme § 405 BGB), wird die Forderung nach § 1138 BGB nur in Ansehung der Hypothek fingiert → der gutgläubige Zweiterwerber erwirbt ausnahmsweise eine „forderungsentkleidete Hypothek“ (kann also nur aus § 1147 BGB ins Grundstück vollstrecken, nicht persönlich gegen den Schuldner klagen!).\n\n2. Fall B – Die Forderung existiert, steht aber einem Dritten zu (z. B. Zwischenabtretung war nach § 105 BGB nichtig):\nNach h.M. wird mit dem gutgläubigen Erwerb der Hypothek durch den Zweiterwerber auch die bestehende persönliche Forderung vom wahren Gläubiger „mitgerissen“ und wieder mit der Hypothek vereinigt (sonst Gefahr der Gläubigerverdoppelung, und dem Altgläubiger nützt die Forderung wegen §§ 1160, 1161 BGB ohnehin nichts mehr!).",
      "source": "§§ 1138, 892, 1154, 1160, 1161 BGB; Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 3 (S. 23–24)"
    },
    {
      "id": "sr_st_28",
      "title": "Anwartschaftsrecht im Haftungsverband der Hypothek (§ 1120 BGB analog) & Aufhebung des Anwartschaftsrechts",
      "body": "Problem 1 (Fällt ein Anwartschaftsrecht in den Haftungsverband?):\nKauft der Grundstückseigentümer eine Maschine unter Eigentumsvorbehalt und sicherungsübereignet sie vor Zahlung der letzten Rate an einen Dritten (Direkterwerb beim Dritten!), wird der Eigentümer nie Eigentümer der Maschine. Nach h.M. fällt jedoch bereits das Anwartschaftsrecht als „wesensgleiches Minus“ zum Eigentum analog § 1120 BGB in den Haftungsverband; die Haftung setzt sich nach Erstarkung zum Vollrecht beim Dritten fort (sofern keine Enthaftung nach §§ 1121, 1122 BGB eintritt!).\n\nProblem 2 (Aufhebung des Anwartschaftsrechts durch Kaufvertragsparteien):\n- Mindermeinung: Erfordert analog § 1276 BGB die Zustimmung des Hypothekengläubigers.\n- Herrschende Meinung: Keine Zustimmungspflicht (Verfügungsfreiheit über schuldrechtlichen Vertrag); Schutz des Hypothekengläubigers aber über § 138 Abs. 1 BGB bei gezielter Gläubigerbenachteiligung!",
      "source": "§§ 1120 analog, 1121, 1276 analog, 138 Abs. 1 BGB; Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 4 (S. 33–34)"
    },
    {
      "id": "sr_st_29",
      "title": "Enthaftung im Haftungsverband nach Beschlagnahme (§ 1121 Abs. 2 S. 2 BGB) & Bösgläubigkeitsfiktion (§ 23 Abs. 2 S. 2 ZVG)",
      "body": "Problem: Ein Grundstückseigentümer sicherungsübereignet eine Zubehör-Maschine nach §§ 929, 930 BGB an einen Dritten (keine Entfernung → noch keine Enthaftung nach § 1121 Abs. 1 BGB!). Später erwirkt die Bank einen Zwangsversteigerungsbeschluss (§ 20 ZVG) samt Grundbuchvermerk (§ 19 ZVG). Holt der gutgläubige Sicherungseigentümer die Maschine erst danach ab, ist sie dann enthaftet?\n\n1. Scheinbare Lösung nach § 1121 Abs. 2 S. 2 BGB:\nDa die Veräußerung vor, die Entfernung aber nach der Beschlagnahme liegt, käme es auf die Gutgläubigkeit des Erwerbers hinsichtlich der Beschlagnahme an.\n\n2. Strikte Korrektur durch § 23 Abs. 2 S. 2 ZVG:\nAb Eintragung des Zwangsversteigerungsvermerks im Grundbuch wird die Bösgläubigkeit jedes Erwerbers unwiderleglich fingiert – selbst wenn der Zusammenhang mit dem Grundstück für ihn gar nicht erkennbar war! Die Maschine bleibt im Haftungsverband (Bank hat §§ 1147, 1120 und Rückschaffungsanspruch aus §§ 1134, 1135 BGB).",
      "source": "§§ 1120, 1121 Abs. 2 S. 2, 1134, 1135 BGB, §§ 19, 20, 23 Abs. 2 S. 2 ZVG; Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 4 (S. 34–35)"
    },
    {
      "id": "sr_st_30",
      "title": "Bedingte Grundschuldbestellung (§ 158 BGB vs. Typenzwang) & vertragliches Trennungsverbot (§ 137 BGB)",
      "body": "Problem 1 (Bedingte Bestellung einer Grundschuld auf Entstehen der Forderung):\nKönnen die Parteien das Entstehen der Grundschuld nach § 158 Abs. 1 BGB vom Entstehen der Forderung abhängig machen?\n- Herrschende Meinung: Unzulässig! Dies würde unter Umgehung des sachenrechtlichen Typenzwangs eine akzessorische Grundschuld schaffen.\n\nProblem 2 (Verbot der getrennten Abtretung von Forderung und Grundschuld im Sicherungsvertrag):\nVerstößt die Bank gegen eine Abrede im Sicherungsvertrag, Forderung und Grundschuld nicht getrennt abzutreten, sind beide Verfügungen nach h.M. wegen § 137 S. 1 BGB dennoch dinglich wirksam! Ein dingliches Übertragungsverbot nach § 399 Alt. 2 BGB erfordert bei der Grundschuld zwingend eine Eintragung im Grundbuch (§ 877 BGB). Dem Schuldner bleiben aber Schadensersatz (§ 280 Abs. 1 BGB), Aufrechnung (§ 406 BGB) und § 1192 Abs. 1a BGB!",
      "source": "§§ 158 Abs. 1, 137, 399 Alt. 2, 877, 1191, 1192 Abs. 1a BGB; Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 5 (S. 40–41)"
    },
    {
      "id": "sr_st_31",
      "title": "Zahlung auf die Sicherungsgrundschuld: Automatisches Übergangsrecht (§ 1143 BGB analog) vs. Rückübertragungsanspruch",
      "body": "Problem: Geht die Sicherungsgrundschuld bei Tilgung des Darlehens durch den Eigentümer-Schuldner automatisch auf ihn über, oder erhält er nur einen Rückübertragungsanspruch?\n\n1. Einmalige Gesamtzahlung (Eigentümer = Schuldner):\nNach h.M. zahlt der Eigentümer-Schuldner auf Forderung UND Grundschuld → automatischer Übergang der Grundschuld nach § 1143 BGB analog (Mindermeinung: Rechtsgedanke §§ 1168, 1171 BGB, da § 1143 auf Dreipersonenverhältnisse zugeschnitten sei).\n\n2. Ratenzahlung (inkl. letzter Rate!) oder abweichende Bank-AGB:\nNach h.M. erfolgt die Zahlung im Zweifel allein auf die Forderung (damit nicht sukzessive pfändbare Teileigentümergrundschulden entstehen!) → kein automatischer Übergang, sondern nur schuldrechtlicher Rückübertragungsanspruch aus dem Sicherungsvertrag (a.A.: § 812 Abs. 1 S. 2 Alt. 1 BGB). Gleiches gilt, wenn bei Personenverschiedenheit der persönliche Schuldner zahlt.",
      "source": "§§ 1191, 1192, 1143 analog, 1168, 1171, 812 BGB; Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 5 (S. 41–43)"
    },
    {
      "id": "sr_st_32",
      "title": "Isolierte Abtretung von Sicherungsgrundschuld und Forderung: Schutz des Eigentümers über § 1192 Abs. 1a, § 404 & § 406 BGB",
      "body": "Problem: Die Bank tritt die Sicherungsgrundschuld vertragswidrig an A und die Darlehensforderung an B ab. Muss der Schuldner-Eigentümer nun doppelt zahlen?\n\n1. Schutz gegenüber dem Grundschulderwerber A (§ 1192 Abs. 1a BGB):\nFrüher war stark umstritten, ob A die Grundschuld nach § 1157 S. 2 BGB gutgläubig frei von der Sicherungsabrede erwerben konnte. § 1192 Abs. 1a S. 1 Hs. 2 BGB schließt § 1157 S. 2 BGB für Einreden aus dem Sicherungsvertrag nun ausdrücklich aus! Der Eigentümer kann A entgegenhalten, dass der Sicherungsfall nicht eingetreten ist.\n\n2. Schutz gegenüber dem Forderungserwerber B (§§ 404, 406 BGB):\nBei Fälligkeit der Gesamtforderung bzw. der letzten Rate kann der Schuldner nach § 404 BGB die Zug-um-Zug-Einrede auf Rückgewähr der Grundschuld einwenden. Bei laufenden Raten kann er zudem mit seinem Schadensersatzanspruch gegen die Altbank aus Verletzung des Sicherungsvertrags (§ 280 Abs. 1 BGB) über § 406 BGB gegenüber B aufrechnen!",
      "source": "§§ 1192 Abs. 1a, 1157, 404, 406, 280 Abs. 1 BGB; Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 5 (S. 43–45)"
    },
    {
      "id": "sr_st_33",
      "title": "Entschuldigter Überbau (§ 912 BGB): Gehilfenzurechnung (§ 166 analog) & Eigentum am Überbau (§ 95 Abs. 1 S. 2 analog)",
      "body": "Problem 1 (Verschuldenszurechnung von Architekt/Bauunternehmer bei § 912 Abs. 1 BGB):\nDa das nachbarschaftliche Verhältnis kein Schuldverhältnis i.S.d. § 278 BGB und § 912 BGB keine Deliktsnorm i.S.d. § 831 BGB ist, lehnt die h.M. sowohl § 278 als auch § 831 BGB ab. Eine Zurechnung grober Fahrlässigkeit oder Vorsatzes kommt nur analog § 166 Abs. 1 BGB in Betracht, wenn die handelnde Person als Repräsentant/Wissensvertreter des Bauherrn tätig wird (z. B. Architekt mit eigenverantwortlicher Bauleitung).\n\nProblem 2 (Eigentum am übergebauten Gebäudeteil):\nNach h.M. wird der entschuldigte Überbau nicht nach § 94 Abs. 1 BGB wesentlicher Bestandteil des Nachbargrundstücks, sondern bleibt analog § 95 Abs. 1 S. 2 BGB Scheinbestandteil und damit im Eigentum des Stammgrundstückseigentümers.",
      "source": "§§ 912 Abs. 1, 95 Abs. 1 S. 2 analog, 166 Abs. 1 analog BGB; Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 5 (S. 48)"
    },
    {
      "id": "sr_st_34",
      "title": "Reallast (§ 1108 BGB) & Nießbrauch (§ 1041 BGB) bei Grundstücksschenkung an Minderjährige (§§ 107, 181 BGB)",
      "body": "Problem: Eltern übertragen einem minderjährigen Kind schenkweise ein Grundstück (§ 181 BGB teleologisch reduziert bei lediglich rechtlich vorteilhaftem Geschäft, § 107 BGB) und behalten sich zugleich eine Reallast oder einen Nießbrauch vor. Ist die Schenkung rechtlich nachteilhaft?\n\n1. Bestellung einer Reallast (§ 1105 BGB):\nRechtlich nachteilhaft! Denn den Grundstückseigentümer trifft nach § 1108 BGB für fällige Leistungen neben der dinglichen Grundstückshaftung auch eine persönliche Haftung mit seinem sonstigen Vermögen → Verstoß gegen §§ 107, 1629 Abs. 2, 1824, 181 BGB (Ergänzungspfleger nötig!).\n\n2. Vorbehalt eines Nießbrauchs (§ 1030 BGB):\nGrundsätzlich lediglich rechtlich vorteilhaft, da der Nießbrauch nur eine Belastung des geschenkten Grundstücks selbst darstellt (Ausnahme: außerordentliche Instandhaltungskosten nach § 1041 S. 2 BGB, sofern nicht vertraglich vom Nießbraucher übernommen!).",
      "source": "§§ 107, 181, 1030, 1041 S. 2, 1105, 1108 BGB; Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 5 (S. 50–51)"
    }
  ]
};

  const HANDELSRECHT_SEED = {
  "schemata": [
    {
      "id": "hr_sc_01",
      "title": "Ausgleichsanspruch des Handelsvertreters (§ 89b Abs. 1 HGB)",
      "body": "I. Wirksamer Handelsvertretervertrag (§ 84 Abs. 1 HGB)\n  1. Selbstständiger Gewerbetreibender, der ständig damit betraut ist, für einen anderen Unternehmer Geschäfte zu vermitteln oder in dessen Namen abzuschließen (§ 84 Abs. 1 S. 1 HGB – gilt auch für Nichtkaufleute, § 84 Abs. 4 HGB!)\n  2. Ggf. analoge Anwendung auf Vertragshändler (BGH: Eingliederung in Absatzorganisation + Pflicht zur Überlassung des Kundenstamms bei Vertragsende)\n\nII. Beendigung des Handelsvertretervertrags (§ 89b Abs. 1 S. 1 HGB)\n  1. Ordentliche Kündigung durch Unternehmer, Zeitablauf, Aufhebungsvertrag oder Tod des Handelsvertreters\n\nIII. Materielle Voraussetzungen des Ausgleichsanspruchs (§ 89b Abs. 1 S. 1 Nr. 1, 2 HGB)\n  1. Unternehmervorteile (§ 89b Abs. 1 S. 1 Nr. 1 HGB): Unternehmer hat aus der Geschäftsverbindung mit neuen Kunden, die der Handelsvertreter geworben hat (oder wesentlich erweiterten Altkunden, § 89b Abs. 1 S. 2 HGB), auch nach Vertragsende erhebliche Vorteile\n  2. Billigkeit (§ 89b Abs. 1 S. 1 Nr. 2 HGB): Zahlung eines Ausgleichs entspricht unter Berücksichtigung aller Umstände – insb. der dem Handelsvertreter entgehenden Provisionen – der Billigkeit\n\nIV. Kein Ausschluss des Ausgleichsanspruchs (§ 89b Abs. 3 HGB)\n  1. Keine Eigenkündigung des Handelsvertreters ohne begründeten Anlass des Unternehmers oder Alter/Krankheit (§ 89b Abs. 3 Nr. 1 HGB – Ablehnung einer Änderungskündigung ist keine Eigenkündigung!)\n  2. Keine wirksame außerordentliche Kündigung des Unternehmers aus wichtigem Grund wegen schuldhaften Verhaltens des Handelsvertreters (§ 89b Abs. 3 Nr. 2 HGB)\n  3. Keine Nachfolgevereinbarung mit einem Dritten (§ 89b Abs. 3 Nr. 3 HGB)\n  4. Einhaltung der Ausschlussfrist: Geltendmachung binnen eines Jahres nach Beendigung (§ 89b Abs. 4 S. 2 HGB); im Voraus nicht abdingbar (§ 89b Abs. 4 S. 1 HGB!)\n\nV. Rechtsfolge (§ 89b Abs. 2 HGB)\n  1. Anspruch auf angemessenen Ausgleich in Geld, der Höhe nach begrenzt auf höchstens eine nach dem Durchschnitt der letzten 5 Jahre berechnete Jahresprovision (§ 89b Abs. 2 HGB)",
      "source": "§§ 84, 89b HGB; Schlegel, Handelsrecht im Überblick (2017), Annex d) (S. 102–107); BGH DB 2007, 1020"
    },
    {
      "id": "hr_sc_02",
      "title": "Fixhandelskauf (§ 376 HGB)",
      "body": "I. Vorliegen eines Handelskaufs (§§ 373, 381 HGB)\n  1. Kaufvertrag über Waren oder Wertpapiere (bzw. Werklieferungsvertrag, § 381 Abs. 2 HGB)\n  2. Mindestens einseitiges Handelsgeschäft (§§ 343, 344, 345 HGB)\n\nII. Fixabrede (§ 376 Abs. 1 S. 1 HGB)\n  1. Leistung einer Partei soll genau zu einer fest bestimmten Zeit oder innerhalb einer fest bestimmten Frist bewirkt werden (Kalendermäßige Bestimmbarkeit + Klauseln wie „fix“, „präzise“, „genau“, „Nachlieferung ausgeschlossen“)\n  2. Abgrenzung zum absoluten Fixgeschäft (§ 275 Abs. 1 BGB – Unmöglichkeit) und zum relativen Fixgeschäft im BGB (§ 323 Abs. 2 Nr. 2 BGB)\n\nIII. Nichtleistung zur bestimmten Zeit bzw. innerhalb der Frist\n\nIV. Rechtsfolgen (§ 376 Abs. 1, 2 HGB)\n  1. Sofortiges Rücktrittsrecht ohne Fristsetzung (§ 376 Abs. 1 S. 1 Alt. 1 HGB – kein Verschulden nötig)\n  2. Bei Schuldnerverzug (§ 286 BGB): Sofortiger Anspruch auf Schadensersatz wegen Nichterfüllung (§ 376 Abs. 1 S. 1 Alt. 2 HGB – abstrakte Schadensberechnung nach Markt-/Börsenpreis möglich, § 376 Abs. 2 HGB!)\n  3. Besonderheit beim Erfüllungsanspruch (§ 376 Abs. 1 S. 2 HGB): Erfüllung kann nach Fristablauf nur noch verlangt werden, wenn der Gläubiger dem Schuldner sofort anzeigt, dass er auf Erfüllung besteht!",
      "source": "§§ 376, 381 HGB; Schlegel, Handelsrecht im Überblick (2017), G. III. (S. 88–89)"
    },
    {
      "id": "hr_sc_03",
      "title": "Gutgläubiger Eigentumserwerb vom Kaufmann (§ 366 Abs. 1 HGB i.V.m. §§ 929, 932 BGB)",
      "body": "I. Voraussetzungen der Übereignung beweglicher Sachen (§ 929 BGB – bis auf Berechtigung)\n  1. Dingliche Einigung (§ 929 S. 1 BGB)\n  2. Übergabe oder Übergabesurrogat (§§ 929 S. 2, 930, 931 BGB)\n  3. Einigsein bei Übergabe\n  4. Fehlende Berechtigung des Veräußerers (weder Eigentümer noch nach § 185 BGB ermächtigt)\n\nII. Kaufmännische Voraussetzungen des § 366 Abs. 1 HGB\n  1. Veräußerer ist Kaufmann (§§ 1–6 HGB – guter Glaube an die Kaufmannseigenschaft wird nicht geschützt; Scheinkaufmann nach h.M. aber ausreichend!)\n  2. Veräußerung (oder Verpfändung) erfolgt im Betrieb seines Handelsgewerbes (§§ 343, 344 HGB)\n  3. Handeln des Veräußerers im eigenen Namen (umstritten für guten Glauben an Vertretungsmacht bei Handeln in fremdem Namen!)\n\nIII. Voraussetzungen des gutgläubigen Erwerbs (§§ 932–935 BGB modifiziert durch § 366 Abs. 1 HGB)\n  1. Rechtsgeschäft im Sinne eines Verkehrsgeschäfts\n  2. Rechtsscheintatbestand des Besitzes (§§ 932–934 BGB)\n  3. Erweiterter guter Glaube (§ 366 Abs. 1 HGB i.V.m. § 932 Abs. 2 BGB): Geschützt ist neben dem guten Glauben an das Eigentum auch der gute Glaube an die Verfügungsbefugnis des Kaufmanns! (Grobe Fahrlässigkeit schadet – insb. bei erkennbarem verlängertem Eigentumsvorbehalt mit Abtretungsverbot oder Vorauszahlung!)\n  4. Kein Abhandenkommen (§ 935 Abs. 1 BGB – Ausnahme § 935 Abs. 2 BGB)",
      "source": "§ 366 Abs. 1 HGB, §§ 929, 932–935 BGB; Schlegel, Handelsrecht im Überblick (2017), F. III. (S. 84–85); BGH NJW 1999, 425"
    },
    {
      "id": "hr_sc_04",
      "title": "Haftung bei Fortführung eines Unternehmens (§ 25 Abs. 1 S. 1 HGB)",
      "body": "I. Bestehen eines Handelsgeschäfts (kaufmännisches Unternehmen)\n  1. Der bisherige Inhaber betrieb ein vollkaufmännisches Handelsgewerbe (§§ 1–6 HGB – nicht bloßes Kleingewerbe ohne Eintragung!)\n\nII. Erwerb des Handelsgeschäfts unter Lebenden (§ 25 Abs. 1 S. 1 HGB)\n  1. Wechsel in der tatsächlichen Unternehmensträgerschaft unter Lebenden (z. B. Kauf, Pacht, Nießbrauch, Rückübernahme durch Verpächter; nicht Erbfall → dort § 27 HGB!)\n  2. Mängel im schuldrechtlichen Übernahmevertrag sind unerheblich (es genügt die faktische Übernahme und Fortführung des Unternehmens im wesentlichen Bestand!)\n\nIII. Fortführung des Handelsgeschäfts und der bisherigen Firma (§ 25 Abs. 1 S. 1 HGB)\n  1. Tatsächliche Fortführung des Unternehmens im wesentlichen Bestand (keine Stilllegung)\n  2. Fortführung der bisherigen Firma zumindest „im Kern“ (prägender Teil, mit dem der Verkehr das Unternehmen gleichsetzt – Nachfolge- oder Rechtsformzusätze wie „GmbH“ oder „Inh.“ schaden nicht; bloße Geschäfts- oder Etablissementbezeichnung genügt nach BGH nicht!)\n\nIV. Im Betrieb des Geschäfts begründete Altverbindlichkeit des früheren Inhabers\n  1. Rechtsgrund der Verbindlichkeit wurde vor dem Unternehmensübergang im Rahmen des Geschäftsbetriebs (§§ 343, 344 HGB) gelegt (erfasst auch Mängel-, Delikts-, Bereicherungs-, Unterlassungs- und Steuerschulden)\n\nV. Kein wirksamer Haftungsausschluss (§ 25 Abs. 2 HGB)\n  1. Abweichende Vereinbarung zwischen Veräußerer und Erwerber ist Dritten gegenüber nur wirksam, wenn sie im Handelsregister eingetragen und bekannt gemacht oder dem Dritten mitgeteilt worden ist\n\nVI. Rechtsfolgen\n  1. Gesetzlicher Schuldbeitritt des Erwerbers mit unbeschränkter persönlicher Haftung (Gesamtschuld mit Altschuldner, §§ 421, 427 BGB; 5-jährige Nachhaftungsbegrenzung für Altinhaber nach § 26 HGB!)\n  2. Bei Einwilligung in Firmenfortführung: Forderungsübergangsfiktion gegenüber Schuldnern (§ 25 Abs. 1 S. 2 HGB)",
      "source": "§§ 25, 26 HGB; Schlegel, Handelsrecht im Überblick (2017), E. II. 1. c) (S. 64–71); BGH NJW 2006, 1001"
    },
    {
      "id": "hr_sc_05",
      "title": "Haftung beim Eintritt in das Geschäft des Einzelkaufmanns (§ 28 Abs. 1 S. 1 HGB)",
      "body": "I. Bestehen eines einzelkaufmännischen Handelsgeschäfts (§ 28 Abs. 1 S. 1 HGB)\n  1. Bisheriger Inhaber war Einzelkaufmann (§§ 1–5 HGB – analoge Anwendung auf nichtkaufmännische Einzelunternehmer / Gründung einer GbR vom BGH grds. abgelehnt!)\n\nII. Eintritt einer Person als persönlich haftender Gesellschafter oder Kommanditist\n  1. Gründung einer Personenhandelsgesellschaft (OHG oder KG) zwischen dem bisherigen Einzelkaufmann und dem Eintretenden zur Fortführung des Geschäfts (Abgrenzung zu § 130 HGB: Eintritt in bereits bestehende OHG/KG; nicht anwendbar bei Einbringung in eine GmbH!)\n  2. Besonderheit gegenüber § 25 HGB: Haftung tritt unabhängig davon ein, ob die bisherige Firma fortgeführt wird oder nicht!\n\nIII. Im Betrieb des Geschäfts begründete Altverbindlichkeit des früheren Einzelkaufmanns\n  1. Rechtsgrund vor dem Eintritt im Geschäftsbetrieb gelegt (Achtung BGH: Kein automatischer Übergang ganzer Vertragsverhältnisse wie eines Mietvertrags ohne Zustimmung des Vermieters!)\n\nIV. Kein wirksamer Haftungsausschluss (§ 28 Abs. 2 HGB)\n  1. Abweichende Vereinbarung wirkt Dritten gegenüber nur bei Eintragung und Bekanntmachung im Handelsregister oder Mitteilung an den Dritten\n\nV. Rechtsfolgen\n  1. Gesetzlicher Schuldbeitritt der neu entstandenen OHG/KG für alle Altverbindlichkeiten (§ 28 Abs. 1 S. 1 HGB)\n  2. Persönliche Haftung der Gesellschafter nach § 126 HGB (früher § 128 HGB) bzw. § 171 HGB (Kommanditist bis zur Haftsumme); Altinhaber bleibt verpflichtet (§ 28 Abs. 3 i.V.m. § 26 HGB)\n  3. Forderungsübergangsfiktion gegenüber Schuldnern (§ 28 Abs. 1 S. 2 HGB)",
      "source": "§ 28 HGB; Schlegel, Handelsrecht im Überblick (2017), E. II. 3. (S. 72–75); BGH NJW 2004, 836"
    },
    {
      "id": "hr_sc_06",
      "title": "Handlungsvollmacht (§ 54 HGB) und Ladenangestellter (§ 56 HGB)",
      "body": "I. Handlungsvollmacht (§ 54 HGB)\n  1. Erteilung durch Kaufmann, Prokuristen oder (unterbevollmächtigten) Handlungsbevollmächtigten (formfrei, ausdrücklich oder konkludent; nicht ins Handelsregister eintragungsfähig!)\n  2. Gesetzlich typisierter Umfang (§ 54 Abs. 1 HGB – General-, Art- oder Spezialhandlungsvollmacht): Alle Geschäfte und Rechtshandlungen, die der Betrieb eines derartigen Handelsgewerbes oder die Vornahme derartiger Geschäfte gewöhnlich mit sich bringt\n  3. Gesetzliche Schranken (§ 54 Abs. 2 HGB): Keine Veräußerung/Belastung von Grundstücken, keine Wechselverbindlichkeiten, keine Darlehensaufnahme, keine Prozessführung ohne besondere Befugnis\n  4. Sonstige Beschränkungen (§ 54 Abs. 3 HGB): Wirken gegen Dritte nur bei positiver Kenntnis oder fahrlässiger Unkenntnis (Kennenmüssen!)\n\nII. Vollmacht des Ladenangestellten (§ 56 HGB – gesetzliche Rechtsscheinvollmacht)\n  1. Vertretener ist Kaufmann (analoge Anwendung auf Kleingewerbetreibende nach h.M. geboten!)\n  2. Laden oder offenes Warenlager (für das Publikum zugänglicher Verkaufsraum)\n  3. Vertreter ist dort angestellt (mit Wissen und Wollen des Inhabers im Laden tätig – kein Arbeitsvertrag zwingend nötig)\n  4. Gewöhnliche (branchenübliche) Verkäufe oder Empfangnahmen von Sachen/Willenserklärungen (nur Verkauf, nicht Einkauf!)\n  5. Gutgläubigkeit des Dritten (einfache Fahrlässigkeit schadet, § 54 Abs. 3 HGB analog)",
      "source": "§§ 54, 56 HGB; Schlegel, Handelsrecht im Überblick (2017), Annex b) (S. 100–101); BGH NJW 1988, 2109"
    },
    {
      "id": "hr_sc_07",
      "title": "Ist-Kaufmann (§ 1 Abs. 1, Abs. 2 HGB)",
      "body": "I. Betrieb eines Gewerbes (§ 1 Abs. 1 HGB)\n  1. Selbstständige Tätigkeit (rechtliche Selbstständigkeit i.S.v. § 84 Abs. 1 S. 2 HGB – nicht weisungsgebundener Arbeitnehmer)\n  2. Nach außen erkennbare (offene) Tätigkeit (nicht rein privat, z. B. private Börsenspekulation)\n  3. Planmäßige, auf gewisse Dauer und eine unbestimmte Vielzahl von Geschäften angelegte Tätigkeit (Abgrenzung zur bloßen Verwaltung eigenen Vermögens)\n  4. Gewinnerzielungsabsicht (Absicht genügt; nach h.M. bei privater Entgeltlichkeit vermutet; keine bloße Kostendeckung/Gemeinnützigkeit)\n  5. Kein freier Beruf (z. B. Rechtsanwalt, Arzt, Steuerberater, Wirtschaftsprüfer – historisch ausgenommen; bei Mischtätigkeit Schwerpunkt entscheidend)\n  6. Unerlaubtheit / fehlende gewerberechtliche Erlaubnis steht Kaufmannseigenschaft nicht entgegen (§ 7 HGB)\n\nII. Erforderlichkeit eines in kaufmännischer Weise eingerichteten Geschäftsbetriebs (§ 1 Abs. 2 HGB)\n  1. Gesetzliche Vermutung für das Vorliegen eines Handelsgewerbes („es sei denn...“)\n  2. Gesamtbild nach Art und Umfang der Geschäftstätigkeit (entscheidend ist die objektive Erforderlichkeit, nicht das tatsächliche Vorhandensein kaufmännischer Einrichtungen wie Buchführung, Inventarisierung, Personal, Kredite)\n    a) Qualitative Kriterien: Organisationsstruktur, Zahl der Betriebsstätten, Mitarbeiterzahl, Kreditinanspruchnahme, Vielfalt/Internationalität der Geschäftsbeziehungen\n    b) Quantitative Kriterien: Jahresumsatz (Richtwert oft ab ca. 250.000 €–500.000 €, nicht allein entscheidend!), Kapitaleinsatz, Zahl der Geschäftsabschlüsse, Lagerhaltung\n\nIII. Betreiben des Handelsgewerbes (§ 1 Abs. 1 HGB)\n  1. Kaufmann ist derjenige, in dessen Namen das Gewerbe betrieben wird (wer berechtigt und persönlich verpflichtet wird – nicht Insolvenzverwalter, nicht GmbH-Geschäftsführer!)\n\nIV. Rechtsfolge\n  1. Automatische Kaufmannseigenschaft kraft Gesetzes (Eintragung im Handelsregister wirkt nur deklaratorisch!)",
      "source": "§§ 1, 7 HGB; Schlegel, Handelsrecht im Überblick (2017), B. III. 1. (S. 18–27)"
    },
    {
      "id": "hr_sc_08",
      "title": "Negative Publizität des Handelsregisters (§ 15 Abs. 1 HGB)",
      "body": "I. Eintragungspflichtige Tatsache (§ 15 Abs. 1 HGB)\n  1. Gesetzlich vorgeschriebene einzutragende Tatsache (z. B. Erlöschen der Prokura § 53 Abs. 2, Ausscheiden eines Gesellschafters, Änderung der Vertretungsmacht – nicht bloß eintragungsfähige Tatsachen und nicht die Handlungsvollmacht!)\n\nII. Nichteintragung und/oder Nichtbekanntmachung der Tatsache (§ 15 Abs. 1 HGB)\n  1. Tatsache wurde im maßgeblichen Zeitpunkt des Geschäfts weder eingetragen noch nach § 10 HGB bekannt gemacht (bzw. nur eines von beiden fehlt)\n  2. Nach h.M. keine Voreintragung erforderlich (z. B. Widerruf einer nie eingetragenen Prokura oder fehlende Firmeneintragung)\n  3. Keine Zurechenbarkeit/Veranlassung erforderlich (allgemeines Organisationsrisiko des Kaufmanns – gilt nach BGH auch zulasten nicht voll Geschäftsfähiger!)\n\nIII. Gutgläubigkeit des Dritten (§ 15 Abs. 1 a.E. HGB)\n  1. Nur positive Kenntnis des Dritten von der einzutragenden Tatsache schadet (grobe Fahrlässigkeit schadet nicht!; Zurechnung fremden Wissens über § 166 Abs. 1 BGB möglich)\n\nIV. Geschäftsverkehr & abstrakte Kausalität\n  1. Handeln im rechtsgeschäftlichen Verkehr (nicht im reinen Deliktsrecht und nicht im Gesellschaftsinnenverhältnis!)\n  2. Abstraktes Vertrauen genügt (tatsächliche Einsichtnahme in das Handelsregister ist nicht erforderlich; es genügt die abstrakte Möglichkeit, das geschäftliche Verhalten darauf einzurichten)\n\nV. Rechtsfolge\n  1. Der Eintragungspflichtige kann dem Dritten die nicht eingetragene/bekannt gemachte Tatsache nicht entgegensetzen (Wahlrecht des Dritten zwischen Registerlage und wahrer Rechtslage – nach BGH sogar selektiv nach der sog. Rosinentheorie!)",
      "source": "§ 15 Abs. 1 HGB; Schlegel, Handelsrecht im Überblick (2017), C. II. 1. (S. 40–44, 51); BGHZ 65, 309"
    },
    {
      "id": "hr_sc_09",
      "title": "Positive Publizität bei falscher Bekanntmachung (§ 15 Abs. 3 HGB) & allgemeine Rechtsscheingrundsätze",
      "body": "I. Positive Publizität nach § 15 Abs. 3 HGB („Reden der Bekanntmachung“)\n  1. Einzutragende (eintragungspflichtige) Tatsache\n  2. Unrichtige Bekanntmachung (Abweichung der Bekanntmachung von der wahren Rechtslage):\n    a) Erfasst: Richtige Eintragung + falsche Bekanntmachung; nach h.M. auch falsche Eintragung + falsche Bekanntmachung sowie fehlende Eintragung + falsche Bekanntmachung\n    b) Nicht erfasst: Falsche Eintragung + richtige oder fehlende Bekanntmachung (→ dort nur allgemeine Rechtsscheingrundsätze!)\n  3. Zurechenbarkeit / Veranlassung durch den Betroffenen (nach h.L. ungeschriebene Voraussetzung zum Schutz Unbeteiligter; umstr. bei Minderjährigen)\n  4. Gutgläubigkeit des Dritten: Nur positive Kenntnis der Unrichtigkeit schadet (§ 15 Abs. 3 a.E. HGB)\n  5. Geschäftsverkehr & abstraktes Vertrauen (tatsächliche Einsichtnahme nicht erforderlich)\n  6. Rechtsfolge: Dritter kann sich gegenüber demjenigen, in dessen Angelegenheiten die Tatsache einzutragen war, auf die bekannt gemachte Tatsache berufen\n\nII. Auffangprüfung: Allgemeine Rechtsscheingrundsätze (bei falscher Eintragung ohne falsche Bekanntmachung)\n  1. Rechtsscheinsetzung durch falsche Eintragung im Handelsregister\n  2. Zurechenbarkeit (Veranlassung durch falsche Anmeldung oder schuldhafte Nichtbeseitigung)\n  3. Gutgläubigkeit des Dritten (hier schadet auch grobe Fahrlässigkeit!)\n  4. Konkrete Kausalität: Tatsächliche Einsichtnahme in das Handelsregister und darauf beruhende Disposition des Dritten erforderlich!",
      "source": "§ 15 Abs. 3 HGB; Schlegel, Handelsrecht im Überblick (2017), C. II. 3.–4. (S. 46–51)"
    },
    {
      "id": "hr_sc_10",
      "title": "Prokura – Erteilung, Umfang und Erlöschen (§§ 48–53 HGB)",
      "body": "I. Wirksame Erteilung der Prokura (§ 48 Abs. 1 HGB)\n  1. Erklärender ist Inhaber des Handelsgeschäfts (Kaufmann §§ 1–6 HGB) oder sein gesetzlicher Vertreter (kein Kleingewerbetreibender, kein Prokurist!)\n  2. Ausdrückliche, empfangsbedürftige Willenserklärung (konkludente Erteilung ausgeschlossen!; gegenüber Prokurist oder Drittem/Öffentlichkeit)\n  3. Eintragung im Handelsregister (§ 53 Abs. 1 HGB) wirkt nur deklaratorisch (relevant aber für § 15 HGB!)\n\nII. Gesetzlich fixierter Umfang der Vertretungsmacht (§ 49 HGB)\n  1. Alle Arten von gerichtlichen und außergerichtlichen Geschäften und Rechtshandlungen, die der Betrieb irgendeines (!) Handelsgewerbes mit sich bringt (§ 49 Abs. 1 HGB)\n  2. Gesetzliche Grenzen:\n    a) Grundstücksklausel (§ 49 Abs. 2 HGB): Keine Veräußerung oder Belastung von Grundstücken ohne besondere Befugnis (Erwerb – auch belasteter Grundstücke – ist jedoch zulässig!)\n    b) Prinzipalgeschäfte (dem Inhaber vorbehalten, z. B. Erteilung von Prokura § 48 Abs. 1, Bilanzunterzeichnung, Handelsregisteranmeldung der Firma)\n    c) Grundlagengeschäfte (z. B. Geschäftsaufgabe, Veräußerung des Unternehmens, Insolvenzantrag, Anmeldung des Ausscheidens eines GmbH-Geschäftsführers)\n\nIII. Unbeschränkbarkeit im Außenverhältnis (§ 50 HGB)\n  1. Beschränkungen des Umfangs sind Dritten gegenüber unwirksam (§ 50 Abs. 1, 2 HGB – Ausnahme: Filialprokura § 50 Abs. 3 HGB, Gesamtprokura § 48 Abs. 2 HGB)\n  2. Schranke nur bei Kollusion (§ 138 BGB) oder evidentem Missbrauch der Vertretungsmacht (§ 242 BGB / §§ 177 ff. BGB analog)\n\nIV. Kein Erlöschen der Prokura (§ 52 HGB)\n  1. Jederzeitiger Widerruf (§ 52 Abs. 1 HGB – Ausnahme: gesellschaftsvertragliche Kommanditisten-Prokura nur aus wichtigem Grund), Ende des Grundverhältnisses (§ 168 BGB) oder Tod des Prokuristen (nicht aber Tod des Inhabers, § 52 Abs. 3 HGB!)\n  2. Bei nicht eingetragenem/bekannt gemachtem Erlöschen stets § 15 Abs. 1 HGB prüfen!",
      "source": "§§ 48–53 HGB; Schlegel, Handelsrecht im Überblick (2017), Annex a) (S. 96–100)"
    },
    {
      "id": "hr_sc_11",
      "title": "Rügeobliegenheit (§ 377 HGB)",
      "body": "I. Beiderseitiger Handelskauf (§ 377 Abs. 1 HGB)\n  1. Kaufvertrag über Waren/Wertpapiere (oder Werklieferungsvertrag über bewegliche Sachen, § 381 Abs. 2 HGB)\n  2. Beide Parteien sind Kaufleute (§§ 1–6 HGB) und der Vertrag ist für beide ein Handelsgeschäft (§§ 343, 344 HGB)\n\nII. Ablieferung der Ware (§ 377 Abs. 1 HGB)\n  1. Verbringen der Ware in den Machtbereich des Käufers, sodass dieser sie untersuchen kann (beim Streckengeschäft: Ablieferung an den Endabnehmer maßgeblich!)\n\nIII. Mangel der Ware (§ 434 BGB)\n  1. Sachmangel (inkl. aliud-Lieferung und Zuwenig-Lieferung; nach h.M. auch Mehrlieferung; keine Anwendung bei Rechtsmängeln nach § 435 BGB!)\n\nIV. Kein Ausschluss der Rügeobliegenheit\n  1. Keine Arglist des Verkäufers (§ 377 Abs. 5 HGB – arglistiges Verschweigen des Mangels)\n  2. Kein wirksamer vertraglicher Ausschluss / Verzicht (in AGB vollständige Abbedingung bei erkennbaren Mängeln nach BGH unwirksam, § 307 Abs. 2 Nr. 1 BGB)\n\nV. Verletzung der Untersuchungs- und Rügeobliegenheit (§ 377 Abs. 1, 3, 4 HGB)\n  1. Offener Mangel (bei ordnungsgemäßem Geschäftsgang tunlicher Untersuchung erkennbar – bei Massengütern repräsentative Stichproben!): Unverzügliche (§ 121 Abs. 1 S. 1 BGB) Untersuchung nach Ablieferung und unverzügliche Mängelanzeige (bei sofort erkennbarem Mangel i.d.R. 1–2 Tage!)\n  2. Verdeckter Mangel (§ 377 Abs. 3 HGB): Unverzügliche Anzeige sofort nach Entdeckung\n  3. Anforderungen an die Rüge: Formlose, empfangsbedürftige geschäftsähnliche Handlung mit konkreter Bezeichnung des Mangels (Angabe der geltend gemachten Rechte nicht nötig); rechtzeitige Absendung genügt (§ 377 Abs. 4 HGB – Transportrisiko beim Verkäufer!)\n\nVI. Rechtsfolge (§ 377 Abs. 2, 3 HGB)\n  1. Genehmigungsfiktion hinsichtlich des nicht rechtzeitig gerügten Mangels → vollständiger Verlust aller kaufrechtlichen Mängelrechte (§ 437 BGB) sowie konkurrierender c.i.c. und § 119 Abs. 2 BGB!\n  2. Unberührt bleiben Deliktsrecht (§§ 823 ff. BGB), Produkthaftung (§ 1 ProdHG) und mangelunabhängige Nebenpflichtverletzungen",
      "source": "§§ 377, 381 HGB; Schlegel, Handelsrecht im Überblick (2017), G. IV. (S. 89–95)"
    },
    {
      "id": "hr_sc_12",
      "title": "Scheinkaufmann (Lehre vom Scheinkaufmann)",
      "body": "I. Rechtsscheintatbestand (Rechtsscheingrundlage)\n  1. Ausdrückliche oder konkludente Erklärung bzw. Verhalten, aus dem der Rechtsverkehr auf die Kaufmannseigenschaft schließen darf (z. B. Auftreten mit Zusatz „e.K.“, Erteilung einer „Prokura“, Auftreten als „KG“ bei bloßer GbR)\n\nII. Zurechenbarkeit des Rechtsscheins (Veranlassung)\n  1. Betroffener hat den Rechtsschein durch eigenes Verhalten positiv veranlasst, gekannt und geduldet oder schuldhaft nicht beseitigt\n  2. Ausschluss bei nicht voll Geschäftsfähigen (Minderjährigenschutz geht dem Verkehrsschutz vor!)\n\nIII. Gutgläubigkeit / Schutzbedürftigkeit des Dritten\n  1. Dritter hat weder positive Kenntnis noch grob fahrlässige Unkenntnis von der wahren Rechtslage (Beweislast beim Veranlasser)\n\nIV. Handeln in Kenntnis des Rechtsscheins & Kausalität\n  1. Dritter kannte den Rechtsscheintatbestand und traf gerade im Vertrauen hierauf eine geschäftliche Disposition\n\nV. Rechtsfolge\n  1. Der Scheinkaufmann muss sich gegenüber dem gutgläubigen Dritten wie ein Kaufmann behandeln lassen (z. B. formfreie Bürgschaft § 350 HGB, § 377 HGB)\n  2. Rechtsschein wirkt nur zugunsten (nicht zulasten!) des gutgläubigen Dritten und nur relativ zwischen diesen Beteiligten",
      "source": "Allgemeine Rechtsscheingrundsätze (§ 242 BGB); Schlegel, Handelsrecht im Überblick (2017), B. III. 6. (S. 33–35)"
    },
    {
      "id": "hr_sc_13",
      "title": "Schweigen des Kaufmanns auf Geschäftsbesorgungsanträge (§ 362 Abs. 1 HGB)",
      "body": "I. Empfänger ist Kaufmann (§§ 1–6 HGB) mit Geschäftsbesorgungsgewerbe (§ 362 Abs. 1 S. 1 HGB)\n  1. Gewerbebetrieb bringt die Besorgung von Geschäften für andere mit sich (selbstständige wirtschaftliche Tätigkeit für andere, z. B. Bank, Spediteur, Kommissionär, Lagerhalter, Frachtführer)\n\nII. Vorliegen einer geschäftlichen Nähebeziehung\n  1. Bestehende Geschäftsverbindung mit dem Antragenden (§ 362 Abs. 1 S. 1 HGB) oder\n  2. Vorheriges Erbieten gegenüber dem Antragenden zur Besorgung solcher Geschäfte (§ 362 Abs. 1 S. 2 HGB)\n\nIII. Zugang eines Antrags über die Besorgung solcher Geschäfte (§ 145, § 130 BGB)\n  1. Antrag muss in den sachlichen Rahmen des Geschäftsbesorgungsgewerbes fallen\n\nIV. Schweigen des Kaufmanns (keine unverzügliche Ablehnung)\n  1. Kaufmann lehnt den Antrag nicht unverzüglich (§ 121 Abs. 1 S. 1 BGB) ab\n\nV. Rechtsfolge\n  1. Das Schweigen gilt kraft Gesetzes als Annahme des Antrags (§ 362 Abs. 1 S. 1 HGB – gesetzliche Ausnahme vom Grundsatz, dass Schweigen keinen Erklärungswert hat!)",
      "source": "§ 362 Abs. 1 HGB; Schlegel, Handelsrecht im Überblick (2017), F. I. 2. b) (S. 78)"
    },
    {
      "id": "hr_sc_14",
      "title": "Vertragsschluss durch Schweigen auf ein kaufmännisches Bestätigungsschreiben (§ 346 HGB / Gewohnheitsrecht)",
      "body": "I. Persönlicher und sachlicher Anwendungsbereich\n  1. Persönlich: Empfänger ist Kaufmann (§§ 1–6 HGB) oder nimmt wie ein Kaufmann in größerem Umfang selbstständig am Geschäftsverkehr teil (z. B. Kleingewerbetreibende, Freiberufler, gewerbliche GbR); Absender darf erwarten, dass ihm gegenüber nach kaufmännischer Sitte verfahren wird\n  2. Sachlich: Geschäft fällt in die geschäftliche/berufliche Sphäre (§§ 343, 344 HGB)\n\nII. Vorausgegangene Vertragsverhandlungen\n  1. Mündliche, telefonische, per Fax oder E-Mail geführte Vertragsverhandlungen (kein Raum bei rein schriftlich fixiertem Vertragsschluss!)\n  2. Abgrenzung zur Auftragsbestätigung: Diese ist Annahme eines Angebots (Abweichungen fallen unter § 150 Abs. 2 BGB, nicht KBS!)\n\nIII. Bestätigungsschreiben & alsbaldiger Zugang\n  1. Schreiben will einen bereits geschlossenen Vertrag (deklaratorisches KBS) oder einen nach Auffassung des Absenders zustande gekommenen Vertrag (konstitutives KBS) fixieren\n  2. Unmittelbare Absendung und alsbaldiger Zugang beim Empfänger (§ 130 BGB; Richtwert max. ca. 14 Tage)\n\nIV. Schutzwürdigkeit / Redlichkeit des Absenders\n  1. Absender handelt redlich (keine Arglist!) und weicht nicht so weit vom Verhandlungsergebnis ab, dass er vernünftigerweise nicht mit der Billigung des Empfängers rechnen durfte\n\nV. Kein unverzüglicher Widerspruch des Empfängers\n  1. Empfänger widerspricht nicht unverzüglich (§ 121 Abs. 1 BGB – im Handelsverkehr regelmäßig 1–3 Tage; 1 Woche ist meist zu spät!)\n  2. Ausnahme: Sich kreuzende, inhaltlich abweichende Bestätigungsschreiben (dann kein Widerspruch erforderlich!)\n\nVI. Rechtsfolge\n  1. Vertrag kommt mit dem Inhalt des kaufmännischen Bestätigungsschreibens zustande bzw. gilt mit diesem Inhalt als vereinbart (Anfechtung wegen Irrtums über die Bedeutung des Schweigens ausgeschlossen!)",
      "source": "§ 346 HGB / Gewohnheitsrecht; Schlegel, Handelsrecht im Überblick (2017), F. I. 2. c) (S. 79–82)"
    }
  ],
  "definitionen": [
    {
      "id": "hr_def_01",
      "title": "Asset Deal (§ 453 Abs. 1 Alt. 2 BGB)",
      "body": "Unternehmenskauf in Form des Erwerbs der einzelnen zum Unternehmen gehörenden Vermögensgegenstände (Sachen, Rechte, Verträge, Know-how). Während das Verpflichtungsgeschäft einheitlich ist (§§ 453 Abs. 1, 433 BGB), muss jeder Gegenstand dinglich einzeln nach seinen jeweiligen Vorschriften übertragen werden (Spezialitätsprinzip).",
      "source": "§§ 453 Abs. 1, 433 BGB; Schlegel, Handelsrecht im Überblick (2017), E. II. 1. (S. 59–64)"
    },
    {
      "id": "hr_def_02",
      "title": "Begriff der positiven Publizität (§ 15 Abs. 3 HGB)",
      "body": "Schutz des Vertrauens des Rechtsverkehrs in das „Reden der Bekanntmachung“: Ist eine einzutragende Tatsache unrichtig bekannt gemacht worden, kann sich ein gutgläubiger Dritter (dem nur positive Kenntnis schadet) gegenüber demjenigen, in dessen Angelegenheiten die Tatsache einzutragen war, auf die bekannt gemachte Tatsache berufen.",
      "source": "§ 15 Abs. 3 HGB; Schlegel, Handelsrecht im Überblick (2017), C. II. 3. (S. 39, 46–48, 51)"
    },
    {
      "id": "hr_def_03",
      "title": "Erwerb eines Handelsgeschäfts (§ 25 Abs. 1 HGB)",
      "body": "Jeder Wechsel in der tatsächlichen Trägerschaft eines kaufmännischen Unternehmens unter Lebenden (z. B. durch Kauf, Pacht, Nießbrauch, Rückübernahme durch den Verpächter oder Franchise-Wechsel – selbst bei Mängeln des schuldrechtlichen Übernahmevertrags!).",
      "source": "§ 25 Abs. 1 S. 1 HGB; Schlegel, Handelsrecht im Überblick (2017), E. II. 1. c) bb) (4) (S. 65–66)"
    },
    {
      "id": "hr_def_04",
      "title": "Firma (§ 17 Abs. 1 HGB) & Grundsatz der Firmenwahrheit (§ 18 Abs. 2 HGB)",
      "body": "Firma ist der Handelsname eines Kaufmanns, unter dem er seine Geschäfte betreibt, die Unterschrift abgibt sowie klagen und verklagt werden kann (§ 17 HGB). Firmenwahrheit (§ 18 Abs. 2 HGB): Die Firma darf keine Angaben enthalten, die ersichtlich geeignet sind, über wesentliche geschäftliche Verhältnisse irrezuführen.",
      "source": "§§ 17, 18 Abs. 2 HGB; Schlegel, Handelsrecht im Überblick (2017), D. I.–II. (S. 54–57)"
    },
    {
      "id": "hr_def_05",
      "title": "Firmenfortführung (§ 25 Abs. 1 HGB)",
      "body": "Weiterverwendung der bisherigen Firma des Veräußerers zumindest „im Kern“ (prägender Bestandteil, mit dem der Verkehr das Unternehmen gleichsetzt); bloße Änderungen von Rechtsform- oder Nachfolgezusätzen schaden nicht, wohl aber das bloße Fortführen einer Etablissement- oder Geschäftsbezeichnung.",
      "source": "§ 25 Abs. 1 S. 1 HGB; Schlegel, Handelsrecht im Überblick (2017), E. II. 1. c) bb) (5) (S. 65–68); BGH NJW 2006, 1001"
    },
    {
      "id": "hr_def_06",
      "title": "Fixhandelskauf (§ 376 HGB)",
      "body": "Handelskauf, bei dem die Leistung eines Teils genau zu einer fest bestimmten Zeit oder innerhalb einer fest bestimmten Frist bewirkt werden soll (Folge: sofortiger Rücktritt oder Verzugsschadensersatz; Erfüllung nach Fristablauf nur bei sofortiger Anzeige!).",
      "source": "§ 376 Abs. 1 HGB; Schlegel, Handelsrecht im Überblick (2017), G. III. (S. 88–89)"
    },
    {
      "id": "hr_def_07",
      "title": "Form-Kaufmann (§ 6 Abs. 2 HGB)",
      "body": "Gesellschaften, die allein kraft ihrer Rechtsform (unabhängig davon, ob sie ein Handelsgewerbe betreiben) nach ihrer Eintragung im Handelsregister stets Kaufleute sind: AG (§ 3 AktG), KGaA (§ 278 Abs. 3 AktG), GmbH/UG (§ 13 Abs. 3 GmbHG) und eingetragene Genossenschaft (§ 17 Abs. 2 GenG).",
      "source": "§ 6 Abs. 2 HGB, § 3 AktG, § 13 Abs. 3 GmbHG, § 17 Abs. 2 GenG; Schlegel, Handelsrecht im Überblick (2017), B. III. 4. (S. 29–31)"
    },
    {
      "id": "hr_def_08",
      "title": "Gewerbe (§ 1 HGB)",
      "body": "Jede selbstständige, offene (nach außen erkennbare), planmäßige (auf gewisse Dauer und Vielzahl von Geschäften angelegte), nicht hoheitliche Tätigkeit in Gewinnerzielungsabsicht, mit Ausnahme der historisch ausgenommenen freien Berufe.",
      "source": "§ 1 HGB; Schlegel, Handelsrecht im Überblick (2017), B. III. 1. b) aa) (S. 18–21)"
    },
    {
      "id": "hr_def_09",
      "title": "Gewinnerzielung (§ 1 HGB)",
      "body": "Die innere Absicht, durch die geschäftliche Tätigkeit einen Überschuss der Einnahmen über die Ausgaben zu erzielen (Gewinnerzielungsabsicht; ob tatsächlich Gewinn entsteht, ist unerheblich; reine Kostendeckung oder Gemeinnützigkeit genügt nicht).",
      "source": "§ 1 HGB; Schlegel, Handelsrecht im Überblick (2017), B. III. 1. b) aa) (4) (S. 20)"
    },
    {
      "id": "hr_def_10",
      "title": "Handelsbrauch (§ 346 HGB)",
      "body": "Die im Handelsverkehr unter Kaufleuten tatsächlich geübte, allgemein anerkannte und über einen gewissen Zeitraum verfestigte Verkehrssitte, die für die Auslegung von Willenserklärungen sowie für die rechtliche Bedeutung von Handlungen und Unterlassungen maßgeblich ist.",
      "source": "§ 346 HGB; Schlegel, Handelsrecht im Überblick (2017), A. III. & F. I. 3. (S. 13, 82)"
    },
    {
      "id": "hr_def_12",
      "title": "Handelsgeschäft (§ 343 Abs. 1 HGB)",
      "body": "Alle Geschäfte eines Kaufmanns, die zum Betrieb seines Handelsgewerbes gehören (Vermutung nach § 344 Abs. 1 HGB; Unterscheidung in einseitige und beiderseitige Handelsgeschäfte, § 345 HGB).",
      "source": "§§ 343–345 HGB (Legaldefinition); Schlegel, Handelsrecht im Überblick (2017), F. I. 1. (S. 77)"
    },
    {
      "id": "hr_def_11",
      "title": "Handelsgeschäft (§§ 25–28 HGB)",
      "body": "Im Sinne der §§ 25–28 HGB (Unternehmensrecht): Das kaufmännische Unternehmen als organisatorisch-wirtschaftliche Einheit aus personellen und sachlichen Mitteln (im Unterschied zum einzelnen Rechtsgeschäft nach § 343 HGB!).",
      "source": "§§ 25–28 HGB; Schlegel, Handelsrecht im Überblick (2017), E. I.–II. (S. 59, 64)"
    },
    {
      "id": "hr_def_13",
      "title": "Handelsgesellschaft (§ 6 Abs. 1 HGB)",
      "body": "Alle Gesellschaften, die als solche in das Handelsregister eingetragen werden (AG, KGaA, GmbH, OHG, KG und EWIV – nicht aber GbR, Partnerschaftsgesellschaft, stille Gesellschaft, Verein oder Stiftung); für sie gelten die kaufmännischen Vorschriften des HGB.",
      "source": "§ 6 Abs. 1 HGB; Schlegel, Handelsrecht im Überblick (2017), B. III. 4. b) (S. 30–31)"
    },
    {
      "id": "hr_def_14",
      "title": "Handelsgewerbe (§ 1 Abs. 2 HGB)",
      "body": "Jeder Gewerbebetrieb, es sei denn, dass das Unternehmen nach Art oder Umfang einen in kaufmännischer Weise eingerichteten Geschäftsbetrieb nicht erfordert (gesetzliche Vermutung für das Handelsgewerbe).",
      "source": "§ 1 Abs. 2 HGB (Legaldefinition); Schlegel, Handelsrecht im Überblick (2017), B. III. 1. b) bb) (S. 22–24)"
    },
    {
      "id": "hr_def_15",
      "title": "Handelsvertreter (§ 84 Abs. 1 HGB)",
      "body": "Wer als selbstständiger Gewerbetreibender ständig damit betraut ist, für einen anderen Unternehmer Geschäfte zu vermitteln oder in dessen Namen abzuschließen (§ 84 Abs. 1 S. 1 HGB; Abgrenzung zu Kommissionär § 383 HGB, Vertragshändler und Franchisenehmer).",
      "source": "§ 84 Abs. 1 HGB (Legaldefinition); Schlegel, Handelsrecht im Überblick (2017), Annex d) (S. 102–104)"
    },
    {
      "id": "hr_def_16",
      "title": "Handlungsvollmacht (§ 54 Abs. 1 HGB)",
      "body": "Jede im Betrieb eines Handelsgewerbes (formfrei, nicht eintragungsfähig) ohne Erteilung der Prokura eingeräumte Vollmacht, die sich auf alle Geschäfte und Rechtshandlungen erstreckt, die der Betrieb eines derartigen Handelsgewerbes oder die Vornahme derartiger Geschäfte gewöhnlich mit sich bringt.",
      "source": "§ 54 Abs. 1 HGB (Legaldefinition); Schlegel, Handelsrecht im Überblick (2017), Annex b) (S. 100)"
    },
    {
      "id": "hr_def_17",
      "title": "Kapitalgesellschaften als Handelsgesellschaften (§ 6 Abs. 1, Abs. 2 HGB)",
      "body": "Körperschaftlich strukturierte Gesellschaften (GmbH, UG, AG, KGaA), die kraft ihrer Rechtsform stets Handelsgesellschaften und Formkaufleute sind – unabhängig davon, ob sie überhaupt ein Handelsgewerbe betreiben (erst ab Eintragung im Handelsregister; davor ggf. Vor-Gesellschaft als Ist-Kaufmann!).",
      "source": "§ 6 Abs. 1, 2 HGB, § 13 Abs. 3 GmbHG, § 3 AktG; Schlegel, Handelsrecht im Überblick (2017), B. III. 4. (S. 29–31)"
    },
    {
      "id": "hr_def_21",
      "title": "Kaufmännische Einrichtung (§ 1 Abs. 2 HGB)",
      "body": "Organisatorische Vorkehrungen eines kaufmännischen Geschäftsbetriebs – insb. kaufmännische Buchführung, Inventarisierung und Bilanzierung, Aufbewahrung der Korrespondenz, Firmenführung, kaufmännische Vertretung (Prokura), Lohnbuchhaltung und Beschäftigung kaufmännisch vorgebildeten Personals.",
      "source": "§ 1 Abs. 2 HGB; Schlegel, Handelsrecht im Überblick (2017), B. III. 1. b) bb) (S. 22)"
    },
    {
      "id": "hr_def_18",
      "title": "Kaufmann kraft Handelsgewerbe / Ist-Kaufmann (§ 1 Abs. 1 HGB)",
      "body": "Wer ein Handelsgewerbe (§ 1 Abs. 2 HGB) im eigenen Namen betreibt (also aus den Geschäften berechtigt und persönlich verpflichtet wird); er ist automatisch kraft Gesetzes Kaufmann (Handelsregistereintragung nur deklaratorisch).",
      "source": "§ 1 Abs. 1 HGB (Legaldefinition); Schlegel, Handelsrecht im Überblick (2017), B. III. 1. (S. 18, 24–26)"
    },
    {
      "id": "hr_def_19",
      "title": "Kaufmann, Kann- (§ 2 S. 1 HGB)",
      "body": "Ein Kleingewerbetreibender (Gewerbebetrieb, der keinen in kaufmännischer Weise eingerichteten Geschäftsbetrieb erfordert), der die Kaufmannseigenschaft freiwillig durch konstitutive Eintragung seiner Firma in das Handelsregister erwirbt (und durch Löschung wieder aufgeben kann – „Kaufmann mit Rückfahrkarte“).",
      "source": "§ 2 HGB; Schlegel, Handelsrecht im Überblick (2017), B. III. 2. (S. 27–28)"
    },
    {
      "id": "hr_def_20",
      "title": "Kaufmann, kraft Eintragung / Fiktivkaufmann (§ 5 HGB)",
      "body": "Unwiderlegliche gesetzliche Fiktion: Wer überhaupt ein Gewerbe betreibt und unter einer Firma im Handelsregister eingetragen ist, gilt gegenüber jedermann (unabhängig von Gutgläubigkeit!) als Kaufmann – es kann nicht mehr eingewendet werden, das Gewerbe sei kein Handelsgewerbe.",
      "source": "§ 5 HGB; Schlegel, Handelsrecht im Überblick (2017), B. III. 5. (S. 32)"
    },
    {
      "id": "hr_def_22",
      "title": "Kaufmannseigenschaft bei Land- oder Forstwirtschaft (§ 3 Abs. 2 HGB)",
      "body": "Kannkaufmannseigenschaft für Land- und Forstwirte: Anders als beim Kleingewerbe (§ 2 HGB) können Land- und Forstwirte nur dann durch konstitutive Eintragung ins Handelsregister Kaufmann werden, wenn ihr Betrieb nach Art und Umfang einen in kaufmännischer Weise eingerichteten Geschäftsbetrieb erfordert (§ 3 Abs. 2 i.V.m. § 2 HGB).",
      "source": "§ 3 Abs. 2 HGB; Schlegel, Handelsrecht im Überblick (2017), B. III. 3. (S. 28)"
    },
    {
      "id": "hr_def_23",
      "title": "Kleingewerbe (§ 2 S. 1 HGB)",
      "body": "Ein Gewerbebetrieb, der nach Art oder Umfang keinen in kaufmännischer Weise eingerichteten Geschäftsbetrieb erfordert (§ 1 Abs. 2 Hs. 2 HGB) und daher nur durch freiwillige (konstitutive) Eintragung im Handelsregister zum Handelsgewerbe wird.",
      "source": "§§ 1 Abs. 2, 2 S. 1 HGB; Schlegel, Handelsrecht im Überblick (2017), B. III. 2. (S. 27)"
    },
    {
      "id": "hr_def_24",
      "title": "Kontokorrent (§ 355 Abs. 1 HGB)",
      "body": "Geschäftsverbindung (mindestens ein Teil Kaufmann), bei der die beiderseitigen Ansprüche und Leistungen nebst Zinsen in laufende Rechnung gestellt, in regelmäßigen Perioden verrechnet („Lähmung“ der Einzelforderungen) und durch Feststellung des Überschusses (Saldoanerkenntnis = Novation, § 781 BGB) ausgeglichen werden.",
      "source": "§ 355 Abs. 1 HGB; Schlegel, Handelsrecht im Überblick (2017), F. II. (S. 83–84)"
    },
    {
      "id": "hr_def_25",
      "title": "Landwirtschaftliches Unternehmen (§ 3 Abs. 1 HGB)",
      "body": "Ein auf die planmäßige organische Nutzung der Bodenkräfte (Pflanzenbau, Tierzucht, Forstwirtschaft) gerichteter Betrieb, auf den § 1 Abs. 2 HGB kraft gesetzlicher Privilegierung des § 3 Abs. 1 HGB keine Anwendung findet (kein automatischer Ist-Kaufmann!).",
      "source": "§ 3 Abs. 1 HGB; Schlegel, Handelsrecht im Überblick (2017), B. III. 3. (S. 28)"
    },
    {
      "id": "hr_def_26",
      "title": "Negative Publizität bei Eintragung von Prokura (§§ 15 Abs. 1, 53 HGB)",
      "body": "Wird der Widerruf einer Prokura (§ 53 Abs. 2 HGB) nicht im Handelsregister eingetragen und bekannt gemacht, kann der Kaufmann das Erlöschen einem gutgläubigen Dritten wegen § 15 Abs. 1 HGB nicht entgegensetzen – nach h.M. selbst dann nicht, wenn zuvor auch die Erteilung der Prokura nie eingetragen war!",
      "source": "§§ 15 Abs. 1, 53 HGB; Schlegel, Handelsrecht im Überblick (2017), C. II. 1. b) aa) & Annex a) ee) (S. 40–41, 97)"
    },
    {
      "id": "hr_def_27",
      "title": "Negative Publizität des Handelsregisters (§ 15 Abs. 1 HGB)",
      "body": "Vertrauensschutz in das „Schweigen des Handelsregisters“: Solange eine in das Handelsregister einzutragende Tatsache nicht eingetragen und bekannt gemacht ist, kann sie von dem Eintragungspflichtigen einem Dritten nicht entgegengesetzt werden, es sei denn, dass sie diesem positiv bekannt war.",
      "source": "§ 15 Abs. 1 HGB (Legaldefinition); Schlegel, Handelsrecht im Überblick (2017), C. II. 1. (S. 39–41, 51)"
    },
    {
      "id": "hr_def_28",
      "title": "Obliegenheit & Mängelrüge (§ 377 HGB)",
      "body": "Obliegenheit ist keine einklagbare Rechtspflicht, sondern eine Verhaltensanforderung im eigenen Interesse, deren Verletzung zu Rechtsverlusten führt (§ 377 Abs. 2 HGB: Genehmigungsfiktion). Rüge ist die formlose, empfangsbedürftige Mängelanzeige (geschäftsähnliche Handlung), die den konkreten Mangel benennt.",
      "source": "§ 377 Abs. 1–4 HGB; Schlegel, Handelsrecht im Überblick (2017), G. IV. 2. (S. 90, 95)"
    },
    {
      "id": "hr_def_29",
      "title": "Offene Tätigkeit (§ 1 HGB)",
      "body": "Merkmal des Gewerbebegriffs: Die unternehmerische Tätigkeit muss am Markt nach außen für Dritte erkennbar in Erscheinung treten (fehlt bei rein internen oder privaten Geschäften wie privater Börsenspekulation).",
      "source": "§ 1 HGB; Schlegel, Handelsrecht im Überblick (2017), B. III. 1. b) aa) (2) (S. 19)"
    },
    {
      "id": "hr_def_30",
      "title": "Personengesellschaften als Handelsgesellschaften (§ 6 Abs. 1 HGB)",
      "body": "Personenhandelsgesellschaften (OHG § 105 HGB, KG § 161 HGB), die wie ein Einzelkaufmann die Kaufmannseigenschaft erwerben, wenn sie ein Handelsgewerbe betreiben (§ 1 Abs. 2 HGB) oder ihr Kleingewerbe bzw. ihre Vermögensverwaltung durch konstitutive Eintragung ins Handelsregister zu einer Handelsgesellschaft machen (§§ 2, 3, 105 Abs. 2 HGB).",
      "source": "§§ 6 Abs. 1, 105, 161 HGB; Schlegel, Handelsrecht im Überblick (2017), B. III. 4. b) (S. 30–31)"
    },
    {
      "id": "hr_def_31",
      "title": "Planmäßige Tätigkeit (§ 1 HGB)",
      "body": "Merkmal des Gewerbebegriffs: Eine auf eine gewisse Dauer und auf eine unbestimmte Vielzahl von Geschäften als Ganzes ausgerichtete Tätigkeit (auch zeitlich befristete Saison- oder Nebentätigkeiten genügen; Abgrenzung zur bloßen privaten Vermögensverwaltung).",
      "source": "§ 1 HGB; Schlegel, Handelsrecht im Überblick (2017), B. III. 1. b) aa) (3) (S. 19–20)"
    },
    {
      "id": "hr_def_32",
      "title": "Prokura (§§ 48, 49 HGB)",
      "body": "Umfassende, nur vom Inhaber des Handelsgeschäfts (oder gesetzlichen Vertreter) ausdrücklich erteilbare handelsrechtliche Vollmacht mit gesetzlich typisiertem, im Außenverhältnis unbeschränkbarem Umfang (§§ 49, 50 HGB – mit Ausnahme von Grundstücksveräußerung/-belastung § 49 Abs. 2, Prinzipal- und Grundlagengeschäften).",
      "source": "§§ 48–50 HGB; Schlegel, Handelsrecht im Überblick (2017), Annex a) (S. 96–98)"
    },
    {
      "id": "hr_def_33",
      "title": "Share Deal (§ 453 Abs. 1 Alt. 2 BGB)",
      "body": "Unternehmenskauf in Form des Erwerbs der Gesellschaftsanteile (z. B. GmbH-Geschäftsanteile oder Aktien) an dem Unternehmensträger. Nach h.M. greift bei Erwerb aller oder einer satzungsändernden Mehrheit der Anteile für Unternehmensmängel ebenfalls kaufrechtliche Sachmängelhaftung (§§ 453, 434 ff. BGB).",
      "source": "§§ 453 Abs. 1, 434 ff. BGB; Schlegel, Handelsrecht im Überblick (2017), E. II. 1. a) bb) (S. 60, 62)"
    },
    {
      "id": "hr_def_34",
      "title": "Tätigkeit, selbstständig (§ 1 HGB)",
      "body": "Merkmal des Gewerbebegriffs (vgl. Legaldefinition § 84 Abs. 1 S. 2 HGB): Rechtliche (nicht notwendig wirtschaftliche) Selbstständigkeit – wer im Wesentlichen frei seine Tätigkeit gestalten und seine Arbeitszeit bestimmen kann (im Unterschied zum weisungsgebundenen Arbeitnehmer).",
      "source": "§ 1, § 84 Abs. 1 S. 2 HGB; Schlegel, Handelsrecht im Überblick (2017), B. III. 1. b) aa) (1) & Annex d) (S. 19, 103)"
    },
    {
      "id": "hr_def_35",
      "title": "Unternehmensfortführung (§ 25 HGB)",
      "body": "Voraussetzung des § 25 Abs. 1 S. 1 HGB: Ein Handelsgeschäft wird aus Sicht der maßgeblichen Verkehrskreise von einem neuen Inhaber in seinem wesentlichen Bestand unverändert weitergeführt (Beibehaltung des Tätigkeitsbereichs, der Organisation, Räumlichkeiten, Kunden-/Lieferantenbeziehungen und/oder von Teilen des Personals; keine bloße Stilllegung).",
      "source": "§ 25 Abs. 1 S. 1 HGB; Schlegel, Handelsrecht im Überblick (2017), E. II. 1. c) (S. 64, 68, 70); BGH DB 2008, 2475"
    }
  ],
  "streits": [
    {
      "id": "hr_st_01",
      "title": "Kaufmannseigenschaft von Gesellschaftern (OHG/KG/GmbH) & Geschäftsführern (§§ 1, 6 HGB)",
      "body": "Problem: Sind neben der Handelsgesellschaft auch deren Gesellschafter oder Geschäftsführer selbst Kaufleute i.S.d. HGB (wichtig z. B. für § 350 HGB formfreie Bürgschaft oder §§ 491 ff. BGB Verbraucherkredit)?\n\n1. Anteilseigner von Kapitalgesellschaften, Kommanditisten & GmbH-Geschäftsführer:\nKeine Kaufleute! Auch der geschäftsführende Alleingesellschafter einer GmbH ist laut BGH (ZIP 2006, 68) kein Kaufmann (Verbraucherschutz bleibt anwendbar; Bürgschaft bedarf der Schriftform nach § 766 BGB).\n\n2. Persönlich haftende Gesellschafter einer OHG oder KG (Komplementäre):\na) Rechtsprechung (BGHZ 34, 293): Bejaht die Kaufmannseigenschaft, soweit sie für die Gesellschaft tätig werden.\nb) Herrschende Literatur (Kritik): Lehnt dies ab! Träger des Handelsgewerbes ist allein die rechtsfähige OHG/KG, nicht der einzelne Gesellschafter.",
      "source": "§§ 1, 6, 105, 161 HGB; BGHZ 34, 293; BGH ZIP 2006, 68; Schlegel, Handelsrecht im Überblick (2017), A. III. & B. III. 1. b) cc) (S. 14, 26)"
    },
    {
      "id": "hr_st_02",
      "title": "Verhältnis von § 5 HGB (Fiktivkaufmann) zu § 2 HGB (Kannkaufmann)",
      "body": "Problem: Hat § 5 HGB neben § 2 HGB nach dem Handelsrechtsreformgesetz 1998 überhaupt noch einen eigenständigen Anwendungsbereich?\n\n1. Mindermeinung:\n§ 5 HGB sei weitgehend gegenstandslos geworden, da jeder eingetragene Kleingewerbetreibende ohnehin schon Kannkaufmann nach § 2 HGB sei.\n\n2. Herrschende Meinung:\n§ 5 HGB behält eigenständige Bedeutung, insbesondere bei:\n- irrtümlicher Anmeldung eines Kleingewerbes nach § 29 HGB (ohne echtes Optionsbewusstsein für § 2 HGB) und\n- nachträglichem Herabsinken eines eingetragenen Ist-Kaufmanns (§ 1 Abs. 2 HGB) zum Kleingewerbe (bleibt nach § 5 HGB Kaufmann bis zur Löschung!).\nVoraussetzung bleibt aber stets, dass überhaupt ein Gewerbe betrieben wird (sonst ggf. nur § 15 Abs. 1 HGB).",
      "source": "§§ 2, 5, 29 HGB; Schlegel, Handelsrecht im Überblick (2017), B. III. 5. (S. 32)"
    },
    {
      "id": "hr_st_03",
      "title": "Negative Publizität (§ 15 Abs. 1 HGB) ohne Voreintragung & gegenüber Minderjährigen",
      "body": "Problem 1 (Fehlende Voreintragung): Greift § 15 Abs. 1 HGB auch dann, wenn eine erteilte Prokura nie im Handelsregister eingetragen wurde und später auch ihr Widerruf nicht eingetragen wird?\n- Mindermeinung: Nein, ohne Voreintragung habe das Register keinen Vertrauenstatbestand geschaffen.\n- Herrschende Meinung & BGH (BGHZ 55, 272): Ja! Der Dritte kann von der Prokura auch außerhalb des Registers erfahren haben; das Schweigen des Registers über den Widerruf schützt sein abstraktes Vertrauen auf den Fortbestand.\n\nProblem 2 (Minderjährigenschutz bei § 15 Abs. 1 HGB):\n- BGH (NJW 1991, 2567): § 15 Abs. 1 HGB gilt auch zulasten nicht voll Geschäftsfähiger (Verkehrsschutz und Organisationsrisiko gehen vor, da § 15 Abs. 1 HGB keine Veranlassung voraussetzt).\n- Gegenansicht in der Lit.: Minderjährigenschutz (§§ 104 ff. BGB) habe stets Vorrang vor Verkehrsschutz.",
      "source": "§ 15 Abs. 1, § 53 HGB; BGHZ 55, 272; BGH NJW 1991, 2567; Schlegel, Handelsrecht im Überblick (2017), C. II. 1. b) (S. 41–42)"
    },
    {
      "id": "hr_st_04",
      "title": "„Rosinentheorie“ bei § 15 Abs. 1 HGB (selektive Berufung auf Register und wahre Rechtslage)",
      "body": "Problem: Ein Komplementär scheidet aus einer KG mit Gesamtvertretung aus (nicht eingetragen), wodurch der verbleibende Komplementär tatsächlich Alleinvertretungsmacht erlangt und einen Vertrag schließt. Darf sich der Dritte für die Wirksamkeit des Vertrags auf die wahre Rechtslage (Alleinvertretung) und für die Haftung des Ausgeschiedenen zugleich auf § 15 Abs. 1 HGB berufen?\n\n1. Mindermeinung (Einheitlichkeitstheorie):\nDer Registerinhalt könne nur einheitlich gewürdigt werden – wer sich auf § 15 Abs. 1 HGB berufe, müsse das Register auch bzgl. der Gesamtvertretung gegen sich gelten lassen (kein „Rosinenpicken“).\n\n2. Herrschende Meinung & BGH (BGHZ 65, 309 – Rosinentheorie):\nSelektive Berufung ist zulässig! Nach dem Wortlaut des § 15 Abs. 1 HGB darf allein der Eintragungspflichtige die nicht eingetragene Tatsache nicht einwenden; dem geschützten Dritten bleibt es unbenommen, sich in einem Punkt auf die wahre Rechtslage und im anderen auf § 15 Abs. 1 HGB zu berufen.",
      "source": "§ 15 Abs. 1 HGB; BGHZ 65, 309; Schlegel, Handelsrecht im Überblick (2017), C. II. 1. b) hh) (S. 43)"
    },
    {
      "id": "hr_st_05",
      "title": "Anwendungsbereich des § 15 Abs. 3 HGB (unrichtige Eintragung ohne falsche Bekanntmachung & Veranlassungsprinzip)",
      "body": "Problem 1 (Falsche Eintragung + richtige oder fehlende Bekanntmachung):\n- Mindermeinung: Analoge Anwendung des § 15 Abs. 3 HGB (Vertrauen in Registereintrag mindestens ebenso schutzwürdig).\n- Herrschende Meinung: Kein § 15 Abs. 3 HGB (klarer Wortlaut knüpft allein an die unrichtige Bekanntmachung an!) → Lösung nur über allgemeine Rechtsscheingrundsätze (erfordert Zurechenbarkeit, fehlende grobe Fahrlässigkeit und tatsächliche Registereinsicht!).\n\nProblem 2 (Veranlassungsprinzip bei § 15 Abs. 3 HGB):\n- Gesetzeswortlaut enthält kein Veranlassungserfordernis.\n- Herrschende Lehre (teleologische Reduktion): Ungeschriebene Voraussetzung ist die Zurechenbarkeit/Veranlassung der Bekanntmachung, um unbeteiligte Dritte vor weitreichender Haftung infolge bloßer Justizfehler zu schützen (daher nach Lit. auch Schutz Minderjähriger; nach h.M. aber str.).",
      "source": "§ 15 Abs. 3 HGB; Schlegel, Handelsrecht im Überblick (2017), C. II. 3.–4. (S. 47–51)"
    },
    {
      "id": "hr_st_06",
      "title": "Unternehmenskauf (Asset Deal vs. Share Deal): Mängelhaftung & Due Diligence (§§ 453, 434, 442 BGB)",
      "body": "Problem 1 (Share Deal – wann liegt ein Unternehmensmangel vor?):\nBeim Kauf von Gesellschaftsanteilen (§ 453 Abs. 1 BGB) greift nach h.M. & Rspr. (OLG Köln ZIP 2009, 2063) das kaufrechtliche Sachmängelrecht (§§ 434 ff., 438 Abs. 1 Nr. 3 BGB – 2 Jahre Verjährung, vorrangig vor c.i.c.!) ein, wenn der Käufer alle oder zumindest eine satzungsändernde Mehrheit der Anteile erwirbt und der Mangel eines Einzelgegenstands auf das Unternehmen als Ganzes „durchschlägt“.\n\nProblem 2 (Due Diligence & § 442 BGB):\nNach h.M. begründet das Unterlassen oder eine bloß oberflächliche Durchführung einer Due Diligence noch keine grobe Fahrlässigkeit nach § 442 Abs. 1 S. 2 BGB (keine entsprechende Verkehrssitte). Etwas anderes gilt nur, wenn der Käufer konkreten, augenfälligen Verdachtsmomenten nicht nachgeht.",
      "source": "§§ 453 Abs. 1, 434, 438 Abs. 1 Nr. 3, 442 BGB; OLG Köln ZIP 2009, 2063; Schlegel, Handelsrecht im Überblick (2017), E. II. 1. a) bb) (S. 60–63)"
    },
    {
      "id": "hr_st_07",
      "title": "Firmenfortführung nach § 25 Abs. 1 S. 1 HGB: „Kern“-Fortführung, Etablissementbezeichnung & unwirksamer Erwerbsvertrag",
      "body": "Problem 1 (Bloße Geschäfts-/Etablissementbezeichnung):\nWird bei Übernahme eines nicht im Handelsregister eingetragenen Unternehmens nur eine Geschäfts- oder Gaststättenbezeichnung (z. B. „Ristorante Bella Italia“) fortgeführt, greift § 25 Abs. 1 S. 1 HGB nach BGH (Beschl. v. 27.12.2013 – II ZR 140/13) weder direkt noch analog ein! Erforderlich ist die Fortführung einer echten Firma (mit Rechtsformzusatz) zumindest in ihrem prägenden Kern (z. B. „Kfz-Küpper“).\n\nProblem 2 (Mängel im Übernahmevertrag):\nNach h.M. & BGH lassen Nichtigkeits- oder Anfechtungsgründe im schuldrechtlichen Übernahmevertrag die Haftung nach § 25 Abs. 1 S. 1 HGB unberührt – maßgeblich ist allein die nach außen erkennbare tatsächliche Unternehmens- und Firmenfortführung (Kontinuitätsgedanke).",
      "source": "§ 25 Abs. 1 S. 1 HGB; BGH NJW 2001, 1352; BGH NJW 2006, 1001; BGH II ZR 140/13; Schlegel, Handelsrecht im Überblick (2017), E. II. 1. c) bb) (S. 65–70)"
    },
    {
      "id": "hr_st_08",
      "title": "Analoge Anwendung des § 28 Abs. 1 S. 1 HGB auf die GbR (z. B. Anwaltssozietät) & Einbringung in GmbH",
      "body": "Problem: Haftet eine neu gegründete GbR (z. B. Zusammenschluss mit einem Einzelanwalt) oder eine neu gegründete GmbH analog § 28 Abs. 1 S. 1 HGB für Altverbindlichkeiten des bisherigen Einzelunternehmers?\n\n1. Gründung einer GbR / Anwaltssozietät:\na) Teile der Literatur & OLG Naumburg (für Mietzins): Analoge Anwendung des § 28 Abs. 1 S. 1 HGB wegen weitgehender Angleichung der GbR-Haftung an die OHG.\nb) BGH (NJW 2004, 836 – Ablehnung): Keine Analogie! Zum einen beziehen sich Einzelmandate nicht automatisch auf neue Sozien; zum anderen fehlte der GbR (anders als OHG/KG nach § 28 Abs. 2 HGB) die Möglichkeit eines registerbekanntgemachten Haftungsausschlusses (Nichtkaufleute würden sonst schlechter gestellt als Kaufleute!).\n\n2. Einbringung in eine GmbH:\nBGH (DB 2000, 564): Weder direkte noch analoge Anwendung des § 28 HGB (erfasst nur den Eintritt als persönlich haftender Gesellschafter oder Kommanditist in eine Personenhandelsgesellschaft).",
      "source": "§ 28 Abs. 1, 2 HGB; BGH NJW 2004, 836; BGH DB 2000, 564; Schlegel, Handelsrecht im Überblick (2017), E. II. 3. (S. 73–75)"
    },
    {
      "id": "hr_st_09",
      "title": "Kaufmännisches Bestätigungsschreiben (KBS): Abgrenzung zur Auftragsbestätigung, sich kreuzende KBS & Anfechtung",
      "body": "1. Abgrenzung zur Auftragsbestätigung:\nWährend das KBS einen (vermeintlich) bereits abgeschlossenen Vertrag fixiert und bei Schweigen verbindlich wird, ist die Auftragsbestätigung erst die Annahme eines Angebots → Abweichungen gelten nicht kraft Schweigens, sondern als Ablehnung verbunden mit neuem Antrag (§ 150 Abs. 2 BGB)!\n\n2. Sich kreuzende Bestätigungsschreiben:\nWeichen zwei sich kreuzende KBS inhaltlich voneinander ab, ist kein Widerspruch erforderlich, da beiden Seiten die fehlende Einigung offensichtlich ist (bei kollidierenden AGB gelten die Grundsätze des „Battle of Forms“).\n\n3. Anfechtung des Schweigens / Widerspruchs:\nDer ausdrückliche Widerspruch ist als WE nach §§ 119 ff. BGB anfechtbar. Das Schweigen auf ein KBS kann hingegen nach h.M. nicht wegen Irrtums über die rechtliche Bedeutung des Schweigens angefochten werden (unbeachtlicher Rechtsfolgenirrtum!).",
      "source": "§ 346 HGB, §§ 119, 150 Abs. 2 BGB; Schlegel, Handelsrecht im Überblick (2017), F. I. 2. c) bb)–dd) (S. 81)"
    },
    {
      "id": "hr_st_10",
      "title": "Gutgläubiger Erwerb nach § 366 Abs. 1 HGB: Guter Glaube an Vertretungsmacht & Kaufmannseigenschaft?",
      "body": "Problem 1 (Guter Glaube an die Vertretungsmacht):\nSchützt § 366 Abs. 1 HGB auch den guten Glauben des Erwerbers an die Vertretungsmacht eines im fremden Namen handelnden Kaufmanns?\n- Mindermeinung (Analogie): Bejaht wegen Interessenparallelität zur Verfügungsbefugnis nach § 185 BGB.\n- Herrschende Meinung & BGH (Ablehnung): Der klare Wortlaut des § 366 Abs. 1 HGB schützt nur die Verfügungsbefugnis (Handeln im eigenen Namen), nicht die Vertretungsmacht (dort abschließende Regeln der §§ 177 ff. BGB, Duldungs-/Anscheinsvollmacht, § 56 HGB).\n\nProblem 2 (Guter Glaube an die Kaufmannseigenschaft):\nEinigkeit (OLG Düsseldorf DB 1999, 89): § 366 Abs. 1 HGB schützt weder den guten Glauben an die Geschäftsfähigkeit noch an die Kaufmannseigenschaft des Veräußerers (anders nur, wenn die Voraussetzungen des Scheinkaufmanns vorliegen!).",
      "source": "§ 366 Abs. 1 HGB, §§ 177 ff. BGB; OLG Düsseldorf DB 1999, 89; Schlegel, Handelsrecht im Überblick (2017), F. III. (S. 84–85)"
    },
    {
      "id": "hr_st_11",
      "title": "Kontokorrent (§ 355 HGB): Verjährung der Einzelforderungen & Novationswirkung des Saldos",
      "body": "Problem 1 (Verjährung eingestellter Einzelforderungen):\nDa Einzelforderungen durch Einstellung in das Kontokorrent „gelähmt“ (nicht isoliert einklagbar) sind, ist umstritten, ob ihre Verjährung regulär weiterläuft (§§ 195, 199 BGB) oder entsprechend §§ 203, 205 BGB gehemmt ist (praktisch meist durch periodische Saldierung entschärft).\n\nProblem 2 (Wirkung des Saldoanerkenntnisses – Novation):\nMit dem Anerkenntnis des Verrechnungssaldos tritt nach h.M. eine Novation ein: Sämtliche in den Saldo einbezogenen kausalen Einzelforderungen erlöschen (inkl. „vergessener“ Posten – Kondiktion aber nach § 812 Abs. 2 BGB möglich!) und werden durch eine einzige abstrakte Saldoforderung (§ 781 BGB) mit eigener Verjährung und einheitlichem Erfüllungsort/Gerichtsstand ersetzt (Sicherheiten bleiben über § 356 HGB bestehen!).",
      "source": "§§ 355, 356 HGB, §§ 781, 205 BGB; Schlegel, Handelsrecht im Überblick (2017), F. II. (S. 83–84)"
    },
    {
      "id": "hr_st_12",
      "title": "Rügeobliegenheit (§ 377 HGB): Falschlieferung (höher-/minderwertig) & offene vs. verdeckte Minderlieferung",
      "body": "Problem 1 (Aliud-/Falschlieferung ohne rechtzeitige Rüge):\n- Minderwertige oder gleichwertige Falschlieferung: Genehmigungsfiktion (§ 377 Abs. 2 HGB) → Käufer muss den vereinbarten Kaufpreis zahlen und verliert Mängelrechte.\n- Höherwertige Falschlieferung: Nach h.M. & OLG Hamm (NJW-RR 2003, 613) begründet § 377 Abs. 2 HGB keinen Anspruch des Verkäufers auf einen höheren Kaufpreis (Vertragsinhalt wird nicht zulasten des Käufers geändert; Verkäufer bleibt ggf. nur § 812 BGB!).\n\nProblem 2 (Zuwenig-/Minderlieferung):\n- Verdeckte Minderlieferung: Genehmigungsfiktion nach § 377 Abs. 2 HGB → Verkäufer erhält den vollen Kaufpreis, Käufer verliert Nachlieferungsanspruch (BGHZ 91, 300).\n- Offene Minderlieferung (aus Lieferschein/Rechnung klar ersichtlich): Nach h.M. konkludente Vertragsänderung → Käufer zahlt nur den anteilig geringeren Kaufpreis.",
      "source": "§ 377 Abs. 2 HGB; BGHZ 91, 300; OLG Hamm NJW-RR 2003, 613; Schlegel, Handelsrecht im Überblick (2017), G. IV. 2. d) (S. 93–95)"
    },
    {
      "id": "hr_st_13",
      "title": "Abbedingung des § 377 HGB in AGB & durch Qualitätssicherungsvereinbarungen",
      "body": "Problem: Inwieweit kann die kaufmännische Untersuchungs- und Rügeobliegenheit (§ 377 HGB) vertraglich oder durch AGB abbedungen bzw. modifiziert werden?\n\n1. Individualvertrag:\n§ 377 HGB ist dispositives Recht und kann individualvertraglich wirksam ausgeschlossen oder modifiziert werden.\n\n2. Allgemeine Geschäftsbedingungen (§ 307 Abs. 2 Nr. 1 BGB):\nNach BGH (NJW 1991, 2634) ist die vollständige Abbedingung der Rügeobliegenheit in AGB jedenfalls hinsichtlich offener (anfänglich erkennbarer) Mängel wegen Abweichung vom gesetzlichen Leitbild unwirksam! Umgekehrt entbinden „Spätestfristen“ in AGB nicht von der unverzüglichen Rüge bereits erkannter Mängel.\n\n3. Qualitätssicherungsvereinbarungen (Just-in-time):\nNach h.M. schließt eine Verlagerung der Qualitätskontrolle auf den Zulieferer die Wareneingangskontrolle (§ 377 HGB) nicht generell vollständig aus (zumindest offenkundige Transportschäden/Identitätsprüfung bleiben rügepflichtig).",
      "source": "§ 377 HGB, § 307 Abs. 2 Nr. 1 BGB; BGH NJW 1991, 2634; Schlegel, Handelsrecht im Überblick (2017), G. IV. 2. (S. 92, 95)"
    },
    {
      "id": "hr_st_14",
      "title": "Missbrauch der Prokura (§§ 49, 50 HGB) & Entzug der Kommanditisten-Prokura",
      "body": "Problem 1 (Grenzen der Unbeschränkbarkeit nach § 50 Abs. 1 HGB):\nObwohl interne Beschränkungen der Prokura Dritten gegenüber selbst bei Kenntnis grundsätzlich unwirksam sind (§ 50 Abs. 1 HGB), gelten die allgemeinen Grenzen des Missbrauchs der Vertretungsmacht:\n- Kollusion (bewusstes Zusammenwirken zum Nachteil des Kaufmanns): Nichtigkeit nach § 138 Abs. 1 BGB.\n- Evidenz (Missbrauch drängt sich dem Dritten geradezu auf): Schwebende Unwirksamkeit analog §§ 177 ff. BGB bzw. Einwand des Rechtsmissbrauchs (§ 242 BGB).\n\nProblem 2 (Widerruf der Prokura eines Kommanditisten):\nGrundsätzlich ist die Prokura jederzeit frei widerruflich (§ 52 Abs. 1 HGB). Ist jedoch im Gesellschaftsvertrag vereinbart, dass einem Kommanditisten Prokura zu erteilen ist, kann sie laut BGH (BGHZ 17, 392) entsprechend §§ 117, 127 HGB nur bei Vorliegen eines wichtigen Grundes entzogen werden.",
      "source": "§§ 49, 50, 52 Abs. 1 HGB; BGHZ 17, 392; Schlegel, Handelsrecht im Überblick (2017), Annex a) ff)–gg) (S. 98–99)"
    },
    {
      "id": "hr_st_15",
      "title": "Ausgleichsanspruch (§ 89b HGB) analog für Vertragshändler & Ablehnung einer Änderungskündigung",
      "body": "Problem 1 (Vertragshändler – analoge Anwendung des § 89b HGB):\nObwohl der Vertragshändler im eigenen Namen und auf eigene Rechnung handelt, gewährt der BGH ihm den Ausgleichsanspruch analog § 89b HGB, wenn er (1) wie ein Handelsvertreter in die Absatzorganisation des Herstellers eingegliedert ist und (2) vertraglich verpflichtet ist, dem Hersteller bei Vertragsende seinen Kundenstamm zu überlassen (verneint hingegen, wenn der Hersteller zur Sperrung/Löschung der Kundendaten verpflichtet ist, BGH DB 2015, 551!).\n\nProblem 2 (Änderungskündigung & § 89b Abs. 3 Nr. 1 HGB):\nLehnt der Handelsvertreter oder Vertragshändler ein Änderungsangebot des Unternehmers ab, stellt dies nach BGH (DB 2007, 1020) keine anspruchsausschließende Eigenkündigung i.S.v. § 89b Abs. 3 Nr. 1 HGB dar; die Zumutbarkeit ist erst im Rahmen der Billigkeit (§ 89b Abs. 1 S. 1 Nr. 2 HGB) zu würdigen.",
      "source": "§ 89b HGB; BGH DB 1997, 425; BGH DB 2007, 1020; BGH DB 2015, 551; Schlegel, Handelsrecht im Überblick (2017), Annex d) (3) (S. 104–107)"
    }
  ]
};

  const GESELLSCHAFTSRECHT_SEED = {
  "schemata": [
    {
      "id": "gr_sc_01",
      "title": "Beschlussmängelklage bei OHG und KG (§§ 110–115 HGB n.F.)",
      "body": "I. Anwendbarkeit des Beschlussmängelrechts (§§ 110 ff. HGB)\n  1. Personenhandelsgesellschaft (OHG § 105 HGB oder KG § 161 Abs. 2 HGB) oder GbR mit entsprechender gesellschaftsvertraglicher Vereinbarung\n  2. Vorliegen eines (förmlich festgestellten) Gesellschafterbeschlusses (§ 109 HGB)\n\nII. Abgrenzung: Anfechtungsklage (§ 113 HGB) vs. Nichtigkeitsklage (§ 114 HGB)\n  1. Anfechtungsklage (§ 110 Abs. 1, § 113 HGB): Verletzung von Rechtsvorschriften (Gesetz, Verordnung oder disponible gesellschaftsvertragliche Bestimmungen – insb. formelle Einberufungs-/Verfahrensfehler oder sonstige Inhaltsmängel)\n  2. Nichtigkeitsklage (§ 110 Abs. 2 Nr. 1, § 114 HGB): Inhaltsmangel verletzt unverzichtbare Rechtsvorschriften (Sittenwidrigkeit entspr. § 241 Nr. 4 AktG, Gläubigerschutzvorschriften, Eingriff in absolut unentziehbare Kernbereichsrechte)\n\nIII. Zulässigkeit und Prozessvoraussetzungen\n  1. Ausschließliche Zuständigkeit: Landgericht am Sitz der Gesellschaft (§ 113 Abs. 1 HGB)\n  2. Richtige Beklagte: Die Gesellschaft selbst (§ 113 Abs. 2 S. 1 HGB; Informationspflicht ggü. übrigen Gesellschaftern, § 113 Abs. 3 HGB)\n  3. Klagebefugnis (§ 111 Abs. 1 HGB): Jeder Gesellschafter, der (oder dessen Rechtsvorgänger) im Zeitpunkt der Beschlussfassung der Gesellschaft angehört hat\n  4. Klagefrist bei Anfechtungsklage (§ 112 HGB): 3 Monate ab Bekanntgabe des Beschlusses (vertraglich verkürzbar bis mind. 1 Monat; Hemmung bei Vergleichsverhandlungen, § 112 Abs. 3 HGB – keine Frist bei Nichtigkeitsklage!)\n  5. Ggf. Verbindung mit positiver Beschlussfeststellungsklage (§ 115 HGB)\n\nIV. Rechtsfolge\n  1. Rechtskräftiges Urteil erklärt Beschluss rückwirkend für nichtig (§ 110 Abs. 2 Nr. 2 HGB) mit Wirkung für und gegen alle Gesellschafter (§ 113 Abs. 6 HGB)",
      "source": "§§ 109–115 HGB (MoPeG); Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folien 104–111; Bitter/Heim, Gesellschaftsrecht (7. Aufl. 2024), § 6 Rn. 30a–30n"
    },
    {
      "id": "gr_sc_02",
      "title": "Gesellschafterhaftung in der GbR (§ 721 S. 1 BGB n.F.)",
      "body": "I. Bestehen einer wirksamen Verbindlichkeit der rechtsfähigen GbR (§ 705 Abs. 2 Alt. 1 BGB)\n  1. Entstehung der rechtsfähigen (Außen-)GbR (§§ 705, 719 BGB): Wirksamer Gesellschaftsvertrag (oder Grundsätze der fehlerhaften Gesellschaft) + Teilnahme am Rechtsverkehr mit Zustimmung aller Gesellschafter (oder Eintragung im Gesellschaftsregister als eGbR, § 707 BGB)\n  2. Wirksame Verbindlichkeit der GbR:\n    a) Vertraglich: Wirksame Vertretung der GbR durch alle Gesellschafter gemeinsam (§ 720 Abs. 1 BGB) oder einzelvertretungsberechtigten Gesellschafter (Umfang unbeschränkbar im Außenverhältnis, § 720 Abs. 3 BGB!)\n    b) Gesetzlich / deliktisch: Zurechnung des Organhandelns analog § 31 BGB (bei leitenden Angestellten/Repräsentanten Mithaftung der Gesellschafter str.)\n  3. Abgrenzung bei Gesellschafter-Gläubigern: Keine persönliche Haftung aus § 721 BGB für Sozialverbindlichkeiten (Mehrbelastungsverbot § 710 BGB), wohl aber für Drittverbindlichkeiten (abzgl. eigenem Verlustanteil)\n\nII. Gesellschafterstellung des Anspruchsgegners\n  1. Gesellschafter bei Begründung der Verbindlichkeit (§ 721 S. 1 BGB) oder\n  2. Späterer Eintritt in bestehende GbR (§ 721a BGB – zwingende Haftung auch für Altverbindlichkeiten!) oder\n  3. Ausgeschiedener Gesellschafter für Altverbindlichkeiten innerhalb der 5-Jahres-Nachhaftungsfrist (§ 728b BGB – bei Schadensersatz Pflichtverletzung vor Ausscheiden erforderlich, § 728b Abs. 1 S. 2 BGB!) oder\n  4. Rechtsscheinhaftung: Scheingesellschafter (allg. Rechtsscheingrundsätze) bzw. nicht eingetragenes Ausscheiden bei eGbR (§ 707a Abs. 3 BGB i.V.m. § 15 Abs. 1 HGB)\n\nIII. Keine entgegenstehenden Einwendungen und Einreden (§ 721b BGB)\n  1. Persönliche Einwendungen/Einreden des Gesellschafters (z. B. Individualvereinbarung über Haftungsausschluss – interne Abrede nach § 721 S. 2 BGB unwirksam!)\n  2. Gesellschaftsbezogene Einwendungen/Einreden (§ 721b Abs. 1 BGB) und Leistungsverweigerungsrecht bei Gestaltungsrechten/Aufrechnung der Gesellschaft (§ 721b Abs. 2 BGB)\n\nIV. Rechtsfolge\n  1. Persönliche, unmittelbare, unbeschränkte und gesamtschuldnerische Haftung (§ 721 S. 1 BGB – nach h.M. Erfüllungstheorie; Vollstreckung in Gesellschaftervermögen erfordert eigenen Titel, § 722 Abs. 2 BGB!)",
      "source": "§§ 705, 719–722, 728b BGB (MoPeG); Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folien 35–39, 71–73; Bitter/Heim, Gesellschaftsrecht (7. Aufl. 2024), § 5 Rn. 39–45"
    },
    {
      "id": "gr_sc_03",
      "title": "Gesellschafterklage / actio pro socio (§ 715b BGB n.F.)",
      "body": "I. Anwendbarkeit (§ 715b BGB; über §§ 105 Abs. 3, 161 Abs. 2 HGB auch für OHG und KG)\n  1. Bestehende Personengesellschaft (GbR, OHG, KG)\n\nII. Klagebefugnis des einzelnen Gesellschafters (§ 715b Abs. 1 S. 1 BGB)\n  1. Kläger ist Gesellschafter (gesetzliche Prozessstandschaft: Geltendmachung eines fremden Rechts der Gesellschaft im eigenen Namen auf Leistung an die Gesellschaft!)\n  2. Unabdingbarkeit des Klagerechts (§ 715b Abs. 2 BGB)\n\nIII. Bestehen eines Sozialanspruchs der Gesellschaft (§ 715b Abs. 1 S. 1 BGB)\n  1. Auf dem Gesellschaftsverhältnis beruhender Anspruch der Gesellschaft gegen einen anderen Gesellschafter (z. B. Beitrags-/Einlagepflicht, Schadensersatz wegen Treuepflichtverletzung § 280 Abs. 1 BGB)\n  2. Erweiterung auf Ansprüche gegen gesellschaftsfremde Dritte (§ 715b Abs. 1 S. 2 BGB): Nur, wenn der Dritte an dem pflichtwidrigen Unterlassen mitwirkte oder es kannte!\n\nIV. Subsidiarität / Bedürfnis (§ 715b Abs. 1 S. 1 a.E. BGB)\n  1. Die zur Geschäftsführung berufenen Gesellschafter unterlassen die Geltendmachung pflichtwidrig (z. B. wegen Selbstbegünstigung oder Machtmissbrauchs)\n\nV. Prozessuale Pflichten & Rechtsfolge (§ 715b Abs. 3, 4 BGB)\n  1. Unverzügliche Unterrichtung der Gesellschaft über Klageerhebung und Prozesslage (§ 715b Abs. 3 BGB)\n  2. Rechtskraftwirkung des Urteils für und gegen die Gesellschaft (§ 715b Abs. 4 BGB)",
      "source": "§ 715b BGB (MoPeG); Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folien 62–64; Bitter/Heim, Gesellschaftsrecht (7. Aufl. 2024), § 5 Rn. 95–97c"
    },
    {
      "id": "gr_sc_04",
      "title": "Gründung und Haftung in der Vor-GmbH (§ 11 GmbHG, Vorbelastungs- & Verlustdeckungshaftung)",
      "body": "I. Einordnung der Gründungsphase\n  1. Vorgründungsgesellschaft (vor notarieller Beurkundung des Gesellschaftsvertrags): Innen-GbR bzw. bei Auftreten nach außen GbR/OHG → direkte persönliche Haftung der Gründer nach § 721 BGB / § 126 HGB (keine Identität mit späterer GmbH!)\n  2. Vor-GmbH (ab notarieller Beurkundung §§ 2, 3 GmbHG bis zur konstitutiven Eintragung § 11 Abs. 1 GmbHG): Rechtsfähige Gesellschaft sui generis; mit Eintragung identitätswahrende Umwandlung in „fertige“ GmbH (Kontinuitätsprinzip)\n\nII. Verpflichtung der Vor-GmbH\n  1. Vertretung durch den Geschäftsführer (§ 35 GmbHG analog)\n  2. Umfang der Vertretungsmacht (str.): Nach BGH begrenzt auf gründungsnotwendige Geschäfte, außer Erweiterung durch Zustimmung aller Gesellschafter (a.A.: unbeschränkt nach § 37 GmbHG analog)\n\nIII. Persönliche Handelndenhaftung (§ 11 Abs. 2 GmbHG)\n  1. Handeln im Namen der Vor-GmbH vor Eintragung durch den Geschäftsführer (nicht die bloß zustimmenden Gesellschafter!)\n  2. Nach BGH: Keine Haftung aus § 11 Abs. 2 GmbHG bei wirksamer Vertretung nach Eintragung der GmbH (erlischt mit Eintragung); bei fehlender Vertretungsmacht greift § 11 Abs. 2 GmbHG neben § 179 BGB (ohne Ausschluss nach § 179 Abs. 2, 3 BGB) und erlischt nicht mit Eintragung!\n\nIV. Haftung der Gesellschafter der Vor-GmbH\n  1. Bei Eintragung der GmbH – Vorbelastungs- / Unterbilanzhaftung (analog § 9 Abs. 1 GmbHG): Innenhaftung gegenüber der GmbH auf Auffüllung der Differenz zwischen Stammkapital und Reinvermögen bei Eintragung (anteilig; Ausfallhaftung analog § 24 GmbHG)\n  2. Bei Scheitern der Eintragung – Verlustdeckungshaftung: Innenhaftung gegenüber der Vor-GmbH auf Ausgleich sämtlicher Verluste (Ausnahmen mit direkter Außenhaftung: unechte Vor-GmbH, Vermögenslosigkeit, nur ein Gläubiger oder Einpersonen-Vor-GmbH)",
      "source": "§§ 2, 3, 9, 11, 24, 35 GmbHG; Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folien 139–145; Bitter/Heim, Gesellschaftsrecht (7. Aufl. 2024), § 4 Rn. 24–71"
    },
    {
      "id": "gr_sc_05",
      "title": "Haftung der OHG-Gesellschafter für Gesellschaftsverbindlichkeiten (§ 126 HGB n.F.)",
      "body": "I. Bestehen einer wirksamen Verbindlichkeit der OHG (§ 105 HGB)\n  1. Entstehung der OHG im Außenverhältnis (§ 123 HGB): Wirksamer Gesellschaftsvertrag (oder fehlerhafte Gesellschaft) + Eintragung im Handelsregister (konstitutiv bei § 107 HGB) oder einvernehmliche Geschäftsaufnahme bei Handelsgewerbe (§ 1 Abs. 2 HGB)\n  2. Wirksame Verbindlichkeit der OHG:\n    a) Vertraglich: Wirksame Vertretung (§ 124 Abs. 1 HGB: Einzelvertretung als Grundsatz; Ausnahmen Gesamtvertretung § 124 Abs. 2, gemischte Gesamtvertretung § 124 Abs. 3, Ausschluss – im Außenverhältnis unbeschränkbar, § 124 Abs. 4 HGB; Registerpublizität § 15 HGB beachten!)\n    b) Gesetzlich / deliktisch: Zurechnung analog § 31 BGB\n  3. Bei Gesellschafter-Gläubigern: Keine Haftung aus § 126 HGB für Sozialansprüche, wohl aber für Drittansprüche (abzgl. eigenem Verlustanteil)\n\nII. Gesellschafterstellung des Anspruchsgegners\n  1. Gesellschafter bei Begründung der Verbindlichkeit (§ 126 S. 1 HGB) oder\n  2. Späterer Eintritt in die OHG (§ 127 S. 1 HGB – zwingende Haftung für Altverbindlichkeiten, auch bei Anteilserwerb oder fehlerhaftem Beitritt!) oder\n  3. Ausgeschiedener Gesellschafter innerhalb der 5-Jahres-Nachhaftungsfrist (§ 137 HGB – bei Schadensersatz Pflichtverletzung vor Ausscheiden nötig, § 137 Abs. 1 S. 2 HGB!) oder\n  4. Rechtsscheinhaftung (Scheingesellschafter bzw. § 15 Abs. 1 HGB bei nicht eingetragenem Ausscheiden)\n\nIII. Keine entgegenstehenden Einwendungen und Einreden (§ 128 HGB)\n  1. Persönliche Einwendungen/Einreden des Gesellschafters (interne Haftungsbeschränkung unwirksam, § 126 S. 2 HGB)\n  2. Gesellschaftsbezogene Einwendungen/Einreden (§ 128 Abs. 1 HGB – keine eigene Verjährung der Gesellschafterhaftung!)\n  3. Leistungsverweigerungsrecht bei Anfechtbarkeit, Aufrechnungsbefugnis oder sonstigen Gestaltungsrechten der OHG (§ 128 Abs. 2 HGB)\n\nIV. Rechtsfolge & Insolvenz\n  1. Persönliche, unbeschränkte, akzessorische und gesamtschuldnerische Haftung (§ 126 S. 1 HGB – Erfüllungstheorie; kein Titel gegen Gesellschafter aus Titel gegen OHG, § 129 Abs. 2 HGB; im Insolvenzverfahren alleinige Geltendmachung durch Insolvenzverwalter, § 93 InsO!)",
      "source": "§§ 105, 123, 124, 126–129, 137 HGB (MoPeG), § 93 InsO; Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folien 87–97; Bitter/Heim, Gesellschaftsrecht (7. Aufl. 2024), § 6 Rn. 11–27"
    },
    {
      "id": "gr_sc_06",
      "title": "Haftung des GmbH-Geschäftsführers im Innenverhältnis (§ 43 Abs. 2 GmbHG & § 15b InsO)",
      "body": "I. Innenhaftung wegen Pflichtverletzung (§ 43 Abs. 2 GmbHG)\n  1. Wirksame Organstellung (Geschäftsführer nach § 6 GmbHG – auch faktischer Geschäftsführer)\n  2. Pflichtverletzung (§ 43 Abs. 1 GmbHG): Verstoß gegen die Sorgfalt eines ordentlichen Geschäftsmanns (z. B. Missachtung von Weisungen der Gesellschafterversammlung § 37 Abs. 1 GmbHG, Verstoß gegen Gesetz/Satzung; unternehmerisches Ermessen geschützt durch Business Judgement Rule analog § 93 Abs. 1 S. 2 AktG!)\n  3. Verschulden (wird analog § 93 Abs. 2 S. 2 AktG vermutet!)\n  4. Kausaler Schaden der GmbH und kein Ausschluss (z. B. kein wirksamer Gesellschafterbeschluss über Entlastung/Verzicht; Verjährung 5 Jahre, § 43 Abs. 4 GmbHG)\n\nII. Haftung für Zahlungen nach Insolvenzreife (§ 15b Abs. 4 InsO – früher § 64 GmbHG)\n  1. Antragspflichtiges Vertretungsorgan einer juristischen Person (§ 15a Abs. 1 S. 1 InsO, z. B. GmbH-Geschäftsführer)\n  2. Eintritt der materiellen Insolvenzreife: Zahlungsunfähigkeit (§ 17 InsO) oder Überschuldung (§ 19 InsO)\n  3. Masseschmälernde Zahlung nach Eintritt der Insolvenzreife (§ 15b Abs. 1 S. 1 InsO)\n  4. Kein Eingreifen der Sorgfaltsausnahme (§ 15b Abs. 1 S. 2, Abs. 2, 3 InsO): Zahlungen im ordnungsgemäßen Geschäftsgang nur innerhalb der 3-/6-Wochen-Frist des § 15a InsO bei Sanierungsbemühungen/Antragsvorbereitung (i.d.R. nicht bei Insolvenzverschleppung!)\n  5. Verschulden (Fahrlässigkeit genügt)\n  6. Rechtsfolge (§ 15b Abs. 4 InsO): Erstattung der Zahlungen an die Gesellschaft (begrenzt auf geringeren Gesamtschaden der Gläubigerschaft, § 15b Abs. 4 S. 2 InsO; daneben Außenhaftung aus § 823 Abs. 2 BGB i.V.m. § 15a InsO!)",
      "source": "§§ 37, 43 GmbHG, §§ 15a, 15b InsO; Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folien 147–150; Bitter/Heim, Gesellschaftsrecht (7. Aufl. 2024), § 4 Rn. 134–151f"
    },
    {
      "id": "gr_sc_07",
      "title": "Kommanditistenhaftung (§§ 171 Abs. 1, 172 HGB)",
      "body": "I. Bestehen einer wirksamen Gesellschaftsverbindlichkeit der KG (§ 161 Abs. 1 HGB)\n  1. Entstehung der KG (Gesellschaftsvertrag + Eintragung im Handelsregister oder Geschäftsaufnahme bei Handelsgewerbe, §§ 161 Abs. 2, 123 HGB)\n  2. Wirksame Verbindlichkeit der KG (Vertretung durch Komplementäre §§ 161 Abs. 2, 124 HGB – Kommanditist ist von organschaftlicher Vertretung ausgeschlossen, § 170 HGB, aber Prokura/Vollmacht möglich!)\n\nII. Kommanditistenstellung des Anspruchsgegners\n  1. Kommanditist bei Entstehung der Verbindlichkeit oder späterer Eintritt (§§ 173, 127 HGB – haftet ebenfalls begrenzt auf seine Haftsumme) bzw. Ausscheiden (§§ 161 Abs. 2, 137 HGB: 5-Jahres-Nachhaftung)\n  2. Abgrenzung: Vor Eintragung der KG bzw. des Eintritts stets § 176 Abs. 1 oder Abs. 2 HGB (unbeschränkte Haftung!) prüfen!\n\nIII. Höhe der Haftung (eingetragene Haftsumme, §§ 171 Abs. 1 Hs. 1, 172 Abs. 1 HGB)\n  1. Maßgeblich im Außenverhältnis ist ausschließlich die im Handelsregister eingetragene Haftsumme (§ 172 Abs. 1 HGB – nicht eine abweichende interne Pflichteinlage! Interne Einlagereduzierung ist Dritten gegenüber unwirksam, § 172 Abs. 3 HGB)\n  2. Inhalt der Haftung: Grundsätzlich nur Geldleistung (keine Erfüllungstheorie wie bei OHG!)\n\nIV. Kein Ausschluss durch Leistung der Einlage (§ 171 Abs. 1 Hs. 2 HGB)\n  1. Haftung ist ausgeschlossen, soweit der Kommanditist die Einlage tatsächlich in das Gesellschaftsvermögen geleistet (oder Gesellschaftsgläubiger unmittelbar befriedigt) hat\n  2. Wiederaufleben der Haftung (§ 172 Abs. 4 S. 1 HGB): Soweit die Einlage offen, mittelbar (über verbundene Unternehmen) oder verdeckt (z. B. überteuerter Kaufvertrag, zinsvergünstigtes Darlehen, überhöhtes Beraterhonorar) zurückgezahlt wird, lebt die Außenhaftung wieder auf – aber maximal bis zur Höhe der Haftsumme!\n  3. Ebenso bei Gewinnentnahmen trotz Herabsinkens des Kapitalanteils unter die Einlage (§ 172 Abs. 4 S. 2 HGB – gutgläubiger Bezug geschützt nach § 172 Abs. 5 HGB)\n\nV. Keine Einwendungen/Einreden (§§ 161 Abs. 2, 128 HGB) & Insolvenz (§ 171 Abs. 2 HGB)\n  1. Persönliche und gesellschaftsbezogene Einwendungen (§ 128 HGB)\n  2. Im Insolvenzverfahren der KG macht allein der Insolvenzverwalter den Anspruch geltend (§ 171 Abs. 2 HGB)",
      "source": "§§ 161, 170–173 HGB; Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folien 122–129; Bitter/Heim, Gesellschaftsrecht (7. Aufl. 2024), § 7 Rn. 3–11"
    },
    {
      "id": "gr_sc_08",
      "title": "Kommanditistenhaftung vor Eintragung bei Eintritt in eine bestehende Handelsgesellschaft (§ 176 Abs. 2 HGB)",
      "body": "I. Bestehende Handelsgesellschaft (§ 176 Abs. 2 HGB)\n  1. Bereits bestehende OHG oder KG (oder eine bestehende GbR, die gerade durch den Eintritt vollkaufmännisch wird)\n\nII. Echter Neueintritt als Kommanditist (§ 176 Abs. 2 HGB)\n  1. Aufnahme eines weiteren Gesellschafters als Kommanditist durch Aufnahmevertrag (nicht anwendbar beim bloßen Erwerb eines bereits eingetragenen Kommanditanteils durch Anteilsübertragung!)\n\nIII. Begründung einer Gesellschaftsverbindlichkeit zwischen Eintritt und Eintragung im Handelsregister\n  1. Verbindlichkeit der Gesellschaft wird nach dem Eintritt, aber vor der Eintragung des Kommanditisten im Handelsregister begründet (bloße Anmeldung genügt nicht!; besondere Zustimmung zur Geschäftsfortführung ist bei § 176 Abs. 2 HGB anders als bei Abs. 1 entbehrlich!)\n  2. Praxis-Tipp zur Vermeidung: Aufschiebende Bedingung (§ 158 Abs. 1 BGB) des Eintritts auf den Zeitpunkt der Eintragung im Handelsregister\n\nIV. Fehlende positive Kenntnis des Gläubigers (§ 176 Abs. 2 i.V.m. Abs. 1 S. 1 HGB)\n  1. Gläubiger wusste im Zeitpunkt der Forderungsbegründung nicht, dass der Eintretende nur als Kommanditist beteiligt ist (Kenntnis der Person + Kommanditisteneigenschaft schadet; Kenntnis der genauen Haftsumme nicht nötig!)\n\nV. Rechtsfolge\n  1. Unbeschränkte persönliche Haftung des Kommanditisten wie ein persönlich haftender Gesellschafter (§ 126 HGB) für alle zwischen Eintritt und Eintragung begründeten Verbindlichkeiten\n  2. Nach erfolgter Eintragung: Begrenzung auf 5-jährige Nachhaftung (§ 137 Abs. 3 HGB)",
      "source": "§§ 176 Abs. 2, Abs. 1, 137 Abs. 3 HGB; Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folie 131; Bitter/Heim, Gesellschaftsrecht (7. Aufl. 2024), § 7 Rn. 18–18a"
    },
    {
      "id": "gr_sc_09",
      "title": "Kommanditistenhaftung vor Eintragung der KG (§ 176 Abs. 1 S. 1 HGB)",
      "body": "I. Wirksame Errichtung einer KG mit Betrieb eines Handelsgewerbes (§ 161 Abs. 1, § 1 Abs. 2 HGB)\n  1. Gesellschaftsvertrag einer KG (bei Kleingewerbe / Vermögensverwaltung nach § 107 HGB greift § 176 Abs. 1 S. 2 HGB – keine unbeschränkte Haftung vor Eintragung, da KG erst mit Eintragung entsteht!)\n\nII. Geschäftsbeginn vor Eintragung der KG im Handelsregister (§ 176 Abs. 1 S. 1 HGB)\n  1. Aufnahme der Geschäftstätigkeit nach außen (i.d.R. Auftreten unter der neuen Firma) vor Eintragung im Handelsregister (bloße Anmeldung schließt Haftung nicht aus!)\n  2. Begründung einer wirksamen Gesellschaftsverbindlichkeit in diesem Zeitraum\n\nIII. Zustimmung des Kommanditisten zum vorzeitigen Geschäftsbeginn (§ 176 Abs. 1 S. 1 HGB)\n  1. Ausdrückliche oder konkludente Zustimmung des Kommanditisten (fehlt z. B. bei Minderjährigen ohne Zustimmung der Eltern/Familiengericht)\n\nIV. Fehlende positive Kenntnis des Gläubigers (§ 176 Abs. 1 S. 1 a.E. HGB)\n  1. Dem Gläubiger war bei Vertragsschluss nicht bekannt, dass der Anspruchsgegner als Kommanditist beteiligt ist (positive Kenntnis von Person + Kommanditisteneigenschaft erforderlich; Kenntnis der Höhe der Haftsumme ist unerheblich!)\n\nV. Rechtsfolge\n  1. Unbeschränkte persönliche Haftung des Kommanditisten wie ein Komplementär (§ 126 HGB) für alle bis zur Eintragung begründeten Verbindlichkeiten\n  2. Nach Eintragung der KG: 5-jährige Enthaftungsfrist für diese Altverbindlichkeiten (§ 137 Abs. 3 HGB)",
      "source": "§§ 176 Abs. 1 S. 1, 137 Abs. 3 HGB; Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folie 130; Bitter/Heim, Gesellschaftsrecht (7. Aufl. 2024), § 7 Rn. 14"
    },
    {
      "id": "gr_sc_10",
      "title": "Vertretung der GmbH (§ 35 GmbHG)",
      "body": "I. Wirksame Bestellung eines Geschäftsführers (§ 6, § 46 Nr. 5 GmbHG)\n  1. Natürliche, unbeschränkt geschäftsfähige Person ohne Bestellungshindernis (§ 6 Abs. 2 GmbHG – Fremdorganschaft zulässig!)\n  2. Bestellung durch Gesellschafterbeschluss (§ 46 Nr. 5 GmbHG) oder Satzung\n\nII. Eigene Willenserklärung im Namen der GmbH (§ 164 Abs. 1 BGB, § 35 Abs. 1 GmbHG)\n  1. Handeln unter der Firma der GmbH (Offenkundigkeitsprinzip; ggf. unternehmensbezogenes Geschäft)\n\nIII. Bestehen und Umfang der organschaftlichen Vertretungsmacht (§ 35 Abs. 2, § 37 GmbHG)\n  1. Aktivvertretung: Bei einem Geschäftsführer Einzelvertretung; bei mehreren Geschäftsführern grundsätzlich Gesamtvertretung (§ 35 Abs. 2 S. 1 GmbHG – abweichende Satzungsregelung eintragungspflichtig, § 15 HGB!)\n  2. Passivvertretung: Zugang gegenüber einem Geschäftsführer genügt (§ 35 Abs. 2 S. 2 GmbHG)\n  3. Unbeschränkbarkeit im Außenverhältnis (§ 37 Abs. 2 GmbHG): Interne Weisungen/Beschränkungen (§ 37 Abs. 1 GmbHG) sind Dritten gegenüber unwirksam (Ausnahme: Kollusion § 138 BGB oder evidenter Missbrauch der Vertretungsmacht!)\n  4. Insichgeschäft (§ 181 BGB): Gilt auch für GmbH-Geschäftsführer (insb. Einpersonengesellschaft, § 35 Abs. 3 GmbHG!), sofern keine satzungsmäßige Befreiung (im Handelsregister einzutragen!)\n\nIV. Rechtsfolge\n  1. Unmittelbare Berechtigung und Verpflichtung der GmbH (§ 13 Abs. 1, 2 GmbHG – keine persönliche Haftung der Gesellschafter!)",
      "source": "§§ 6, 13, 35, 37, 46 Nr. 5 GmbHG; Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folien 146–147; Bitter/Heim, Gesellschaftsrecht (7. Aufl. 2024), § 4 Rn. 134–145"
    },
    {
      "id": "gr_sc_11",
      "title": "Vertretung und Geschäftsführung in GbR, OHG und KG im Vergleich",
      "body": "I. Geschäftsführung (Innenverhältnis – rechtliches Dürfen)\n  1. GbR (§ 715 BGB): Grundsatz Gesamtgeschäftsführung (§ 715 Abs. 1, 3 BGB); Ausnahme Einzelgeschäftsführung mit Widerspruchsrecht (§ 715 Abs. 4 BGB)\n  2. OHG (§ 116 HGB): Grundsatz Einzelgeschäftsführung (§ 116 Abs. 1, 3 HGB) mit Widerspruchsrecht (§ 116 Abs. 3 S. 3 HGB); Ausnahme Gesamtgeschäftsführung (§ 116 Abs. 4 HGB) oder Ausschluss\n  3. KG (§ 164, § 161 Abs. 2, § 116 HGB): Einzelgeschäftsführung der Komplementäre; Kommanditisten sind ausgeschlossen (§ 164 S. 1 HGB), haben aber Zustimmungsrecht bei außergewöhnlichen Geschäften (§ 164 Hs. 2 i.V.m. § 116 Abs. 2 S. 1 HGB)\n  4. Sachlicher Umfang (alle drei): Gewöhnliche Geschäfte; für außergewöhnliche Geschäfte Beschluss aller Gesellschafter nötig (§ 715 Abs. 2 S. 2 BGB, § 116 Abs. 2 S. 1 HGB; bei Prokura Zustimmung aller geschäftsführungsbefugten Gesellschafter, § 116 Abs. 2 S. 2 HGB)\n\nII. Vertretung (Außenverhältnis – rechtliches Können)\n  1. GbR (§ 720 BGB): Grundsatz Gesamtvertretung (§ 720 Abs. 1 BGB); Ausnahme Einzelvertretung (in GesV)\n  2. OHG (§ 124 HGB): Grundsatz Einzelvertretung (§ 124 Abs. 1 HGB); Ausnahmen Gesamtvertretung (§ 124 Abs. 2), gemischte Gesamtvertretung mit Prokurist (§ 124 Abs. 3) oder Ausschluss (§ 124 Abs. 1 a.E. – eintragungspflichtig nach § 106 Abs. 2 Nr. 3 HGB!)\n  3. KG (§§ 170, 161 Abs. 2, 124 HGB): Einzelvertretung der Komplementäre; Kommanditist ist von organschaftlicher Vertretung ausgeschlossen (§ 170 HGB – aber rechtsgeschäftliche Vollmacht/Prokura möglich!)\n  4. Umfang (alle drei seit MoPeG!): Unbeschränkbare Vertretungsmacht im Außenverhältnis (§ 720 Abs. 3 BGB, § 124 Abs. 4 HGB – Widerspruch und Begrenzung auf gewöhnliche Geschäfte wirken nur im Innenverhältnis!; Schranke nur Missbrauch der Vertretungsmacht)\n  5. Passivvertretung: Zugang gegenüber einem vertretungsbefugten Gesellschafter genügt (§ 720 Abs. 5 BGB, § 124 Abs. 6 HGB)",
      "source": "§§ 715, 720 BGB, §§ 116, 124, 164, 170 HGB (MoPeG); Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folien 43–49, 98–103, 132–133"
    },
    {
      "id": "gr_sc_12",
      "title": "Voraussetzungen der fehlerhaften Gesellschaft (Gewohnheitsrecht)",
      "body": "I. Vorliegen eines fehlerhaften Gesellschaftsvertrags\n  1. Tatsächlich geschlossener Gesellschaftsvertrag (nicht bloß fehlende Einigung / Dissens), der an einem Nichtigkeits- oder Anfechtungsgrund leidet (z. B. §§ 125, 119, 123, 142 BGB)\n  2. Gilt entsprechend auch für fehlerhafte Beitritts-, Austritts- oder sonstige Gesellschaftsvertragsänderungen (z. B. fehlerhafter Beitritt in eine OHG/GbR)\n\nII. Invollzugsetzung der Gesellschaft\n  1. Tatsächliche Durchführung der Gesellschaft im Innen- oder Außenverhältnis (z. B. Aufnahme des Geschäftsbetriebs, Erbringung von Einlagen, Begründung von Gesellschaftsvermögen)\n\nIII. Kein entgegenstehendes vorrangiges Schutzinteresse (Ausnahmetatbestände!)\n  1. Kein Minderjährigenschutz (§§ 104 ff. BGB): Schutz nicht voll Geschäftsfähiger geht stets vor! (Minderjähriger wird nicht Gesellschafter und haftet nicht; zwischen übrigen Gesellschaftern kann Gesellschaft aber fortbestehen)\n  2. Kein schwerwiegender Verstoß gegen Verbotsgesetze (§ 134 BGB) oder die guten Sitten (§ 138 BGB – z. B. Betrugskartell)\n  3. Kein Fall von arglistiger Täuschung (§ 123 BGB) schließt die Lehre aus: Nach h.M. greift die fehlerhafte Gesellschaft auch bei § 123 BGB ein! (Ausnahme nur bei wucherischer Ausbeutung/Bedrohung)\n\nIV. Rechtsfolgen\n  1. Die Gesellschaft wird nach innen und außen bis zur Geltendmachung des Mangels wie eine wirksam gegründete Gesellschaft behandelt (keine ex-tunc-Rückabwicklung nach §§ 812 ff. BGB!)\n  2. Der Nichtigkeits-/Anfechtungsgrund berechtigt nur zur Auflösung bzw. zum Austritt mit Wirkung für die Zukunft (ex nunc – Kündigung aus wichtigem Grund nach § 725 Abs. 2 / § 731 BGB bzw. Auflösungsklage § 139 HGB)",
      "source": "Gewohnheitsrecht / §§ 705, 725, 731 BGB, §§ 105, 139 HGB; Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folie 32; Bitter/Heim, Gesellschaftsrecht (7. Aufl. 2024), § 5 Rn. 15–28"
    },
    {
      "id": "gr_sc_13",
      "title": "Wettbewerbsverbot in der OHG (§§ 117, 118 HGB n.F.)",
      "body": "I. Bestehende OHG und Gesellschafterstellung (§ 117 Abs. 1 HGB)\n  1. Gilt für OHG-Gesellschafter und Komplementäre der KG (§ 161 Abs. 2 HGB – nicht für Kommanditisten, § 165 HGB!)\n  2. Kein Vorrang von § 1 GWB bei typischer OHG (funktionsnotwendiges Wettbewerbsverbot, BGHZ 70, 331)\n\nII. Verbotene Wettbewerbshandlung (§ 117 Abs. 1 HGB)\n  1. Geschäfte im Handelszweig der Gesellschaft (Alt. 1) oder\n  2. Beteiligung an einer anderen gleichartigen (= gleicher Handelszweig!) Handelsgesellschaft als persönlich haftender Gesellschafter (Alt. 2)\n\nIII. Keine Einwilligung der übrigen Gesellschafter (§ 117 Abs. 1, 2 HGB)\n  1. Ausdrückliche Einwilligung oder vermutete Einwilligung bei Kenntnis einer bereits bei Gründung bestehenden Beteiligung (§ 117 Abs. 2 HGB)\n\nIV. Verschulden des Gesellschafters (für Schadensersatz / Eintrittsrecht)\n  1. Vorsatz oder Fahrlässigkeit (§ 276 BGB)\n\nV. Rechtsfolgen (§ 118 HGB) & kurze Verjährung\n  1. Wahlrecht der Gesellschaft (Beschluss der übrigen Gesellschafter, § 118 Abs. 2 HGB): Schadensersatz (§ 118 Abs. 1 S. 1 HGB) oder Eintrittsrecht im Innenverhältnis (§ 118 Abs. 1 S. 2 HGB – Abtretung/Herausgabe der Geschäfte)\n  2. Daneben verschuldensunabhängiger Unterlassungsanspruch aus der Treuepflicht\n  3. Kurze Verjährung: 3 Monate ab Kenntnis der übrigen Gesellschafter, spätestens 5 Jahre ab Entstehung (§ 118 Abs. 3 HGB)",
      "source": "§§ 117, 118, 165 HGB (MoPeG); Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folien 112–113; Bitter/Heim, Gesellschaftsrecht (7. Aufl. 2024), § 6 Rn. 48–58"
    }
  ],
  "definitionen": [
    {
      "id": "gr_def_01",
      "title": "Abspaltungsverbot (§ 711a BGB n.F.)",
      "body": "Gesellschaftsrechtlicher Grundsatz, wonach die aus der Mitgliedschaft fließenden Mitverwaltungsrechte (z. B. Stimm-, Kontroll- oder Geschäftsführungsrecht) nicht isoliert von der Gesellschafterstellung auf Dritte übertragen werden können (Ausnahme: einzelne übertragbare Vermögensansprüche wie der Gewinn- oder Abfindungsanspruch, § 711a S. 2 BGB).",
      "source": "§ 711a BGB (MoPeG); Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folie 31; Bitter/Heim, Gesellschaftsrecht (7. Aufl. 2024), § 5 Rn. 10"
    },
    {
      "id": "gr_def_02",
      "title": "Actio pro socio / Gesellschafterklage (§ 715b BGB n.F.)",
      "body": "Gesetzliche Prozessstandschaft eines einzelnen (nicht vertretungsbefugten) Gesellschafters, einen auf dem Gesellschaftsverhältnis beruhenden Sozialanspruch der Gesellschaft gegen einen Mitgesellschafter (oder bösgläubigen Dritten, § 715b Abs. 1 S. 2 BGB) im eigenen Namen auf Leistung an die Gesellschaft geltend zu machen, wenn die geschäftsführenden Gesellschafter dies pflichtwidrig unterlassen.",
      "source": "§ 715b BGB (MoPeG); Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folien 63–64"
    },
    {
      "id": "gr_def_03",
      "title": "Akzessorietätstheorie (§ 721 BGB, § 126 HGB)",
      "body": "Seit BGHZ 146, 341 anerkannte und durch das MoPeG in § 721 BGB kodifizierte Grundlage der persönlichen Gesellschafterhaftung in der GbR (entsprechend § 126 HGB bei OHG): Die Gesellschafter haften kraft Gesetzes akzessorisch für jede Verbindlichkeit der rechtsfähigen Gesellschaft – unabhängig vom Bestehen einer gesonderten persönlichen Verpflichtung (Ablösung der früheren Doppelverpflichtungslehre).",
      "source": "§ 721 BGB, § 126 HGB; BGHZ 146, 341; Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folie 35"
    },
    {
      "id": "gr_def_04",
      "title": "Anwachsung und Abwachsung (§ 712 BGB n.F.)",
      "body": "Anwachsung (§ 712 Abs. 1 BGB): Scheidet ein Gesellschafter aus, wächst sein Gesellschaftsanteil den verbleibenden Gesellschaftern im Zweifel im Verhältnis ihrer Anteile zu (bleibt nur einer übrig: liquidationsloses Erlöschen mit Gesamtrechtsnachfolge, § 712a BGB). Abwachsung (§ 712 Abs. 2 BGB): Tritt ein neuer Gesellschafter ein, mindern sich die bisherigen Anteile entsprechend zugunsten des neu entstehenden Anteils (Werttheorie).",
      "source": "§§ 712, 712a BGB (MoPeG); Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folien 66, 70, 75"
    },
    {
      "id": "gr_def_05",
      "title": "Business Judgement Rule (§ 93 Abs. 1 S. 2 AktG)",
      "body": "Haftungsfreier unternehmerischer Ermessensspielraum von Geschäftsleitern (AG-Vorstand direkt, GmbH-Geschäftsführer analog): Eine Pflichtverletzung liegt nicht vor, wenn das Organ bei einer unternehmerischen Entscheidung vernünftigerweise annehmen durfte, auf der Grundlage angemessener Information zum Wohle der Gesellschaft zu handeln.",
      "source": "§ 93 Abs. 1 S. 2 AktG, § 43 Abs. 1 GmbHG; Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folie 172"
    },
    {
      "id": "gr_def_06",
      "title": "Eingetragene GbR (eGbR) & Voreintragungsobliegenheit (§§ 707, 707a BGB)",
      "body": "Durch das MoPeG 2024 eingeführte freiwillige Eintragung der rechtsfähigen GbR im Gesellschaftsregister (Namenszusatz „eGbR“, Registerpublizität nach § 707a Abs. 3 BGB i.V.m. § 15 HGB). Obwohl keine allgemeine Eintragungspflicht besteht, entsteht faktischer Druck durch Voreintragungsobliegenheiten (insb. für den Erwerb/die Verfügung über Grundstücke nach § 47 Abs. 2 GBO sowie die Beteiligung an anderen Gesellschaften).",
      "source": "§§ 707, 707a BGB, § 47 Abs. 2 GBO (MoPeG); Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folien 23–29"
    },
    {
      "id": "gr_def_07",
      "title": "Eintrittsklausel vs. Nachfolgeklausel (Tod eines Gesellschafters)",
      "body": "Eintrittsklausel: Räumt einem Dritten beim Tod eines Gesellschafters lediglich das schuldrechtliche Recht (Option) ein, in die Gesellschaft einzutreten. Nachfolgeklausel: Bewirkt den automatischen Übergang der Mitgliedschaft auf die Erben ohne deren Beitrittserklärung (einfache erbrechtliche Nachfolgeklausel: alle Erben im Wege der Sonderrechtsnachfolge nach § 711 Abs. 2 BGB; qualifizierte: nur bestimmte Erben).",
      "source": "§ 711 Abs. 2 BGB (MoPeG); Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folien 79–80"
    },
    {
      "id": "gr_def_08",
      "title": "Existenzvernichtungshaftung (§ 826 BGB)",
      "body": "Seit BGHZ 173, 246 („Trihotel“) als deliktische Innenhaftung gegenüber der GmbH aus § 826 BGB eingeordnete Haftung von GmbH-Gesellschaftern wegen sittenwidriger, missbräuchlicher Eingriffe in das der Zweckbindung zur Gläubigerbefriedigung dienende Gesellschaftsvermögen, die zur Insolvenz der GmbH führen oder diese vertiefen.",
      "source": "§ 826 BGB; BGHZ 173, 246 („Trihotel“); Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folien 153, 160"
    },
    {
      "id": "gr_def_09",
      "title": "Fehlerhafte Gesellschaft",
      "body": "Gewohnheitsrechtlich anerkannte Lehre, wonach eine aufgrund eines nichtigen oder angefochtenen Gesellschaftsvertrags tatsächlich in Vollzug gesetzte Gesellschaft (vorbehaltlich vorrangiger Schutzinteressen wie Minderjährigenschutz oder §§ 134, 138 BGB) nicht rückwirkend (ex tunc), sondern wie eine wirksame Gesellschaft behandelt und nur mit Wirkung für die Zukunft (ex nunc) aufgelöst wird.",
      "source": "Gewohnheitsrecht; Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folie 32; Bitter/Heim, Gesellschaftsrecht (7. Aufl. 2024), § 5 Rn. 15–28"
    },
    {
      "id": "gr_def_10",
      "title": "Geschäftschancenlehre",
      "body": "Ausfluss der gesellschaftsrechtlichen Treuepflicht: Geschäftsführende Gesellschafter und Organmitglieder dürfen Geschäftschancen, die dem Geschäftsbereich der Gesellschaft zuzuordnen sind, nicht für eigene Rechnung an sich ziehen, sondern müssen sie zugunsten der Gesellschaft wahrnehmen.",
      "source": "Treuepflicht / § 117 HGB; Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folie 113"
    },
    {
      "id": "gr_def_11",
      "title": "Gesellschaftsvermögen (§ 713 BGB n.F.)",
      "body": "Die Beiträge der Gesellschafter sowie die für oder durch die rechtsfähige Gesellschaft erworbenen Rechte und begründeten Verbindlichkeiten sind seit dem MoPeG unmittelbar Vermögen der Gesellschaft selbst (Ablösung des früheren Gesamthandsprinzips der §§ 718, 719 BGB a.F.!).",
      "source": "§ 713 BGB (MoPeG); Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folien 33–34"
    },
    {
      "id": "gr_def_12",
      "title": "Gesellschaftsvertrag (§ 705 Abs. 1 BGB)",
      "body": "Schuld- und Organisationsvertrag (seit MoPeG ausdrücklich kein „gegenseitiger“ Vertrag i.S.v. § 320 BGB mehr!), durch den sich mindestens zwei Gesellschafter verpflichten, die Erreichung eines gemeinsamen erlaubten Zwecks in der durch den Vertrag bestimmten Weise zu fördern.",
      "source": "§ 705 Abs. 1 BGB (MoPeG); Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folien 9, 21–22, 31"
    },
    {
      "id": "gr_def_13",
      "title": "GmbH & Co. KG",
      "body": "Sonderform der Kommanditgesellschaft (§ 161 HGB), bei der der einzige persönlich haftende Gesellschafter (Komplementär) eine Gesellschaft mit beschränkter Haftung (GmbH) ist, sodass im Ergebnis keine natürliche Person unbeschränkt persönlich haftet (Vertretung der KG durch die GmbH, vertreten durch deren Geschäftsführer nach §§ 161 Abs. 2, 124 HGB, § 35 GmbHG).",
      "source": "§§ 161, 124, 172 Abs. 5 HGB, § 35 GmbHG; Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folien 163–167"
    },
    {
      "id": "gr_def_14",
      "title": "Grundlagengeschäft",
      "body": "Maßnahmen, die nicht die laufende Zweckverfolgung (Geschäftsführung), sondern die rechtlichen Grundlagen und Struktur der Gesellschaft betreffen (z. B. Änderung des Gesellschaftsvertrags oder -zwecks, Änderung der Gewinnverteilung, Aufnahme neuer Gesellschafter, Auflösung) → erfordert grundsätzlich einstimmigen Gesellschafterbeschluss (§ 714 BGB, § 109 HGB).",
      "source": "§ 714 BGB, § 109 HGB; Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folien 43, 57"
    },
    {
      "id": "gr_def_15",
      "title": "Haftsumme vs. Pflichteinlage (§§ 171, 172 HGB)",
      "body": "Haftsumme ist der im Handelsregister eingetragene Höchstbetrag, bis zu dem der Kommanditist den Gesellschaftsgläubigern im Außenverhältnis persönlich haftet (§ 172 Abs. 1 HGB). Pflichteinlage ist der im Gesellschaftsvertrag vereinbarte Beitrag, den der Kommanditist im Innenverhältnis an die KG zu leisten hat (beide Beträge müssen nicht identisch sein!).",
      "source": "§§ 171, 172 Abs. 1, 3 HGB; Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folie 125"
    },
    {
      "id": "gr_def_16",
      "title": "Handelndenhaftung (§ 11 Abs. 2 GmbHG)",
      "body": "Persönliche und gesamtschuldnerische Haftung derjenigen Personen (insb. Geschäftsführer), die vor der konstitutiven Eintragung der GmbH im Handelsregister im Namen der Vor-GmbH rechtsgeschäftlich handeln (dient nach BGH als Druckmittel zur Eintragung und erlischt bei wirksamer Vertretung mit Eintragung der GmbH).",
      "source": "§ 11 Abs. 2 GmbHG; Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folie 143"
    },
    {
      "id": "gr_def_17",
      "title": "Idealverein (§ 21 BGB) vs. Wirtschaftsverein (§ 22 BGB) & Nebenzweckprivileg",
      "body": "Idealverein (§ 21 BGB) verfolgt keinen wirtschaftlichen Geschäftsbetrieb und erlangt Rechtsfähigkeit durch Eintragung im Vereinsregister. Wirtschaftsverein (§ 22 BGB) ist auf einen wirtschaftlichen Geschäftsbetrieb gerichtet und bedarf staatlicher Konzessionierung. Nebenzweckprivileg: Ein Idealverein darf unternehmerisch tätig sein, solange diese Tätigkeit seinem ideellen Hauptzweck zu- und untergeordnet ist.",
      "source": "§§ 21, 22 BGB; BGHZ 215, 69; Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folien 12–14"
    },
    {
      "id": "gr_def_18",
      "title": "Kernbereichslehre (Personengesellschaftsrecht)",
      "body": "Schranke für Mehrheitsklauseln im Gesellschaftsvertrag: Bestimmte Mitgliedschaftsrechte sind absolut unentziehbar (auch nicht mit Zustimmung, z. B. Kontroll-, Informations-, Kündigungs-, Teilnahme- und Beschlussklagerecht), andere relativ unentziehbar (Eingriff nur mit – ggf. konkreter vorab erteilter – Zustimmung des betroffenen Gesellschafters, z. B. Stimm-, Gewinn- und Geschäftsführungsrecht, Mehrbelastungsverbot § 710 BGB).",
      "source": "§§ 708, 710, 714 BGB; Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folien 59–60"
    },
    {
      "id": "gr_def_19",
      "title": "Kommanditgesellschaft (KG – § 161 Abs. 1 HGB)",
      "body": "Rechtsfähige Personenhandelsgesellschaft (§ 161 Abs. 2 i.V.m. § 105 Abs. 2 HGB) zum Betrieb eines Handelsgewerbes unter gemeinschaftlicher Firma, bei der mindestens ein Gesellschafter unbeschränkt persönlich haftet (Komplementär) und mindestens ein Gesellschafter gegenüber Gläubigern auf eine bestimmte Vermögenseinlage beschränkt haftet (Kommanditist).",
      "source": "§§ 161, 171 HGB; Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folien 121–122, 136"
    },
    {
      "id": "gr_def_20",
      "title": "Offene Handelsgesellschaft (OHG – § 105 Abs. 1 HGB)",
      "body": "Rechtsfähige Personenhandelsgesellschaft (§ 105 Abs. 2 HGB), deren Zweck auf den Betrieb eines Handelsgewerbes (§ 1 Abs. 2 HGB) unter gemeinschaftlicher Firma gerichtet ist (oder die nach § 107 HGB als Kleingewerbe, Vermögensverwaltung oder Freiberuflergesellschaft eingetragen ist) und bei der die Haftung keines Gesellschafters gegenüber den Gesellschaftsgläubigern beschränkt ist.",
      "source": "§§ 105, 107 HGB (MoPeG); Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folien 87–88, 120"
    },
    {
      "id": "gr_def_21",
      "title": "Publikums-KG",
      "body": "Eine auf eine Vielzahl einander unbekannter Anleger (Kommanditisten) angelegte Personengesellschaft, die ähnlich einer AG als Kapitalsammelbecken dient (Sonderregeln: richterliche Inhaltskontrolle des Gesellschaftsvertrags, erleichterte Mehrheitsklauseln, Prospekthaftung nach §§ 20 ff. VermAnlG).",
      "source": "§§ 161 ff. HGB, §§ 20 ff. VermAnlG; Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folie 135"
    },
    {
      "id": "gr_def_22",
      "title": "Rechtsfähige vs. nicht rechtsfähige GbR (§ 705 Abs. 2 BGB n.F.)",
      "body": "Rechtsfähige (Außen-)GbR (§ 705 Abs. 2 Alt. 1 BGB): Soll nach dem gemeinsamen Willen der Gesellschafter am Rechtsverkehr teilnehmen (bei Betrieb eines Unternehmens unter gemeinschaftlichem Namen vermutet, § 705 Abs. 3 BGB) und kann selbst Rechte erwerben und Verbindlichkeiten eingehen. Nicht rechtsfähige (Innen-)GbR (§ 705 Abs. 2 Alt. 2, §§ 740 ff. BGB): Dient allein der Ausgestaltung des Innenverhältnisses ohne eigenes Gesellschaftsvermögen.",
      "source": "§§ 705 Abs. 2, 3, 740 BGB (MoPeG); Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folien 9, 21"
    },
    {
      "id": "gr_def_23",
      "title": "Selbstorganschaft vs. Fremdorganschaft",
      "body": "Grundprinzipien der Gesellschaftsorganisation: Bei Personengesellschaften gilt der Grundsatz der Selbstorganschaft (organschaftliche Geschäftsführung und Vertretung darf nur durch persönlich haftende Gesellschafter ausgeübt werden). Bei Kapitalgesellschaften (GmbH, AG) gilt Fremdorganschaft (auch Nichtgesellschafter können Geschäftsführer/Vorstand sein).",
      "source": "§ 715 BGB, § 116 HGB, § 6 Abs. 3 GmbHG, § 76 AktG; Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folie 8"
    },
    {
      "id": "gr_def_24",
      "title": "Sozialansprüche / Sozialverbindlichkeiten vs. Drittansprüche",
      "body": "Sozialansprüche und -verbindlichkeiten wurzeln unmittelbar im Gesellschaftsverhältnis (z. B. Beitrags-, Gewinn- oder Aufwendungsersatzanspruch nach § 716 BGB; für Sozialverbindlichkeiten haften Mitgesellschafter grds. nicht nach § 721 BGB / § 126 HGB!). Drittansprüche beruhen auf sonstigen, wie mit einem außenstehenden Dritten geschlossenen Rechtsgeschäften (z. B. Miet- oder Kaufvertrag mit der Gesellschaft).",
      "source": "§§ 710, 715b, 716, 721 BGB; Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folien 62, 65, 90"
    },
    {
      "id": "gr_def_25",
      "title": "Treuepflicht (Gesellschaftsrecht)",
      "body": "Aus dem Gesellschaftsverhältnis folgende, über § 241 Abs. 2 BGB hinausgehende gegenseitige Rücksichtnahmepflicht gegenüber der Gesellschaft und den Mitgesellschaftern, alles zu tun, was den Gesellschaftszweck fördert, und alles zu unterlassen, was ihm schadet (Intensität steigt mit der Enge der Bindung: typische Personengesellschaft > personalistische GmbH > Publikums-AG).",
      "source": "§§ 705, 241 Abs. 2, 242 BGB; Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folien 54–56"
    },
    {
      "id": "gr_def_26",
      "title": "Verdeckte Einlagenrückgewähr (§ 172 Abs. 4 HGB)",
      "body": "Jede Zuwendung aus dem Vermögen der KG an einen Kommanditisten (oder ein mit ihm verbundenes Unternehmen) ohne gleichwertige Gegenleistung (z. B. überteuerter Kaufvertrag, überhöhtes Beraterhonorar, zinsverbilligtes Darlehen), die wirtschaftlich einer Rückzahlung der Einlage gleichkommt und zum Wiederaufleben der Außenhaftung nach § 172 Abs. 4 S. 1 HGB führt.",
      "source": "§ 172 Abs. 4 S. 1 HGB; BGH ZIP 2017, 77; Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folien 126–129"
    },
    {
      "id": "gr_def_27",
      "title": "Verdeckte Sacheinlage (§ 19 Abs. 4 GmbHG / § 27 Abs. 3 AktG)",
      "body": "Umgehung der strengen Sacheinlagevorschriften: Ein Gesellschafter übernimmt formell eine Bareinlage, erbringt diese aber im wirtschaftlichen Zusammenhang mit einer zuvor abgesprochenen Veräußerung eines Vermögensgegenstands an die Gesellschaft. Rechtsfolge (Anrechnungslösung): Die Bareinlagepflicht besteht fort, der objektive Wert des eingebrachten Gegenstands wird jedoch angerechnet.",
      "source": "§ 19 Abs. 4 GmbHG, § 27 Abs. 3 AktG; Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folien 152, 178"
    },
    {
      "id": "gr_def_28",
      "title": "Vorbelastungshaftung vs. Verlustdeckungshaftung (Vor-GmbH)",
      "body": "Vorbelastungshaftung (Unterbilanz-/Differenzhaftung analog § 9 Abs. 1 GmbHG): Trifft die Gesellschafter bei Eintragung der GmbH im Innenverhältnis, wenn das Reinvermögen infolge von Geschäften der Vor-GmbH unter das Stammkapital gesunken ist. Verlustdeckungshaftung: Trifft die Gesellschafter im Innenverhältnis (in Ausnahmen Außenhaftung) auf Ausgleich sämtlicher Verluste, wenn die Eintragung der GmbH scheitert.",
      "source": "§ 9 Abs. 1 GmbHG analog, § 11 GmbHG; Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folien 144–145"
    },
    {
      "id": "gr_def_29",
      "title": "Vorgründungsgesellschaft vs. Vor-GmbH",
      "body": "Vorgründungsgesellschaft: Gesellschaft der Gründer vor notarieller Beurkundung des GmbH-Vertrags (Innen-GbR bzw. bei Auftreten nach außen GbR/OHG mit voller persönlicher Haftung; keine Identität mit GmbH). Vor-GmbH: Rechtsfähige Gesellschaft eigener Art ab notarieller Beurkundung (§§ 2, 3 GmbHG) bis zur konstitutiven Eintragung (§ 11 Abs. 1 GmbHG), die identitätswahrend zur fertigen GmbH wird.",
      "source": "§§ 2, 3, 11 GmbHG; Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folien 140–142"
    }
  ],
  "streits": [
    {
      "id": "gr_st_01",
      "title": "Fehlerhafte Gesellschaft bei arglistiger Täuschung (§ 123 BGB) & Minderjährigen",
      "body": "Problem: Finden die Grundsätze der fehlerhaften Gesellschaft Anwendung, wenn ein Gesellschafter arglistig getäuscht wurde (§ 123 BGB) oder minderjährig ist (§§ 106 ff. BGB)?\n\n1. Minderjährige / Geschäftsunfähige (§§ 104 ff. BGB):\nEinigkeit (h.M.): Keine Anwendung zulasten nicht voll Geschäftsfähiger! Der Minderjährigenschutz hat absoluten Vorrang; der Minderjährige wird nicht Gesellschafter und haftet nicht persönlich (zwischen den übrigen volljährigen Gesellschaftern kann die Gesellschaft aber bestehen bleiben).\n\n2. Arglistige Täuschung (§ 123 BGB):\nHerrschende Meinung & BGH: Die Grundsätze der fehlerhaften Gesellschaft greifen grundsätzlich auch bei arglistiger Täuschung ein (Verkehrs- und Bestandsschutz bei bereits in Vollzug gesetzter Gesellschaft; der Getäuschte kann den Vertrag nur mit Wirkung ex nunc kündigen und ggf. Schadensersatz vom Täuschenden verlangen).",
      "source": "§§ 104 ff., 123, 134, 138 BGB; Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folie 32; Bitter/Heim, Gesellschaftsrecht (7. Aufl. 2024), § 5 Rn. 15–28"
    },
    {
      "id": "gr_st_02",
      "title": "Erfüllungstheorie vs. Haftungstheorie bei der Gesellschafterhaftung (§ 721 BGB / § 126 HGB)",
      "body": "Problem: Schuldet der persönlich haftende Gesellschafter einer GbR/OHG bei nicht auf Geld gerichteten Gesellschaftsverbindlichkeiten (z. B. Übereignung einer Sache, Unterlassung) die Erfüllung in Natur oder nur Geldersatz?\n\n1. Haftungstheorie (Mindermeinung):\nDer Gesellschafter haftet stets nur auf Schadensersatz bzw. das wirtschaftliche Interesse in Geld (nicht auf Primärerfüllung).\n\n2. Erfüllungstheorie (h.M. & BGH):\nDer Gesellschafter schuldet grundsätzlich die primäre Leistung selbst (z. B. Übergabe/Übereignung oder Unterlassung). Einschränkung: Soweit die Erfüllung dem Gesellschafter unmöglich oder unzumutbar ist (z. B. Veräußerung eines Privatgrundstücks, das er der Gesellschaft nicht überlassen musste), reduziert sich die Haftung auf das Geldinteresse. (Beim Kommanditisten gilt wegen § 171 Abs. 1 HGB dagegen stets reine Geldhaftung!)",
      "source": "§ 721 BGB, § 126 HGB, § 171 HGB; Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folien 89, 125"
    },
    {
      "id": "gr_st_03",
      "title": "Repräsentantenhaftung (§ 31 BGB analog) bei GbR/OHG & Mithaftung der Gesellschafter",
      "body": "Problem: Haftet die GbR/OHG analog § 31 BGB für deliktisches Handeln ihrer Gesellschafter und leitenden Angestellten, und haften die Mitgesellschafter hierfür akzessorisch nach § 721 BGB / § 126 HGB?\n\n1. Haftung der Gesellschaft (GbR/OHG):\nSeit BGHZ 154, 88 anerkannt: § 31 BGB gilt analog für rechtsfähige Personengesellschaften (Haftung für geschäftsführende Gesellschafter und verfassungsmäßig berufene Vertreter / Repräsentanten).\n\n2. Mithaftung der Mitgesellschafter für leitende Angestellte (Repräsentanten):\n- Herrschende Meinung: Akzessorische Haftung nach § 721 BGB / § 126 HGB greift auch für Verbindlichkeiten der Gesellschaft aus § 31 BGB analog.\n- Gegenansicht (u. a. Kritik im Schrifttum): Bei leitenden Angestellten (Nichtgesellschaftern) droht eine Besserstellung des Einzelkaufmanns (der sich nach § 831 Abs. 1 S. 2 BGB exkulpieren kann) gegenüber OHG-Gesellschaftern.",
      "source": "§ 31 BGB analog, § 721 BGB, § 126 HGB; BGHZ 154, 88; Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folien 35, 89"
    },
    {
      "id": "gr_st_04",
      "title": "Scheingesellschafterhaftung: Kausalität bei Altschulden & Prozessführung",
      "body": "Problem: Haftet ein Scheingesellschafter analog § 721a BGB / § 127 HGB auch für Altverbindlichkeiten, die schon vor Entstehung des Rechtsscheins begründet wurden?\n\n1. Altverbindlichkeiten (OLG Saarbrücken ZIP 2006, 1952):\nNein! Die Scheingesellschafterhaftung verlangt zwingend Kausalität zwischen dem Rechtsschein und dem Verhalten des Gläubigers. Wurde die Forderung schon vor dem Rechtsschein begründet, kann der Rechtsschein nicht ursächlich für den Vertragsschluss gewesen sein (keine Analogie zu § 127 HGB / § 721a BGB!).\n\n2. Prozesskosten / Prozessführung (BGH ZIP 2017, 14):\nKausalität liegt jedoch vor, wenn der Gläubiger im Vertrauen auf den Rechtsschein einen unnützen Prozess gegen den Scheingesellschafter einleitet (Haftung bis zum Wegfall der Gutgläubigkeit!).",
      "source": "Allgemeine Rechtsscheingrundsätze, § 173 BGB; BGH ZIP 2017, 14; OLG Saarbrücken ZIP 2006, 1952; Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folie 39"
    },
    {
      "id": "gr_st_05",
      "title": "Einbringung eines nichtkaufmännischen Einzelunternehmens in eine GbR (§ 28 HGB analog nach MoPeG)",
      "body": "Problem: Haftet eine neu gegründete GbR (z. B. Zusammenschluss zweier Einzelanwälte zu einer Sozietät) analog § 28 Abs. 1 HGB für Altverbindlichkeiten des bisherigen Einzelunternehmers?\n\n1. Rechtslage vor dem MoPeG:\nStark umstritten (BGHZ 157, 361 lehnte Analogie für Anwaltssozietät ab; BGH ZIP 2010, 2042 zeigte Sympathie für Analogie).\n\n2. Rechtslage seit dem MoPeG (ab 1.1.2024):\nNach h.M. scheidet eine analoge Anwendung des § 28 HGB auf die GbR nunmehr eindeutig aus! Der Gesetzgeber des MoPeG hat das GbR-Recht umfassend neu geregelt und dabei bewusst keine dem § 28 HGB entsprechende Vorschrift für die GbR eingeführt → es fehlt an einer planwidrigen Regelungslücke!",
      "source": "§ 28 Abs. 1 HGB, §§ 705 ff. BGB (MoPeG); BGHZ 157, 361; Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folie 40"
    },
    {
      "id": "gr_st_06",
      "title": "Gesellschafter-Gläubiger & Regress des zahlenden Gesellschafters (§ 716 BGB vs. § 426 BGB)",
      "body": "Problem: Kann ein Gesellschafter, der selbst Gläubiger der Gesellschaft ist oder einen Gesellschaftsgläubiger befriedigt hat, seine Mitgesellschafter unmittelbar aus § 721 BGB / § 126 HGB in Anspruch nehmen?\n\n1. Sozialverbindlichkeiten (z. B. Gewinn, Aufwendungsersatz nach § 716 Abs. 1 BGB für bezahlte Gesellschaftsschuld):\nKeine Haftung der Mitgesellschafter aus § 721 BGB / § 126 HGB (widerspräche dem Mehrbelastungsverbot des § 710 BGB!). Der zahlende Gesellschafter hat gegen die Gesellschaft § 716 Abs. 1 BGB (nach h.M. keine cessio legis analog § 774 BGB!) und gegen die Mitgesellschafter nur den subsidiären Ausgleichsanspruch aus § 426 Abs. 1, 2 BGB pro rata (entsprechend den Verlustanteilen).\n\n2. Drittverbindlichkeiten (z. B. Mietvertrag des Gesellschafters mit der Gesellschaft):\nHaftung der Mitgesellschafter aus § 721 BGB / § 126 HGB grundsätzlich bejaht (nach h.M. & BGH nicht subsidiär zur Gesellschaft, als Gesamtschuldner, aber unter Abzug des eigenen Verlustanteils des Gesellschafter-Gläubigers; a.A.: nur pro rata).",
      "source": "§§ 710, 716, 721, 426 BGB, § 126 HGB; Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folien 65, 90"
    },
    {
      "id": "gr_st_07",
      "title": "Nachhaftung des ausgeschiedenen Gesellschafters bei Schadensersatz (§ 728b Abs. 1 S. 2 BGB / § 137 Abs. 1 S. 2 HGB)",
      "body": "Problem: Haftet ein ausgeschiedener Gesellschafter, wenn die Gesellschaft den Vertrag noch vor seinem Ausscheiden geschlossen hat, die schadensersatzauslösende Pflichtverletzung (z. B. Verzug, Nichtlieferung, Beratungsfehler) aber erst nach seinem Ausscheiden eintritt?\n\n1. Neue gesetzliche Regelung (§ 728b Abs. 1 S. 2 BGB / § 137 Abs. 1 S. 2 HGB):\nBei Schadensersatzansprüchen haftet der Ausgeschiedene nur, wenn auch die Pflichtverletzung vor seinem Ausscheiden eingetreten ist (z. B. bei späterem Anwaltsfehler keine Haftung des ausgeschiedenen Sozius!).\n\n2. Streitpunkte bei Lieferverträgen (Verzug / Nichtlieferung nach Ausscheiden):\n- Ansicht 1: Strikte Enthaftung, da die Pflichtverletzung (Fristablauf/Verzug) erst nach Ausscheiden erfolgt.\n- Ansicht 2: Haftung, wenn die Ursache (z. B. unterlassene Warenbestellung) schon vor Ausscheiden angelegt war.\n- Ansicht 3 (bei Nichterfüllung): Haftung zumindest im Umfang des ursprünglichen Primärleistungsanspruchs, der schon vor Ausscheiden begründet war.",
      "source": "§ 728b Abs. 1 S. 2 BGB, § 137 Abs. 1 S. 2 HGB (MoPeG); Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folien 71–73, 91"
    },
    {
      "id": "gr_st_08",
      "title": "Publizität des Gesellschaftsregisters (§ 707a Abs. 3 BGB i.V.m. § 15 HGB) & Grundbuch-Voreintragung (§ 47 Abs. 2 GBO)",
      "body": "Problem 1 (Ersteintragung der eGbR & § 15 Abs. 3 HGB):\nDa die GbR nicht eintragungspflichtig ist (§ 707 Abs. 1 BGB), wird diskutiert, ob bei einer unrichtigen Bekanntmachung von Vertretungsregelungen der eGbR § 15 Abs. 3 HGB gilt.\n- Gegenthese (h.M.): Nach einmal erfolgter Entscheidung zur Eintragung sind die Vertretungsverhältnisse nach § 707 Abs. 2 Nr. 3 BGB zwingend einzutragende Tatsachen → § 15 HGB gilt voll (inkl. Rosinentheorie bei nicht eingetragenem Ausscheiden, § 707 Abs. 3 S. 2 BGB!).\n\nProblem 2 (Reichweite der Voreintragungsobliegenheit nach § 47 Abs. 2 GBO):\nNach dem MoPeG kann eine GbR nur noch als eGbR im Grundbuch eingetragen werden. In der Rechtsprechung 2024 ist umstritten, ob dies auch bei bloßen Änderungen/Abwicklungen gilt (bejaht für Gesellschafterausscheiden OLG Frankfurt ZIP 2024, 1397 und Auflösung OLG Celle ZIP 2024, 1599; verneint für identitätswahrende Umwandlung in KG OLG München ZIP 2024, 1395 und Zwangshypothek OLG Schleswig ZIP 2024, 1597).",
      "source": "§§ 707, 707a Abs. 3 BGB, § 15 HGB, § 47 Abs. 2 GBO; Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folien 23–26, 50"
    },
    {
      "id": "gr_st_09",
      "title": "Mehrheitsklauseln im Personengesellschaftsrecht: Aufgabe des Bestimmtheitsgrundsatzes & Kernbereichslehre",
      "body": "Problem: Wann kann ein Gesellschaftsvertrag durch Mehrheitsbeschluss (statt Einstimmigkeit nach § 714 BGB / § 109 Abs. 3 HGB) geändert werden?\n\n1. Formelle Legitimation (Aufgabe des Bestimmtheitsgrundsatzes, BGHZ 203, 77):\nFrüher verlangte der BGH eine ausdrückliche Einzelaufzählung der Beschlussgegenstände. Heute genügt nach BGHZ 203, 77 eine allgemeine Mehrheitsklausel, sofern die Auslegung ergibt, dass der konkrete Gegenstand erfasst sein soll.\n\n2. Materielle Wirksamkeit (2. Stufe):\nGrenzen sind die gesellschaftsrechtliche Treuepflicht, das Gleichbehandlungsgebot sowie die Kernbereichslehre:\n- Absolut unentziehbare Rechte (Kontroll-, Informations-, Kündigungs-, Teilnahme- und Beschlussklagerecht): Auch mit Zustimmung unentziehbar.\n- Relativ unentziehbare Rechte (Stimm-, Gewinn-, Geschäftsführungsrecht, Mehrbelastungsverbot § 710 BGB): Nur mit (ggf. konkreter vorab im GesV erteilter) Zustimmung des Betroffenen entziehbar.",
      "source": "§§ 708, 710, 714 BGB, § 109 HGB; BGHZ 203, 77; Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folien 58–60"
    },
    {
      "id": "gr_st_10",
      "title": "Abfindungsklauseln (§ 725 Abs. 6 BGB / § 138 BGB) & Hinauskündigungsklauseln",
      "body": "Problem 1 (Abfindungsbeschränkungen beim Ausscheiden, § 728 BGB):\nSeit dem MoPeG untersagt § 725 Abs. 6 BGB (anders als § 723 Abs. 3 BGB a.F.) nur noch Beschränkungen des außerordentlichen Kündigungsrechts; bei ordentlicher Kündigung bleibt nur § 138 BGB (Knebelung/Gläubigergefährdung).\n- Anfängliches grobes Missverhältnis: Nichtigkeit der Klausel → volle Abfindung nach § 728 BGB (Ertragswert).\n- Nachträgliches Auseinanderfallen (z. B. Buchwertklausel): Ergänzende Vertragsauslegung.\n\nProblem 2 (Freie Hinauskündigungsklauseln – Ausschluss ohne wichtigen Grund):\n- BGH (Inhaltskontrolle): Grundsätzlich sittenwidrig und nichtig nach § 138 Abs. 1 BGB wegen der „Damoklesschwert“-Wirkung (Einschränkung der freien Entscheidungsfindung); Ausnahme nur bei sachlicher Rechtfertigung (z. B. Gesellschafter auf Probe). Rechtsfolge nach BGH: Reduktion auf Ausschluss aus wichtigem Grund.\n- Teile der Literatur: Befürworten statt pauschaler Nichtigkeit eine bloße Ausübungskontrolle (§ 242 BGB).",
      "source": "§§ 725 Abs. 6, 727, 728, 138 BGB; Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folien 77–78, 81"
    },
    {
      "id": "gr_st_11",
      "title": "Verdeckte Einlagenrückgewähr bei der KG (§ 172 Abs. 4 HGB) & Haftungsobergrenze",
      "body": "Problem: Wann lebt die Außenhaftung des Kommanditisten nach § 172 Abs. 4 S. 1 HGB wieder auf, und gilt die Haftsumme auch bei noch höheren Rückzahlungen als absolute Obergrenze?\n\n1. Verdeckte & mittelbare Rückgewähr:\nNach BGH (ZIP 2009, 1273; ZIP 2017, 77) erfasst § 172 Abs. 4 S. 1 HGB jede objektive Wertverschiebung ohne äquivalente Gegenleistung (z. B. überteuerter Kfz-Kauf, überhöhtes Beraterhonorar, zinsvergünstigtes Darlehen) – auch mittelbar über ein mit dem Kommanditisten verbundenes Unternehmen.\n\n2. Absolute Haftungsgrenze:\nAuch wenn an den Kommanditisten mehr als seine eingetragene Haftsumme ausgezahlt wird (z. B. 20.000 € bei 10.000 € Haftsumme), lebt die Außenhaftung nach § 172 Abs. 4 HGB maximal bis zur Höhe der eingetragenen Haftsumme (10.000 €) wieder auf! (Darüber hinaus ggf. Innenansprüche der KG wegen Treuepflicht-/Sondervorteilsverbot.)",
      "source": "§§ 171, 172 Abs. 4 HGB; BGH ZIP 2009, 1273; BGH ZIP 2017, 77; Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folien 126–129"
    },
    {
      "id": "gr_st_12",
      "title": "Vertretungsmacht des Geschäftsführers der Vor-GmbH & Handelndenhaftung (§ 11 Abs. 2 GmbHG)",
      "body": "Problem 1 (Umfang der Vertretungsmacht in der Vor-GmbH):\n- Rechtsprechung (BGH): Die Vertretungsmacht des Geschäftsführers ist im Gründungsstadium grundsätzlich auf gründungsnotwendige Geschäfte beschränkt, es sei denn, sämtliche Gesellschafter stimmen der vorzeitigen Geschäftsaufnahme zu.\n- Gegenansicht in der Literatur: Unbeschränkte Vertretungsmacht analog § 37 Abs. 2 GmbHG bereits in der Vor-GmbH aus Gründen des Verkehrsschutzes.\n\nProblem 2 (Reichweite der Handelndenhaftung nach § 11 Abs. 2 GmbHG):\n- Nach BGH haftet aus § 11 Abs. 2 GmbHG nur der tatsächlich handelnde Geschäftsführer (nicht die Gesellschafter); bei wirksamer Vertretung erlischt die Haftung mit Eintragung der GmbH. Bei Handeln ohne Vertretungsmacht greift § 11 Abs. 2 GmbHG ohne die Entlastungsmöglichkeiten des § 179 Abs. 2, 3 BGB und bleibt auch nach Eintragung bestehen!",
      "source": "§§ 11 Abs. 2, 35, 37 GmbHG, § 179 BGB; Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folie 143"
    },
    {
      "id": "gr_st_13",
      "title": "Idealverein vs. Wirtschaftsverein (§§ 21, 22 BGB – Kita-Entscheidung) & gestörte Gesamtschuld bei § 31a BGB",
      "body": "Problem 1 (Abgrenzung §§ 21, 22 BGB – Nebenzweckprivileg):\nNach BGHZ 215, 69 („Kita-Entscheidung“) ist der tatsächlich verfolgte Zweck (nicht nur der Satzungszweck) maßgeblich. Ein Verein bleibt trotz wirtschaftlichen Geschäftsbetriebs (z. B. Betrieb von Kindertagesstätten, Dorfladen) ein Idealverein (§ 21 BGB), wenn die wirtschaftliche Tätigkeit dem ideellen Hauptzweck zu- und untergeordnet und bloßes Hilfsmittel ist (Anerkennung als gemeinnützig nach §§ 51 ff. AO ist starkes Indiz!).\n\nProblem 2 (Gestörte Gesamtschuld bei § 31a BGB):\nVerursachen ein ehrenamtlicher (nach § 31a BGB bei leichter Fahrlässigkeit privilegierter) und ein bezahlter Vereinsvorstand gemeinsam leicht fahrlässig einen Schaden des Vereins, wird der Ersatzanspruch des Vereins gegen den bezahlten Vorstand nach h.M. um die interne Haftungsquote des privilegierten Vorstands gekürzt (Auflösung zulasten des Vereins!).",
      "source": "§§ 21, 22, 31a BGB; BGHZ 215, 69; Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folien 12–14, 16–17"
    },
    {
      "id": "gr_st_14",
      "title": "Existenzvernichtungshaftung im GmbH-Recht: Durchgriffshaftung vs. Binnenhaftung (§ 826 BGB)",
      "body": "Problem: Wie haften GmbH-Gesellschafter, die das Vermögen ihrer GmbH missbräuchlich abziehen und dadurch die Insolvenz herbeiführen oder vertiefen?\n\n1. Frühere Konzepte (überholt):\nZunächst analoge Konzernhaftung („Autokran“, „Tiefbau“, „Video“, „TBB“), später Durchgriffshaftung (Außenhaftung gegenüber Gläubigern in teleologischer Durchbrechung des § 13 Abs. 2 GmbHG – „Bremer Vulkan“, „KBV“).\n\n2. Aktuelle Rechtsprechung (BGHZ 173, 246 – „Trihotel“):\nReine Binnenhaftung (Innenhaftung gegenüber der GmbH!) aus § 826 BGB wegen sittenwidriger vorsätzlicher Schädigung des der Gläubigerbefriedigung dienenden Gesellschaftsvermögens (Geltendmachung in der Insolvenz durch den Insolvenzverwalter zur Wahrung der Gläubigergleichbehandlung; subsidiär zu §§ 30, 31 GmbHG).",
      "source": "§ 13 Abs. 2 GmbHG, § 826 BGB; BGHZ 173, 246 („Trihotel“); Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folien 153, 159–160"
    },
    {
      "id": "gr_st_15",
      "title": "Haftung für Zahlungen nach Insolvenzreife (§ 15b InsO): Einzel- vs. Gesamtbetrachtung",
      "body": "Problem: Muss der GmbH-Geschäftsführer, der nach Eintritt der Insolvenzreife verbotene Zahlungen leistet (§ 15b Abs. 1 InsO, früher § 64 GmbHG), jede einzelne Zahlung erstatten oder nur die tatsächliche Schmälerung der Insolvenzmasse?\n\n1. Früherer Streit (zu § 64 S. 1 GmbHG):\n- BGH & h.M. (Einzelbetrachtung): Grundsätzlich Ersatz jeder einzelnen Zahlung (außer bei unmittelbarem masseneutralem Wertzufluss).\n- Gegenansicht (Gesamtbetrachtung – u. a. K. Schmidt, Bitter): Ersatz lediglich der konkreten Masseschmälerung (Gesamtgläubigerschaden).\n\n2. Lösung in § 15b Abs. 4 InsO (seit 2021):\nVerbindung beider Ansätze: Grundsätzlich Erstattung der verbotswidrig geleisteten Zahlungen (Vermutung eines Gesamtgläubigerschadens in dieser Höhe), aber Gegenbeweis des Geschäftsführers möglich, dass der Gläubigerschaft insgesamt ein geringerer Schaden entstanden ist (§ 15b Abs. 4 S. 2 InsO).",
      "source": "§ 15b Abs. 1, 4 InsO (früher § 64 GmbHG); Bitter, Vorlesungsfolien Gesellschaftsrecht (2024), Folien 147–150"
    }
  ]
};

  const ERBRECHT_SEED = {
  "schemata": [
    {
      "id": "er_sc_01",
      "title": "Ausschlagung der Erbschaft (§§ 1943–1945 BGB)",
      "body": "I. Anfall der Erbschaft (§ 1942 Abs. 1 BGB)\n  1. Tod des Erblassers (§ 1922 Abs. 1 BGB) und Berufung als Erbe kraft Gesetzes oder Verfügung von Todes wegen (Vonselbsterwerb!)\n\nII. Kein Ausschluss durch vorherige Annahme (§ 1943 Alt. 1 BGB)\n  1. Keine ausdrückliche oder konkludente Annahme der Erbschaft (z. B. Erbscheinantrag, Verfügung über Nachlassgegenstände – bloße Sicherungsmaßnahmen genügen nicht!)\n  2. Ggf. Anfechtung der Annahme wegen Irrtums (z. B. über Überschuldung als verkehrswesentliche Eigenschaft nach § 119 Abs. 2 BGB analog i.V.m. §§ 1954 ff. BGB – binnen 6 Wochen!)\n\nIII. Ordnungsgemäße Ausschlagungserklärung (§ 1945 BGB)\n  1. Zuständiger Empfänger: Nachlassgericht (§ 1945 Abs. 1 BGB)\n  2. Form: Zur Niederschrift des Nachlassgerichts oder in öffentlich beglaubigter Form (Notar, § 1945 Abs. 1 BGB)\n  3. Bedingungs- und Befristungsfeindlichkeit (§ 1947 BGB); grundsätzlich nur für gesamte Erbschaft (Ausnahme bei verschiedenen Berufungsgründen: Ausschlagung aus Testament + Annahme kraft Gesetzes möglich, § 1948 BGB!)\n\nIV. Einhaltung der Ausschlagungsfrist (§ 1944 BGB)\n  1. Regelfrist: 6 Wochen ab Kenntnis vom Anfall und vom Grund der Berufung (§ 1944 Abs. 1, 2 BGB; bei Verfügung von Todes wegen nicht vor Verkündung/Bekanntgabe!)\n  2. Verlängerte Frist: 6 Monate bei letztem Wohnsitz des Erblassers nur im Ausland oder Auslandsaufenthalt des Erben bei Fristbeginn (§ 1944 Abs. 3 BGB)\n\nV. Rechtsfolgen (§ 1953 BGB)\n  1. Anfall an den Ausschlagenden gilt als nicht erfolgt (ex tunc, § 1953 Abs. 1 BGB)\n  2. Erbschaft fällt demjenigen an, der berufen wäre, wenn der Ausschlagende zur Zeit des Erbfalls nicht gelebt hätte (§ 1953 Abs. 2 BGB)",
      "source": "§§ 1942–1948, 1953–1957 BGB; Paintner, Erbrecht anschaulich erklärt (2017), § 21 (S. 96–97); Grüneberg, BGB, §§ 1943–1953"
    },
    {
      "id": "er_sc_02",
      "title": "Ehegattenerbrecht (§§ 1931, 1371 BGB)",
      "body": "I. Bestehen einer wirksamen Ehe oder eingetragenen Lebenspartnerschaft im Zeitpunkt des Erbfalls\n  1. Wirksame Eheschließung (§§ 1310 ff. BGB) bzw. eingetragene Lebenspartnerschaft (§ 10 LPartG – dem Ehegatten gleichgestellt)\n  2. Keine vorherige rechtskräftige Scheidung\n  3. Kein Ausschluss wegen Scheidungsantrags (§ 1933 BGB): Voraussetzungen der Scheidung lagen bei Tod vor und der Erblasser hatte die Scheidung beantragt oder ihr zugestimmt\n\nII. Keine entgegenstehende Verfügung von Todes wegen & kein Erbverzicht\n  1. Kein Ausschluss durch wirksames Testament oder Erbvertrag (§ 1937 BGB) und kein Erbverzicht (§ 2346 BGB)\n\nIII. Grundquote nach Verwandtschaftsordnung (§ 1931 Abs. 1, 2 BGB)\n  1. Neben Verwandten 1. Ordnung (Abkömmlinge): 1/4 (§ 1931 Abs. 1 S. 1 BGB)\n  2. Neben Verwandten 2. Ordnung (Eltern/Geschwister) oder neben Großeltern: 1/2 (§ 1931 Abs. 1 S. 1 BGB)\n    a) Sonderregel bei Großeltern + Abkömmlingen von Großeltern (§ 1931 Abs. 1 S. 2 BGB): Ehegatte erhält zusätzlich den Anteil, der den Abkömmlingen der vorverstorbenen Großeltern zufallen würde!\n  3. Weder Verwandte 1. noch 2. Ordnung noch Großeltern vorhanden: Alleinerbe (§ 1931 Abs. 2 BGB)\n\nIV. Modifikation nach dem ehelichen Güterstand (§ 1931 Abs. 3, 4, § 1371 BGB)\n  1. Zugewinngemeinschaft (gesetzlicher Regelfall): Pauschale Erhöhung der Erbquote um 1/4 als pauschalierter Zugewinnausgleich (§ 1371 Abs. 1 BGB → neben 1. Ordnung: 1/2; neben 2. Ordnung/Großeltern: 3/4)\n    a) Ausnahme: Schlägt Ehegatte aus, greift güterrechtliche Lösung (§ 1371 Abs. 2, 3 BGB → konkreter Zugewinnausgleich + „kleiner“ Pflichtteil!)\n  2. Gütertrennung (§ 1414 BGB): Keine Erhöhung; Sonderregel neben 1 oder 2 Kindern (§ 1931 Abs. 4 BGB): Ehegatte und Kinder erben zu gleichen Teilen (1 Kind: je 1/2; 2 Kinder: je 1/3; ab 3 Kindern bleibt es bei 1/4 für den Ehegatten!)\n  3. Gütergemeinschaft (§ 1415 BGB): Keine Erhöhung, es bleibt bei den reinen Quoten des § 1931 Abs. 1 BGB (Gesamtgutsanteil des Verstorbenen fällt in den Nachlass)\n  4. Deutsch-französische Wahlzugewinngemeinschaft (§ 1519 BGB): Konkreter Zugewinnausgleich kraft Gesetzes + reine Quote des § 1931 Abs. 1 BGB\n\nV. Voraus des Ehegatten (§ 1932 BGB)\n  1. Neben Verwandten 2. Ordnung oder Großeltern: Haushaltsgegenstände und Hochzeitsgeschenke als gesetzliches Vermächtnis\n  2. Neben Verwandten 1. Ordnung: Nur soweit zur Führung eines angemessenen Haushalts benötigt (§ 1932 Abs. 1 S. 2 BGB)",
      "source": "§§ 1931–1933, 1371, 1519 BGB; Paintner, Erbrecht anschaulich erklärt (2017), § 2 III. (S. 17–25)"
    },
    {
      "id": "er_sc_03",
      "title": "Erbenhaftung und Haftungsbeschränkung (§§ 1967, 1975 ff., 1990 BGB)",
      "body": "I. Grundsatz der unbeschränkten Erbenhaftung (§ 1967 Abs. 1 BGB)\n  1. Erbenstellung des Anspruchsgegners (Gesamtrechtsnachfolge, § 1922 Abs. 1 BGB; bei Miterben Gesamtschuld, § 2058 BGB)\n  2. Vorliegen einer Nachlassverbindlichkeit (§ 1967 Abs. 2 BGB):\n    a) Erblasserschulden (vom Erblasser selbst begründete Schulden)\n    b) Erbfallschulden (entstehen aus Anlass des Erbfalls: Pflichtteilsansprüche, Vermächtnisse, Auflagen, Bestattungskosten § 1968 BGB)\n    c) Nachlasserbenschulden (aus ordnungsgemäßer Nachlassverwaltung durch Erben)\n\nII. Möglichkeiten der Haftungsbeschränkung auf den Nachlass\n  1. Amtliche Nachlassabsonderung (§ 1975 BGB):\n    a) Nachlassverwaltung (§§ 1975, 1981 BGB) bei unübersichtlichem Nachlass\n    b) Nachlassinsolvenzverfahren (§§ 1975, 1980 BGB, §§ 315 ff. InsO) bei Zahlungsunfähigkeit oder Überschuldung des Nachlasses\n  2. Dürftigkeitseinrede (§ 1990 BGB): Wenn Nachlass nicht einmal die Kosten einer Nachlassverwaltung/Insolvenz deckt → Verweigerung der Befriedigung unter Herausgabe des Nachlasses zur Zwangsvollstreckung\n  3. Weitere Einreden: Dreimonatseinrede (§ 2014 BGB), Aufgebotseinrede (§ 2015 BGB), Erschöpfungs-/Überschwerungseinrede (§§ 1973, 1992 BGB) sowie bei Miterben vor Teilung § 2059 Abs. 1 BGB\n\nIII. Kein Verlust des Haftungsbeschränkungsrechts\n  1. Keine unbeschränkbare Haftung wegen Inventaruntreue oder Versäumung der Inventarfrist (§§ 1994, 2005 BGB)",
      "source": "§§ 1967–1992, 2014, 2015, 2058, 2059 BGB; Paintner, Erbrecht anschaulich erklärt (2017), § 22 (S. 98–99); Grüneberg, BGB, §§ 1967, 1975, 1990"
    },
    {
      "id": "er_sc_04",
      "title": "Erbunwürdigkeit – Anfechtung des Erbschaftserwerbs (§§ 2339–2345 BGB)",
      "body": "I. Vorliegen eines abschließenden Erbunwürdigkeitsgrundes (§ 2339 Abs. 1 BGB)\n  1. Vorsätzliche und widerrechtliche Tötung oder Tötungsversuch am Erblasser bzw. Versetzen in Testierunfähigkeit (Nr. 1)\n  2. Vorsätzliche und widerrechtliche Verhinderung der Errichtung oder Aufhebung einer Verfügung von Todes wegen (Nr. 2)\n  3. Bestimmung des Erblassers zur Errichtung oder Aufhebung durch arglistige Täuschung oder widerrechtliche Drohung (Nr. 3)\n  4. Urkundendelikt (§§ 267, 271, 274 StGB) in Ansehung einer Verfügung von Todes wegen (Nr. 4)\n\nII. Kein Ausschluss der Erbunwürdigkeit\n  1. Keine Verzeihung durch den Erblasser (§ 2343 BGB)\n  2. Keine Unwirksamkeit der Verfügung in Fällen der Nr. 3 und 4 bereits vor dem Erbfall (§ 2339 Abs. 2 BGB)\n\nIII. Anfechtungsklage durch Anfechtungsberechtigten (§§ 2340–2342 BGB)\n  1. Anfechtungsberechtigt ist jeder, dem der Wegfall des Erbunwürdigen zustattenkommt (§ 2341 BGB)\n  2. Geltendmachung erst nach dem Erbfall durch Gestaltungsklage gegen den Erbunwürdigen (§ 2342 Abs. 1 BGB – Ausnahme: bei Vermächtnis/Pflichtteil genügt formlose Erklärung, § 2345 BGB!)\n  3. Anfechtungsfrist: 1 Jahr ab Kenntnis vom Anfechtungsgrund, max. 30 Jahre ab Erbfall (§ 2340 Abs. 3 i.V.m. § 2082 BGB)\n\nIV. Rechtsfolge (§ 2344 BGB)\n  1. Mit Rechtskraft des Urteils gilt der Anfall an den Erbunwürdigen als nicht erfolgt (ex tunc) und fällt dem nächstberufenen Erben an",
      "source": "§§ 2339–2345 BGB; Paintner, Erbrecht anschaulich erklärt (2017), § 9 IV. 2. (S. 58–59); Grüneberg, BGB, §§ 2339 ff."
    },
    {
      "id": "er_sc_05",
      "title": "Erbvertrag – Wirksamkeit und Lösung von der Bindung (§§ 2274–2297 BGB)",
      "body": "I. Wirksamer Abschluss des Erbvertrags (§§ 2274–2276 BGB)\n  1. Persönlicher Abschluss durch den Erblasser (§ 2274 BGB – Stellvertretung des Erblassers ausgeschlossen!)\n  2. Unbeschränkte Geschäftsfähigkeit des Erblassers (§ 2275 Abs. 1 BGB – Ausnahme für Ehegatten/Verlobte in Abs. 2, 3)\n  3. Zwingende Form (§ 2276 Abs. 1 BGB): Notarielle Beurkundung bei gleichzeitiger Anwesenheit beider Teile (Ausnahme: Verbindung mit Ehevertrag, § 2276 Abs. 2 BGB)\n\nII. Zulässiger vertragsmäßiger Inhalt (§ 2278 Abs. 2 BGB)\n  1. Vertragsmäßig (mit Bindungswirkung!) nur: Erbeinsetzungen, Vermächtnisse, Auflagen und Rechtswahl (andere Anordnungen im selben Dokument wirken nur wie einseitige, frei widerrufliche Testamentsverfügungen, § 2299 BGB!)\n\nIII. Bindungswirkung (§ 2289 BGB)\n  1. Frühere abweichende letztwillige Verfügungen werden aufgehoben (§ 2289 Abs. 1 S. 1 BGB)\n  2. Spätere beeinträchtigende Verfügungen von Todes wegen sind unwirksam (§ 2289 Abs. 1 S. 2 BGB)\n  3. Lebzeitige Verfügungen bleiben frei (§ 2286 BGB), aber Herausgabeanspruch des Vertragserben gegen Beschenkte bei beeinträchtigenden Schenkungen (§ 2287 BGB)!\n\nIV. Lösung vom Erbvertrag\n  1. Aufhebungsvertrag (§ 2290 BGB – notariell; unter Ehegatten auch durch gemeinschaftliches Testament, § 2292 BGB) oder Aufhebung von Vermächtnis/Auflage durch Testament mit Zustimmung (§ 2291 BGB)\n  2. Rücktritt (§§ 2293–2297 BGB): Bei Vorbehalt im Vertrag (§ 2293), Verfehlungen des Bedachten (§ 2294) oder Aufhebung der Gegenverpflichtung (§ 2295) – Erklärung in notarieller Form gegenüber Vertragspartner (§ 2296 BGB)\n  3. Anfechtung durch Erblasser (§§ 2281–2285 BGB) oder Dritte (§§ 2078 ff. BGB)",
      "source": "§§ 1941, 2274–2299 BGB; Paintner, Erbrecht anschaulich erklärt (2017), § 13 (S. 73–74); Grüneberg, BGB, §§ 2274 ff."
    },
    {
      "id": "er_sc_06",
      "title": "Gemeinschaftliches Testament (§§ 2265–2271 BGB) & Berliner Testament (§ 2269 BGB)",
      "body": "I. Persönliche Voraussetzungen (§ 2265 BGB)\n  1. Nur Ehegatten (oder eingetragene Lebenspartner, § 10 Abs. 4 LPartG – nicht nichteheliche Lebensgefährten!)\n  2. Wirksame Ehe im Zeitpunkt der Errichtung (Unwirksamkeit bei späterer Scheidung / Scheidungsantrag, §§ 2268, 2077 BGB!)\n\nII. Form (§§ 2266, 2267 BGB)\n  1. Öffentliches gemeinschaftliches Testament (§ 2232 BGB) oder\n  2. Eigenhändiges gemeinschaftliches Testament mit Formerleichterung (§ 2267 BGB): Ein Ehegatte schreibt den gesamten Text eigenhändig und unterschreibt; der andere Ehegatte schließt sich lediglich durch eigenhändige Mitunterzeichnung (möglichst mit Ort/Datum) an\n\nIII. Wechselbezügliche Verfügungen (§ 2270 BGB)\n  1. Wechselbezüglich können nur Erbeinsetzungen, Vermächtnisse und Auflagen sein (§ 2270 Abs. 3 BGB)\n  2. Feststellung durch Auslegung (Vermutung des § 2270 Abs. 2 BGB bei gegenseitiger Bedenkung oder Einsetzung eines dem anderen nahestehenden Dritten nach dem Tod des Überlebenden)\n  3. Folge der Wechselbezüglichkeit:\n    a) Nichtigkeit oder Widerruf der einen Verfügung führt zur Unwirksamkeit der anderen (§ 2270 Abs. 1 BGB)\n    b) Einseitiger Widerruf zu Lebzeiten nur durch notariell beurkundete Erklärung gegenüber dem anderen Ehegatten (§§ 2271 Abs. 1, 2296 BGB)\n    c) Nach dem Tod des Erstversterbenden: Bindungswirkung – Widerrufsrecht erlischt (§ 2271 Abs. 2 BGB; Ausnahme: Ausschlagung des Zugewendeten!)\n\nIV. Auslegung des „Berliner Testaments“ (§ 2269 BGB)\n  1. Im Zweifel Einheitslösung (§ 2269 Abs. 1 BGB): Überlebender Ehegatte wird Vollerbe (Vermögensmassen verschmelzen), Kinder werden Schlusserben des Letztversterbenden (→ Pflichtteilsanspruch der Kinder beim 1. Erbfall; ggf. Pflichtteilsstrafklausel / Jastrow'sche Klausel!)\n  2. Abgrenzung zur Trennungslösung (Vor- und Nacherbschaft, §§ 2100 ff. BGB – zwei getrennte Vermögensmassen)",
      "source": "§§ 2265–2271, 2077 BGB; Paintner, Erbrecht anschaulich erklärt (2017), § 10 (S. 60–65)"
    },
    {
      "id": "er_sc_07",
      "title": "Gesetzliche Erbfolge – Verwandtenerbrecht (§§ 1924–1930, 1936 BGB)",
      "body": "I. Subsidiarität der gesetzlichen Erbfolge\n  1. Keine wirksame, abschließende Verfügung von Todes wegen (Testament oder Erbvertrag)\n\nII. Erbfähigkeit (§ 1923 BGB)\n  1. Person lebt im Zeitpunkt des Erbfalls (§ 1923 Abs. 1 BGB) oder war bereits gezeugt und wird lebend geboren (nasciturus, § 1923 Abs. 2 BGB)\n  2. Kein Wegfall durch Vorversterben, Ausschlagung (§ 1953), Erbverzicht (§ 2346), Enterbung (§ 1938) oder Erbunwürdigkeit (§ 2344 BGB)\n\nIII. Bestimmung der maßgeblichen Ordnung (Parentelsystem, § 1930 BGB)\n  1. Vorrangprinzip (§ 1930 BGB): Ein einziger lebender Verwandter einer niedrigeren Ordnung schließt alle Verwandten höherer Ordnungen aus!\n  2. 1. Ordnung (§ 1924 BGB): Abkömmlinge des Erblassers (Kinder, Enkel, Urenkel – inkl. nichtehelicher und adoptierter Kinder)\n    a) Repräsentationsprinzip (§ 1924 Abs. 2): Lebender Abkömmling schließt seine eigenen Abkömmlinge aus\n    b) Eintritts- und Stammesprinzip (§ 1924 Abs. 3, 4): Kinder erben zu gleichen Teilen; an die Stelle eines weggefallenen Kindes treten dessen Abkömmlinge nach Stämmen\n  3. 2. Ordnung (§ 1925 BGB): Eltern des Erblassers und deren Abkömmlinge (Geschwister, Nichten/Neffen)\n    a) Leben beide Eltern: je 1/2 (§ 1925 Abs. 2); fällt ein Elternteil weg, treten seine Abkömmlinge ein, sonst Alleinerbrecht des anderen Elternteils (§ 1925 Abs. 3 BGB – Linienprinzip!)\n  4. 3. Ordnung (§ 1926 BGB): Großeltern und deren Abkömmlinge (Onkel, Tanten, Cousins/Cousinen) – ebenfalls Linien-, Repräsentations- und Stammesprinzip (bei Mehrfachverwandtschaft in 1.–3. Ordnung: mehrere Erbteile, § 1927 BGB)\n  5. 4. und fernere Ordnungen (§§ 1928, 1929 BGB): Urgroßeltern / fernere Voreltern und deren Abkömmlinge – Aufgabe des Linienprinzips zugunsten des Gradualsystems (§ 1589 BGB: Zahl der vermittelnden Geburten!)\n\nIV. Zusammentreffen mit Ehegatten (§ 1931 BGB) & Staatserbrecht (§ 1936 BGB)\n  1. Erbquote der Verwandten mindert sich um den Erbteil des Ehegatten (§§ 1931, 1371 BGB)\n  2. Sind weder Verwandte noch Ehegatte vorhanden: Fiskus (Bundesland) als gesetzlicher Zwangserbe (§ 1936 BGB – kein Ausschlagungsrecht, § 1942 Abs. 2 BGB!)",
      "source": "§§ 1923–1930, 1936 BGB; Paintner, Erbrecht anschaulich erklärt (2017), § 2 I.–II. (S. 5–16)"
    },
    {
      "id": "er_sc_08",
      "title": "Ordentliches Testament (§§ 2231, 2232, 2247 BGB)",
      "body": "I. Vorliegen einer letztwilligen Verfügung mit Testierwille (§ 1937 BGB)\n  1. Ernsthafter Wille des Erblassers, eine rechtsverbindliche Anordnung für den Todesfall zu treffen (Abgrenzung zu bloßem Entwurf, Ankündigung oder Scherzerklärung)\n\nII. Höchstpersönlichkeit (§§ 2064, 2065 BGB)\n  1. Persönliche Errichtung durch den Erblasser (keine Stellvertretung, § 2064 BGB!)\n  2. Kein Verstoß gegen das Verbot der Drittbestimmung (§ 2065 BGB – keine Überlassung der Geltung oder der Person des Erben an das freie Belieben eines Dritten)\n\nIII. Testierfähigkeit im Zeitpunkt der Errichtung (§ 2229 BGB)\n  1. Ab Vollendung des 16. Lebensjahres (§ 2229 Abs. 1 BGB – ohne Zustimmung der Eltern, aber bis 18 nur notariell, § 2247 Abs. 4, § 2233 Abs. 1 BGB!)\n  2. Keine Testierunfähigkeit wegen krankhafter Störung der Geistestätigkeit, Geistesschwäche oder Bewusstseinsstörung (§ 2229 Abs. 4 BGB – Ausnahme: lucidum intervallum)\n\nIV. Einhaltung der gesetzlichen Form (§ 2231 BGB – sonst nichtig nach § 125 S. 1 BGB!)\n  1. Öffentliches (notarielles) Testament (§ 2231 Nr. 1, § 2232 BGB): Mündliche Erklärung zur Niederschrift des Notars oder Übergabe einer offenen/verschlossenen Schrift mit Erklärung, sie enthalte den letzten Willen\n  2. Eigenhändiges Testament (§ 2231 Nr. 2, § 2247 BGB):\n    a) Volljährigkeit und Lesefähigkeit (§ 2247 Abs. 4 BGB)\n    b) Vollständig eigenhändig geschriebener Text (§ 2247 Abs. 1 BGB – kein Computer/Schreibmaschine, kein Handführen; Stützen der Hand zulässig!)\n    c) Eigenhändige Unterschrift (§ 2247 Abs. 1, 3 BGB): Identitäts- und Abschlussfunktion (muss Text räumlich abschließen; keine „Oberschrift“; P.S.-Zusätze unterhalb der Unterschrift nur mit erneuter Unterschrift wirksam; Vorname/Kosename genügt bei eindeutiger Identifizierbarkeit)\n    d) Ort und Datum (§ 2247 Abs. 2 BGB): Bloße Soll-Vorschrift (wichtig aber für Testierfähigkeit und zeitliche Reihenfolge mehrerer Testamente!)\n\nV. Keine Unwirksamkeitsgründe, kein Widerruf, keine Anfechtung\n  1. Kein Verstoß gegen §§ 134, 138 BGB und keine Bindung durch früheren Erbvertrag (§ 2289) oder gemeinschaftliches Testament (§ 2271 Abs. 2 BGB)\n  2. Kein wirksamer Widerruf (§§ 2253–2258 BGB) und keine wirksame Anfechtung (§§ 2078–2082 BGB)",
      "source": "§§ 1937, 2064, 2065, 2229, 2231–2233, 2247 BGB; Paintner, Erbrecht anschaulich erklärt (2017), §§ 4–5 (S. 28–38)"
    },
    {
      "id": "er_sc_09",
      "title": "Pflichtteilsanspruch (§ 2303 BGB), Zusatzpflichtteil (§ 2305 BGB) & Pflichtteilsergänzung (§ 2325 BGB)",
      "body": "I. Pflichtteilsberechtigung (§ 2303 BGB – abschließender Kreis!)\n  1. Abkömmlinge des Erblassers (§ 2303 Abs. 1 S. 1 BGB)\n  2. Eltern des Erblassers (§ 2303 Abs. 2 S. 1 BGB – nur, soweit kein Abkömmling vorhanden ist, der den Pflichtteil verlangen kann oder das Hinterlassene annimmt, § 2309 BGB!)\n  3. Ehegatte / eingetragener Lebenspartner (§ 2303 Abs. 2 S. 1 BGB; kein Ausschluss nach § 1933 BGB)\n\nII. Ausschluss von der gesetzlichen Erbfolge durch Verfügung von Todes wegen\n  1. Enterbung (ausdrücklich oder konkludent durch Einsetzung anderer Erben)\n  2. Sonderfall Zusatzpflichtteil (§ 2305 BGB): Pflichtteilsberechtigter wurde als Erbe eingesetzt, aber zu einer Quote unterhalb seines Pflichtteils → Anspruch auf Auffüllung\n  3. Sonderfall Beschränkungen/Beschwerungen (§ 2306 BGB): Erbe kann belasteten Erbteil (z. B. Nacherbschaft, Testamentsvollstreckung, Vermächtnis) ausschlagen und Pflichtteil verlangen!\n\nIII. Kein Ausschluss des Pflichtteilsrechts\n  1. Kein wirksamer Pflichtteilsverzicht (§ 2346 Abs. 2 BGB)\n  2. Keine wirksame Pflichtteilsentziehung (§§ 2333, 2336 BGB) und keine Pflichtteilsunwürdigkeit (§ 2345 Abs. 2 i.V.m. § 2339 BGB)\n\nIV. Berechnung des ordentlichen Pflichtteils (§§ 2303 Abs. 1 S. 2, 2311 BGB)\n  1. Pflichtteilsquote: Hälfte des gesetzlichen Erbteils (Achtung beim enterbten Ehegatten in Zugewinngemeinschaft: „kleiner“ Pflichtteil ohne pauschales 1/4 + konkreter Zugewinnausgleich, § 1371 Abs. 2 BGB!)\n  2. Nachlasswert (§ 2311 BGB): Aktiva bei Erbfall minus Nachlassverbindlichkeiten (aber ohne Vermächtnisse und Auflagen!; Auskunftsanspruch gegen Erben aus § 2314 BGB)\n  3. Ggf. Anrechnung lebzeitiger Zuwendungen (§ 2315 BGB)\n\nV. Pflichtteilsergänzungsanspruch wegen Schenkungen (§§ 2325–2329 BGB)\n  1. Lebzeitige Schenkung des Erblassers an Dritte (oder Erben) innerhalb von 10 Jahren vor Erbfall (§ 2325 Abs. 3 BGB)\n  2. Abschmelzungsmodell (§ 2325 Abs. 3 S. 1 BGB): Im 1. Jahr vor Erbfall 100 %, für jedes weitere volle Jahr Abschmelzung um je 1/10 (nach 10 Jahren: 0 %)\n  3. Ausnahmen vom Fristbeginn: Schenkungen an Ehegatten (§ 2325 Abs. 3 S. 3 BGB – Frist beginnt erst mit Auflösung der Ehe!) sowie Vorbehalt eines umfassenden Nießbrauchs/Wohnrechts (keine echte „Leistung“ des Gegenstands!)\n\nVI. Rechtsfolge & Verjährung\n  1. Reine Geldforderung gegen die Erben (kein dinglicher Anteil am Nachlass!; subsidiäre Herausgabehaftung des Beschenkten nach § 2329 BGB)\n  2. Regelmäßige Verjährung: 3 Jahre ab Jahresende der Kenntnis von Erbfall und beeinträchtigender Verfügung (§§ 195, 199 BGB)",
      "source": "§§ 2303–2338, 1371 Abs. 2 BGB; Paintner, Erbrecht anschaulich erklärt (2017), §§ 16–19 (S. 80–91)"
    },
    {
      "id": "er_sc_10",
      "title": "Testamentsanfechtung (§§ 2078–2082 BGB)",
      "body": "I. Vorrang der Testamentsauslegung (§§ 133, 2084 BGB)\n  1. Zunächst prüfen, ob der wahre oder hypothetische Erblasserwille bereits im Wege der (ggf. ergänzenden) Auslegung ermittelt werden kann („Auslegung vor Anfechtung“!)\n\nII. Anfechtungsgrund (§§ 2078, 2079 BGB)\n  1. Inhalts- oder Erklärungsirrtum des Erblassers (§ 2078 Abs. 1 BGB – z. B. Verschreiben, Versprechen, Fehlvorstellung über juristischen Begriff)\n  2. Motivirrtum des Erblassers (§ 2078 Abs. 2 Alt. 1 BGB – anders als in § 119 BGB im Erbrecht voll beachtlich!): Irrige Annahme oder Erwartung des Eintritts oder Nichteintritts eines Umstands (z. B. Fehlvorstellung über Bedürftigkeit oder späteres Verhalten des Erben)\n  3. Widerrechtliche Drohung (§ 2078 Abs. 2 Alt. 2 BGB)\n  4. Kausalität: Erblasser hätte bei Kenntnis der Sachlage die Verfügung nicht so getroffen\n  5. Übergehung eines Pflichtteilsberechtigten (§ 2079 BGB): Pflichtteilsberechtigter war bei Errichtung noch nicht vorhanden oder dem Erblasser unbekannt (ausgeschlossen, wenn Erblasser auch bei Kenntnis so verfügt hätte, § 2079 S. 2 BGB)\n\nIII. Anfechtungsberechtigung (§ 2080 BGB)\n  1. Jeder, dem die Aufhebung der letztwilligen Verfügung unmittelbar zustattenkäme (§ 2080 Abs. 1 BGB)\n  2. Einschränkungen: Bei personenbezogenem Irrtum nur der Betroffene (§ 2080 Abs. 2); bei § 2079 BGB nur der übergangene Pflichtteilsberechtigte (§ 2080 Abs. 3 BGB)\n\nIV. Anfechtungserklärung und Anfechtungsfrist (§§ 2081, 2082 BGB)\n  1. Erklärung gegenüber dem Nachlassgericht bei Erbeinsetzung/Enterbung/Auflage (§ 2081 Abs. 1 BGB) bzw. gegenüber dem Begünstigten bei Vermächtnis (§ 2081 Abs. 3 i.V.m. § 143 BGB)\n  2. Frist: 1 Jahr ab Kenntnis vom Anfechtungsgrund (§ 2082 Abs. 1, 2 BGB), spätestens 30 Jahre nach Erbfall (§ 2082 Abs. 3 BGB)\n\nV. Rechtsfolge\n  1. Nichtigkeit der angefochtenen Verfügung ex tunc (§ 142 Abs. 1 BGB – im Zweifel bleibt der Rest des Testaments wirksam, § 2085 BGB!)",
      "source": "§§ 2078–2085 BGB; Paintner, Erbrecht anschaulich erklärt (2017), § 8 (S. 44–45); Grüneberg, BGB, §§ 2078–2082"
    },
    {
      "id": "er_sc_11",
      "title": "Vermächtnisanspruch (§§ 1939, 2174 BGB)",
      "body": "I. Wirksame Verfügung von Todes wegen mit Vermächtnisanordnung (§ 1939 BGB)\n  1. Wirksames Testament oder Erbvertrag\n  2. Auslegung (§ 2087 Abs. 2 BGB): Zuwendung eines einzelnen Vermögensgegenstands ohne Erbeinsetzung ist im Zweifel Vermächtnis (Abgrenzung zur bloßen Teilungsanordnung § 2048 BGB und zur nicht einklagbaren Auflage § 1940 BGB!)\n  3. Sonderformen: Vorausvermächtnis an einen Miterben (§ 2150 BGB), Verschaffungsvermächtnis (§ 2170 BGB), Untervermächtnis (§ 2147 BGB)\n\nII. Wirksamkeit und Anfall des Vermächtnisses (§§ 2160, 2176 BGB)\n  1. Bedachter lebt im Zeitpunkt des Erbfalls (§ 2160 BGB – sonst unwirksam, außer Ersatzvermächtnisnehmer nach § 2190 BGB!)\n  2. Keine Ausschlagung des Vermächtnisses durch den Bedachten (§ 2180 BGB) und keine Unwürdigkeit (§ 2345 BGB)\n  3. Vermachter Gegenstand gehört im Erbfall zum Nachlass (§ 2169 BGB – Ausnahme: Verschaffungsvermächtnis § 2170 BGB!)\n\nIII. Anspruchsgegner (Beschwerter, §§ 2147, 2148 BGB)\n  1. Vom Erblasser benannter Erbe oder Vermächtnisnehmer; im Zweifel der Erbe bzw. alle Miterben als Gesamtschuldner (§§ 2147 S. 2, 2058 BGB)\n\nIV. Rechtsfolge (§ 2174 BGB)\n  1. Rein schuldrechtlicher Anspruch des Vermächtnisnehmers gegen den Beschwerten auf Leistung/Übertragung des vermachten Gegenstands (kein automatischer dinglicher Eigentumsübergang – Trennungsprinzip!)",
      "source": "§§ 1939, 2087, 2147–2180 BGB; Paintner, Erbrecht anschaulich erklärt (2017), § 9 II. 1. (S. 52–55); Grüneberg, BGB, §§ 2147, 2174"
    },
    {
      "id": "er_sc_12",
      "title": "Widerruf eines Testaments (§§ 2253–2258 BGB)",
      "body": "I. Widerruflichkeit des Testaments (§ 2253 BGB)\n  1. Grundsatz: Ein Einzeltestament ist jederzeit frei widerruflich (Testierfähigkeit erforderlich!)\n  2. Schranke: Keine Bindungswirkung aus einem gemeinschaftlichen Testament (§ 2271 BGB) oder einem Erbvertrag (§ 2289 BGB)\n\nII. Wirksame Widerrufshandlung (abschließende Formen!)\n  1. Widerrufstestament (§ 2254 BGB): Ausdrücklicher Widerruf durch neues formwirksames Testament (Form muss nicht identisch sein – z. B. eigenhändiges Testament widerruft notarielles!)\n  2. Widersprechendes späteres Testament (§ 2258 Abs. 1 BGB): Späteres Testament hebt das frühere insoweit auf, als es mit ihm in Widerspruch steht\n  3. Vernichtung oder Veränderung der Urkunde (§ 2255 BGB): Zerreißen, Verbrennen, Durchstreichen, „ungültig“-Vermerk in Widerrufsabsicht (unbeabsichtigte Vernichtung lässt Testament wirksam!)\n  4. Rücknahme aus amtlicher Verwahrung (§ 2256 Abs. 1 BGB): Gilt nur für öffentliche (notarielle) Testamente! Rückgabe nur an den testierfähigen Erblasser persönlich (bei eigenhändigem Testament hat Rücknahme keine Widerrufswirkung, § 2256 Abs. 3 BGB!)\n\nIII. Rechtsfolge\n  1. Unwirksamkeit des widerrufenen Testaments bzw. der betroffenen Verfügung (bei Widerruf des Widerrufs greift § 2257 BGB)",
      "source": "§§ 2253–2258 BGB; Paintner, Erbrecht anschaulich erklärt (2017), § 6 (S. 40–41); Grüneberg, BGB, §§ 2253–2258"
    }
  ],
  "definitionen": [
    {
      "id": "er_def_01",
      "title": "Auflage (§ 1940 BGB)",
      "body": "Testamentarische Verpflichtung des Erben oder eines Vermächtnisnehmers zu einer bestimmten Leistung (z. B. Grabpflege, Spende), ohne dass dem Begünstigten ein eigenes einklagbares Recht auf diese Leistung eingeräumt wird (Vollziehung kann aber u. a. von Miterben nach § 2194 BGB verlangt werden).",
      "source": "§§ 1940, 2194 BGB (Legaldefinition); Paintner, Erbrecht anschaulich erklärt (2017), § 9 II. 3. (S. 56–57)"
    },
    {
      "id": "er_def_02",
      "title": "Berliner Testament (§ 2269 BGB)",
      "body": "Häufigste Form des gemeinschaftlichen Ehegattentestaments, bei dem sich die Ehegatten gegenseitig zu Alleinerben und für den Tod des Überlebenden einen Dritten (meist die gemeinsamen Kinder) als Schlusserben einsetzen (im Zweifel Einheitsprinzip nach § 2269 Abs. 1 BGB, nicht Vor- und Nacherbschaft!).",
      "source": "§ 2269 Abs. 1 BGB; Paintner, Erbrecht anschaulich erklärt (2017), § 10 IV. (S. 62–63)"
    },
    {
      "id": "er_def_03",
      "title": "Erbengemeinschaft (§ 2032 Abs. 1 BGB)",
      "body": "Gesetzliche Gesamthandsgemeinschaft mehrerer Miterben, auf die der Nachlass als gemeinschaftliches Vermögen übergeht; einzelne Miterben können nur über ihren gesamten Erbteil (§ 2033 Abs. 1 BGB), nicht aber über einzelne Nachlassgegenstände verfügen (§ 2033 Abs. 2 BGB). Sie ist auf Auseinandersetzung (§§ 2042 ff. BGB) angelegt.",
      "source": "§§ 2032, 2033, 2042 BGB; Paintner, Erbrecht anschaulich erklärt (2017), § 1 III. & § 20 (S. 4, 93–94)"
    },
    {
      "id": "er_def_04",
      "title": "Erbfall, Erbschaft, Erblasser und Erbe (§ 1922 Abs. 1 BGB)",
      "body": "Erbfall ist der Tod einer natürlichen Person (Erblasser). Erbschaft ist das gesamte vererbliche Vermögen (Aktiva und Passiva) des Verstorbenen, das mit dem Erbfall als Ganzes auf eine oder mehrere rechtsfähige Personen (Erben – inkl. nasciturus § 1923 Abs. 2 BGB und juristische Personen) übergeht.",
      "source": "§§ 1922 Abs. 1, 1923 BGB (Legaldefinitionen); Paintner, Erbrecht anschaulich erklärt (2017), § 1 I.–III. (S. 2–4)"
    },
    {
      "id": "er_def_05",
      "title": "Erbschein (§ 2353 BGB) & Europäisches Nachlasszeugnis",
      "body": "Erbschein (§ 2353 BGB): Vom Nachlassgericht auf Antrag erteiltes amtliches Zeugnis über das Erbrecht und die Erbquote eines Erben (Legitimationswirkung § 2365 BGB und öffentlicher Glaube §§ 2366, 2367 BGB). Europäisches Nachlasszeugnis (EuErbVO): Einheitlicher Erbnachweis für grenzüberschreitende Erbfälle innerhalb der EU.",
      "source": "§§ 2353, 2365–2367 BGB, Art. 62 ff. EuErbVO; Paintner, Erbrecht anschaulich erklärt (2017), § 23 (S. 100–101)"
    },
    {
      "id": "er_def_06",
      "title": "Erbunwürdigkeit (§ 2339 BGB)",
      "body": "Gesetzlich abschließend normierte schwere Verfehlungen gegen den Erblasser oder seine Testierfreiheit (Tötung/Versuch, Verhinderung/Erzwingung eines Testaments, Testamentsfälschung), die zur rückwirkenden Beseitigung der Erbenstellung im Wege der Anfechtungsklage (§§ 2340–2344 BGB) berechtigen.",
      "source": "§§ 2339–2344 BGB; Paintner, Erbrecht anschaulich erklärt (2017), § 9 IV. 2. (S. 58–59)"
    },
    {
      "id": "er_def_07",
      "title": "Erbvertrag (§ 2274 BGB)",
      "body": "Zweiseitiges Rechtsgeschäft von Todes wegen (§§ 1941, 2274 ff. BGB), das vom Erblasser persönlich vor einem Notar bei gleichzeitiger Anwesenheit beider Vertragsteile geschlossen werden muss (§ 2276 Abs. 1 BGB) und den Erblasser hinsichtlich vertragsmäßiger Verfügungen (Erbeinsetzung, Vermächtnis, Auflage) grundsätzlich bindet (§ 2289 BGB).",
      "source": "§§ 1941, 2274–2278, 2289 BGB; Paintner, Erbrecht anschaulich erklärt (2017), § 13 (S. 73–74)"
    },
    {
      "id": "er_def_08",
      "title": "Erbverzicht (§ 2346 BGB)",
      "body": "Zu Lebzeiten zwischen Erblasser und gesetzlichem Erben geschlossener, notariell beurkundungsbedürftiger Vertrag (§ 2348 BGB), durch den der Verzichtende (und im Zweifel sein gesamter Stamm, § 2349 BGB) von der gesetzlichen Erbfolge und vom Pflichtteil ausgeschlossen wird.",
      "source": "§§ 2346–2349 BGB; Paintner, Erbrecht anschaulich erklärt (2017), § 9 IV. 3. (S. 59)"
    },
    {
      "id": "er_def_09",
      "title": "Ersatzerbe (§ 2096 BGB)",
      "body": "Eine vom Erblasser im Testament für den Fall eingesetzte Person, dass der ursprünglich berufene Erbe vor oder nach dem Eintritt des Erbfalls wegfällt (z. B. durch Vorversterben, Ausschlagung oder Erbunwürdigkeit; abzugrenzen vom Nacherben nach § 2100 BGB!).",
      "source": "§ 2096 BGB (Legaldefinition); Paintner, Erbrecht anschaulich erklärt (2017), § 9 I. 2. (S. 48)"
    },
    {
      "id": "er_def_10",
      "title": "Gemeinschaftliches Testament (§ 2267 BGB)",
      "body": "Eine nur Ehegatten (§ 2265 BGB) und eingetragenen Lebenspartnern vorbehaltene gemeinsame letztwillige Verfügung zweier Testierender aufgrund gemeinsamen Entschlusses; bei eigenhändiger Errichtung genügt nach § 2267 BGB die vollständige Handschrift und Unterschrift eines Ehegatten nebst bloßer Mitunterzeichnung durch den anderen.",
      "source": "§§ 2265–2267 BGB; Paintner, Erbrecht anschaulich erklärt (2017), § 10 I. (S. 60–61)"
    },
    {
      "id": "er_def_11",
      "title": "Gesamtrechtsnachfolge (§ 1922 Abs. 1 BGB)",
      "body": "Universalsukzession: Mit dem Tod des Erblassers geht dessen gesamtes vererbliches Vermögen (sämtliche Rechte und Pflichten, einschließlich Schulden!) kraft Gesetzes automatisch und als Ganzes im Augenblick des Erbfalls auf den oder die Erben über.",
      "source": "§ 1922 Abs. 1 BGB; Paintner, Erbrecht anschaulich erklärt (2017), § 1 I. (S. 2)"
    },
    {
      "id": "er_def_12",
      "title": "Höchstpersönlichkeit letztwilliger Verfügungen (§ 2064 BGB)",
      "body": "Formelle Höchstpersönlichkeit (§ 2064 BGB): Der Erblasser kann ein Testament nur persönlich errichten (keine Stellvertretung!). Materielle Höchstpersönlichkeit (§ 2065 BGB): Der Erblasser darf weder die Geltung des Testaments noch die Bestimmung der Person des Erben oder des Gegenstands dem freien Belieben eines Dritten überlassen.",
      "source": "§§ 2064, 2065 BGB; Paintner, Erbrecht anschaulich erklärt (2017), § 4 (S. 29–30)"
    },
    {
      "id": "er_def_13",
      "title": "Letztwillige Verfügung (§ 1937 BGB)",
      "body": "Synonym für das Testament: Einseitige, nicht empfangsbedürftige, jederzeit frei widerrufliche Verfügung von Todes wegen, durch die der Erblasser seine Vermögensnachfolge (Erbeinsetzung, Enterbung, Vermächtnis, Auflage, Testamentsvollstreckung etc.) abweichend von der gesetzlichen Erbfolge regelt.",
      "source": "§§ 1937–1940 BGB; Paintner, Erbrecht anschaulich erklärt (2017), § 3 & § 9 (S. 27, 46–47)"
    },
    {
      "id": "er_def_14",
      "title": "Ordnungs-, Stammes-, Repräsentations- und Eintrittsprinzip (§§ 1924–1930 BGB)",
      "body": "Ordnungsprinzip (§ 1930): Verwandte näherer Ordnung schließen fernere Ordnungen aus. Stammesprinzip (§ 1924 Abs. 3): Jedes Kind bildet mit seinen Abkömmlingen einen gleichberechtigten Stamm. Repräsentationsprinzip (§ 1924 Abs. 2): Lebender Stamm-Repräsentant schließt seine Abkömmlinge aus. Eintrittsprinzip (§ 1924 Abs. 3): Fällt er weg, treten seine Abkömmlinge an seine Stelle.",
      "source": "§§ 1924–1930 BGB; Paintner, Erbrecht anschaulich erklärt (2017), § 2 I. (S. 5–6)"
    },
    {
      "id": "er_def_15",
      "title": "Pflichtteil (§ 2303 BGB)",
      "body": "Gesetzliche Mindestbeteiligung naher Angehöriger (Abkömmlinge, Eltern, Ehegatte), die durch Verfügung von Todes wegen von der gesetzlichen Erbfolge ausgeschlossen wurden: Reiner schuldrechtlicher Geldzahlungsanspruch gegen die Erben in Höhe der Hälfte des Wertes des gesetzlichen Erbteils (kein dingliches Erbrecht!).",
      "source": "§ 2303 Abs. 1, 2 BGB; Paintner, Erbrecht anschaulich erklärt (2017), §§ 16–18 (S. 80–83)"
    },
    {
      "id": "er_def_16",
      "title": "Pflichtteilsergänzungsanspruch (§ 2325 BGB) & Zusatzpflichtteil (§ 2305 BGB)",
      "body": "Pflichtteilsergänzungsanspruch (§ 2325 BGB): Schutz vor Aushöhlung des Pflichtteils durch lebzeitige Schenkungen des Erblassers innerhalb von 10 Jahren vor dem Erbfall (anteilige Hinzurechnung nach dem Abschmelzungsmodell). Zusatzpflichtteil (§ 2305 BGB): Anspruch auf wertmäßige Auffüllung, wenn ein Pflichtteilsberechtigter zwar Erbe wird, sein Erbteil aber geringer ist als sein Pflichtteil.",
      "source": "§§ 2305, 2325 BGB; Paintner, Erbrecht anschaulich erklärt (2017), § 19 I.–II. (S. 86–88)"
    },
    {
      "id": "er_def_17",
      "title": "Teilungsanordnung (§ 2048 BGB) vs. Vorausvermächtnis (§ 2150 BGB)",
      "body": "Teilungsanordnung (§ 2048 BGB): Regelt verbindlich, welcher Miterbe bei der Auseinandersetzung welchen konkreten Nachlassgegenstand erhält – ohne die wertmäßigen Erbquoten zu verändern (Ausgleichspflicht bei Mehrwert!). Vorausvermächtnis (§ 2150 BGB): Wendet einem Miterben einen Gegenstand zusätzlich vorab zu, ohne Anrechnung auf seinen Erbteil.",
      "source": "§§ 2048, 2150 BGB; Paintner, Erbrecht anschaulich erklärt (2017), § 9 II. 1.–2. (S. 55–56)"
    },
    {
      "id": "er_def_18",
      "title": "Testamentsvollstreckung (§ 2197 BGB)",
      "body": "Vom Erblasser im Testament angeordnete Verwaltung und Abwicklung des Nachlasses durch eine benannte natürliche oder juristische Person (Abwicklungsvollstreckung oder Dauervollstreckung bis regelmäßig max. 30 Jahre, § 2209, § 2210 BGB), um die Ausführung des letzten Willens sicherzustellen.",
      "source": "§§ 2197–2228 BGB; Paintner, Erbrecht anschaulich erklärt (2017), § 9 III. (S. 57)"
    },
    {
      "id": "er_def_19",
      "title": "Testierfähigkeit (§ 2229 BGB)",
      "body": "Die besondere erbrechtliche Fähigkeit, ein Testament wirksam zu errichten oder zu widerrufen: Sie beginnt bereits mit Vollendung des 16. Lebensjahres ohne Zustimmung der Eltern (§ 2229 Abs. 1, 2 BGB; bis 18 aber nur in notarieller Form, § 2247 Abs. 4 BGB) und fehlt bei krankhafter Störung der Geistestätigkeit, Geistesschwäche oder Bewusstseinsstörung (§ 2229 Abs. 4 BGB).",
      "source": "§§ 2229, 2247 Abs. 4 BGB; Paintner, Erbrecht anschaulich erklärt (2017), § 4 (S. 28–29)"
    },
    {
      "id": "er_def_20",
      "title": "Testierfreiheit – Begriff und Bedeutung",
      "body": "Verfassungsrechtlich durch Art. 14 Abs. 1 GG geschützte Ausprägung der Privatautonomie im Erbrecht: Das Recht des Erblassers, durch Verfügung von Todes wegen (Testament oder Erbvertrag) nach eigenem freien Willen über den Verbleib seines Vermögens nach dem Tod zu bestimmen und von der gesetzlichen Erbfolge abzuweichen (wesentliche Schranke: Pflichtteilsrecht §§ 2303 ff. BGB).",
      "source": "Art. 14 Abs. 1 GG, § 1937 BGB; Paintner, Erbrecht anschaulich erklärt (2017), § 3 & § 16 (S. 27, 80); Grüneberg, BGB, Einl. v. § 1922"
    },
    {
      "id": "er_def_21",
      "title": "Testierwille",
      "body": "Der ernsthafte Rechtsbindungswille des Erblassers, eine rechtlich verbindliche letztwillige Verfügung von Todes wegen zu treffen (fehlt bei bloßen Entwürfen, unverbindlichen Absichtserklärungen, Gefälligkeitszusagen oder Scherzerklärungen).",
      "source": "§§ 1937, 2247 BGB; Paintner, Erbrecht anschaulich erklärt (2017), § 5 I. 2. (S. 34); Grüneberg, BGB, § 2247"
    },
    {
      "id": "er_def_22",
      "title": "Vermächtnis (§ 1939 BGB)",
      "body": "Die Zuwendung eines bestimmten Vermögensvorteils (z. B. Geld, Sache, Forderung, Wohnrecht) durch Testament oder Erbvertrag an einen Bedachten, ohne diesen als Erben einzusetzen; der Vermächtnisnehmer erwirbt nur einen schuldrechtlichen Anspruch gegen den Beschwerten (§ 2174 BGB).",
      "source": "§§ 1939, 2174 BGB (Legaldefinition); Paintner, Erbrecht anschaulich erklärt (2017), § 9 II. 1. (S. 52–53)"
    },
    {
      "id": "er_def_23",
      "title": "Vor- und Nacherbschaft (§ 2100 BGB)",
      "body": "Zeitlich gestaffelte Erbeinsetzung mehrerer Personen nacheinander (maximal 30 Jahre, außer lebensbezogenes Ereignis § 2109 BGB): Zunächst wird der Vorerbe (mit Verfügungsbeschränkungen insb. für Grundstücke und Schenkungen, § 2113 BGB; ggf. befreit nach § 2136 BGB) Erbe; mit dem Nacherbfall wird der Nacherbe unmittelbar Erbe des ursprünglichen Erblassers (bis dahin Anwartschaftsrecht).",
      "source": "§§ 2100–2137 BGB; Paintner, Erbrecht anschaulich erklärt (2017), § 9 I. 3. (S. 49–51)"
    },
    {
      "id": "er_def_24",
      "title": "Voraus des Ehegatten (§ 1932 BGB)",
      "body": "Gesetzliches Vorausvermächtnis des gesetzlichen Ehegatten neben Verwandten 2. Ordnung oder Großeltern auf die zum ehelichen Haushalt gehörenden Gegenstände (soweit nicht Grundstückszubehör) und die Hochzeitsgeschenke; neben Verwandten 1. Ordnung nur, soweit zur Führung eines angemessenen Haushalts erforderlich.",
      "source": "§ 1932 BGB; Paintner, Erbrecht anschaulich erklärt (2017), § 2 III. 1. d) (S. 20)"
    },
    {
      "id": "er_def_25",
      "title": "Wechselbezügliche Verfügungen (§ 2270 BGB)",
      "body": "Verfügungen (Erbeinsetzung, Vermächtnis, Auflage) in einem gemeinschaftlichen Ehegattentestament, die in einem gegenseitigen Abhängigkeitsverhältnis stehen, weil anzunehmen ist, dass die Verfügung des einen Ehegatten nicht ohne die Verfügung des anderen getroffen worden wäre (Vermutung in § 2270 Abs. 2 BGB; besondere Bindungswirkung nach § 2271 BGB).",
      "source": "§§ 2270, 2271 BGB; Paintner, Erbrecht anschaulich erklärt (2017), § 10 II.–III. (S. 61–62)"
    }
  ],
  "streits": [
    {
      "id": "er_st_01",
      "title": "Verbot der Drittbestimmung (§ 2065 Abs. 2 BGB) vs. Auswahl durch Dritte nach objektiven Kriterien",
      "body": "Problem: Verstößt ein Testament gegen § 2065 Abs. 2 BGB (materielle Höchstpersönlichkeit), wenn der Erblasser einem Dritten überlässt, aus einem eng umrissenen Personenkreis (z. B. den drei Kindern) den „am besten geeigneten“ Unternehmensnachfolger auszuwählen?\n\n1. Strenge Ansicht (Literatur):\nUnzulässig nach § 2065 Abs. 2 BGB! Jede wertende Auswahlentscheidung eines Dritten über die Person des Erben widerspreche dem klaren Gesetzeswortlaut (anders beim Vermächtnis, § 2151 BGB!).\n\n2. Rechtsprechung (BGHZ 15, 199; BGH NJW 1965, 2201):\nAusnahmsweise zulässig, wenn (1) eine konkrete Auswahlperson benannt ist, (2) der Personenkreis eng umgrenzt ist und (3) der Erblasser so genaue sachliche Kriterien vorgibt, dass jede sachkundige Person ohne Raum für Willkür den Erben objektiv bezeichnen kann (bloße Bestimmung der „Würdigkeit“ durch Ehefrau ist hingegen stets nichtig!).",
      "source": "§ 2065 Abs. 2, § 2151 BGB; BGHZ 15, 199; BGH NJW 1965, 2201; Paintner, Erbrecht anschaulich erklärt (2017), § 4 (S. 29–31)"
    },
    {
      "id": "er_st_02",
      "title": "Formfragen des eigenhändigen Testaments (§ 2247 BGB): Oberschrift, P.S.-Zusätze, Kosenamen & Computertext",
      "body": "Problem: Wann genügen atypische Gestaltungen noch der strengen Form des § 2247 Abs. 1 BGB?\n\n1. Bezugnahme auf Computer-/Maschinentext:\nUnwirksam! Die gesamte letztwillige Verfügung muss eigenhändig geschrieben sein; ein handschriftlicher Verweis („Obenstehender Computertext ist mein letzter Wille“) heilt den Formmangel nicht (§ 125 S. 1 BGB).\n\n2. Unterschrift – Abschluss- und Identitätsfunktion:\n- „Oberschrift“ über dem Text ist unzulässig (keine Abschlussfunktion); Randunterschrift bei Platzmangel oder Unterschrift auf fest verschlossenem Umschlag („Mein Testament“) kann ausnahmsweise genügen.\n- Nachträgliche P.S.-Zusätze unterhalb der Unterschrift sind unwirksam, machen aber den darüberliegenden Text nicht ungültig.\n- Vorname, Kosename („Dein Bärchen“, „Euer Vati“) oder Künstlername genügt, wenn die Identität zweifelsfrei feststeht; bloße Initialen/Paraphe sind strittig (h.M. unzureichend).",
      "source": "§ 2247 Abs. 1, 3 BGB; Paintner, Erbrecht anschaulich erklärt (2017), § 5 I. (S. 32–35)"
    },
    {
      "id": "er_st_03",
      "title": "Testamentsauslegung (§§ 133, 2084 BGB): Andeutungstheorie & Vorrang vor Anfechtung",
      "body": "Problem 1 (Andeutungstheorie bei der Auslegung):\nInwieweit dürfen Umstände außerhalb der Testamentsurkunde zur Ermittlung des wahren oder hypothetischen Erblasserwillens (ergänzende Auslegung) herangezogen werden?\n- Herrschende Meinung & BGH (Andeutungstheorie): Der außerhalb der Urkunde ermittelte Wille muss im formwirksamen Testament zumindest irgendwie – wenn auch unvollkommen – angedeutet sein, um die gesetzliche Formvorschrift (§ 2247 BGB) nicht auszuhöhlen.\n- Gegenansicht in der Literatur: Lehnt die Andeutungstheorie ab, wenn der Wille eindeutig feststeht (z. B. falsa demonstratio).\n\nProblem 2 (Verhältnis zur Anfechtung nach §§ 2078 ff. BGB):\nEinigkeit: Die (auch ergänzende) Auslegung hat strikten Vorrang vor der Testamentsanfechtung, weil die Auslegung dem positiven Willen des Erblassers zur Geltung verhilft, während die Anfechtung die Verfügung lediglich vernichtet.",
      "source": "§§ 133, 2078, 2084 BGB; Paintner, Erbrecht anschaulich erklärt (2017), §§ 7–8 (S. 42–44)"
    },
    {
      "id": "er_st_04",
      "title": "Abgrenzung Erbeinsetzung vs. Vermächtnis (§ 2087 BGB) & Teilungsanordnung vs. Vorausvermächtnis",
      "body": "Problem 1 (Zuwendung einzelner Gegenstände, § 2087 BGB):\nWendet ein juristischer Laie im Testament einzelne Gegenstände zu (z. B. Haus an A, Sparbuch an B), ist nach § 2087 Abs. 2 BGB im Zweifel ein bloßes Vermächtnis anzunehmen. Ausnahme nach h.M.: Macht der zugewendete Gegenstand praktisch das gesamte oder den wesentlichen Teil des Nachlasses aus (z. B. einziges Wohnhaus), liegt regelmäßig eine Erbeinsetzung (nach dem Wertverhältnis) vor!\n\nProblem 2 (Teilungsanordnung § 2048 vs. Vorausvermächtnis § 2150 BGB):\nSetzt der Erblasser Miterben zu gleichen Teilen ein und weist ihnen unterschiedlich wertvolle Immobilien zu, ist im Zweifel eine bloße Teilungsanordnung anzunehmen (mit Wertausgleich aus dem übrigen Nachlass!). Ein Vorausvermächtnis (Begünstigung ohne Ausgleichspflicht) bedarf eines klaren Begünstigungswillens.",
      "source": "§§ 2048, 2087, 2150 BGB; Paintner, Erbrecht anschaulich erklärt (2017), § 9 II. 1.–2. (S. 52–56)"
    },
    {
      "id": "er_st_05",
      "title": "Berliner Testament (§ 2269 BGB): Einheits- vs. Trennungsprinzip, Wiederverheiratungs- & Jastrow'sche Klausel",
      "body": "1. Einheitsprinzip vs. Trennungsprinzip (§ 2269 Abs. 1 BGB):\nBeim Berliner Testament gilt im Zweifel das Einheitsprinzip (Überlebender = Vollerbe, Kinder = Schlusserben → Verschmelzung der Vermögensmassen; Kinder haben beim 1. Erbfall sofort Pflichtteilsanspruch, verlieren aber 1x Erbschaftsteuer-Freibetrag). Beim Trennungsprinzip (Vor- und Nacherbschaft) bleiben zwei Vermögensmassen getrennt (Verfügungsbeschränkungen des § 2113 BGB; Kinder können beim 1. Erbfall nur nach Ausschlagung den Pflichtteil verlangen).\n\n2. Wiederverheiratungsklausel bei Einheitslösung:\nAuslegung (h.M.): Auflösend bedingte Vollerbschaft des Überlebenden verbunden mit aufschiebend bedingter (befreiter) Vor- und Nacherbschaft auf den Zeitpunkt der Wiederheirat (mit Wegfall der Bindungswirkung für das eigene Vermögen).\n\n3. Pflichtteilsstrafklausel & Jastrow'sche Klausel:\nWer beim 1. Erbfall den Pflichtteil verlangt, erhält auch beim 2. Erbfall nur den Pflichtteil; bei der Jastrow'schen Klausel erhalten die „braven“ Kinder zusätzlich ein beim 2. Erbfall fälliges Vermächtnis aus dem 1. Nachlass, das den 2. Nachlass und damit den Pflichtteil des „unartigen“ Kindes schmälert.",
      "source": "§§ 2269, 2100 ff., 2303 BGB; Paintner, Erbrecht anschaulich erklärt (2017), § 10 IV.–VI. (S. 62–65)"
    },
    {
      "id": "er_st_06",
      "title": "Wechselbezüglichkeit (§ 2270 BGB) & Bindungswirkung (§ 2271 BGB) beim gemeinschaftlichen Testament",
      "body": "Problem: Wann sind Verfügungen in einem gemeinschaftlichen Ehegattentestament wechselbezüglich (mit der strengen Folge der Unwiderruflichkeit nach dem Tod des Erstversterbenden, § 2271 Abs. 2 BGB)?\n\n1. Auslegung & Vermutung (§ 2270 Abs. 2 BGB):\nZunächst individuelle Auslegung (z. B. keine Wechselbezüglichkeit, wenn ein vermögender Ehegatte seinen vermögenslosen Partner unabhängig absichern will). Erst bei Zweifeln greift die gesetzliche Vermutung des § 2270 Abs. 2 BGB (gegenseitige Bedenkung oder Bedenkung eines Verwandten/Nahestehenden des anderen Ehegatten).\n\n2. Reichweite:\nWechselbezüglich können nur Erbeinsetzungen, Vermächtnisse und Auflagen sein (§ 2270 Abs. 3 BGB) – nicht die bloße Testamentsvollstreckung oder Teilungsanordnung. Nach dem Tod des Erstversterbenden kann der Überlebende sich nur noch durch Ausschlagung des ihm Zugewendeten (§ 2271 Abs. 2 S. 1 Hs. 2 BGB) oder Anfechtung (analog § 2281 BGB) von der Bindung lösen!",
      "source": "§§ 2270, 2271, 2281 BGB; Paintner, Erbrecht anschaulich erklärt (2017), § 10 II.–III. (S. 61–62)"
    },
    {
      "id": "er_st_07",
      "title": "Ehegattenerbrecht in der Zugewinngemeinschaft: „Großer“ vs. „kleiner“ Pflichtteil (§ 1371 Abs. 1–3 BGB)",
      "body": "Problem: Nach welcher Erbquote berechnet sich der Pflichtteil des überlebenden Ehegatten in der Zugewinngemeinschaft – mit oder ohne das pauschale Zugewinnviertel des § 1371 Abs. 1 BGB?\n\n1. Enterbung oder Ausschlagung (§ 1371 Abs. 2, 3 BGB – güterrechtliche Lösung):\nWird der Ehegatte enterbt (oder schlägt er aus), erhält er den konkret berechneten Zugewinnausgleich (§§ 1373 ff. BGB) und daneben nur den „kleinen“ Pflichtteil (Hälfte der reinen Erbquote des § 1931 Abs. 1 BGB ohne das pauschale 1/4 – neben Kindern also 1/8!).\n\n2. Zu geringer Erbteil – Zusatzpflichtteil (§ 2305 BGB – erbrechtliche Lösung):\nWird der Ehegatte testamentarisch Erbe, aber unterhalb seines Pflichtteils (und schlägt nicht aus), berechnet sich sein Zusatzpflichtteil nach dem „großen“ Pflichtteil (inkl. des pauschalen 1/4 aus § 1371 Abs. 1 BGB – neben Kindern also 1/4!), da er in diesem Fall keinen konkreten Zugewinnausgleich fordern kann!",
      "source": "§§ 1371 Abs. 1–3, 1931, 2303, 2305 BGB; Paintner, Erbrecht anschaulich erklärt (2017), § 18 (S. 84–85)"
    },
    {
      "id": "er_st_08",
      "title": "Schenkung auf den Todesfall (§ 2301 BGB) vs. Vertrag zugunsten Dritter (§ 331 BGB) & Lebensversicherung",
      "body": "Problem 1 (§ 2301 BGB vs. § 331 BGB):\nSchenkungsversprechen unter der Bedingung, dass der Beschenkte den Schenker überlebt, unterliegen grundsätzlich der strengen Testamentsform (§ 2301 Abs. 1 BGB), sofern der Schenker sie nicht schon zu Lebzeiten vollzieht (§ 2301 Abs. 2 BGB). Bei einem Vertrag zugunsten Dritter auf den Todesfall (§ 331 BGB, z. B. Sparbuch oder Lebensversicherung zugunsten des Lebensgefährten) verdrängt nach BGH (BGHZ 41, 95) § 331 BGB jedoch § 2301 BGB → Erwerb außerhalb des Nachlasses!\n\nProblem 2 (Pflichtteilsergänzung bei Lebensversicherung – BGH IV ZR 73/08):\nBei einer Lebensversicherung mit widerruflichem Bezugsrecht stellt die Zuwendung an den Bezugsberechtigten eine Schenkung dar, die für die Pflichtteilsergänzung (§ 2325 BGB) nach BGH (Urt. v. 28.4.2010 – IV ZR 73/08) nicht mit der vollen Versicherungssumme und nicht bloß mit den gezahlten Prämien, sondern mit dem Rückkaufswert in der letzten juristischen Sekunde vor dem Tod anzusetzen ist!",
      "source": "§§ 2301, 331, 2325 BGB; BGHZ 41, 95; BGH Urt. v. 28.4.2010 – IV ZR 73/08; Paintner, Erbrecht anschaulich erklärt (2017), § 14 (S. 76–77)"
    },
    {
      "id": "er_st_09",
      "title": "Pflichtteilsergänzung (§ 2325 Abs. 3 BGB): Beginn der 10-Jahres-Frist bei Nießbrauch & Ehegattenschenkungen",
      "body": "Problem: Wann beginnt die 10-jährige Abschmelzungsfrist des § 2325 Abs. 3 BGB für lebzeitige Schenkungen?\n\n1. Ehegattenschenkungen (§ 2325 Abs. 3 S. 3 BGB):\nBei Schenkungen an den eigenen Ehegatten beginnt die Frist nicht vor Auflösung der Ehe (Tod oder Scheidung) – solche Schenkungen unterliegen daher beim Tod in bestehender Ehe stets ungekürzt zu 100 % der Pflichtteilsergänzung!\n\n2. Schenkung unter Nießbrauchs- oder umfassendem Wohnrechtsvorbehalt (Genussverzicht-Rechtsprechung des BGH):\nNach ständiger BGH-Rspr. ist ein Gegenstand erst „geleistet“ i.S.v. § 2325 Abs. 3 S. 1 BGB, wenn der Erblasser nicht nur seine formelle Rechtsposition (Eigentum), sondern auch den wirtschaftlichen Genuss im Wesentlichen aufgegeben hat. Behält er sich den vollen Nießbrauch (oder ein das ganze Haus umfassendes Wohnungsrecht) vor, beginnt die 10-Jahres-Frist gar nicht zu laufen!",
      "source": "§ 2325 Abs. 3 BGB; BGHZ 125, 395; Paintner, Erbrecht anschaulich erklärt (2017), § 19 I. (S. 86–87)"
    },
    {
      "id": "er_st_10",
      "title": "Sittenwidrigkeit von Behindertentestament und Bedürftigentestament (§ 138 Abs. 1 BGB)",
      "body": "Problem: Ist ein „Behindertentestament“ (Einsetzung des behinderten Kindes als nicht befreiter Vorerbe etwas über Pflichtteilsquote + Dauertestamentsvollstreckung, um den Zugriff des Sozialhilfeträgers nach § 93 SGB XII abzuwehren) sittenwidrig nach § 138 Abs. 1 BGB zulasten der Allgemeinheit?\n\n1. Kritik in Teilen der Literatur:\nVertrag/Verfügung zulasten der Sozialhilfekassen sei sittenwidrig, weil der Steuerzahler für jemanden aufkomme, der aus dem Nachlass versorgt werden könnte.\n\n2. Ständige BGH-Rechtsprechung (Wirksamkeit):\nDas Behindertentestament ist grundsätzlich nicht sittenwidrig (§ 138 Abs. 1 BGB)! Es ist Ausdruck der verfassungsrechtlich geschützten Testierfreiheit (Art. 14 Abs. 1 GG) und elterlicher Fürsorge, dem behinderten Kind Annehmlichkeiten jenseits des bloßen Sozialhilfeniveaus zu sichern (bei bloßen „Bedürftigen-/Verschuldetentestamenten“ hingegen rechtlich deutlich unsicherer!).",
      "source": "§ 138 Abs. 1 BGB, Art. 14 Abs. 1 GG, § 93 SGB XII; BGHZ 123, 368; Paintner, Erbrecht anschaulich erklärt (2017), § 11 III.–IV. (S. 67–69)"
    },
    {
      "id": "er_st_11",
      "title": "Testamentsanfechtung wegen Motivirrtums (§ 2078 Abs. 2) & Übergehung eines Pflichtteilsberechtigten (§ 2079 BGB)",
      "body": "Problem 1 (Besonderheit des Motivirrtums im Erbrecht):\nWährend ein bloßer Motivirrtum im allgemeinen Zivilrecht (§ 119 BGB) unbeachtlich ist, berechtigt er im Erbrecht nach § 2078 Abs. 2 BGB zur Anfechtung (weil der Verkehrsschutz mangels Vertragspartners hinter dem wahren Erblasserwillen zurücktritt). Erforderlich ist jedoch ein konkreter, kausaler Irrtum über gegenwärtige oder künftige Umstände (bloße fehlende Vorstellung reicht meist nicht, außer bei selbstverständlichen Grundannahmen).\n\nProblem 2 (Übergehung eines später geborenen Kindes / Ehegatten, § 2079 BGB):\nWird nach Testamentserrichtung ein Kind geboren oder heiratet der Erblasser, kann der übergangene Pflichtteilsberechtigte das Testament binnen 1 Jahres anfechten (§§ 2079, 2080 Abs. 3 BGB) – ausgeschlossen nur, wenn feststeht, dass der Erblasser auch bei Kenntnis der Sachlage genauso verfügt hätte (§ 2079 S. 2 BGB).",
      "source": "§§ 2078 Abs. 2, 2079, 2080 Abs. 3 BGB; Paintner, Erbrecht anschaulich erklärt (2017), § 8 (S. 44–45)"
    },
    {
      "id": "er_st_12",
      "title": "Vorlagepflicht eines Erbscheins gegenüber Banken (BGH XI ZR 401/12) & öffentlicher Glaube (§ 2366 BGB)",
      "body": "Problem 1 (AGB-Klauseln von Banken zur Erbscheinspflicht):\nDürfen Banken in ihren AGB pauschal verlangen, dass Erben vor Zugriff auf das Konto des Erblassers zwingend einen kostenpflichtigen Erbschein (§ 2353 BGB) vorlegen?\nLösung (BGH, Urt. v. 8.10.2013 – XI ZR 401/12): Unwirksam nach § 307 Abs. 1 BGB! Es besteht keine gesetzliche Pflicht zur Beantragung eines Erbscheins; in der Regel genügt die Vorlage eines eröffneten notariellen Testaments oder Erbvertrags (Ausnahme nur bei begründeten Zweifeln an der Erbfolge).\n\nProblem 2 (Öffentlicher Glaube des Erbscheins, §§ 2366, 2367 BGB):\nVeräußert ein im Erbschein fälschlich ausgewiesener Scheinerbe Nachlasssachen an einen gutgläubigen Dritten, erwirbt dieser selbst dann Eigentum, wenn die Sache dem wahren Erben über § 857 BGB abhandengekommen ist (§ 2366 BGB überwindet § 935 BGB!).",
      "source": "§§ 2353, 2365–2367 BGB, § 307 BGB; BGH Urt. v. 8.10.2013 – XI ZR 401/12; Paintner, Erbrecht anschaulich erklärt (2017), § 23 I. (S. 100–101)"
    },
    {
      "id": "er_st_13",
      "title": "Anfechtung der Erbschaftsannahme / Versäumung der Ausschlagungsfrist (§§ 1954 ff., 119 Abs. 2 BGB)",
      "body": "Problem: Kann ein Erbe, der die 6-wöchige Ausschlagungsfrist (§ 1944 BGB) verstreichen ließ oder die Erbschaft angenommen hat und erst später erfährt, dass der Nachlass überschuldet ist, die Annahme bzw. Fristversäumung (§ 1956 BGB) anfechten?\n\n1. Irrtum über Überschuldung des Nachlasses:\nNach h.M. & BGH ist die Überschuldung des Nachlasses eine verkehrswesentliche Eigenschaft (§ 119 Abs. 2 BGB analog), sofern der Erbe sich konkrete (falsche) Vorstellungen über die Zusammensetzung aus Aktiva und Passiva gemacht hat (bloßer Irrtum über den Schätzwert einzelner Gegenstände genügt hingegen nicht!).\n\n2. Irrtum über rechtliche Folgen der Ausschlagung (Lenkungsirrtum):\nSchlägt jemand aus, um irrig zu erreichen, dass ein bestimmter anderer (z. B. die Mutter) Alleinerbe wird, liegt nach BGH ein unbeachtlicher Motiv-/Rechtsfolgenirrtum vor (Ausnahme nur bei Irrtum über die unmittelbare gesetzliche Rechtsfolge der Ausschlagung!).",
      "source": "§§ 1943, 1944, 1954–1957, 119 Abs. 2 BGB; Paintner, Erbrecht anschaulich erklärt (2017), § 21 (S. 96–97); Grüneberg, BGB, § 1954"
    },
    {
      "id": "er_st_14",
      "title": "Widerruf durch Rücknahme aus amtlicher Verwahrung (§ 2256 BGB) & Auslandsbezug (EuErbVO)",
      "body": "Problem 1 (Rücknahme aus amtlicher Verwahrung, § 2256 BGB):\nWird ein öffentliches (notarielles) Testament vom testierfähigen Erblasser persönlich aus der amtlichen Verwahrung zurückgenommen, gilt es zwingend als widerrufen (§ 2256 Abs. 1 BGB – unwiderlegliche gesetzliche Fiktion!). Nimmt der Erblasser dagegen ein eigenhändiges Testament aus der amtlichen Verwahrung zurück, bleibt dieses voll wirksam (§ 2256 Abs. 3 BGB!).\n\nProblem 2 (Anwendbares Recht bei Auslandsbezug – EuErbVO seit 17.8.2015):\nFür alle Erbfälle seit dem 17.8.2015 gilt kraft der EU-Erbrechtsverordnung (Art. 21 EuErbVO) nicht mehr das Staatsangehörigkeitsprinzip, sondern das Recht des Staates, in dem der Erblasser zuletzt seinen gewöhnlichen Aufenthalt hatte (z. B. spanisches Recht bei Lebensabend auf Mallorca) – es sei denn, der Erblasser hat im Testament ausdrücklich sein Heimatrecht gewählt (Art. 22 EuErbVO)!",
      "source": "§ 2256 Abs. 1, 3 BGB, Art. 21, 22 EuErbVO; Paintner, Erbrecht anschaulich erklärt (2017), § 6 III. & § 11 VII. (S. 41, 71)"
    }
  ]
};

  const KREDITSICHERUNG_SEED = {
  "schemata": [
    {
      "id": "ks_sc_01",
      "title": "Bürgenhaftung – Anspruch des Gläubigers gegen den Bürgen (§ 765 Abs. 1 BGB)",
      "body": "I. Wirksamer Bürgschaftsvertrag (§ 765 Abs. 1 BGB)\n  1. Einigung zwischen Gläubiger und Bürgen (§§ 145 ff. BGB; Abgrenzung zum formfreien Schuldbeitritt und zum Garantievertrag!)\n  2. Schriftform der Bürgschaftserklärung (§ 766 S. 1, § 126 BGB – elektronische Form ausgeschlossen, § 766 S. 2 BGB; Annahme formfrei)\n    a) Ausnahme: Bürge ist Kaufmann und Bürgschaft ist Handelsgeschäft (§ 350 HGB – GmbH-Geschäftsführer ist kein Kaufmann!)\n    b) Heilung des Formmangels durch Erfüllung der Hauptverbindlichkeit (§ 766 S. 3 BGB)\n  3. Keine Unwirksamkeitsgründe:\n    a) Sittenwidrigkeit (§ 138 Abs. 1 BGB – krasse finanzielle Überforderung + Ausnutzung emotionaler Verbundenheit bei Angehörigenbürgschaften)\n    b) AGB-Kontrolle (§§ 305c, 307 BGB – formularmäßige Globalbürgschaft verstößt gegen § 767 Abs. 1 S. 3 BGB!)\n    c) Kein Verbraucherwiderruf (§§ 312 Abs. 1, 312g, 355 BGB – Bürgschaft ist kein entgeltlicher Verbrauchervertrag, BGH XI ZR 219/19)\n\nII. Bestand und Fälligkeit der Hauptforderung (§ 767 BGB – Akzessorietät)\n  1. Wirksame Entstehung der Hauptforderung (auch künftige/bedingte Forderungen, § 765 Abs. 2 BGB)\n  2. Kein Erlöschen der Hauptforderung (§ 767 Abs. 1 S. 1 BGB)\n  3. Umfang: Erfasst Verzugs- und Schadensersatzansprüche (§ 767 Abs. 1 S. 2 BGB), aber keine nachträgliche rechtsgeschäftliche Erweiterung durch Hauptschuldner (§ 767 Abs. 1 S. 3 BGB)\n  4. Kein Freiwerden wegen Aufgabe anderweitiger Sicherheiten durch Gläubiger (§ 776 BGB)\n\nIII. Keine Einreden des Bürgen (Durchsetzbarkeit)\n  1. Eigene Einreden aus dem Bürgschaftsvertrag (z. B. Stundung, Verjährung, § 242 BGB)\n  2. Einreden des Hauptschuldners (§ 768 Abs. 1 BGB – Verzicht des Hauptschuldners schadet nicht, § 768 Abs. 2 BGB)\n  3. Einrede der Anfechtbarkeit (§ 770 Abs. 1 BGB; analog für andere Gestaltungsrechte wie Rücktritt/Minderung)\n  4. Einrede der Aufrechenbarkeit durch den Gläubiger (§ 770 Abs. 2 BGB)\n  5. Einrede der Vorausklage (§ 771 BGB – ausgeschlossen bei selbstschuldnerischer Bürgschaft § 773 Abs. 1 Nr. 1 BGB oder Kaufmann § 349 HGB)\n\nIV. Rechtsfolge & Regress\n  1. Zahlungsanspruch des Gläubigers aus § 765 Abs. 1 BGB\n  2. Bei Zahlung durch Bürgen: Gesetzlicher Forderungsübergang samt akzessorischer Sicherheiten (§§ 774 Abs. 1, 412, 401 BGB) + Aufwendungsersatz aus Innenverhältnis (§ 670 BGB)",
      "source": "§§ 765–776 BGB, §§ 349, 350 HGB; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 7 (S. 84–95)"
    },
    {
      "id": "ks_sc_02",
      "title": "Eigentumsvorbehalt und Anwartschaftsrecht (§§ 449, 929 S. 1, 158 Abs. 1 BGB)",
      "body": "I. Begründung des einfachen Eigentumsvorbehalts\n  1. Schuldrechtliche Abrede (§ 449 Abs. 1 BGB): Vereinbarung beim Kaufvertrag (Auslegungsregel bei einseitigem EV auf Lieferschein beachten!)\n  2. Dingliche Übereignung unter aufschiebender Bedingung (§§ 929 S. 1, 158 Abs. 1 BGB): Einigung unter Bedingung vollständiger Kaufpreiszahlung + Übergabe + Einigsein + Berechtigung (bzw. gutgläubiger Erwerb nach § 932 BGB)\n  3. Rechtsfolge vor Bedingungseintritt: Verkäufer bleibt Eigentümer (Herausgabe erst nach Rücktritt, § 449 Abs. 2 BGB!); Käufer erwirbt ein Anwartschaftsrecht (wesensgleiches Minus zum Eigentum)\n\nII. Erweiterungsformen des Eigentumsvorbehalts\n  1. Verlängerter Eigentumsvorbehalt: Einfacher EV + Weiterveräußerungsermächtigung (§ 185 Abs. 1 BGB) + Vorausabtretung der künftigen Weiterverkaufsforderung (§ 398 BGB) – ggf. + Verarbeitungsklausel (§ 950 BGB)\n  2. Erweiterter Eigentumsvorbehalt (Kontokorrentvorbehalt): Bedingung erstreckt sich auf alle Forderungen aus laufender Geschäftsverbindung (Konzernvorbehalt nach § 449 Abs. 3 BGB unwirksam!)\n\nIII. Übertragung des Anwartschaftsrechts (§§ 929 ff. BGB analog)\n  1. Einigung über Übergang des Anwartschaftsrechts + Übergabe / Übergabesurrogat (§§ 929–931 analog) + Berechtigung (oder gutgläubiger Zweiterwerb bei bestehendem AWR analog §§ 932 ff. BGB)\n  2. Mit Zahlung der letzten Kaufpreisrate erstarkt das AWR nach h.M. im Wege des Direkterwerbs unmittelbar beim Erwerber zum Vollrecht!",
      "source": "§§ 449, 929–932, 158 Abs. 1, 185, 398 BGB; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 3"
    },
    {
      "id": "ks_sc_03",
      "title": "Ersterwerb der Grundschuld (§§ 1191, 1192, 873, 1116, 1117 BGB)",
      "body": "I. Strenge Trennung der drei Rechtsverhältnisse\n  1. Gesicherte Forderung (z. B. Darlehen § 488 BGB)\n  2. Schuldrechtlicher Sicherungsvertrag (§§ 311, 241 BGB – Verknüpfung von Forderung und Grundschuld!)\n  3. Dingliche Grundschuld (§§ 1191, 873 BGB – nicht akzessorisch!)\n\nII. Voraussetzungen des dinglichen Ersterwerbs\n  1. Dingliche Einigung (§§ 1191, 873 Abs. 1 BGB – keine Bedingung auf Entstehen der Forderung zulässig, Typenzwang!)\n  2. Eintragung der Grundschuld im Grundbuch (§ 873 Abs. 1, § 1192 Abs. 1, § 1115 BGB)\n  3. Einigsein im Zeitpunkt der Eintragung (§ 873 Abs. 2 BGB)\n  4. Berechtigung des Bestellers (oder gutgläubiger Erwerb nach § 892 BGB)\n  5. Briefübergabe (§§ 1192 Abs. 1, 1117 BGB) oder Ausschluss der Brieferteilung durch Einigung und Eintragung bei Buchgrundschuld (§§ 1192 Abs. 1, 1116 Abs. 2 BGB)",
      "source": "§§ 1191, 1192, 873, 1115–1117 BGB; Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 5 (S. 37–40)"
    },
    {
      "id": "ks_sc_04",
      "title": "Ersterwerb der Hypothek (§§ 873, 1113, 1115, 1117 BGB)",
      "body": "I. Dingliche Einigung über die Hypothekenbestellung (§§ 873 Abs. 1, 1113 Abs. 1 BGB)\n  1. Zwei übereinstimmende Willenserklärungen zwischen Grundstückseigentümer und Gläubiger\n\nII. Eintragung der Hypothek im Grundbuch (§§ 873 Abs. 1, 1115 Abs. 1 BGB)\n  1. Angaben zu Gläubiger, Geldbetrag der Forderung und ggf. Zinssatz\n\nIII. Einigsein im Zeitpunkt der Eintragung (§ 873 Abs. 2 BGB)\n  1. Bindungswirkung insb. bei notarieller Beurkundung oder Eintragungsbewilligung\n\nIV. Berechtigung des Bestellers\n  1. Grundstückseigentümer ohne Verfügungsbeschränkung oder Ermächtigung (§ 185 BGB)\n  2. Bei fehlender Berechtigung: Gutgläubiger Ersterwerb nach § 892 BGB (Verkehrsgeschäft, unrichtiges Grundbuch, keine positive Kenntnis, kein Widerspruch)\n\nV. Briefübergabe oder Ausschluss der Brieferteilung (§§ 1116, 1117 BGB)\n  1. Briefhypothek (Regelfall): Übergabe des Hypothekenbriefs (§ 1117 Abs. 1) oder Aushändigungsvereinbarung (§ 1117 Abs. 2 BGB)\n  2. Buchhypothek: Einigung über Briefausschluss + Eintragung im Grundbuch (§ 1116 Abs. 2 BGB)\n\nVI. Bestehen der zu sichernden Geldforderung (§ 1113 Abs. 1 BGB – strenge Akzessorietät!)\n  1. Vor Entstehung (Valutierung) der Forderung steht das Grundpfandrecht dem Eigentümer als vorläufige Eigentümergrundschuld zu (§§ 1163 Abs. 1 S. 1, 1177 Abs. 1 BGB)\n  2. Bei nichtigem Darlehensvertrag: Nach h.M. Forderungsauswechslung zugunsten des Bereicherungsanspruchs (§ 812 Abs. 1 S. 1 Alt. 1 BGB – außer bei Wucher!)",
      "source": "§§ 873, 1113, 1115–1117, 1163, 1177 BGB; Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 3 (S. 20–23)"
    },
    {
      "id": "ks_sc_05",
      "title": "Haftungsverband und Enthaftung bei Hypothek & Grundschuld (§§ 1120–1122 BGB, § 23 ZVG)",
      "body": "I. Gelangen des Gegenstands in den Haftungsverband (§ 1120 BGB; bei Grundschuld i.V.m. § 1192 Abs. 1 BGB)\n  1. Getrennte Erzeugnisse, Bestandteile (§§ 93, 94 BGB – nicht § 95 BGB!) sowie Zubehör (§§ 97, 98 BGB), das irgendwann im Eigentum des Grundstückseigentümers stand\n  2. Analoge Anwendung auf das Anwartschaftsrecht des Grundstückseigentümers als „wesensgleiches Minus“ (h.M.)\n\nII. Keine wirksame Enthaftung (§§ 1121, 1122 BGB)\n  1. Mit Veräußerung (§ 1121 BGB): Veräußerung UND Entfernung vom Grundstück vor Beschlagnahme (§ 20 ZVG) – bloße Sicherungsübereignung nach §§ 929, 930 BGB ohne Entfernung genügt nicht!\n  2. Veräußerung vor, Entfernung nach Beschlagnahme (§ 1121 Abs. 2 S. 2 BGB): Nur bei Gutgläubigkeit bzgl. Beschlagnahme – aber unwiderlegliche Bösgläubigkeitsfiktion nach § 23 Abs. 2 S. 2 ZVG ab Eintragung des Versteigerungsvermerks!\n  3. Ohne Veräußerung vor Beschlagnahme (§ 1122 BGB): Entfernung bzw. Aufhebung der Zubehöreigenschaft im Rahmen ordnungsgemäßer Wirtschaft\n\nIII. Durchsetzung & Rechtsbehelfe\n  1. Vollstreckung (§§ 1147, 1120 BGB; Zuschlag §§ 90 Abs. 2, 55 Abs. 1, 20 Abs. 2 ZVG)\n  2. Unterlassung/Rückschaffung (§§ 1134, 1135 BGB) bzw. Drittwiderspruchsklage (§ 771 ZPO)",
      "source": "§§ 1120–1122, 1134, 1135, 1147 BGB, §§ 20, 23, 55, 90 ZVG; Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 4 (S. 30–36)"
    },
    {
      "id": "ks_sc_06",
      "title": "Rechtsgeschäftliches Pfandrecht an beweglichen Sachen (§§ 1204, 1205, 1207 BGB)",
      "body": "I. Bestehen einer zu sichernden Forderung (§ 1204 Abs. 1 BGB – strenge Akzessorietät!)\n  1. Bestehende, künftige oder bedingte Forderung (§ 1204 Abs. 2 BGB)\n\nII. Dingliche Einigung über die Pfandrechtsbestellung (§ 1205 Abs. 1 S. 1 BGB)\n  1. Einigung zwischen Verpfänder und Pfandgläubiger über die Belastung einer bestimmten beweglichen Sache (Spezialitätsprinzip)\n\nIII. Übergabe oder gesetzliches Übergabesurrogat (§§ 1205, 1206 BGB)\n  1. Grundsatz: Echte Übergabe mit vollständigem Besitzverlust des Verpfänders (§ 1205 Abs. 1 S. 1 BGB – kein Besitzkonstitut wie § 930 BGB möglich, strenges Faustpfandprinzip!)\n  2. Ausnahmen: Brevi manu traditio (§ 1205 Abs. 1 S. 2), Abtretung des mittelbaren Besitzes + Anzeige an Besitzer (§ 1205 Abs. 2), Einräumung qualifizierten Mitbesitzes (§ 1206 BGB)\n\nIV. Berechtigung des Verpfänders oder gutgläubiger Erwerb (§ 1207 i.V.m. §§ 932, 934, 935 BGB)\n  1. Eigentümer oder Ermächtigung (§ 185 BGB)\n  2. Gutgläubiger Erwerb bei fehlender Berechtigung: Rechtsgeschäft, Rechtsschein des Besitzes, keine positive Kenntnis oder grobe Fahrlässigkeit, kein Abhandenkommen (§ 935 BGB)\n\nV. Rechtsfolge & Verwertung\n  1. Befriedigungsrecht durch Pfandverkauf nach Pfandreife (§§ 1228, 1233 ff. BGB); bei Erlöschen der Forderung erlischt das Pfandrecht automatisch (§ 1252 BGB)",
      "source": "§§ 1204–1207, 1228, 1252 BGB; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 4"
    },
    {
      "id": "ks_sc_07",
      "title": "Schuldbeitritt (kumulative Schuldübernahme) und Garantievertrag (§ 311 Abs. 1 BGB)",
      "body": "I. Schuldbeitritt / Kumulative Schuldübernahme (§ 311 Abs. 1 BGB)\n  1. Wirksamer Vertrag zwischen Beitretendem und Gläubiger (oder zwischen Beitretendem und Schuldner als echter Vertrag zugunsten Dritter nach § 328 BGB!)\n  2. Abgrenzung zur Bürgschaft (§ 765 BGB) durch Auslegung (§§ 133, 157 BGB): Eigenes wirtschaftliches oder sachliches Interesse des Beitretenden spricht für Schuldbeitritt (im Zweifel aber Schutz des § 766 BGB → Bürgschaft!)\n  3. Form: Grundsätzlich formfrei! Ausnahme: Bei Verbraucher-Schuldbeitritt zu einem Verbraucherdarlehen gelten §§ 492, 495 BGB analog (Schriftform + Widerrufsrecht, BGH NJW 2022, 190!)\n  4. Rechtsfolge: Eigene, neben die Hauptschuld tretende Gesamtschuld (§§ 421 ff. BGB – nur Entstehungsakzessorietät; Einwendungen im Zeitpunkt des Beitritts bleiben analog § 417 BGB erhalten, spätere Einzelwirkung nach § 425 BGB!)\n\nII. Garantievertrag (§ 311 Abs. 1 BGB)\n  1. Vertrag, durch den sich der Garant verpflichtet, verschuldensunabhängig für einen bestimmten Erfolg oder das Ausbleiben eines Schadens einzustehen (nicht akzessorisch!)\n  2. Formfrei (§ 766 BGB gilt nicht; in der Praxis insb. Bankgarantie auf erstes Anfordern)",
      "source": "§§ 311 Abs. 1, 328, 421–426, 492, 495 BGB; BGH NJW 2022, 190; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), E. I. 3. (S. 91)"
    },
    {
      "id": "ks_sc_08",
      "title": "Sicherungsübereignung (§§ 929 S. 1, 930 BGB)",
      "body": "I. Wirksame Sicherungsabrede (Kausalgeschäft, §§ 311 Abs. 1, 241 BGB)\n  1. Schuldrechtliche Vereinbarung über Sicherungszweck, Besitz- und Nutzungsrecht des Sicherungsgebers, Verwertung im Sicherungsfall und Rückübereignung bei Tilgung\n  2. Trennungs- und Abstraktionsprinzip: Sicherungsübereignung ist grundsätzlich abstrakt von der Sicherungsabrede\n\nII. Dingliche Eigentumsübertragung (§§ 929 S. 1, 930 BGB)\n  1. Dingliche Einigung (§ 929 S. 1 BGB): Hinreichende Bestimmtheit (bei Warenlagern: Raumsicherungsvertrag mit Markierung/Abgrenzung – Spezialitätsprinzip!)\n  2. Übergabesurrogat (§ 930 BGB): Vereinbarung eines konkreten Besitzmittlungsverhältnisses (§ 868 BGB – liegt regelmäßig bereits in der Sicherungsabrede selbst!)\n  3. Einigsein im Zeitpunkt der Vereinbarung des Besitzmittlungsverhältnisses\n  4. Berechtigung des Sicherungsgebers (gutgläubiger Erwerb nach § 933 BGB scheitert regelmäßig an fehlender Übergabe!)\n\nIII. Keine Nichtigkeit nach § 138 Abs. 1 BGB (oder § 307 BGB)\n  1. Keine anfängliche Übersicherung, Knebelung oder Gläubigergefährdung (Schuldner darf wirtschaftliche Bewegungsfreiheit nicht vollständig verlieren)\n  2. Bei nachträglicher Übersicherung: Ermessensunabhängiger Freigabeanspruch ab Deckungsgrenze von 110 % (realisierbarer Wert) / 150 % (Schätzwert) – BGHZ 137, 212 (GS)\n\nIV. Rechtsfolgen (Sicherungstreuhand)\n  1. Sicherungsnehmer wird im Außenverhältnis Volleigentümer (hat bei Zwangsvollstreckung gegen Sicherungsgeber Drittwiderspruchsklage nach § 771 ZPO; in der Insolvenz aber nur Absonderungsrecht nach § 51 Nr. 1 InsO!)\n  2. Im Innenverhältnis treuhänderische Bindung an Sicherungsabrede",
      "source": "§§ 929 S. 1, 930, 868, 138 Abs. 1 BGB, § 771 ZPO, § 51 Nr. 1 InsO; BGHZ 137, 212; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 3"
    },
    {
      "id": "ks_sc_09",
      "title": "Voraussetzungen einer Sicherungszession (§ 398 BGB)",
      "body": "I. Wirksame Sicherungsabrede (Kausalgeschäft, § 311 Abs. 1 BGB)\n  1. Schuldrechtliche Abrede über Sicherungszweck, Einziehungsermächtigung (bei stiller Zession), Verwertung und Rückabtretung bei Wegfall des Sicherungszwecks\n\nII. Wirksame Forderungsabtretung (§ 398 BGB – Verfügungsgeschäft)\n  1. Abtretungsvertrag (auch als Vorausabtretung / Globalzession künftiger Forderungen zulässig)\n  2. Hinreichende Bestimmtheit bzw. Bestimmbarkeit der Forderungen spätestens bei Entstehung\n  3. Berechtigung des Sicherungsgebers (Prioritätsgrundsatz bei Mehrfachabtretung – kein gutgläubiger Forderungserwerb außer § 405 BGB!)\n  4. Übertragbarkeit: Kein Ausschluss nach §§ 399, 400 BGB (beachte aber § 354a HGB bei beiderseitigen Handelsgeschäften!)\n\nIII. Keine Nichtigkeit (§ 138 Abs. 1 BGB, § 307 BGB)\n  1. Keine anfängliche Übersicherung oder Knebelung\n  2. Keine Verleitung zum Vertragsbruch: Kollision einer Bank-Globalzession mit dem verlängerten Eigentumsvorbehalt eines Warenlieferanten (dingliche Teilverzichtsklausel nötig; schuldrechtliche genügt nicht!)\n  3. Nachträgliche Übersicherung: Ermessensunabhängiger Freigabeanspruch (110 % / 150 %-Grenze, BGHZ 137, 212)\n\nIV. Rechtsfolgen\n  1. Sicherungsnehmer wird voller Forderungsinhaber (in der Insolvenz Absonderungsrecht nach § 51 Nr. 1 InsO); Schuldnerschutz über §§ 404, 406–410 BGB",
      "source": "§§ 398–410, 138 Abs. 1, 307 BGB, § 354a HGB; BGHZ 137, 212; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), C. VII. (S. 60–61)"
    },
    {
      "id": "ks_sc_10",
      "title": "Zweiterwerb der Hypothek (§§ 398, 1153, 1154 BGB) & der Grundschuld (§§ 1192 Abs. 1, 1154, 873 BGB)",
      "body": "I. Zweiterwerb der Hypothek (streng akzessorisch – Übertragung über die Forderung!)\n  1. Wirksamer Abtretungsvertrag über die gesicherte Forderung (§ 398 BGB) in der Form des § 1154 BGB:\n    a) Briefhypothek (§ 1154 Abs. 1 BGB): Schriftliche Abtretungserklärung (oder Grundbucheintragung) + Übergabe des Hypothekenbriefs (§ 1117 BGB)\n    b) Buchhypothek (§ 1154 Abs. 3 i.V.m. § 873 BGB): Einigung + Eintragung im Grundbuch + Einigsein\n  2. Berechtigung des Zedenten hinsichtlich Forderung und Hypothek:\n    a) Besteht Forderung nicht: Gutgläubiger Zweiterwerb der Hypothek über §§ 1138, 892 BGB (ggf. i.V.m. § 1155 BGB) → „forderungsentkleidete Hypothek“ (steht Forderung einem Dritten zu: h.M. „Mitreißen der Forderung“!)\n    b) Besteht Forderung, aber Hypothek nicht: Gutgläubiger Erwerb nach § 892 BGB (i.V.m. § 1155 BGB)\n  3. Rechtsfolge: Automatischer Übergang der Hypothek kraft Gesetzes (§§ 401, 1153 BGB)\n\nII. Zweiterwerb der Grundschuld (nicht akzessorisch – selbstständige Übertragung!)\n  1. Briefgrundschuld (§§ 1192 Abs. 1, 1154 Abs. 1 BGB analog): Einigung (§§ 413, 398 oder § 873) + schriftliche Erklärung + Übergabe des Grundschuldbriefs + Berechtigung (bzw. §§ 892, 1155 BGB)\n  2. Buchgrundschuld (§§ 1192 Abs. 1, 1154 Abs. 3, 873 BGB): Einigung + Eintragung im Grundbuch + Einigsein + Berechtigung (bzw. § 892 BGB)\n  3. Einredeschutz bei Sicherungsgrundschuld (§ 1192 Abs. 1a BGB): Kein gutgläubiger einredefreier Erwerb hinsichtlich Einreden aus dem Sicherungsvertrag!",
      "source": "§§ 398, 401, 873, 892, 1138, 1153–1155, 1192 Abs. 1, Abs. 1a BGB; Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 3 & 5 (S. 23–24, 40–45)"
    }
  ],
  "definitionen": [
    {
      "id": "ks_def_01",
      "title": "Akzessorietät (Kreditsicherungsrecht)",
      "body": "Gesetzliche Abhängigkeit eines Sicherungsrechts in seiner Entstehung, seinem Umfang, seiner Übertragung, Durchsetzbarkeit und seinem Erlöschen von der zu sichernden Hauptforderung (streng akzessorisch: Bürgschaft § 765, Hypothek § 1113, Pfandrecht § 1204, Vormerkung § 883 BGB; nicht-akzessorisch / fiduziarisch: Grundschuld § 1191, Sicherungsübereignung § 930, Sicherungszession § 398, Garantievertrag).",
      "source": "§§ 767, 1113, 1153, 1204, 1191 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 1 & Sachenrecht 3"
    },
    {
      "id": "ks_def_02",
      "title": "Anwartschaftsrecht",
      "body": "Gesicherte, nicht mehr einseitig zerstörbare Erwerbsposition („wesensgleiches Minus“ zum Vollrecht), die entsteht, wenn von einem mehraktigen Erwerbstatbestand bereits so viele Voraussetzungen erfüllt sind, dass der Veräußerer den Rechtserwerb nicht mehr einseitig verhindern kann (Hauptfall: Vorbehaltskäufer nach §§ 929 S. 1, 158 Abs. 1 BGB).",
      "source": "§§ 929 S. 1, 158 Abs. 1, 161 BGB; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 3"
    },
    {
      "id": "ks_def_03",
      "title": "Bürgschaft (§ 765 BGB) & Bürgschaft auf erstes Anfordern",
      "body": "Bürgschaft (§ 765 Abs. 1 BGB): Einseitig verpflichtender, streng akzessorischer Vertrag zur persönlichen Haftung für die Verbindlichkeit eines Dritten (Schriftform § 766 BGB). Bürgschaft auf erstes Anfordern: Sonderform mit vorläufigem Verzicht auf Einwendungen/Einreden (sofortige Zahlungspflicht außer bei offensichtlichem Rechtsmissbrauch; Streitverlagerung in den Rückforderungsprozess nach § 812 BGB).",
      "source": "§§ 765, 766, 767 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 7 (S. 84, 94–95)"
    },
    {
      "id": "ks_def_04",
      "title": "Eigentümergrundschuld (§§ 1163, 1177, 1196 BGB)",
      "body": "Grundpfandrecht des Grundstückseigentümers am eigenen Grundstück – entsteht ursprünglich zur Rangfreihaltung (§ 1196 BGB) oder kraft Gesetzes aus einer Hypothek, solange die gesicherte Forderung noch nicht entstanden oder bereits erloschen ist (§§ 1163 Abs. 1, 1177 Abs. 1 BGB).",
      "source": "§§ 1163, 1177, 1196 BGB; Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 3 & 5 (S. 21–22, 39)"
    },
    {
      "id": "ks_def_05",
      "title": "Eigentumsvorbehalt – einfach (§ 449) & verlängert (§§ 929, 158, 185, 398 BGB)",
      "body": "Einfacher EV (§ 449 BGB): Übergabe der Kaufsache unter aufschiebender Bedingung vollständiger Kaufpreiszahlung (§§ 929 S. 1, 158 Abs. 1 BGB). Verlängerter EV: Kombination aus einfachem EV, Weiterveräußerungsermächtigung (§ 185 Abs. 1 BGB) und Vorausabtretung der künftigen Weiterverkaufsforderung (§ 398 BGB) an den Lieferanten.",
      "source": "§§ 449, 929 S. 1, 158 Abs. 1, 185 Abs. 1, 398 BGB; Repetitorium Hofmann, Skript Sachenrecht 1 & Schuldrecht BT 1"
    },
    {
      "id": "ks_def_06",
      "title": "Globalzession (§ 398 BGB) & Stille Zession",
      "body": "Globalzession: Vorausabtretung einer Vielzahl bestehender und künftiger Forderungen an einen Kreditgeber (meist Bank) zur Kreditsicherung (Bestimmbarkeit und Grenze des § 138 BGB beachten!). Stille Zession: Sicherungsabtretung ohne Offenlegung gegenüber dem Drittschuldner, verbunden mit einer Einziehungsermächtigung des Sicherungsgebers.",
      "source": "§ 398 BGB; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), C. VII. 1.–2. (S. 60–61)"
    },
    {
      "id": "ks_def_07",
      "title": "Grundschuld (§ 1191 BGB) & Sicherungsgrundschuld (§ 1192 Abs. 1a BGB)",
      "body": "Grundschuld (§ 1191 BGB): Selbstständiges, nicht-akzessorisches Grundpfandrecht zur Zahlung einer bestimmten Geldsumme aus dem Grundstück. Sicherungsgrundschuld (§ 1192 Abs. 1a BGB): Grundschuld, die dem Gläubiger aufgrund eines schuldrechtlichen Sicherungsvertrags zur Sicherung einer Forderung verschafft wurde (Ausschluss gutgläubigen einredefreien Erwerbs!).",
      "source": "§§ 1191, 1192 Abs. 1a BGB; Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 5 (S. 37–39)"
    },
    {
      "id": "ks_def_08",
      "title": "Haftungsverband (§ 1120 BGB) & Enthaftung (§§ 1121, 1122 BGB)",
      "body": "Haftungsverband (§ 1120 BGB): Gesetzliche Erstreckung von Hypothek/Grundschuld auf getrennte Erzeugnisse, Bestandteile, im Eigentum des Grundstückseigentümers stehendes Zubehör (analog auch Anwartschaftsrecht) und Miet-/Pachtforderungen (§§ 1123 ff.). Enthaftung: Ausscheiden aus dem Haftungsverband durch Veräußerung + Entfernung vor Beschlagnahme (§ 1121) oder ohne Veräußerung im Rahmen ordnungsgemäßer Wirtschaft (§ 1122 BGB).",
      "source": "§§ 1120–1123 BGB; Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 4 (S. 30–36)"
    },
    {
      "id": "ks_def_09",
      "title": "Hypothek (§ 1113 BGB)",
      "body": "Streng akzessorisches Grundpfandrecht an einem Grundstück zur Sicherung einer bestimmten Geldforderung, das dem Gläubiger im Sicherungsfall einen Anspruch auf Duldung der Zwangsvollstreckung in das Grundstück (§ 1147 BGB) gewährt (Brief- oder Buchhypothek, § 1116 BGB).",
      "source": "§§ 1113, 1116, 1147 BGB; Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 3 (S. 20–21)"
    },
    {
      "id": "ks_def_10",
      "title": "Krasse finanzielle Überforderung (§ 138 Abs. 1 BGB)",
      "body": "Zentrales Kriterium der Sittenwidrigkeit einer Angehörigenbürgschaft: Der Bürge ist im Zeitpunkt des Vertragsschlusses voraussichtlich nicht einmal in der Lage, im Sicherungsfall die laufende Zinslast der Hauptschuld dauerhaft aus seinem pfändbaren Einkommen zu bedienen.",
      "source": "§ 138 Abs. 1 BGB; BGHZ 146, 37; Repetitorium Hofmann, Skript Schuldrecht BT 1 (7. Aufl. 2025), Lerneinheit 7 (S. 91–92)"
    },
    {
      "id": "ks_def_11",
      "title": "Personalsicherheiten vs. Realsicherheiten",
      "body": "Personalsicherheiten gewähren dem Gläubiger einen zusätzlichen schuldrechtlichen Anspruch gegen eine weitere Person mit deren gesamten Vermögen (z. B. Bürgschaft § 765, Schuldbeitritt, Garantievertrag). Realsicherheiten gewähren dem Gläubiger ein dingliches Verwertungsrecht an bestimmten Vermögensgegenständen (z. B. Pfandrecht, Sicherungsübereignung, Sicherungszession, Eigentumsvorbehalt, Hypothek, Grundschuld).",
      "source": "Systematik des Kreditsicherungsrechts; Reinicke/Tiedtke, Kreditsicherung, § 1; Weber, Kreditsicherungsrecht, § 1"
    },
    {
      "id": "ks_def_12",
      "title": "Pfandrecht an beweglichen Sachen (§ 1204 BGB) & gesetzliche Pfandrechte (§§ 562, 647 BGB)",
      "body": "Rechtsgeschäftliches Pfandrecht (§ 1204 BGB): Streng akzessorisches dingliches Verwertungsrecht nach dem Faustpfandprinzip (Besitzübergabe nötig, § 1205 BGB). Gesetzliche Pfandrechte entstehen kraft Gesetzes ohne Übergabe (z. B. Vermieterpfandrecht § 562 BGB) oder mit Besitz (Werkunternehmerpfandrecht § 647 BGB) – kein gutgläubiger Erwerb nach h.M.!",
      "source": "§§ 1204, 1205, 1257, 562, 647 BGB; Repetitorium Hofmann, Skript Schuldrecht BT 1 & Sachenrecht 1"
    },
    {
      "id": "ks_def_13",
      "title": "Schuldbeitritt (§ 311 Abs. 1 BGB) vs. Bürgschaft (§ 765 BGB)",
      "body": "Beim Schuldbeitritt (kumulative Schuldübernahme) tritt der Beitretende als gleichrangiger Gesamtschuldner (§ 421 BGB) mit eigenständiger, nicht dauerhaft akzessorischer Schuld neben den Hauptschuldner (grds. formfrei, außer Verbraucher-Darlehen §§ 492, 495 BGB analog). Bei der Bürgschaft haftet der Bürge streng akzessorisch für eine fremde Schuld (Schriftform § 766 BGB).",
      "source": "§§ 311 Abs. 1, 421, 765, 766 BGB; BGH NJW 2022, 190; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), E. I. 3."
    },
    {
      "id": "ks_def_14",
      "title": "Sicherungsübereignung (§§ 929 S. 1, 930 BGB)",
      "body": "Treuhänderische Übertragung des Volleigentums an einer beweglichen Sache durch den Sicherungsgeber auf den Sicherungsnehmer mittels Besitzkonstituts (§ 930 BGB) zur Absicherung einer Forderung, sodass der Sicherungsgeber die Sache wirtschaftlich weiternutzen kann (Umgehung des Faustpfandprinzips des § 1205 BGB).",
      "source": "§§ 929 S. 1, 930, 868 BGB; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 3"
    },
    {
      "id": "ks_def_15",
      "title": "Sicherungsvertrag / Sicherungsabrede (§§ 311 Abs. 1, 241 BGB)",
      "body": "Schuldrechtlicher Vertrag zwischen Sicherungsgeber und Sicherungsnehmer, der bei fiduziarischen (nicht-akzessorischen) Sicherheiten (Sicherungsübereignung, Sicherungszession, Sicherungsgrundschuld) den Sicherungszweck, die Verwertungsvoraussetzungen und die Rückübertragungspflicht nach Tilgung regelt und den Rechtsgrund (§ 812 BGB) bildet.",
      "source": "§§ 311 Abs. 1, 241, 1192 Abs. 1a BGB; Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 5 (S. 38–39)"
    },
    {
      "id": "ks_def_16",
      "title": "Sicherungszession (§ 398 BGB)",
      "body": "Treuhänderische Abtretung einer bestehenden oder künftigen Forderung durch den Sicherungsgeber (Zedent) an den Sicherungsnehmer (Zessionar) aufgrund einer schuldrechtlichen Sicherungsabrede zum Zwecke der Kreditsicherung (Sicherungstreuhand).",
      "source": "§ 398 BGB; Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), C. VII. 1. (S. 60)"
    },
    {
      "id": "ks_def_17",
      "title": "Übersicherung – anfängliche (§ 138 BGB) & nachträgliche (Freigabeanspruch)",
      "body": "Auffälliges Missverhältnis zwischen dem realisierbaren Wert der bestellten Sicherheiten und der gesicherten Forderung. Anfängliche Übersicherung führt zur Nichtigkeit der Sicherungsübertragung (§ 138 Abs. 1 BGB); nachträgliche Übersicherung begründet einen ermessensunabhängigen Freigabeanspruch ab 110 % realisierbarem Wert / 150 % Schätzwert (BGHZ 137, 212).",
      "source": "§§ 138 Abs. 1, 307 BGB; BGHZ 137, 212 (GS); Bitter/Linardatos, Skript Schuldrecht AT (6. Aufl. 2025), C. VII. 2."
    },
    {
      "id": "ks_def_18",
      "title": "Verarbeitungsklausel (§ 950 BGB)",
      "body": "Vertragliche Abrede zwischen Vorbehaltsverkäufer (Lieferant) und Käufer (Hersteller), wonach bei einer Verarbeitung der Vorbehaltsware zu einer neuen Sache der Lieferant als „Hersteller“ i.S.v. § 950 Abs. 1 BGB gelten soll, damit sein Sicherungseigentum nicht durch § 950 Abs. 2 BGB untergeht (nach BGH wirksam als Bestimmung der Herstellerstellung!).",
      "source": "§ 950 BGB; BGHZ 20, 159; Repetitorium Hofmann, Skript Sachenrecht 1 (5. Aufl. 2023), Lerneinheit 3"
    }
  ],
  "streits": [
    {
      "id": "ks_st_01",
      "title": "Angehörigenbürgschaft (§ 138 Abs. 1 BGB) & formularmäßige Globalbürgschaft (§§ 305c, 307 BGB)",
      "body": "1. Angehörigenbürgschaft (BGHZ 146, 37):\nBei krasser finanzieller Überforderung eines nahen Angehörigen (Ehegatte, Kind) wird widerlegbar vermutet, dass der Bürge die Verpflichtung allein aus emotionaler Verbundenheit übernommen und der Gläubiger dies sittenwidrig ausgenutzt hat (§ 138 Abs. 1 BGB – Ausnahme: eigenes wirtschaftliches Interesse oder Schutz vor Vermögensverlagerung).\n\n2. Formularmäßige Globalbürgschaft (BGHZ 130, 19):\nDie Erstreckung einer Bürgschaft in AGB auf alle gegenwärtigen und künftigen Forderungen gegen den Hauptschuldner verstößt gegen § 767 Abs. 1 S. 3 BGB (Verbot der Fremddisposition) und ist nach §§ 305c, 307 BGB unwirksam → Reduktion auf den individualvertraglichen Anlasskredit (Ausnahme: Bürge beherrscht den Hauptschuldner, z. B. Alleingesellschafter-Geschäftsführer).",
      "source": "§§ 138 Abs. 1, 305c, 307, 767 Abs. 1 S. 3 BGB; BGHZ 130, 19 & BGHZ 146, 37; Repetitorium Hofmann, Skript Schuldrecht BT 1 (S. 90–93)"
    },
    {
      "id": "ks_st_02",
      "title": "Widerrufsrecht des Bürgen vs. Verbraucher-Schuldbeitritt (§§ 312, 312g, 495 BGB)",
      "body": "Problem: Kann ein Verbraucher, der außerhalb von Geschäftsräumen eine Bürgschaft oder einen Schuldbeitritt erklärt, nach §§ 312g, 355 BGB bzw. § 495 BGB widerrufen?\n\n1. Bürgschaft (BGH XI ZR 219/19):\nKein Widerrufsrecht! § 312 Abs. 1 BGB setzt einen Verbrauchervertrag über eine entgeltliche Leistung des Unternehmers voraus; die Bürgschaft ist einseitig verpflichtend ohne Gegenleistung des Gläubigers. Auch §§ 491 ff. BGB gelten nicht.\n\n2. Verbraucher-Schuldbeitritt zu einem Verbraucherdarlehen (BGH NJW 2022, 190):\nAnaloge Anwendung der §§ 492, 495 BGB → Schriftform und Widerrufsrecht des beitretenden Verbrauchers!",
      "source": "§§ 312 Abs. 1, 312g, 355, 492, 495 BGB; BGH JuS 2020, 1209 (XI ZR 219/19) & BGH NJW 2022, 190; Repetitorium Hofmann, Skript Schuldrecht BT 1 (S. 93–94)"
    },
    {
      "id": "ks_st_03",
      "title": "Wettlauf der Sicherungsgeber (Bürgschaft und Hypothek / Grundschuld)",
      "body": "Problem: Wie erfolgt der Innenausgleich, wenn für dieselbe Forderung sowohl eine Bürgschaft (§ 765 BGB) als auch eine dingliche Sicherheit (Hypothek/Grundschuld) eines Dritten bestellt wurden?\n\n1. Mindermeinung (Privilegierung des dinglichen Sicherers):\nDer Bürge hafte vorrangig (Umkehrschluss aus § 776 BGB).\n\n2. Herrschende Meinung & BGH (§ 426 Abs. 1 BGB analog):\nGleichstufigkeit der Sicherungsgeber → analoge Anwendung der Gesamtschuldregeln (§ 426 Abs. 1 BGB; quotaler Ausgleich nach Kopfteilen oder Sicherungshöhe str.). Gegen eine weitergehende Inanspruchnahme aus der übergegangenen Sicherheit (§§ 774, 1143, 401 BGB) greift § 242 BGB; bei der Grundschuld besteht ein Übertragungsanspruch analog § 401 BGB.",
      "source": "§§ 774, 776, 1143, 401, 426 Abs. 1 BGB; BGHZ 108, 179; Repetitorium Hofmann, Skript Schuldrecht BT 1 (S. 88–89)"
    },
    {
      "id": "ks_st_04",
      "title": "Bürgschaft auf erstes Anfordern: Zulässigkeit in AGB & Einwendungen",
      "body": "Problem: Ist die Vereinbarung einer Bürgschaft auf erstes Anfordern in AGB wirksam, und wann darf der Bürge die Zahlung ausnahmsweise verweigern?\n\n1. Zulässigkeit in AGB:\nNach ständiger BGH-Rspr. (BGHZ 151, 229) in AGB regelmäßig unwirksam nach § 307 Abs. 1 BGB (unangemessene Abweichung vom Leitbild der akzessorischen Bürgschaft) – gilt auch gegenüber Unternehmern (Ausnahme nur im internationalen Handelsverkehr / Bankbürgschaften bestimmter Branchen) → Reduktion auf normale selbstschuldnerische Bürgschaft!\n\n2. Einwendungen bei wirksamer Individualabrede:\nZahlungspflicht entfällt nur bei offensichtlichem, liquide beweisbarem Rechtsmissbrauch (§ 242 BGB) des Gläubigers.",
      "source": "§§ 765, 307, 242 BGB; BGHZ 151, 229; Repetitorium Hofmann, Skript Schuldrecht BT 1 (S. 94–95)"
    },
    {
      "id": "ks_st_05",
      "title": "Kollision von Globalzession (Bank) und verlängertem Eigentumsvorbehalt (Lieferant)",
      "body": "Problem: Ein Händler tritt der Bank alle künftigen Kundenforderungen global ab; später liefert ein Warenlieferant unter verlängertem Eigentumsvorbehalt (ebenfalls mit Vorausabtretung der Weiterverkaufsforderungen). Wer erwirbt die Kundenforderung?\n\n1. Ausgangspunkt (Prioritätsprinzip):\nEigentlich ginge die zeitlich frühere Globalzession der Bank vor.\n\n2. Korrektur durch BGH (Vertragsbruchtheorie, § 138 Abs. 1 BGB):\nSoweit die Globalzession auch künftige Forderungen aus dem Weiterverkauf von Vorbehaltsware erfasst, verleitet die Bank den Händler planmäßig zum Vertragsbruch gegenüber seinen Lieferanten → Globalzession ist insoweit sittenwidrig und nichtig (§ 138 Abs. 1 BGB)! Nur eine dingliche Teilverzichtsklausel (schuldrechtliche genügt nicht!) rettet die Globalzession.",
      "source": "§§ 398, 138 Abs. 1 BGB; BGHZ 30, 149; Bitter/Linardatos, Skript Schuldrecht AT (S. 50, 60–61)"
    },
    {
      "id": "ks_st_06",
      "title": "Anfängliche vs. nachträgliche Übersicherung & Freigabeklausel (BGHZ 137, 212)",
      "body": "Problem: Führt eine Übersicherung bei revolvierenden Globalsicherheiten (Sicherungsübereignung von Warenlagern, Globalzession) zur Nichtigkeit, wenn der Sicherungsvertrag keine ausdrückliche Freigabeklausel enthält?\n\n1. Anfängliche Übersicherung:\nSteht bereits bei Vertragsschluss fest, dass der realisierbare Wert der Sicherheiten die Forderung unangemessen übersteigt → Nichtigkeit nach § 138 Abs. 1 BGB.\n\n2. Nachträgliche Übersicherung (Großer Senat BGHZ 137, 212):\nFührt NICHT zur Nichtigkeit (selbst ohne ausdrückliche Freigabeklausel in AGB)! Aus der treuhänderischen Natur der Sicherungsabrede folgt kraft Gesetzes ein ermessensunabhängiger Freigabeanspruch des Sicherungsgebers, sobald der realisierbare Wert der Sicherheiten 110 % (bzw. der Schätzwert 150 %) der gesicherten Forderungen nicht nur vorübergehend überschreitet.",
      "source": "§§ 138 Abs. 1, 307, 157 BGB; BGHZ 137, 212 (GS); Bitter/Linardatos, Skript Schuldrecht AT (S. 60–61)"
    },
    {
      "id": "ks_st_07",
      "title": "Rückfall des Sicherungseigentums (auflösende Bedingung vs. Rückübereignung) & Zwangsvollstreckung",
      "body": "Problem: Fällt das Sicherungseigentum bei Tilgung der gesicherten Forderung automatisch an den Sicherungsgeber zurück, und welche Rechte hat der Sicherungsnehmer bei Pfändung durch Drittgläubiger?\n\n1. Rückfall des Eigentums:\nNach h.M. ist die Sicherungsübereignung im Zweifel NICHT auflösend bedingt (§ 158 Abs. 2 BGB), sondern unbedingt (fiduziarisch) → Sicherungsgeber hat nach Tilgung lediglich einen schuldrechtlichen Rückübereignungsanspruch aus der Sicherungsabrede.\n\n2. Zwangsvollstreckung & Insolvenz:\n- Einzelzwangsvollstreckung durch Drittgläubiger des Sicherungsgebers: Nach h.M. hat der Sicherungsnehmer die Drittwiderspruchsklage (§ 771 ZPO – nicht bloß § 805 ZPO!), da er Volleigentümer ist.\n- Insolvenz des Sicherungsgebers: Wegen wirtschaftlicher Vergleichbarkeit mit dem Pfandrecht kein Aussonderungsrecht (§ 47 InsO), sondern nur Absonderungsrecht (§ 51 Nr. 1 InsO).",
      "source": "§§ 929, 930, 158 Abs. 2 BGB, §§ 771, 805 ZPO, § 51 Nr. 1 InsO; Repetitorium Hofmann, Skript Sachenrecht 1 (Lerneinheit 3)"
    },
    {
      "id": "ks_st_08",
      "title": "Anwartschaftsrecht: Direkterwerb vs. Durchgangserwerb & gutgläubiger Zweiterwerb",
      "body": "1. Direkterwerb vs. Durchgangserwerb bei Bedingungseintritt:\nHat der Vorbehaltskäufer sein Anwartschaftsrecht (z. B. zur Sicherheit) an einen Dritten übertragen und zahlt später die letzte Rate, erwirbt der Dritte das Vollrecht nach h.M. direkt ohne juristische Sekunde beim Vorbehaltskäufer (Schutz vor Pfändung/Insolvenz beim Zwischenmann; a.A.: Durchgangserwerb).\n\n2. Gutgläubiger Zweiterwerb eines nicht bestehenden Anwartschaftsrechts:\n- Bestehendes AWR von nichtberechtigtem Zwischenmann: Gutgläubiger Zweiterwerb analog §§ 932 ff. BGB möglich.\n- Gar nicht existentes AWR (z. B. kein EV vereinbart): Nach h.M. kein gutgläubiger Zweiterwerb des AWR, da ein nicht existierendes schuldrechtliches Recht nicht gutgläubig geschaffen werden kann!",
      "source": "§§ 929, 932 ff., 158 Abs. 1 BGB; Repetitorium Hofmann, Skript Sachenrecht 1 (Lerneinheit 3)"
    },
    {
      "id": "ks_st_09",
      "title": "Verarbeitungsklauseln (§ 950 BGB): Abdingbarkeit des Herstellerbegriffs?",
      "body": "Problem: Kann der Vorbehaltsverkäufer verhindern, dass sein Eigentum bei Weiterverarbeitung der gelieferten Rohstoffe durch den Käufer gemäß § 950 BGB untergeht?\n\n1. Mindermeinung:\n§ 950 BGB ist zwingendes Sachenrecht; wer Hersteller ist, bestimme allein die Verkehrsanschauung (Parteien könnten allenfalls eine antizipierte Sicherungsübereignung nach §§ 929, 930 BGB vereinbaren – Problem: Durchgangserwerb beim Käufer!).\n\n2. Rechtsprechung (BGHZ 20, 159) & h.M.:\nZwar ist § 950 BGB als Rechtsfolge zwingend, doch können die Parteien kraft der Verkehrsanschauung (Arbeit für einen anderen) vertraglich bestimmen, für wen verarbeitet wird → der Vorbehaltslieferant wird unmittelbar „Hersteller“ und erwirbt originär das Eigentum an der neuen Sache (kein Durchgangserwerb!).",
      "source": "§ 950 BGB; BGHZ 20, 159; Repetitorium Hofmann, Skript Sachenrecht 1 (Lerneinheit 3)"
    },
    {
      "id": "ks_st_10",
      "title": "Gutgläubiger Erwerb gesetzlicher Pfandrechte (§§ 647, 562, 1257, 1207 BGB)",
      "body": "Problem: Kann der Werkunternehmer (§ 647 BGB) oder Vermieter (§ 562 BGB) ein gesetzliches Pfandrecht gutgläubig erwerben, wenn die Sache nicht dem Besteller/Mieter gehört (z. B. Vorbehaltskäufer)?\n\n1. Mindermeinung:\nÜber die Verweisung des § 1257 BGB sei auch § 1207 BGB (gutgläubiger Pfandrechtserwerb) anwendbar.\n\n2. Herrschende Meinung & BGH (BGHZ 34, 122):\nKein gutgläubiger Erwerb gesetzlicher Pfandrechte! § 1257 BGB gilt nach seinem Wortlaut erst für ein bereits „kraft Gesetzes entstandenes“ Pfandrecht; zudem setzt gutgläubiger Erwerb ein Verkehrsgeschäft voraus. Schutz des Werkunternehmers aber über: (1) Erwerb am Anwartschaftsrecht, (2) vertragliches Pfandrecht in AGB (§§ 1207, 932 BGB), (3) Zurückbehaltungsrecht wegen notwendiger Verwendungen (§§ 994, 1000 BGB).",
      "source": "§§ 647, 562, 1257, 1207, 994, 1000 BGB; BGHZ 34, 122; Repetitorium Hofmann, Skript Schuldrecht BT 1 (S. 75–76)"
    },
    {
      "id": "ks_st_11",
      "title": "Forderungsauswechslung bei der Hypothek bei nichtigem Darlehen (§ 812 BGB)",
      "body": "Problem: Sichert eine für ein Darlehen (§ 488 BGB) bestellte Hypothek bei Nichtigkeit des Darlehensvertrags (z. B. nach §§ 104 Nr. 2, 105 Abs. 1 BGB) automatisch den bereicherungsrechtlichen Rückzahlungsanspruch (§ 812 Abs. 1 S. 1 Alt. 1 BGB)?\n\n1. Strenge Ansicht:\nWegen der Akzessorietät (§ 1113 BGB) entsteht ohne wirksame Darlehensforderung nur eine Eigentümergrundschuld (§§ 1163 Abs. 1 S. 1, 1177 Abs. 1 BGB).\n\n2. Herrschende Meinung:\nBejahung einer Forderungsauswechslung (Auslegung der Sicherungsabrede; Gedanke des § 1164 BGB) → Hypothek sichert § 812 BGB! Ausnahme: Der Nichtigkeitsgrund ergreift auch die Hypothekenbestellung selbst (z. B. Wucher nach § 138 Abs. 2 BGB).",
      "source": "§§ 1113, 1163, 1164, 812 BGB; Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 3 (S. 22–23)"
    },
    {
      "id": "ks_st_12",
      "title": "Gutgläubiger Zweiterwerb der Hypothek (§ 1138 BGB): Forderungsentkleidete Hypothek vs. Mitreißen der Forderung",
      "body": "Problem: Wie wirkt die Forderungsfiktion des § 1138 BGB beim gutgläubigen Zweiterwerb einer Hypothek (§§ 398, 1154, 1138, 892 BGB)?\n\n1. Forderung existiert gar nicht:\n§ 1138 BGB fingiert die Forderung nur zum Zwecke des Hypothekenerwerbs (kein gutgläubiger Forderungserwerb außer § 405 BGB!) → der Erwerber erhält eine „forderungsentkleidete Hypothek“ (nur Vollstreckung nach § 1147 BGB, keine persönliche Klage gegen den Schuldner).\n\n2. Forderung existiert, steht aber einem Dritten zu (z. B. nichtige Zwischenabtretung):\nNach h.M. wird die bestehende Forderung mit dem gutgläubigen Erwerb der Hypothek vom Altgläubiger „mitgerissen“ und wieder mit der Hypothek vereinigt (Vermeidung von Gläubigerverdoppelung; Altgläubiger könnte Forderung wegen §§ 1160, 1161 BGB ohnehin nicht durchsetzen).",
      "source": "§§ 1138, 892, 1154, 1160, 1161 BGB; Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 3 (S. 23–24)"
    },
    {
      "id": "ks_st_13",
      "title": "Anwartschaftsrecht im Haftungsverband (§ 1120 BGB analog) & Bösgläubigkeitsfiktion (§ 23 Abs. 2 S. 2 ZVG)",
      "body": "1. Anwartschaftsrecht im Haftungsverband:\nErwirbt der Grundstückseigentümer Zubehör unter EV und sicherungsübereignet sein AWR weiter (Direkterwerb beim Dritten!), fällt nach h.M. bereits das AWR als „wesensgleiches Minus“ analog § 1120 BGB in den Haftungsverband; die Haftung setzt sich nach Erstarkung zum Vollrecht beim Dritten fort. Eine Aufhebung des AWR bedarf nach h.M. zwar keiner Zustimmung nach § 1276 analog, unterliegt aber § 138 Abs. 1 BGB.\n\n2. Enthaftung nach Beschlagnahme (§ 1121 Abs. 2 S. 2 BGB i.V.m. § 23 Abs. 2 S. 2 ZVG):\nWurde Zubehör vor Beschlagnahme sicherungsübereignet (ohne Entfernung), aber erst danach abgeholt, fingiert § 23 Abs. 2 S. 2 ZVG ab Eintragung des Versteigerungsvermerks unwiderleglich die Bösgläubigkeit des Erwerbers → keine Enthaftung!",
      "source": "§§ 1120 analog, 1121 Abs. 2 S. 2, 138 BGB, § 23 Abs. 2 S. 2 ZVG; Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 4 (S. 33–35)"
    },
    {
      "id": "ks_st_14",
      "title": "Zahlung auf die Sicherungsgrundschuld: § 1143 BGB analog vs. Rückübertragungsanspruch",
      "body": "Problem: Geht die Sicherungsgrundschuld bei Zahlung auf das Darlehen automatisch auf den Eigentümer über?\n\n1. Eigentümer = persönlicher Schuldner:\n- Einmalige Gesamtzahlung: Nach h.M. Zahlung auf Forderung UND Grundschuld → automatischer Übergang der Grundschuld nach § 1143 BGB analog (a.A.: §§ 1168, 1171 BGB analog).\n- Ratenzahlung (auch letzte Rate!) oder Bank-AGB: Nach h.M. Zahlung nur auf Forderung → kein automatischer Übergang, sondern schuldrechtlicher Rückübertragungsanspruch aus dem Sicherungsvertrag (a.A.: § 812 Abs. 1 S. 2 Alt. 1 BGB).\n\n2. Eigentümer und Schuldner personenverschieden:\nZahlt Schuldner → Rückübertragungsanspruch des Eigentümers aus Sicherungsvertrag. Zahlt Eigentümer → Grundschuld geht nach § 1143 BGB analog auf ihn über + Anspruch auf Abtretung der Forderung!",
      "source": "§§ 1191, 1192, 1143 analog, 812 BGB; Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 5 (S. 41–43)"
    },
    {
      "id": "ks_st_15",
      "title": "Isolierte Abtretung von Sicherungsgrundschuld und Forderung (§ 1192 Abs. 1a, §§ 404, 406 BGB)",
      "body": "Problem: Die Bank verstößt gegen ein Trennungsverbot im Sicherungsvertrag und überträgt die Sicherungsgrundschuld an A sowie die Darlehensforderung an B. Beide Verfügungen sind nach § 137 S. 1 BGB wirksam! Wie wird der Eigentümer-Schuldner vor doppelter Inanspruchnahme geschützt?\n\n1. Gegenüber Grundschulderwerber A (§ 1192 Abs. 1a BGB):\nNach § 1192 Abs. 1a S. 1 Hs. 2 BGB ist der gutgläubige einredefreie Erwerb (§ 1157 S. 2 BGB) für Einreden aus dem Sicherungsvertrag ausgeschlossen! Der Eigentümer kann A jederzeit entgegenhalten, dass der Sicherungsfall nicht eingetreten bzw. das Darlehen getilgt ist.\n\n2. Gegenüber Forderungserwerber B (§§ 404, 406 BGB):\nZug-um-Zug-Einrede auf Rückgewähr der Grundschuld (§ 404 BGB); bei laufenden Raten Aufrechnung (§ 406 BGB) mit Schadensersatzanspruch aus § 280 Abs. 1 BGB gegen die vertragsbrüchige Altbank!",
      "source": "§§ 1192 Abs. 1a, 1157, 137, 404, 406, 280 Abs. 1 BGB; Repetitorium Hofmann, Skript Sachenrecht 3 (5. Aufl. 2023), Lerneinheit 5 (S. 43–45)"
    }
  ]
};

  const ZPO_SEED = {
  "schemata": [
    {
      "id": "zpo2_sc_01",
      "title": "Allgemeine Zwangsvollstreckungsvoraussetzungen (vor § 704 ZPO)",
      "body": "I. Ordnungsgemäßer Vollstreckungsantrag (Dispositionsmaxime)\n  1. Antrag des Gläubigers an das zuständige Vollstreckungsorgan (Prozesshandlung; Erfordernis der allgemeinen Prozesshandlungsvoraussetzungen)\n\nII. Allgemeine Verfahrensvoraussetzungen\n  1. Funktionelle Zuständigkeit des Vollstreckungsorgans:\n    a) Gerichtsvollzieher (§ 753 ZPO): Bewegliche Sachen, Herausgabe von Sachen/Räumung\n    b) Vollstreckungsgericht (§ 764 ZPO – AG am Wohnsitz des Schuldners): Forderungen/Rechte (§ 828 ZPO), Zwangsversteigerung/-verwaltung\n    c) Prozessgericht 1. Instanz: Vertretbare/unvertretbare Handlungen, Duldungen, Unterlassungen (§§ 887–890 ZPO)\n    d) Grundbuchamt: Zwangssicherungshypothek (§ 867 ZPO)\n  2. Örtliche Zuständigkeit, Parteifähigkeit, Prozessfähigkeit, Prozessführungsbefugnis\n\nIII. Allgemeine Vollstreckungsvoraussetzungen (§ 750 ZPO – „Titel, Klausel, Zustellung“)\n  1. Vollstreckungstitel (§ 704 ZPO: rechtskräftiges oder vorläufig vollstreckbares Endurteil; § 794 ZPO: z. B. Prozessvergleich Nr. 1, Vollstreckungsbescheid Nr. 4, notarielle Urkunde Nr. 5) mit hinreichend bestimmtem, vollstreckungsfähigem Inhalt\n  2. Vollstreckungsklausel (§§ 724, 725 ZPO – amtliches Zeugnis der Vollstreckbarkeit; einfache Klausel vs. qualifizierte Klausel §§ 726, 727 ZPO; Ausnahmen ohne Klausel z. B. Vollstreckungsbescheid § 796 Abs. 1, Arrest/e.V. § 929 Abs. 1 ZPO!)\n  3. Zustellung des Titels (spätestens gleichzeitig mit Beginn der Zwangsvollstreckung, § 750 Abs. 1 ZPO; bei qualifizierter Klausel auch Zustellung der Klausel und Urkunden, § 750 Abs. 2 ZPO!)\n\nIV. Ggf. besondere Vollstreckungsvoraussetzungen & keine Vollstreckungshindernisse\n  1. Eintritt eines Kalendertags (§ 751 Abs. 1), Nachweis Sicherheitsleistung (§ 751 Abs. 2), Zug-um-Zug-Angebot (§ 756 ZPO)\n  2. Keine Hindernisse: Keine Einstellung nach § 775 ZPO, kein Insolvenzverfahren (§ 89 InsO), kein wirksamer Vollstreckungsbeschränkungsvertrag",
      "source": "§§ 704, 724–727, 750–756, 764, 775, 794 ZPO, § 89 InsO; Gomille, Vorlesung ZPO (WS 2020/2021), Kap. 13 (S. 280–289)"
    },
    {
      "id": "zpo_sc_01",
      "title": "Arrest (§§ 916 ff. ZPO)",
      "body": "I. Zulässigkeit des Arrestgesuchs (§§ 916 ff. ZPO)\n  1. Statthaftigkeit: Sicherung der Zwangsvollstreckung wegen einer Geldforderung oder eines Anspruchs, der in eine Geldforderung übergehen kann (§ 916 Abs. 1 ZPO – Abgrenzung zur einstweiligen Verfügung § 935 ZPO!)\n  2. Zuständigkeit des Arrestgerichts (§ 919 ZPO – ausschließliche Zuständigkeit nach § 802 ZPO!): Wahlrecht zwischen Gericht der Hauptsache und Amtsgericht der belegenen Sache bzw. des persönlichen Aufenthalts\n  3. Ordnungsgemäßes Arrestgesuch (§ 920 Abs. 1 ZPO: Bezeichnung von Anspruch, Geldbetrag und Arrestgrund; kein Anwaltszwang nach § 78 Abs. 3 ZPO beim Antrag zu Protokoll)\n  4. Allgemeine Prozessvoraussetzungen und allgemeines Rechtsschutzbedürfnis (fehlt bei bereits vorhandenem vollstreckbarem Titel!)\n\nII. Begründetheit des Arrestgesuchs (§§ 916–918, 920 Abs. 2 ZPO)\n  1. Arrestanspruch: Bestehen einer Geldforderung oder eines in Geld übergehenden Anspruchs (§ 916 ZPO; auch betagt oder bedingt, Abs. 2)\n  2. Arrestgrund (Eilbedürftigkeit):\n    a) Dinglicher Arrest (§ 917 ZPO): Besorgnis, dass ohne Verhängung die Vollstreckung des Urteils vereitelt oder wesentlich erschwert würde (z. B. Beiseiteschaffen von Vermögen; Auslandsvollstreckung nach Abs. 2)\n    b) Persönlicher Arrest (§ 918 ZPO): Nur subsidiär erforderlich zur Sicherung der gefährdeten Zwangsvollstreckung\n  3. Glaubhaftmachung (§ 920 Abs. 2 i.V.m. § 294 ZPO): Überwiegende Wahrscheinlichkeit genügt (auch eidesstattliche Versicherung zulässig; ggf. Sicherheitsleistung nach § 921 ZPO)\n\nIII. Entscheidung, Rechtsbehelfe & Vollziehung\n  1. Entscheidung durch Beschluss (ohne mündliche Verhandlung → Widerspruch § 924 ZPO) oder Endurteil (nach mündlicher Verhandlung → Berufung)\n  2. Vollziehungsfrist: 1 Monat ab Verkündung/Zustellung (§ 929 Abs. 2 ZPO!); verschuldensunabhängiger Schadensersatz bei ungerechtfertigtem Arrest (§ 945 ZPO!)",
      "source": "§§ 916–934, 945 ZPO; Gomille, Vorlesung ZPO (WS 2020/2021), Kap. 12 IV. 1.; Musielak/Voit, Grundkurs ZPO, § 12"
    },
    {
      "id": "zpo2_sc_02",
      "title": "Begründetheit der Einziehungsklage nach Forderungspfändung (§§ 829, 835 ZPO)",
      "body": "I. Vorbemerkung (Zulässigkeit der Einziehungsklage)\n  1. Klage des Vollstreckungsgläubigers gegen den Drittschuldner auf Zahlung der gepfändeten Forderung (normale Leistungsklage vor dem zuständigen Prozessgericht; Prozessführungsbefugnis als gesetzlicher Prozessstandschafter folgt aus dem Überweisungsbeschluss nach § 835 Abs. 1 Alt. 1 ZPO!)\n\nII. Begründetheit der Einziehungsklage\n  1. Wirksame Pfändung und Überweisung zur Einziehung (§§ 829, 835 Abs. 1 Alt. 1 ZPO – Einziehungsberechtigung!):\n    a) Wirksamer Pfändungsbeschluss (§ 829 Abs. 1 ZPO: Arrestatorium an Drittschuldner + Inhibitorium an Schuldner) – zugestellt an Drittschuldner (§ 829 Abs. 3 ZPO!)\n    b) Wirksamer Überweisungsbeschluss zur Einziehung (§ 835 Abs. 1 Alt. 1 ZPO – zugestellt an Drittschuldner!)\n    c) Keine Nichtigkeit der Beschlüsse (bloße Anfechtbarkeit wegen Verfahrensfehlern ist für die Einziehungsklage unbeachtlich – Bindung an wirksame Verstrickung! Nichtigkeit nur bei gravierenden Mängeln wie fehlendem Titel oder funktioneller Unzuständigkeit)\n    d) Vor Erlass des Überweisungsbeschlusses (§ 835 ZPO): Einziehungsklage mangels Einziehungsbefugnis unbegründet (bzw. unzulässig mangels Prozessführungsbefugnis)!\n  2. Bestehen und Durchsetzbarkeit der gepfändeten Forderung des Vollstreckungsschuldners gegen den Drittschuldner:\n    a) Wirksame Entstehung der Forderung (z. B. § 433 Abs. 2, § 611a BGB)\n    b) Kein Erlöschen vor Zustellung des Pfändungsbeschlusses (Leistung an Schuldner nach Zustellung des Arrestatoriums ist gegenüber Gläubiger unwirksam, §§ 829 Abs. 1 S. 1 ZPO, 135, 136 BGB!)\n    c) Keine entgegenstehenden Einwendungen/Einreden des Drittschuldners (§ 404 BGB analog; Aufrechnung nur unter den Grenzen des § 392 BGB!)",
      "source": "§§ 829, 835, 836 ZPO, §§ 135, 136, 392, 404 BGB; Gomille, Vorlesung ZPO (WS 2020/2021), Kap. 15 II. (S. 303–308)"
    },
    {
      "id": "zpo_sc_02",
      "title": "Berufung (§§ 511 ff. ZPO)",
      "body": "I. Zulässigkeit der Berufung (§ 522 Abs. 1 ZPO)\n  1. Statthaftigkeit (§ 511 Abs. 1 ZPO): Endurteil des ersten Rechtszugs (nicht gegen 1. VU wegen § 514 Abs. 1 ZPO; wohl aber gegen 2. VU beschränkt auf fehlende Säumnis, § 514 Abs. 2 ZPO!)\n  2. Berufungssumme oder Zulassung (§ 511 Abs. 2 ZPO): Wert des Beschwerdegegenstands übersteigt 600 € (Nr. 1) ODER erstinstanzliches Gericht hat Berufung zugelassen (Nr. 2)\n  3. Beschwer des Berufungsklägers: Formelle Beschwer (Abweichung der Entscheidung vom eigenen Antrag) beim Kläger; materielle Beschwer genügt beim Beklagten\n  4. Zuständiges Berufungsgericht: Landgericht gegen AG-Urteile (§ 72 GVG); Oberlandesgericht gegen LG-Urteile (§ 119 Abs. 1 Nr. 2 GVG)\n  5. Form und Frist:\n    a) Berufungseinlegung (§§ 517, 519 ZPO): Schriftlich durch Rechtsanwalt (§ 78 Abs. 1 ZPO) binnen 1 Monats nach Zustellung des vollständigen Urteils (max. 5 Monate nach Verkündung)\n    b) Berufungsbegründung (§ 520 ZPO): Binnen 2 Monaten nach Urteilszustellung\n  6. Kein Verzicht (§ 515 ZPO) und keine Rücknahme (§ 516 ZPO)\n\nII. Begründetheit der Berufung (§§ 513, 529, 531 ZPO)\n  1. Fehlerhafte Entscheidung der Vorinstanz (§ 513 Abs. 1 ZPO):\n    a) Rechtsverletzung (§§ 513 Abs. 1 Alt. 1, 546 ZPO – falsche oder unterbliebene Anwendung einer Rechtsnorm), die für das Urteil kausal war ODER\n    b) Nach § 529 ZPO zugrunde zu legende Tatsachen rechtfertigen eine andere Entscheidung (§ 513 Abs. 1 Alt. 2 ZPO – gebundene Tatsachenfeststellung; neue Angriffs-/Verteidigungsmittel nur unter engen Grenzen des § 531 Abs. 2 ZPO!)\n  2. Entscheidung (§ 538 ZPO): Grundsätzlich eigene Sachentscheidung des Berufungsgerichts (Zurückverweisung nur in Ausnahmefällen des § 538 Abs. 2 ZPO); kein Verbot der Schlechterstellung (reformatio in peius) über Antrag hinaus (§ 528 ZPO)",
      "source": "§§ 511–541 ZPO; Gomille, Vorlesung ZPO (WS 2020/2021), Kap. 10 II. (S. 248–256)"
    },
    {
      "id": "zpo2_sc_03",
      "title": "Drittwiderspruchsklage (§ 771 ZPO)",
      "body": "I. Zulässigkeit der Drittwiderspruchsklage (§ 771 ZPO)\n  1. Statthaftigkeit: Dritter macht ein die Veräußerung hinderndes materielles Recht am konkreten Vollstreckungsgegenstand geltend (Abgrenzung zu § 766 ZPO: Verfahrensfehler; § 767 ZPO: Einwendungen des Schuldners; § 805 ZPO: besitzloses Pfand-/Vorzugsrecht!)\n  2. Zuständigkeit: Ausschließliche örtliche Zuständigkeit des Gerichts, in dessen Bezirk die Zwangsvollstreckung erfolgt (§§ 771 Abs. 1, 802 ZPO); sachlich nach §§ 23, 71 GVG (Streitwert § 6 ZPO!)\n  3. Parteien & Prozessführungsbefugnis: Dritter gegen Vollstreckungsgläubiger (bei Vollstreckung wegen fremder Schuld gegen falschen Schuldner: nicht § 771, sondern § 766 ZPO!)\n  4. Rechtsschutzbedürfnis: Ab Beginn (oder konkretem Bevorstehen) bis zur vollständigen Beendigung der Zwangsvollstreckung (danach nur noch verlängerte Klage / § 812 Abs. 1 S. 1 Alt. 2 BGB auf Erlösherausgabe!)\n\nII. Begründetheit der Drittwiderspruchsklage (§ 771 Abs. 1 ZPO)\n  1. Ein die Veräußerung hinderndes Recht des Klägers am Vollstreckungsgegenstand (wäre eine fiktive Veräußerung durch den Schuldner rechtswidrig gegenüber dem Kläger?):\n    a) Eigentum (auch Miteigentum, Vorbehaltseigentum und nach h.M. Sicherungseigentum!), Anwartschaftsrecht, Inhaberschaft an gepfändeter Forderung\n    b) Dingliche Nutzungsrechte (z. B. Nießbrauch) sowie besitzgebundene Pfandrechte (§ 1205 BGB – besitzlose Pfandrechte wie § 562 BGB nur § 805 ZPO!)\n    c) Schuldrechtliche Herausgabeansprüche (z. B. Vermieter § 546 BGB – aber nicht bloße Verschaffungsansprüche wie § 433 Abs. 1 S. 1 BGB!)\n  2. Keine rechtsvernichtenden Einwendungen des Beklagten (§ 242 BGB):\n    a) Dritter haftet selbst für die titulierte Schuld (z. B. als Bürge/Gesamtschuldner)\n    b) Anfechtbarkeit des Rechtserwerbs nach dem AnfG (Gläubigeranfechtung)\n    c) Besseres Recht des Vollstreckungsgläubigers (z. B. Gegenstand gehört zum Haftungsverband seiner Hypothek nach § 1120 BGB!)",
      "source": "§§ 771, 802, 805 ZPO; Gomille, Vorlesung ZPO (WS 2020/2021), Kap. 15 III. 4. & V. (S. 309–312, 323–324)"
    },
    {
      "id": "zpo_sc_03",
      "title": "Einstweilige Verfügung (§§ 935 ff. ZPO)",
      "body": "I. Zulässigkeit des Antrags (§§ 935, 936, 916 ff. ZPO)\n  1. Statthaftigkeit: Vorläufiger Rechtsschutz für Individualansprüche (alle nicht auf Geld gerichteten Ansprüche – Abgrenzung zum Arrest § 916 ZPO!):\n    a) Sicherungsverfügung (§ 935 ZPO): Sicherung eines bestehenden Individualanspruchs (z. B. Vormerkung § 885 BGB)\n    b) Regelungsverfügung (§ 940 ZPO): Einstweilige Regelung eines streitigen Rechtsverhältnisses zur Abwendung wesentlicher Nachteile (z. B. Unterlassung im Wettbewerbs-/Äußerungsrecht)\n    c) Leistungsverfügung (gewohnheitsrechtlich / § 940 ZPO analog): Ausnahmsweise vorläufige Befriedigung (z. B. Notunterhalt, Existenzgefährdung – Durchbrechung des Verbots der Vorwegnahme der Hauptsache!)\n  2. Zuständigkeit: Gericht der Hauptsache (§§ 937 Abs. 1, 943, 802 ZPO – in dringenden Fällen auch AG der belegenen Sache, § 942 ZPO)\n  3. Ordnungsgemäßer Antrag (§§ 936, 920 ZPO) und Rechtsschutzbedürfnis\n\nII. Begründetheit des Antrags (§§ 935, 936, 940, 920 Abs. 2 ZPO)\n  1. Verfügungsanspruch: Bestehen eines materiell-rechtlichen Individualanspruchs (bzw. Rechtsverhältnisses)\n  2. Verfügungsgrund: Objektive Dringlichkeit / Gefahr der Rechtsvereitelung (§ 935) bzw. Notwendigkeit zur Abwendung wesentlicher Nachteile (§ 940 ZPO – entfällt bei eigener Selbstwiderlegung durch langes Zuwarten!)\n  3. Glaubhaftmachung von Verfügungsanspruch und -grund (§§ 936, 920 Abs. 2, 294 ZPO)\n  4. Ermessen des Gerichts bzgl. der konkreten Anordnung (§ 938 ZPO – grds. keine Vorwegnahme der Hauptsache!)\n\nIII. Entscheidung, Vollziehung & Schadensersatz\n  1. Beschluss (bei Dringlichkeit ohne mündliche Verhandlung, § 937 Abs. 2 → Widerspruch § 924 ZPO) oder Urteil (→ Berufung)\n  2. Vollziehungsfrist: 1 Monat (§§ 936, 929 Abs. 2 ZPO); verschuldensunabhängige Haftung bei anfänglich ungerechtfertigter Verfügung (§ 945 ZPO!)",
      "source": "§§ 935–945 ZPO; Gomille, Vorlesung ZPO (WS 2020/2021), Kap. 12 IV. 2.; Musielak/Voit, Grundkurs ZPO, § 12"
    },
    {
      "id": "zpo2_sc_04",
      "title": "Klage auf vorzugsweise Befriedigung (§ 805 ZPO)",
      "body": "I. Zulässigkeit der Klage (§ 805 ZPO)\n  1. Statthaftigkeit: Dritter ist Inhaber eines besitzlosen Pfand- oder Vorzugsrechts an einer gepfändeten Sache und verlangt vorrangige Befriedigung aus dem Versteigerungserlös (Abgrenzung zu § 771 ZPO: Der nichtbesitzende Pfandgläubiger kann die Verwertung nicht verhindern, § 805 Abs. 1 Hs. 1 ZPO!)\n  2. Zuständigkeit: Ausschließliche örtliche Zuständigkeit des Vollstreckungsgerichts bzw. des übergeordneten Landgerichts je nach Streitwert (§§ 805 Abs. 2, 802 ZPO, §§ 23, 71 GVG)\n  3. Parteien: Inhaber des Pfand-/Vorzugsrechts gegen Vollstreckungsgläubiger (auch gegen Schuldner möglich, § 805 Abs. 3 ZPO)\n  4. Rechtsschutzbedürfnis: Ab wirksamer Pfändung bis zur Auskehrung des Versteigerungserlöses an den Vollstreckungsgläubiger (danach § 812 Abs. 1 S. 1 Alt. 2 BGB!)\n\nII. Begründetheit der Klage (§ 805 Abs. 1 ZPO)\n  1. Wirksames besitzloses Pfand- oder Vorzugsrecht des Klägers an der gepfändeten Sache (Hauptfälle: Vermieterpfandrecht § 562 BGB, Verpächterpfandrecht § 581 Abs. 2, § 592 BGB; nach Mindermeinung auch Sicherungseigentum – h.M. gewährt dort aber § 771 ZPO!)\n  2. Vorrang des Pfand-/Vorzugsrechts gegenüber dem Pfändungspfandrecht des Beklagten (§ 804 Abs. 2, 3 ZPO – Prioritätsprinzip: Recht des Klägers entstand vor der Pfändung!)\n  3. Keine Einwendungen des Beklagten (z. B. Anfechtbarkeit nach AnfG, Erlöschen nach § 562a BGB)\n\nIII. Rechtsfolge\n  1. Verurteilung des Beklagten, die vorrangige Auszahlung des Versteigerungserlöses in Höhe der gesicherten Forderung an den Kläger zu dulden (§ 805 Abs. 1, 4 ZPO)",
      "source": "§§ 805, 804, 802 ZPO, § 562 BGB; Gomille, Vorlesung ZPO (WS 2020/2021), Kap. 15 V. (S. 324–325)"
    },
    {
      "id": "zpo_sc_04",
      "title": "Klageänderung (§§ 263, 264 ZPO)",
      "body": "I. Vorliegen einer Klageänderung\n  1. Nachträgliche Änderung des Streitgegenstands nach Eintritt der Rechtshängigkeit (§ 261 Abs. 1 ZPO) – d. h. Änderung von Klageantrag und/oder Lebenssachverhalt\n  2. Abgrenzung zu privilegierter Änderung nach § 264 ZPO (kraft Gesetzes KEINE Klageänderung → stets zulässig!):\n    a) Bloße Ergänzung/Berichtigung tatsächlicher oder rechtlicher Ausführungen (Nr. 1)\n    b) Erweiterung oder Beschränkung des Klageantrags (Nr. 2)\n    c) Übergang auf anderen Gegenstand / Interesse wegen späterer Veränderung (Nr. 3 – z. B. von Herausgabe auf Schadensersatz wegen Untergangs!)\n\nII. Zulässigkeit der Klageänderung (§ 263 ZPO)\n  1. Einwilligung des Beklagten (§ 263 Alt. 1 ZPO) – wird vermutet bei rügeloser Einlassung auf die geänderte Klage (§ 267 ZPO!) ODER\n  2. Sachdienlichkeit (§ 263 Alt. 2 ZPO): Prozessökonomische Vermeidung eines neuen Rechtsstreits, wenn der bisherige Streitstoff im Wesentlichen verwertbar bleibt\n  3. In der Berufungsinstanz zusätzlich § 533 ZPO (Einwilligung/Sachdienlichkeit UND Stützung auf Tatsachen des § 529 ZPO!)\n\nIII. Rechtsfolge\n  1. Bei Zulässigkeit: Gericht entscheidet über den geänderten Antrag (alter Antrag entfällt mit Wirkung ex tunc)\n  2. Bei Unzulässigkeit: Abweisung des neuen Antrags als unzulässig (Entscheidung über den alten Antrag, sofern nicht zurückgenommen)",
      "source": "§§ 263, 264, 267, 533 ZPO; Gomille, Vorlesung ZPO (WS 2020/2021), Kap. 4 VIII."
    },
    {
      "id": "zpo_sc_05",
      "title": "Mahnverfahren (§§ 688 ff. ZPO)",
      "body": "I. Zulässigkeit des Mahnantrags (§§ 688–691 ZPO)\n  1. Statthaftigkeit (§ 688 Abs. 1 ZPO): Anspruch auf Zahlung einer bestimmten Geldsumme in Euro\n  2. Kein Ausschlussgrund (§ 688 Abs. 2 ZPO – insb. keine Abhängigkeit von noch nicht erbrachter Gegenleistung, Nr. 2!)\n  3. Zuständigkeit: Ausschließliche Zuständigkeit des Zentralen Mahngerichts (Amtsgericht am Sitz des Antragstellers, §§ 689 Abs. 2, 802 ZPO – Rechtspfleger/maschinelle Bearbeitung)\n  4. Ordnungsgemäßer Mahnantrag (§ 690 ZPO – ohne Schlüssigkeitsprüfung!)\n\nII. Mahnbescheid und Widerspruch (§§ 692–696 ZPO)\n  1. Erlass und Zustellung des Mahnbescheids (§§ 692, 693 ZPO → Verjährungshemmung nach § 204 Abs. 1 Nr. 3 BGB, Rückwirkung § 167 ZPO!)\n  2. Widerspruch des Antragsgegners (§ 694 ZPO): Zulässig bis zum Erlass des Vollstreckungsbescheids (nicht an die 2-Wochen-Frist gebunden!) → auf Antrag Übergang ins streitige Verfahren (§ 696 ZPO)\n\nIII. Vollstreckungsbescheid und Einspruch (§§ 699, 700 ZPO)\n  1. Kein rechtzeitiger Widerspruch + Antrag auf Vollstreckungsbescheid (§ 699 ZPO, frühestens nach 2 Wochen) → Vollstreckungsbescheid steht einem vorläufig vollstreckbaren Versäumnisurteil gleich (§ 700 Abs. 1 ZPO, Titel nach § 794 Abs. 1 Nr. 4 ZPO!)\n  2. Rechtsbehelf gegen Vollstreckungsbescheid: Einspruch binnen 2 Wochen (§§ 700 Abs. 1, 338, 339 ZPO) → Abgabe an das Streitgericht (§ 700 Abs. 3 ZPO)",
      "source": "§§ 688–703d ZPO; Gomille, Vorlesung ZPO (WS 2020/2021), Kap. 12 II. (S. 274–276)"
    },
    {
      "id": "zpo2_sc_05",
      "title": "Mobiliarpfändung und Entstehung des Pfändungspfandrechts (§§ 803, 804, 808 ZPO)",
      "body": "I. Wirksame Verstrickung (öffentlich-rechtliche Beschlagnahme)\n  1. Wesentliche Verfahrensvoraussetzungen: Zuständiges Vollstreckungsorgan (Gerichtsvollzieher § 753), Vorliegen eines wirksamen Vollstreckungstitels, wesentliche Form der Pfändung gewahrt (§ 808 ZPO: Inbesitznahme oder Pfandsiegel bei beweglichen Sachen im Gewahrsam des Schuldners; bei Drittgewahrsam nur bei Herausgabebereitschaft, § 809 ZPO!)\n  2. Folge: Staatliche Beschlagnahme (Verstrickung) tritt auch bei einfachen Verfahrensfehlern (z. B. Verstoß gegen § 811 ZPO) oder bei schuldnerfremden Sachen ein! (Nichtigkeit nur bei extrem schweren Mängeln, z. B. kein Titel, kein Pfandsiegel)\n\nII. Entstehung des Pfändungspfandrechts (§ 804 Abs. 1 ZPO)\n  1. Nach h.M. (gemischte öffentlich-rechtlich/privatrechtliche Theorie) sind kumulativ erforderlich:\n    a) Wirksame staatliche Verstrickung (öffentlich-rechtliches Element)\n    b) Eigentum des Vollstreckungsschuldners an der gepfändeten Sache (privatrechtliches Element – KEIN gutgläubiger Erwerb des Pfändungspfandrechts!)\n    c) Bestehen der zu vollstreckenden materiellen Forderung (umstritten; nach rein öffentlich-rechtlicher Theorie entbehrlich!)\n    d) Einhaltung der wesentlichen Pfändungsvorschriften\n  2. Rechtsfolge: Gesetzliches Verwertungs- und Vorzugsrecht (§ 804 Abs. 2, 3 ZPO – Prioritätsprinzip); Verwertung durch öffentliche Versteigerung (§§ 814, 817 ZPO – hoheitliche Übereignung durch Ablieferung verschafft Eigentum auch an schuldnerfremden Sachen!)",
      "source": "§§ 803, 804, 808, 809, 814, 817 ZPO; Gomille, Vorlesung ZPO (WS 2020/2021), Kap. 15 I. (S. 297–303)"
    },
    {
      "id": "zpo_sc_06",
      "title": "Stufenklage (§ 254 ZPO)",
      "body": "I. Systematik und Zulässigkeit der Stufenklage (§ 254 ZPO)\n  1. Sonderfall der objektiven Klagenhäufung (§ 260 ZPO): Verbindung eines vorbereitenden Auskunftsantrags (1. Stufe), ggf. Antrags auf Abgabe einer eidesstattlichen Versicherung (2. Stufe, §§ 259, 260 BGB) und eines noch unbezifferten Leistungsantrags (3. Stufe – Ausnahme vom Bestimmtheitsgebot des § 253 Abs. 2 Nr. 2 ZPO!)\n  2. Allgemeine Prozessvoraussetzungen und § 260 ZPO (insb. Zuständigkeit: Streitwert richtet sich nach dem höchsten Einzelanspruch – regelmäßig dem geschätzten Leistungsanspruch, § 44 GKG!)\n  3. Besonderes Verhältnis der Stufen: Der Auskunftsanspruch muss gerade als Hilfsmittel zur Bezifferung des Leistungsanspruchs dienen (unzulässig, wenn Auskunft nur der Ausforschung dient, ob überhaupt ein Anspruch besteht!)\n\nII. Gestuftes Prüfungs- und Entscheidungsverfahren\n  1. 1. Stufe (Auskunft): Prüfung des materiell-rechtlichen Auskunftsanspruchs (z. B. §§ 2314, 666, 260 BGB) → Teilurteil (§ 301 ZPO) auf Auskunftserteilung\n  2. 2. Stufe (Eidesstattliche Versicherung): Bei begründetem Zweifel an der Sorgfalt der Auskunft (§§ 259 Abs. 2, 260 Abs. 2 BGB) → Teilurteil\n  3. 3. Stufe (Leistung): Nach Auskunftserteilung Bezifferung des Leistungsantrags durch den Kläger → Schlussurteil (Rechtshängigkeit und Verjährungshemmung nach § 204 Abs. 1 Nr. 1 BGB treten für den Leistungsanspruch bereits mit Erhebung der Stufenklage ein!)\n  4. Besonderheit: Steht schon auf 1. Stufe fest, dass der Hauptanspruch gar nicht besteht, kann die gesamte Stufenklage sogleich durch Endurteil abgewiesen werden!",
      "source": "§§ 254, 253 Abs. 2 Nr. 2, 260, 301 ZPO; Musielak/Voit, Grundkurs ZPO, § 3; Zöller/Greger, ZPO, § 254"
    },
    {
      "id": "zpo_sc_07",
      "title": "Versäumnisurteil gegen den Beklagten (§ 331 ZPO) & Einspruch (§§ 338 ff. ZPO)",
      "body": "I. Erlass eines echten Versäumnisurteils gegen den Beklagten (§ 331 ZPO)\n  1. Antrag des Klägers auf Erlass eines VU (§ 331 Abs. 1 S. 1 ZPO – Dispositionsmaxime!)\n  2. Zulässigkeit der Klage (alle Sachentscheidungsvoraussetzungen erfüllt)\n  3. Säumnis des Beklagten: Nichterscheinen im Termin (§ 331 Abs. 1), Nichtverhandeln (§ 333) oder Erscheinen ohne Anwalt im Anwaltsprozess (§ 78 Abs. 1 ZPO) bzw. Nichtanzeige der Verteidigungsbereitschaft im schriftlichen Vorverfahren (§ 331 Abs. 3 ZPO)\n  4. Kein Ausschlussgrund (§§ 335, 337 ZPO): Ordnungsgemäße und rechtzeitige Ladung, keine mangelnde Verschuldens-Verhinderung\n  5. Schlüssigkeit der Klage (§ 331 Abs. 1 S. 1, Abs. 2 ZPO): Das tatsächliche Vorbringen des Klägers gilt als zugestanden (Geständnisfiktion) und rechtfertigt den Klageantrag (bei Unschlüssigkeit: abweisendes unechtes VU!)\n\nII. Einspruchsverfahren (§§ 338–346 ZPO)\n  1. Zulässigkeit des Einspruchs (§ 341 ZPO):\n    a) Statthaftigkeit (§ 338 ZPO): Echtes Versäumnisurteil (oder Vollstreckungsbescheid, § 700 Abs. 1 ZPO; nicht gegen 2. VU, § 345 ZPO!)\n    b) Form (§ 340 Abs. 1, 2 ZPO): Einspruchsschrift beim Prozessgericht (Anwaltszwang bei LG!)\n    c) Frist (§ 339 Abs. 1 ZPO): 2 Wochen ab Zustellung des VU (Notfrist! Ggf. Wiedereinsetzung nach § 233 ZPO)\n  2. Wirkung zulässigen Einspruchs (§ 342 ZPO): Prozess wird in die Lage vor der Säumnis zurückversetzt\n  3. Begründetheit der Klage & Endurteil (§ 343 ZPO): Aufrechterhaltung des VU (wenn Klage zulässig und begründet) oder Aufhebung des VU und Klageabweisung (Kosten der Säumnis trägt stets der Säumige nach § 344 ZPO!)",
      "source": "§§ 330–346 ZPO; Gomille, Vorlesung ZPO (WS 2020/2021), Kap. 9 II. 7.–8."
    },
    {
      "id": "zpo2_sc_06",
      "title": "Vollstreckungsabwehrklage (§ 767 ZPO)",
      "body": "I. Zulässigkeit der Vollstreckungsabwehrklage (§ 767 ZPO)\n  1. Statthaftigkeit: Schuldner macht materiell-rechtliche Einwendungen gegen den titulierten Anspruch selbst geltend (Gestaltungsklage auf Unzulässigerklärung der Zwangsvollstreckung; Abgrenzung zu § 766 ZPO: Verfahrensfehler; § 732 / § 768 ZPO: Klauselfehler!)\n  2. Zuständigkeit: Ausschließliche Zuständigkeit des Prozessgerichts des ersten Rechtszugs (§§ 767 Abs. 1, 802 ZPO – bei notarieller Urkunde: Wohnsitz des Schuldners, § 797 Abs. 5 ZPO!)\n  3. Parteien & Rechtsschutzbedürfnis: Vollstreckungsschuldner gegen Vollstreckungsgläubiger; ab Vorliegen eines Titels bis zur vollständigen Beendigung der Zwangsvollstreckung (danach nur noch Rückforderungs-/Schadensersatzklage!)\n\nII. Begründetheit der Vollstreckungsabwehrklage (§ 767 Abs. 1, 2 ZPO)\n  1. Materiell-rechtliche Einwendung gegen den titulierten Anspruch:\n    a) Rechtsvernichtende Einwendung (z. B. Erfüllung § 362, Aufrechnung § 389, Erlass § 397, Rücktritt § 346, Anfechtung § 142 BGB) oder\n    b) Rechtshemmende Einrede (z. B. Stundung, Verjährung § 214 BGB)\n  2. Keine Präklusion (§ 767 Abs. 2 ZPO):\n    a) Bei Urteilen: Die Gründe, auf denen die Einwendung beruht, müssen erst NACH dem Schluss der letzten mündlichen Tatsachenverhandlung entstanden sein und nicht mehr durch Einspruch geltend gemacht werden können (bei Gestaltungsrechten str.: h.M. stellt auf objektive Entstehung der Gestaltungslage ab!)\n    b) Ausnahme: Keine Präklusion bei notariellen Urkunden (§ 797 Abs. 4 ZPO) und Prozessvergleichen (mangels Rechtskraft)! Bei Vollstreckungsbescheiden maßgeblicher Zeitpunkt: Zustellung (§ 796 Abs. 2 ZPO)\n  3. Ggf. Konzentrationsmaxime (§ 767 Abs. 3 ZPO – nur bei wiederholter § 767-Klage)\n\nIII. Rechtsfolge\n  1. Urteil erklärt die Zwangsvollstreckung aus dem Titel für unzulässig (beseitigt Vollstreckbarkeit, nicht aber die Rechtskraft des Titels; Einstellung nach § 775 Nr. 1 ZPO!)",
      "source": "§§ 767, 795, 796 Abs. 2, 797 Abs. 4, 5, 802 ZPO; Gomille, Vorlesung ZPO (WS 2020/2021), Kap. 9 & 15; Musielak/Voit, Grundkurs ZPO"
    },
    {
      "id": "zpo2_sc_07",
      "title": "Vollstreckungserinnerung (§ 766 ZPO)",
      "body": "I. Zulässigkeit der Vollstreckungserinnerung (§ 766 ZPO)\n  1. Statthaftigkeit: Rechtsbehelf gegen die Art und Weise der Zwangsvollstreckung oder das vom Gerichtsvollzieher zu beobachtende Verfahren (Verfahrensfehler! Abgrenzung: gegen Entscheidungen des Vollstreckungsgerichts ohne rechtliches Gehör § 766 ZPO, mit rechtlichem Gehör sofortige Beschwerde § 793 ZPO; bei materiellen Einwendungen § 767 / § 771 ZPO!)\n  2. Zuständigkeit: Ausschließliche Zuständigkeit des Vollstreckungsgerichts (§§ 766 Abs. 1, 764, 802 ZPO)\n  3. Form & Frist: Schriftlich oder zu Protokoll der Geschäftsstelle (§ 569 Abs. 2, 3 ZPO analog); grundsätzlich unbefristet!\n  4. Erinnerungsbefugnis: Schuldner (immer bei Eingriff in sein Vermögen), Gläubiger (bei Weigerung des GV, § 766 Abs. 2 ZPO) oder Dritter (nur bei Verletzung von Normen, die auch seinem Schutz dienen, z. B. § 809 ZPO Drittgewahrsam oder § 865 Abs. 2 ZPO Haftungsverband!)\n  5. Rechtsschutzbedürfnis: Von Beginn bis zur Beendigung der konkreten Vollstreckungsmaßnahme\n\nII. Begründetheit der Vollstreckungserinnerung\n  1. Maßnahme ist formell rechtswidrig wegen Fehlens einer allgemeinen/besonderen Vollstreckungsvoraussetzung (§§ 750 ff. ZPO), Vorliegens eines Vollstreckungshindernisses (§ 775 ZPO, § 89 InsO) oder Verletzung spezifischer Vollstreckungsvorschriften (z. B. §§ 803 Abs. 2, 808, 809, 811, 865 Abs. 2 ZPO)\n  2. Rechtsfolge: Beschluss des Vollstreckungsgerichts erklärt die konkrete Vollstreckungsmaßnahme für unzulässig und hebt sie auf (dagegen sofortige Beschwerde nach § 793 ZPO!)",
      "source": "§§ 764, 766, 793, 802, 808, 809, 811, 865 Abs. 2 ZPO; Gomille, Vorlesung ZPO (WS 2020/2021), Kap. 15 V. (S. 325–329)"
    },
    {
      "id": "zpo_sc_08",
      "title": "Vorverfahren im Urkundenprozess (§§ 592 ff. ZPO)",
      "body": "I. Zulässigkeit der Klage im Urkundenprozess (§§ 592, 593, 595, 597 Abs. 2 ZPO)\n  1. Allgemeine Sachentscheidungsvoraussetzungen (Zuständigkeit, Partei-/Prozessfähigkeit etc.)\n  2. Besondere Statthaftigkeitsvoraussetzungen des Urkundenprozesses:\n    a) Anspruch auf Zahlung einer bestimmten Geldsumme oder Leistung einer bestimmten Menge vertretbarer Sachen/Wertpapiere (§ 592 S. 1 ZPO; auch Hypotheken-/Grundschuldklage nach § 592 S. 2 ZPO!)\n    b) Erklärung in der Klageschrift, im Urkundenprozess zu klagen, nebst Beifügung der Urkunden (§ 593 ZPO)\n    c) Keine unzulässige Widerklage (§ 595 Abs. 1 ZPO!)\n    d) Beweisbarkeit sämtlicher anspruchsbegründender Tatsachen allein durch Urkunden (§ 592 S. 1, § 595 Abs. 2 ZPO – Beweismittelbeschränkung auf Urkunden und Parteivernehmung bzgl. Echtheit!)\n\nII. Begründetheit der Klage im Vorverfahren (§§ 597, 598 ZPO)\n  1. Schlüssigkeit der Klage und Nachweis aller bestrittenen anspruchsbegründenden Tatsachen durch Urkunden (bei fehlendem Urkundenbeweis: Abweisung „als in der gewählten Prozessart unstatthaft“, § 597 Abs. 2 ZPO!)\n  2. Einwendungen des Beklagten: Werden im Vorverfahren nur berücksichtigt, wenn sie unstreitig oder ebenfalls durch Urkunden/Parteivernehmung bewiesen sind – andernfalls Zurückweisung als im Urkundenprozess unstatthaft (§ 598 ZPO)!\n\nIII. Entscheidung & Nachverfahren (§§ 599, 600 ZPO)\n  1. Bei Widerspruch des Beklagten: Vorbehaltsurteil (§ 599 Abs. 1 ZPO – vorläufig vollstreckbar ohne Sicherheitsleistung, § 708 Nr. 4 ZPO!)\n  2. Nachverfahren (§ 600 ZPO): Rechtsstreit bleibt im ordentlichen Verfahren anhängig; nun sind alle Beweismittel für die Einwendungen des Beklagten zulässig (bei Aufhebung verschuldensunabhängiger Schadensersatz nach §§ 600 Abs. 2, 302 Abs. 4 S. 3 ZPO!)",
      "source": "§§ 592–600 ZPO; Gomille, Vorlesung ZPO (WS 2020/2021), Kap. 12 I. (S. 272–274)"
    },
    {
      "id": "zpo_sc_09",
      "title": "Widerklage (§ 33 ZPO) und Drittwiderklage",
      "body": "I. Allgemeine Sachentscheidungsvoraussetzungen der Widerklage\n  1. Ordnungsgemäße Klageerhebung: Gegenüber dem Kläger in mündlicher Verhandlung (§ 261 Abs. 2 ZPO) oder per Schriftsatz (§ 253 ZPO); gegenüber Dritten stets nach § 253 ZPO!\n  2. Sachliche Zuständigkeit (§§ 23, 71 GVG – keine Zusammenrechnung mit Hauptklage nach § 5 Hs. 2 ZPO; bei LG-Widerklage vor AG Verweisung auf Antrag nach § 506 ZPO!)\n  3. Örtliche Zuständigkeit: Allgemeiner/besonderer Gerichtsstand ODER besonderer Gerichtsstand der Widerklage (§ 33 Abs. 1 ZPO bei rechtlichem/wirtschaftlichem Zusammenhang = Konnexität!)\n\nII. Besondere Voraussetzungen der Widerklage\n  1. Rechtshängigkeit der Hauptklage im Zeitpunkt der Erhebung der Widerklage\n  2. Dieselbe Prozessart (z. B. keine Widerklage im Urkundenprozess, § 595 Abs. 1 ZPO!)\n  3. Konnexität nach h.M. nur Voraussetzung des besonderen Gerichtsstands § 33 ZPO, nicht allgemeine Zulässigkeitsvoraussetzung (arg. § 145 Abs. 2 ZPO)!\n\nIII. Besonderheiten der Drittwiderklage (gegen am Hauptprozess unbeteiligten Dritten)\n  1. Parteierweiternde (streitgenössische) Drittwiderklage (gegen Kläger UND Dritten): Zulässig nach BGH unter Voraussetzungen der Klageänderung (§ 263 ZPO – Einwilligung oder Sachdienlichkeit) bzw. nach Lit. bei Streitgenossenschaft (§§ 59, 60 ZPO)\n  2. Isolierte Drittwiderklage (nur gegen Dritten): Nach BGH grundsätzlich unzulässig; Ausnahme insb., wenn Dritter der Zedent der eingeklagten Forderung ist (enge Verknüpfung + kein Schutzbedürfnis, BGHZ 187, 112)\n  3. Örtliche Zuständigkeit nach § 33 ZPO gegen Dritten: Nur bei besonderer Nähe (z. B. Zedent) zumutbar",
      "source": "§§ 33, 59, 60, 145 Abs. 2, 261 Abs. 2, 506 ZPO; BGHZ 187, 112; Gomille, Vorlesung ZPO (WS 2020/2021), Kap. 4 VI. (S. 106–121)"
    },
    {
      "id": "zpo_sc_10",
      "title": "Zulässigkeit der Feststellungsklage (§ 256 ZPO)",
      "body": "I. Allgemeine Sachentscheidungsvoraussetzungen\n  1. Eröffnung des ordentlichen Rechtswegs (§ 13 GVG), sachliche und örtliche Zuständigkeit, ordnungsgemäße Klageerhebung (§ 253 ZPO), Partei-/Prozessfähigkeit, Prozessführungsbefugnis, keine anderweitige Rechtshängigkeit (§ 261 Abs. 3 Nr. 1) oder Rechtskraft (§ 322 ZPO)\n\nII. Besondere Zulässigkeitsvoraussetzungen (§ 256 Abs. 1 ZPO)\n  1. Feststellungsfähiges Rechtsverhältnis (oder Echtheit/Unechtheit einer Urkunde):\n    a) Konkrete, aus einem vorgetragenen Sachverhalt abgeleitete rechtliche Beziehung zwischen Personen oder einer Person zu einer Sache (z. B. Bestehen eines Vertrags, Schadensersatzpflicht, Eigentum)\n    b) Keine bloßen Tatsachen und keine abstrakten Rechtsfragen (z. B. Wirksamkeit einer AGB-Klausel im luftleeren Raum)!\n  2. Besonderes Feststellungsinteresse (rechtliches Interesse an alsbaldiger Feststellung):\n    a) Tatsächliche Ungewissheit über das Rechtsverhältnis (z. B. Bestreiten des Gegners oder Berühmen bei negativer Feststellungsklage) UND Eignung des Urteils zur Beseitigung\n    b) Subsidiarität der Feststellungsklage (Vorrang der Leistungsklage!): Fehlt grundsätzlich, wenn eine bezifferbare Leistungsklage möglich und zumutbar ist (Ausnahmen: noch nicht abgeschlossene Schadensentwicklung; Klage gegen Hoheitsträger/Versicherer mit erwartbarer freiwilliger Zahlung; negative Feststellungsklage bis zur Unrücknehmbarkeit einer Leistungsklage)\n\nIII. Zwischenfeststellungsklage (§ 256 Abs. 2 ZPO)\n  1. Im laufenden Prozess auf Feststellung eines vorgreiflichen (präjudiziellen) Rechtsverhältnisses → Feststellungsinteresse durch Vorgreiflichkeit ersetzt!",
      "source": "§ 256 Abs. 1, 2 ZPO; Gomille, Vorlesung ZPO (WS 2020/2021), Kap. 4 III. 2. (S. 83–85, 98–100)"
    },
    {
      "id": "zpo_sc_11",
      "title": "Zulässigkeit einer Zivilklage – Gesamtübersicht (Sachentscheidungsvoraussetzungen)",
      "body": "I. Gerichtsbezogene Sachentscheidungsvoraussetzungen\n  1. Eröffnung des ordentlichen Rechtswegs (§ 13 GVG – bei Fehler Verweisung nach § 17a Abs. 2 GVG, keine Abweisung!)\n  2. Deutsche Gerichtsbarkeit (§§ 18–20 GVG) und internationale Zuständigkeit (EuGVVO, LugÜ, §§ 12 ff. ZPO doppelfunktional)\n  3. Sachliche Zuständigkeit (§ 1 ZPO i.V.m. §§ 23, 71 GVG: AG bis 5.000 € / Wohnraummiete § 23 Nr. 2a; LG über 5.000 €; ggf. Streitwertaddition § 5 ZPO)\n  4. Örtliche Zuständigkeit (§§ 12 ff. ZPO: ausschließliche Gerichtsstände z. B. §§ 24, 29a → allgemeine §§ 12–19 → besondere §§ 20–34, Wahlrecht § 35; ggf. Prorogation § 38 oder rügelose Einlassung § 39 ZPO)\n  5. Funktionelle Zuständigkeit (instanzielle und Organzuständigkeit)\n\nII. Parteibezogene Sachentscheidungsvoraussetzungen\n  1. Parteifähigkeit (§ 50 ZPO – entspricht Rechtsfähigkeit, auch OHG, KG, eGbR/Außen-GbR)\n  2. Prozessfähigkeit (§§ 51, 52 ZPO – entspricht voller Geschäftsfähigkeit; gesetzliche Vertretung bei Minderjährigen/Verbänden)\n  3. Prozessführungsbefugnis (eigene Rechte oder gesetzliche/gewillkürte Prozessstandschaft)\n\nIII. Streitgegenstands- und verfahrensbezogene Voraussetzungen\n  1. Ordnungsgemäße Klageerhebung (§ 253 Abs. 2 ZPO: Parteien, Gericht, bestimmter Antrag, Lebenssachverhalt + Postulationsfähigkeit § 78 ZPO)\n  2. Keine entgegenstehende anderweitige Rechtshängigkeit (§ 261 Abs. 3 Nr. 1 ZPO) und keine entgegenstehende materielle Rechtskraft (§ 322 ZPO)\n  3. Allgemeines Rechtsschutzbedürfnis (bzw. besonderes Feststellungsinteresse bei § 256 ZPO) und keine Prozesshindernisse (z. B. Schiedseinrede § 1032 ZPO)",
      "source": "§§ 1, 12–40, 50–52, 78, 253, 256, 261, 322 ZPO, §§ 13, 17a, 23, 71 GVG; Gomille, Vorlesung ZPO (WS 2020/2021), Kap. 2–4 (S. 23–86)"
    }
  ],
  "definitionen": [
    {
      "id": "zpo_def_01",
      "title": "Anhängigkeit vs. Rechtshängigkeit (§§ 253, 261 Abs. 1 ZPO)",
      "body": "Anhängigkeit tritt bereits mit Eingang der Klageschrift bei Gericht ein (verpflichtet Gericht zur Zustellung; wichtig für Rückwirkung nach § 167 ZPO). Rechtshängigkeit (§ 261 Abs. 1 ZPO) tritt erst mit Zustellung der Klageschrift an den Beklagten ein (löst Rechtshängigkeitssperre § 261 Abs. 3 Nr. 1, perpetuatio fori Nr. 2, Prozesszinsen § 291 BGB und Verjährungshemmung § 204 BGB aus).",
      "source": "§§ 253 Abs. 1, 261 Abs. 1, 3, 167 ZPO; Gomille, Vorlesung ZPO (WS 2020/2021), Kap. 4 IV. 1. (S. 85–86)"
    },
    {
      "id": "zpo_def_02",
      "title": "Arrestatorium (§ 829 Abs. 1 S. 1 ZPO)",
      "body": "Das im Pfändungsbeschluss enthaltene gerichtliche Zahlungsverbot an den Drittschuldner, nicht mehr an den Vollstreckungsschuldner zu leisten (erst mit Zustellung des Arrestatoriums an den Drittschuldner ist die Forderungspfändung bewirkt, § 829 Abs. 3 ZPO!).",
      "source": "§ 829 Abs. 1 S. 1, Abs. 3 ZPO; Gomille, Vorlesung ZPO (WS 2020/2021), Kap. 15 II. 1. (S. 304–306)"
    },
    {
      "id": "zpo_def_03",
      "title": "Beibringungsgrundsatz / Verhandlungsmaxime",
      "body": "Zentrale Prozessmaxime des Zivilprozesses: Es obliegt allein den Parteien, die entscheidungserheblichen Tatsachen in den Prozess einzuführen und Beweis anzutreten; das Gericht darf von Amts wegen keine Tatsachen ermitteln (Ausnahmen: §§ 291, 293 ZPO) und ist an unstreitigen/zugestandenen Vortrag gebunden (§§ 138 Abs. 3, 288 ZPO). Gegenbegriff: Amtsermittlungsgrundsatz.",
      "source": "§§ 138 Abs. 3, 288, 291 ZPO; Gomille, Vorlesung ZPO (WS 2020/2021), Kap. 1 B. II. (S. 18–20)"
    },
    {
      "id": "zpo_def_04",
      "title": "Dispositionsmaxime",
      "body": "Prozessrechtliche Entsprechung der Privatautonomie: Die Parteien bestimmen über Beginn (Klageerhebung), Gegenstand (Streitgegenstand, § 308 Abs. 1 ZPO „ne ultra petita“) und vorzeitige Beendigung des Zivilprozesses (Klagerücknahme § 269, Anerkenntnis § 307, Verzicht § 306, Prozessvergleich, Erledigung § 91a ZPO).",
      "source": "§§ 253, 269, 306, 307, 308 ZPO; Gomille, Vorlesung ZPO (WS 2020/2021), Kap. 1 B. I. (S. 16–18)"
    },
    {
      "id": "zpo_def_06",
      "title": "Formelle und materielle Rechtskraft (§§ 705, 322 ZPO)",
      "body": "Formelle Rechtskraft (§ 705 ZPO): Unanfechtbarkeit einer gerichtlichen Entscheidung durch ordentliche Rechtsmittel oder Einspruch. Materielle Rechtskraft (§ 322 Abs. 1 ZPO): Inhaltliche Bindungswirkung der Entscheidung über den Streitgegenstand für künftige Prozesse zwischen denselben Parteien („ne bis in idem“ und Präjudizialität; ausnahmsweise auch für Aufrechnungsgegenforderung, § 322 Abs. 2 ZPO).",
      "source": "§§ 322, 325, 705 ZPO; Gomille, Vorlesung ZPO (WS 2020/2021), Kap. 9 IV."
    },
    {
      "id": "zpo_def_05",
      "title": "Formeller Parteibegriff",
      "body": "Im Zivilprozess ist Partei nicht der materiell-rechtlich Berechtigte/Verpflichtete, sondern ausschließlich derjenige, von dem und gegen den im eigenen Namen staatlicher Rechtsschutz (insb. ein Urteil) begehrt wird – also wer in der Klageschrift als Kläger oder Beklagter bezeichnet ist.",
      "source": "vor § 50, § 253 Abs. 2 Nr. 1 ZPO; Gomille, Vorlesung ZPO (WS 2020/2021), Kap. 3 B. I. (S. 58–59)"
    },
    {
      "id": "zpo_def_07",
      "title": "Gewahrsam (§ 808 Abs. 1 ZPO)",
      "body": "Die rein tatsächliche, nach außen erkennbare Sachherrschaft (Verfügungsgewalt) über eine bewegliche Sache, ohne dass der Gerichtsvollzieher die materiell-rechtliche Eigentumslage prüft (entspricht dem unmittelbaren Besitz nach § 854 BGB; Besonderheit bei Ehegatten: § 739 ZPO i.V.m. § 1362 BGB!).",
      "source": "§§ 808, 809, 739 ZPO, § 1362 BGB; Gomille, Vorlesung ZPO (WS 2020/2021), Kap. 15 I. 1."
    },
    {
      "id": "zpo_def_08",
      "title": "Inhibitorium (§ 829 Abs. 1 S. 2 ZPO)",
      "body": "Das im Pfändungsbeschluss enthaltene gerichtliche Verfügungsgebot an den Vollstreckungsschuldner, sich jeder Verfügung über die gepfändete Forderung (insbesondere deren Einziehung, Abtretung oder Erlass) zu enthalten (wirkt als relatives Veräußerungsverbot nach §§ 135, 136 BGB).",
      "source": "§ 829 Abs. 1 S. 2 ZPO, §§ 135, 136 BGB; Gomille, Vorlesung ZPO (WS 2020/2021), Kap. 15 II. 1. (S. 304–306)"
    },
    {
      "id": "zpo_def_09",
      "title": "Klauselerinnerung (§ 732 ZPO) vs. Klauselgegenklage (§ 768 ZPO)",
      "body": "Rechtsbehelfe des Schuldners gegen die Erteilung der Vollstreckungsklausel: Mit der Klauselerinnerung (§ 732 ZPO) werden formelle Fehler bei der Klauselerteilung gerügt (z. B. fehlender öffentlicher Urkundennachweis). Mit der Klauselgegenklage (§ 768 ZPO) bestreitet der Schuldner materiell das Vorliegen der Voraussetzungen einer qualifizierten Klausel (§§ 726, 727 ZPO, z. B. fehlende Rechtsnachfolge).",
      "source": "§§ 726, 727, 732, 768 ZPO; Gomille, Vorlesung ZPO (WS 2020/2021), Kap. 14 II. (S. 290–296)"
    },
    {
      "id": "zpo_def_10",
      "title": "Nebenintervention (§ 66 ZPO) & Streitverkündung (§ 72 ZPO)",
      "body": "Nebenintervention (§ 66 ZPO): Freiwilliger Beitritt eines Dritten zur Unterstützung einer Partei bei rechtlichem Interesse am Obsiegen (löst Interventionswirkung nach § 68 ZPO aus). Streitverkündung (§ 72 ZPO): Förmliche Benachrichtigung eines Dritten durch eine Partei (z. B. bei drohendem Regressanspruch), die die Interventionswirkung (§§ 74 Abs. 3, 68 ZPO) auch bei Nichtbeitritt herbeiführt.",
      "source": "§§ 66–74 ZPO; Gomille, Vorlesung ZPO (WS 2020/2021), Kap. 11 (S. 265–271)"
    },
    {
      "id": "zpo_def_11",
      "title": "Parteifähigkeit (§ 50 ZPO), Prozessfähigkeit (§§ 51, 52 ZPO) & Postulationsfähigkeit (§ 78 ZPO)",
      "body": "Parteifähigkeit (§ 50 ZPO): Fähigkeit, Partei eines Rechtsstreits zu sein (entspricht Rechtsfähigkeit). Prozessfähigkeit (§§ 51, 52 ZPO): Fähigkeit, Prozesshandlungen selbst oder durch selbst bestellte Vertreter wirksam vorzunehmen (entspricht voller Geschäftsfähigkeit). Postulationsfähigkeit (§ 78 ZPO): Fähigkeit, vor dem konkreten Gericht selbst wirksam Anträge zu stellen (bei LG/OLG/BGH Anwaltszwang!).",
      "source": "§§ 50, 51, 52, 78 ZPO; Gomille, Vorlesung ZPO (WS 2020/2021), Kap. 3 C.–F. (S. 60–77)"
    },
    {
      "id": "zpo_def_12",
      "title": "Perpetuatio fori (§ 261 Abs. 3 Nr. 2 ZPO)",
      "body": "Fortdauer der einmal begründeten gerichtlichen Zuständigkeit: War das angerufene Gericht im Zeitpunkt der Rechtshängigkeit zuständig, bleibt es auch dann zuständig, wenn sich die zuständigkeitsbegründenden Umstände (z. B. Wohnsitz des Beklagten oder Streitwert) nachträglich ändern.",
      "source": "§ 261 Abs. 3 Nr. 2 ZPO; Gomille, Vorlesung ZPO (WS 2020/2021), Kap. 2 C. III. 7. & Kap. 3 D. V."
    },
    {
      "id": "zpo_def_13",
      "title": "Pfändungspfandrecht (§ 804 ZPO) & Verstrickung",
      "body": "Verstrickung: Öffentlich-rechtliche Beschlagnahme eines Gegenstands durch hoheitlichen Pfändungsakt (entzieht dem Schuldner die Verfügungsbefugnis). Pfändungspfandrecht (§ 804 ZPO): Durch wirksame Pfändung entstehendes vorrangiges Befriedigungsrecht des Gläubigers am Pfandgegenstand (Prioritätsprinzip, § 804 Abs. 3 ZPO).",
      "source": "§§ 804, 808 ZPO; Gomille, Vorlesung ZPO (WS 2020/2021), Kap. 15 I. (S. 297–303)"
    },
    {
      "id": "zpo_def_14",
      "title": "Prorogation, Derogation (§ 38 ZPO) & Rügelose Einlassung (§ 39 ZPO)",
      "body": "Prorogation: Parteivereinbarung der Zuständigkeit eines an sich unzuständigen Gerichts (§ 38 ZPO – grds. nur unter Kaufleuten/jur. Personen d.ö.R.!). Derogation: Abbedingung eines gesetzlich zuständigen Gerichts. Rügelose Einlassung (§ 39 ZPO): Zuständigkeitsbegründung dadurch, dass der Beklagte vor dem unzuständigen Gericht zur Hauptsache mündlich verhandelt, ohne die Unzuständigkeit zu rügen (am AG Hinweis nach § 504 ZPO nötig!).",
      "source": "§§ 38–40, 504 ZPO; Gomille, Vorlesung ZPO (WS 2020/2021), Kap. 2 C. VI. (S. 55–57)"
    },
    {
      "id": "zpo_def_15",
      "title": "Prozessführungsbefugnis & Prozessstandschaft",
      "body": "Prozessführungsbefugnis ist das Recht, über ein behauptetes Recht im eigenen Namen als Partei einen Prozess zu führen (grundsätzlich der behauptete Rechtsinhaber). Prozessstandschaft ist die Befugnis, ein fremdes Recht im eigenen Namen gerichtlich geltend zu machen – entweder kraft Gesetzes (z. B. Insolvenzverwalter § 80 InsO, § 265 Abs. 2 ZPO, § 715b BGB) oder kraft Ermächtigung bei eigenem schutzwürdigem Interesse (gewillkürte Prozessstandschaft).",
      "source": "§§ 243, 265 Abs. 2 ZPO, § 185 BGB analog; Gomille, Vorlesung ZPO (WS 2020/2021), Kap. 3 E. (S. 67–70)"
    },
    {
      "id": "zpo_def_16",
      "title": "Sachdienlichkeit einer Klageänderung (§ 263 Alt. 2 ZPO) – Rechtsgedanke allgemein",
      "body": "Eine Klageänderung ist sachdienlich, wenn ihre Zulassung nach objektiven prozessökonomischen Gesichtspunkten geeignet ist, den gesamten sachlichen Streitstoff zwischen den Parteien im anhängigen Verfahren endgültig zu bereinigen und dadurch einen weiteren Prozess zu vermeiden, wobei das bisherige Prozessergebnis regelmäßig verwertbar bleibt.",
      "source": "§ 263 Alt. 2 ZPO; Gomille, Vorlesung ZPO (WS 2020/2021), Kap. 4 VIII.; Musielak/Voit, Grundkurs ZPO, § 5"
    },
    {
      "id": "zpo_def_17",
      "title": "Schlüssigkeit und Erheblichkeit (Relationstechnik)",
      "body": "Schlüssigkeit (Klägerstation): Der Tatsachenvortrag des Klägers trägt – seine Wahrheit unterstellt – den gestellten Klageantrag nach zumindest einer materiell-rechtlichen Anspruchsgrundlage. Erheblichkeit (Beklagtenstation): Der Tatsachenvortrag des Beklagten bringt – seine Wahrheit unterstellt – den schlüssigen Klägeranspruch zu Fall (durch Bestreiten, Einwendungen oder Einreden).",
      "source": "§§ 138, 286, 331 ZPO; Gomille, Vorlesung ZPO (WS 2020/2021), Kap. 7 I. (S. 88)"
    },
    {
      "id": "zpo_def_18",
      "title": "Streitgegenstand (zweigliedriger Streitgegenstandsbegriff)",
      "body": "Gegenstand des Rechtsstreits, der nach herrschendem zweigliedrigem Streitgegenstandsbegriff durch zwei gleichwertige Elemente bestimmt wird: (1) den konkreten Klageantrag (Rechtsfolgebehauptung) und (2) den zur Begründung vorgetragenen Lebenssachverhalt (Klagegrund) – unabhängig von der rechtlichen Qualifikation durch die Parteien.",
      "source": "§§ 253 Abs. 2 Nr. 2, 261 Abs. 3 Nr. 1, 322 ZPO; Gomille, Vorlesung ZPO (WS 2020/2021), Kap. 4 VII."
    },
    {
      "id": "zpo_def_19",
      "title": "Urteil, Beschluss und Verfügung",
      "body": "Urteil: Wichtigste gerichtliche Entscheidungsform, ergeht grundsätzlich nach obligatorischer mündlicher Verhandlung (§ 128 Abs. 1 ZPO) und wird verkündet (§ 310 ZPO). Beschluss: Formlose oder nach freigestellter mündlicher Verhandlung ergehende Entscheidung (z. B. Verweisung, Pfändung, Kosten § 91a ZPO). Verfügung: Prozessleitende Anordnung des Vorsitzenden oder Einzelrichters (z. B. Terminsbestimmung).",
      "source": "§§ 128, 300, 310, 329 ZPO; Gomille, Vorlesung ZPO (WS 2020/2021), Kap. 9 I."
    },
    {
      "id": "zpo_def_20",
      "title": "Vollstreckungstitel (§§ 704, 794 ZPO) & Vollstreckungsklausel (§§ 724, 725 ZPO)",
      "body": "Vollstreckungstitel: Öffentliche Urkunde, die das Bestehen eines vollstreckbaren Anspruchs feststellt (insb. rechtskräftige oder vorläufig vollstreckbare Endurteile § 704 sowie Prozessvergleiche, Vollstreckungsbescheide und notarielle Urkunden § 794 ZPO). Vollstreckungsklausel (§§ 724, 725 ZPO): Amtliches Zeugnis auf der Titelausfertigung, dass der Titel zur Zwangsvollstreckung geeignet ist (entlastet das Vollstreckungsorgan).",
      "source": "§§ 704, 724, 725, 794 ZPO; Gomille, Vorlesung ZPO (WS 2020/2021), Kap. 13 III. (S. 283–286)"
    }
  ],
  "streits": [
    {
      "id": "zpo_st_01",
      "title": "Prüfungsumfang am besonderen Gerichtsstand (§§ 29, 32 ZPO) & doppelrelevante Tatsachen",
      "body": "Problem: Prüft das am besonderen Gerichtsstand (z. B. Erfüllungsort § 29 oder Deliktsort § 32 ZPO) angerufene Gericht auch konkurrierende Anspruchsgrundlagen (z. B. Delikt am Gerichtsstand des § 29 ZPO)?\n\n1. Mindermeinung (beschränkter Prüfungsumfang):\nDa § 32 ZPO schon bei bloß schlüssiger Behauptung einer doppelrelevanten Tatsache greift, drohe Erschleichung eines Klägergerichtsstands; Prüfung daher auf die zuständigkeitsbegründende Anspruchsgrundlage beschränkt.\n\n2. Herrschende Meinung & BGH (NJW 2003, 828 – umfassender Prüfungsumfang):\nDas örtlich zuständige Gericht entscheidet den Streitgegenstand unter ALLEN rechtlichen Gesichtspunkten! Argumente: Prozessökonomie (Vermeidung mehrerer Prozesse über denselben Streitgegenstand) und Erst-recht-Schluss aus § 17 Abs. 2 GVG (Rechtswegüberschreitung zulässig).",
      "source": "§§ 29, 32 ZPO, § 17 Abs. 2 GVG; BGH NJW 2003, 828; Gomille, Vorlesung ZPO (WS 2020/2021), Kap. 2 C. III. 5. (S. 47–48)"
    },
    {
      "id": "zpo_st_02",
      "title": "Dogmatische Einordnung des gewillkürten Parteiwechsels (Klageänderung vs. Institut eigener Art)",
      "body": "Problem: Nach welchen Regeln beurteilt sich der gewillkürte Austausch einer Partei während des Prozesses (z. B. Kläger verklagt statt des Vertretenen nun den Vertreter ohne Vertretungsmacht)?\n\n1. Klageänderungstheorie (BGH & h.M.):\nSubjektive Klageänderung nach § 263 ZPO → zulässig bei Einwilligung oder Sachdienlichkeit (Kritik: Verlust einer Instanz für neuen Beklagten in der Berufung nach § 533 ZPO).\n\n2. Klagerücknahmetheorie:\nKlagerücknahme (§ 269 ZPO) gegenüber alter + neue Klageerhebung gegen neue Partei (Kritik: in der Berufungsinstanz gar nicht möglich).\n\n3. Prozessrechtliches Institut eigener Art (h.L., u. a. Gomille):\nAusscheiden des alten Beklagten nach mündlicher Verhandlung nur mit dessen Einwilligung (§ 269 ZPO); Bindung des neuen Beklagten an bisherige Prozessergebnisse nur mit dessen Zustimmung (rechtliches Gehör!).",
      "source": "§§ 263, 269, 533 ZPO; BGH NJW 2010, 2132; Gomille, Vorlesung ZPO (WS 2020/2021), Kap. 3 E. (S. 71–76)"
    },
    {
      "id": "zpo_st_03",
      "title": "Konnexität (§ 33 ZPO) bei der Widerklage & Zulässigkeit der Drittwiderklage",
      "body": "1. Konnexität bei der einfachen Widerklage:\n- BGH (ältere Rspr.): Konnexität sei generelle besondere Zulässigkeitsvoraussetzung jeder Widerklage.\n- Herrschende Literatur (u. a. Gomille): Konnexität ist ausschließlich Voraussetzung des besonderen Gerichtsstands § 33 ZPO (arg. § 145 Abs. 2 ZPO setzt inkonnexe Widerklage voraus!).\n\n2. Drittwiderklage:\n- Parteierweiternde Drittwiderklage (gegen Kläger + Dritten): Zulässig nach BGH über § 263 ZPO (Sachdienlichkeit), nach Lit. über §§ 59, 60 ZPO.\n- Isolierte Drittwiderklage (nur gegen Dritten): Nach BGH grds. unzulässig, außer bei engem Zusammenhang wie gegen den Zedenten der Klageforderung (BGHZ 187, 112) – dann auch § 33 ZPO anwendbar!",
      "source": "§§ 33, 59, 60, 145 Abs. 2, 263 ZPO; BGHZ 187, 112; Gomille, Vorlesung ZPO (WS 2020/2021), Kap. 4 VI. (S. 111–121)"
    },
    {
      "id": "zpo_st_04",
      "title": "Rechtsnatur der Prozessaufrechnung & Eventualaufrechnung (§ 322 Abs. 2 ZPO)",
      "body": "Problem: Wie ist eine im Prozess erklärte Aufrechnung rechtlich einzuordnen, und was gilt bei der Hilfs-/Eventualaufrechnung?\n\n1. Doppelnatur der Prozessaufrechnung (h.M. & BGH):\nDie Prozessaufrechnung ist zugleich materiell-rechtliche Gestaltungserklärung (§ 388 BGB) UND Prozesshandlung (Verteidigungsmittel) – Doppeltatbestand: Bei prozessualer Unwirksamkeit (z. B. Präklusion) entfällt nach h.M. auch die materiell-rechtliche Wirkung!\n\n2. Hilfs-/Eventualaufrechnung:\nTrotz § 388 S. 2 BGB zulässig, da es sich um eine bloße innerprozessuale Rechtsbedingung handelt (Gericht prüft erst die Klageforderung; nur bei deren Bestehen wird über die Gegenforderung entschieden → dann Rechtskraft auch für Gegenforderung bis zur Höhe der Klageforderung, § 322 Abs. 2 ZPO!).",
      "source": "§ 388 BGB, §§ 145 Abs. 3, 322 Abs. 2 ZPO; Gomille, Vorlesung ZPO (WS 2020/2021), Kap. 6 II. & Kap. 9 IV. 5."
    },
    {
      "id": "zpo_st_05",
      "title": "Veräußerung der streitbefangenen Sache (§ 265 ZPO): Relevanz- vs. Irrelevanztheorie",
      "body": "Problem: Der Kläger tritt während des Prozesses die eingeklagte Forderung ab oder veräußert die Sache (§ 265 Abs. 1 ZPO). Er bleibt nach § 265 Abs. 2 S. 1 ZPO gesetzlicher Prozessstandschafter. Muss er seinen Antrag auf Leistung an den Erwerber umstellen?\n\n1. Irrelevanztheorie (Mindermeinung):\nVeräußerung bleibt im Prozess völlig unbeachtlich → Kläger kann weiter Leistung an sich selbst beantragen.\n\n2. Relevanztheorie (BGH & h.M.):\nAuf Klägerseite wirkt sich der Verlust der materiellen Aktivlegitimation auf die Begründetheit aus! Der Kläger MUSS seinen Antrag auf Leistung an den Rechtsnachfolger umstellen (gem. § 264 Nr. 3 ZPO privilegierte Änderung!), sonst wird die Klage als unbegründet abgewiesen! (Bei Veräußerung auf Beklagtenseite hingegen unbeachtlich wegen § 325 Abs. 1 ZPO – Rechtskrafterstreckung auf Rechtsnachfolger, außer gutgläubiger Erwerb nach § 325 Abs. 2 ZPO!)",
      "source": "§§ 265, 266, 325, 264 Nr. 3 ZPO; Gomille, Vorlesung ZPO (WS 2020/2021), Kap. 6 III."
    },
    {
      "id": "zpo_st_06",
      "title": "Einseitige Erledigungserklärung des Klägers (Klageänderungstheorie vs. Institut eigener Art)",
      "body": "Problem: Der Beklagte erfüllt nach Rechtshängigkeit, widerspricht aber der Erledigungserklärung des Klägers (keine übereinstimmende Erledigung nach § 91a ZPO!). Wie behandelt das Gericht die einseitige Erledigungserklärung?\n\n1. Klageänderungstheorie (BGH & h.M.):\nDie einseitige Erledigungserklärung ist eine privilegierte Klageänderung nach § 264 Nr. 2 ZPO von der Leistungsklage in eine Feststellungsklage (§ 256 ZPO) des Inhalts, dass der Rechtsstreit in der Hauptsache erledigt ist. Begründet, wenn die ursprüngliche Klage zulässig und begründet war UND durch ein nach Rechtshängigkeit eingetretenes Ereignis unzulässig oder unbegründet wurde!\n\n2. Gegenansicht (Erledigung vor Rechtshängigkeit):\nBei Erledigung schon zwischen Anhängigkeit und Rechtshängigkeit (vor Zustellung) greift nach BGH keine Erledigungsfeststellung → Kläger muss nach § 269 Abs. 3 S. 3 ZPO zurücknehmen oder auf Schadensersatz umstellen!",
      "source": "§§ 91a, 256, 264 Nr. 2, 269 Abs. 3 S. 3 ZPO; BGHZ 155, 392; Gomille, Vorlesung ZPO (WS 2020/2021), Kap. 8 III."
    },
    {
      "id": "zpo_st_07",
      "title": "Prozessvergleich (§ 794 Abs. 1 Nr. 1 ZPO, § 779 BGB): Doppelnatur & Geltendmachung von Mängeln",
      "body": "Problem: Wie wirkt es sich aus, wenn ein Prozessvergleich materiell-rechtlich (z. B. Anfechtung § 123 BGB, Sittenwidrigkeit § 138 BGB) oder prozessual fehlerhaft ist, und wie wird dies geltend gemacht?\n\n1. Doppelnatur (BGH & h.M.):\nEinheitlicher Doppeltatbestand aus materiell-rechtlichem Vertrag (§ 779 BGB) und Prozesshandlung (Beendigung der Rechtshängigkeit + Vollstreckungstitel § 794 Abs. 1 Nr. 1 ZPO). Ist eine Seite von Anfang an unwirksam (z. B. ex-tunc-Anfechtung), entfällt auch die Prozessbeendigungswirkung!\n\n2. Geltendmachung:\n- Anfängliche Unwirksamkeit / ex-tunc-Anfechtung: Fortsetzung des alten Prozesses (Antrag auf Terminsbestimmung; bei Unwirksamkeit wird weiterverhandelt, bei Wirksamkeit Feststellung der Beendigung!).\n- Nachträglicher Wegfall (z. B. Rücktritt nach § 323 BGB): Prozessbeendigung bleibt bestehen → Vollstreckungsabwehrklage (§ 767 ZPO) bzw. neuer Prozess!",
      "source": "§ 794 Abs. 1 Nr. 1, § 767 ZPO, § 779 BGB; Gomille, Vorlesung ZPO (WS 2020/2021), Kap. 8 IV."
    },
    {
      "id": "zpo_st_08",
      "title": "Teilklage und materielle Rechtskraft (§ 322 ZPO) sowie Durchbrechung über § 826 BGB",
      "body": "1. Offene vs. verdeckte Teilklage & Nachforderung:\n- Offene Teilklage (Kläger legt offen, dass er nur einen Teilbetrag einklagt): Bei Obsiegen steht § 322 ZPO einer Nachforderungsklage bzgl. des Restes nicht entgegen; bei klageabweisendem Urteil nach BGH ebenfalls keine Rechtskraft für den nicht eingeklagten Rest.\n- Verdeckte Teilklage: Streitig, ob bei Abweisung oder Obsiegen eine Nachforderung präkludiert ist (BGH: bei bezifferter Leistungsklage grds. keine Rechtskraft über den beantragten Betrag hinaus, außer bei Schmerzensgeld wegen Grundsatzes der Einheitlichkeit des Schmerzensgelds!).\n\n2. Durchbrechung der materiellen Rechtskraft über § 826 BGB:\nNach ständiger BGH-Rspr. kann ein rechtskräftiges, aber objektiv unrichtiges Urteil ausnahmsweise über § 826 BGB (Unterlassung der Zwangsvollstreckung / Herausgabe des Titels) durchbrochen werden, wenn der Gläubiger es sittenwidrig erschlichen hat oder in besonders anstößiger Weise ausnutzt.",
      "source": "§§ 322, 579, 580 ZPO, § 826 BGB; Gomille, Vorlesung ZPO (WS 2020/2021), Kap. 9 IV. 3. & Kap. 10 IV. 3."
    },
    {
      "id": "zpo_st_09",
      "title": "Rechtsnatur des Pfändungspfandrechts (§ 804 ZPO): Gemischte vs. öffentlich-rechtliche Theorie",
      "body": "Problem: Entsteht bei der Pfändung einer schuldnerfremden Sache (oder bei fehlender materieller Forderung) ein wirksames Pfändungspfandrecht nach § 804 Abs. 1 ZPO?\n\n1. Rein öffentlich-rechtliche Theorie:\nDas Pfändungspfandrecht entsteht allein durch die wirksame staatliche Verstrickung – unabhängig vom Eigentum des Schuldners und Bestand der Forderung.\n\n2. Rein privatrechtliche Theorie:\nStrenge Parallele zum BGB-Pfandrecht; ohne Eigentum und Forderung entsteht gar nichts (auch Verwertung scheitert).\n\n3. Gemischte (privatrechtlich-öffentlich-rechtliche) Theorie (BGH & h.M.):\nStrenge Trennung zwischen Verstrickung (entsteht allein durch staatlichen Hoheitsakt → Grundlage der wirksamen Versteigerung nach § 817 ZPO!) und Pfändungspfandrecht (erfordert kumulativ wirksame Verstrickung UND Eigentum des Schuldners – kein gutgläubiger Erwerb des Pfändungspfandrechts!). Folge: Bei Versteigerung einer schuldnerfremden Sache erwirbt der Ersteigerer zwar Eigentum (§ 817 ZPO), der Gläubiger behält aber den Erlös ohne Rechtsgrund → § 812 Abs. 1 S. 1 Alt. 2 BGB!",
      "source": "§§ 804, 808, 817 ZPO, § 812 Abs. 1 S. 1 Alt. 2 BGB; BGHZ 100, 95; Gomille, Vorlesung ZPO (WS 2020/2021), Kap. 15 I. 2. & IV."
    },
    {
      "id": "zpo_st_10",
      "title": "Präklusion nach § 767 Abs. 2 ZPO bei Gestaltungsrechten (Anfechtung, Aufrechnung, Rücktritt)",
      "body": "Problem: Darf der Schuldner im Rahmen der Vollstreckungsabwehrklage (§ 767 ZPO) eine nach der letzten mündlichen Verhandlung erklärte Aufrechnung, Anfechtung oder einen Rücktritt geltend machen, wenn die Gestaltungslage bereits vor Schluss der mündlichen Verhandlung bestand?\n\n1. Ausübungstheorie (Teile der Literatur):\nMaßgeblich sei erst die tatsächliche Ausübung des Gestaltungsrechts (Aufrechnungserklärung), da die Einwendung erst dadurch entsteht → keine Präklusion nach § 767 Abs. 2 ZPO.\n\n2. Entstehungstheorie (BGH & h.M.):\nMaßgeblich ist der objektive Zeitpunkt, in dem das Gestaltungsrecht (z. B. die Aufrechnungslage oder der Anfechtungsgrund) erstmals hätte ausgeübt werden können! Sinn des § 767 Abs. 2 ZPO ist der Schutz der Rechtskraft; der Schuldner soll Einwendungen nicht für das Vollstreckungsverfahren „aufsparen“ dürfen → Präklusion (+)! (Ausnahme: notarielle Urkunden § 797 Abs. 4 ZPO und Prozessvergleiche!)",
      "source": "§§ 767 Abs. 2, 797 Abs. 4 ZPO; BGHZ 125, 351; Musielak/Voit, Grundkurs ZPO, § 11"
    },
    {
      "id": "zpo_st_11",
      "title": "Sicherungseigentum in der Zwangsvollstreckung: Drittwiderspruchsklage (§ 771 ZPO) vs. § 805 ZPO",
      "body": "Problem: Ein Drittgläubiger pfändet beim Sicherungsgeber eine sicherungsübereignete Sache. Kann der Sicherungsnehmer die Vollstreckung über § 771 ZPO stoppen oder nur vorzugsweise Befriedigung aus dem Erlös nach § 805 ZPO verlangen?\n\n1. Mindermeinung (§ 805 ZPO analog):\nWirtschaftlich entspreche das Sicherungseigentum einem besitzlosen Pfandrecht (vgl. § 51 Nr. 1 InsO in der Insolvenz), sodass der Sicherungsnehmer die Verwertung nicht verhindern, sondern nur den Erlös nach § 805 ZPO beanspruchen dürfe.\n\n2. Herrschende Meinung & BGH (§ 771 ZPO):\nDer Sicherungsnehmer ist zivilrechtlicher Volleigentümer! Die Beschränkung in § 51 Nr. 1 InsO ist eine insolvenzrechtliche Sonderregel und nicht auf die Einzelzwangsvollstreckung übertragbar → der Sicherungsnehmer kann erfolgreich Drittwiderspruchsklage nach § 771 ZPO erheben!",
      "source": "§§ 771, 805 ZPO, §§ 929, 930 BGB, § 51 Nr. 1 InsO; BGHZ 72, 141; Gomille, Vorlesung ZPO (WS 2020/2021), Kap. 15 V."
    },
    {
      "id": "zpo_st_12",
      "title": "Versteigerung schuldnerfremder Sachen: Eigentumserwerb (§ 817 ZPO) & Ausgleichsansprüche des Eigentümers",
      "body": "Problem: Der Gerichtsvollzieher pfändet und versteigert irrtümlich eine Sache im Eigentum eines Dritten (z. B. Vorbehaltsverkäufer). Wer wird Eigentümer, und welche Ansprüche hat der frühere Eigentümer?\n\n1. Eigentumserwerb des Ersteigerers (§ 817 Abs. 2 ZPO):\nDurch hoheitliche Ablieferung gegen Barzahlung erwirbt der Ersteigerer kraft öffentlichen Rechts originär Eigentum – unabhängig von Gutgläubigkeit oder Abhandenkommen (§ 935 BGB gilt nicht!) – sofern die Verstrickung wirksam war!\n\n2. Ansprüche des früheren Eigentümers gegen den Vollstreckungsgläubiger:\n- Nach Auskehrung des Erlöses: Eingriffskondiktion (§ 812 Abs. 1 S. 1 Alt. 2 BGB – nicht § 816 Abs. 1 BGB, da staatlicher Hoheitsakt, keine Verfügung!), weil der Gläubiger mangels Eigentums des Schuldners kein Pfändungspfandrecht erworben hatte!\n- Schadensersatz (§ 823 Abs. 1 BGB): Nur bei Verschulden (z. B. wenn der Gläubiger die Vollstreckung trotz Glaubhaftmachung des Dritteigentums fortsetzt, Gomille S. 319!).",
      "source": "§§ 804, 808, 817 ZPO, §§ 812 Abs. 1 S. 1 Alt. 2, 823 Abs. 1 BGB; Gomille, Vorlesung ZPO (WS 2020/2021), Kap. 15 IV. (S. 316–321)"
    },
    {
      "id": "zpo_st_13",
      "title": "Abgrenzung der vollstreckungsrechtlichen Rechtsbehelfe (§§ 766, 767, 771, 732, 768, 805 ZPO)",
      "body": "Systematische Abgrenzung nach dem Rechtsschutzziel (zentral in jeder ZPO-II-Klausur!):\n\n1. Rechtsbehelfe des Schuldners:\n- Formelle Fehler bei der einzelnen Vollstreckungsmaßnahme (z. B. Verstoß gegen §§ 750, 808, 811 ZPO) → Vollstreckungserinnerung (§ 766 ZPO; bei Entscheidung des Gerichts nach Gehör: § 793 ZPO).\n- Formelle Fehler bei der Klauselerteilung → Klauselerinnerung (§ 732 ZPO).\n- Materielle Einwendungen gegen die qualifizierte Klausel (§§ 726, 727) → Klauselgegenklage (§ 768 ZPO).\n- Materielle Einwendungen gegen den titulierten Anspruch selbst (Erfüllung, Aufrechnung etc.) → Vollstreckungsabwehrklage (§ 767 ZPO).\n\n2. Rechtsbehelfe Dritter:\n- Verletzung drittschützender Verfahrensnormen (§ 809, § 865 Abs. 2 ZPO) → § 766 ZPO.\n- Eigenes materielles Recht, das die Veräußerung hindert (Eigentum, Sicherungseigentum, AWR) → § 771 ZPO.\n- Besitzloses Pfand-/Vorzugsrecht (z. B. Vermieterpfandrecht § 562 BGB) → § 805 ZPO.",
      "source": "§§ 732, 766, 767, 768, 771, 793, 805 ZPO; Gomille, Vorlesung ZPO (WS 2020/2021), Kap. 14 II. & Kap. 15 V. (S. 290–292, 323–326)"
    },
    {
      "id": "zpo_st_14",
      "title": "Pfändung von Zubehör im Haftungsverband (§ 865 Abs. 2 ZPO): § 766 ZPO vs. § 771 ZPO",
      "body": "Problem: Ein persönlicher Gläubiger lässt beim Grundstückseigentümer eine Maschine pfänden, die Zubehör des mit einer Hypothek belasteten Grundstücks ist (§ 1120 BGB). Wie wehrt sich der Hypothekengläubiger?\n\n1. Vollstreckungserinnerung (§ 766 ZPO i.V.m. § 865 Abs. 2 S. 1 ZPO):\nNach § 865 Abs. 2 S. 1 ZPO darf Grundstückszubehör grundsätzlich NICHT gesondert im Wege der Mobiliarzwangsvollstreckung gepfändet werden! Da § 865 Abs. 2 S. 1 ZPO gerade auch den Schutz des Hypothekengläubigers bezweckt, ist dieser nach § 766 ZPO erinnerungsbefugt.\n\n2. Drittwiderspruchsklage (§ 771 ZPO):\nFür sonstige Gegenstände im Haftungsverband (die nach § 865 Abs. 2 S. 2 ZPO gepfändet werden dürfen, solange keine Immobiliarbeschlagnahme erfolgte) greift nach h.M. keine § 771-Klage, sondern nur § 805 ZPO bzw. bei Verstoß gegen § 865 Abs. 2 S. 1 ZPO vorrangig § 766 ZPO!",
      "source": "§§ 865 Abs. 2, 766, 771 ZPO, § 1120 BGB; Gomille, Vorlesung ZPO (WS 2020/2021), Kap. 15 III. (S. 308–311)"
    },
    {
      "id": "zpo_st_15",
      "title": "Rückwirkung der Zustellung „demnächst“ (§ 167 ZPO) & Computerfax (§ 130 Nr. 6 ZPO)",
      "body": "1. Rückwirkung nach § 167 ZPO („demnächst“):\nReicht der Kläger eine Klage kurz vor Ablauf der Verjährungsfrist bei Gericht ein, wirkt die spätere Zustellung (§ 253 Abs. 1 ZPO) nach § 167 ZPO auf den Eingang bei Gericht zurück, wenn sie „demnächst“ erfolgt. Keine starre Frist, sondern wertende Betrachtung: Verzögerungen im Geschäftsbetrieb des Gerichts gehen nie zulasten des Klägers; vom Kläger verschuldete Verzögerungen (z. B. verspätete Zahlung des Gerichtskostenvorschusses) sind nur bis ca. 14 Tage unschädlich!\n\n2. Form des Computerfaxes mit eingescannter Unterschrift (GemS-OBG NJW 2000, 2340):\nObwohl § 130 Nr. 6 ZPO eine eigenhändige Unterschrift nennt, genügt bei bestimmenden Schriftsätzen (Klageschrift) ein direkt vom PC versandtes Computerfax mit eingescannter Unterschrift (Eingang bei Gericht bereits mit vollständigem Empfang im Speicher des Empfangsgeräts, auch bei Papierstau!).",
      "source": "§§ 167, 253, 130 Nr. 6 ZPO, § 204 Abs. 1 Nr. 1 BGB; GemS-OBG NJW 2000, 2340; Gomille, Vorlesung ZPO (WS 2020/2021), Kap. 4 IV. 3. (S. 87–92)"
    }
  ]
};

  const HERO_IMG_DATA = 'data:image/jpeg;base64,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';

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
        savedColors: ['#29171B', '#7A1C2E', '#B56372', '#6B484F', '#3A5FCD', '#C0392B', '#E7D36C']
      }
    };
  }
  function allAreas() { return [...window.RL_AREAS, ...(state.customAreas || [])]; }
  function allSubjects() { return [...window.RL_SUBJECTS, ...(state.customSubjects || [])]; }
  function getArea(id) { return allAreas().find((a) => a.id === id); }
  function getSubject(id) { return allSubjects().find((s) => s.id === id); }
  const COVER_THEMES = [
    { id: 'salbei', label: 'Bordeaux' },
    { id: 'tannengrun', label: 'Tiefburgund' },
    { id: 'leinen', label: 'Creme-Leinen' },
    { id: 'terrakotta', label: 'Rosé-Wein' },
    { id: 'schiefer', label: 'Espresso' }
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
    if (state.meta.seededBgbAtV2) return false;
    const bgbId = findBgbAtSubjectId();
    const d = ensureSubjectData(bgbId);
    let changed = false;
    ['schemata', 'definitionen', 'streits'].forEach((key) => {
      const existing = d[key] || [];
      const byId = new Map(existing.map((x) => [x.id, x]));
      const byTitle = new Map(existing.map((x) => [(x.title || '').trim().toLowerCase(), x]));
      for (const item of BGB_AT_SEED[key]) {
        const match = byId.get(item.id) || byTitle.get(item.title.trim().toLowerCase());
        if (!match) {
          existing.push({ ...item });
          changed = true;
        } else if (!match.source && item.source) {
          match.source = item.source;
          changed = true;
        }
      }
      d[key] = existing;
    });
    state.meta.seededBgbAtV2 = true;
    return changed;
  }

  function findSchuldrechtAtSubjectId() {
    const found = allSubjects().find((s) => {
      const t = (s.title || '').toLowerCase().trim();
      return t === 'schuldrecht at' || t.includes('schuldrecht at') || t.includes('schuldrecht allgemeiner teil');
    });
    return found ? found.id : 'schuldrecht_at';
  }

  function seedSchuldrechtAtContent() {
    if (!state.meta) state.meta = {};
    if (state.meta.seededSchuldrechtAtV4) return false;
    const srId = findSchuldrechtAtSubjectId();
    const d = ensureSubjectData(srId);
    let changed = false;
    // Vorgefertigte Schuldrecht-AT-Definitionen inkl. Quellen aktualisieren (eigene Definitionen bleiben erhalten)
    const userDefs = (d.definitionen || []).filter((x) => !String(x.id || '').startsWith('sr_at_def_'));
    const userTitles = new Set(userDefs.map((x) => (x.title || '').trim().toLowerCase()));
    d.definitionen = [
      ...SCHULDRECHT_AT_SEED.definitionen.filter((item) => !userTitles.has(item.title.trim().toLowerCase())).map((item) => ({ ...item })),
      ...userDefs
    ];
    changed = true;
    ['schemata', 'streits'].forEach((key) => {
      const existing = d[key] || [];
      const byId = new Map(existing.map((x) => [x.id, x]));
      const byTitle = new Map(existing.map((x) => [(x.title || '').trim().toLowerCase(), x]));
      for (const item of SCHULDRECHT_AT_SEED[key]) {
        const match = byId.get(item.id) || byTitle.get(item.title.trim().toLowerCase());
        if (!match) {
          existing.push({ ...item });
          changed = true;
        } else if (!match.source && item.source) {
          match.source = item.source;
          changed = true;
        }
      }
      d[key] = existing;
    });
    state.meta.seededSchuldrechtAtV4 = true;
    return changed;
  }

  function findSchuldrechtBtVertragSubjectId() {
    const found = allSubjects().find((s) => {
      const t = (s.title || '').toLowerCase().trim();
      return (t.includes('schuldrecht bt') && t.includes('vertrag')) ||
        t.includes('vertragliche schuldverhältnisse') ||
        t.includes('vertragliche schuldverhaeltnisse') ||
        s.id === 'schuldrecht_bt_vertraglich' ||
        s.id === 'sr_bt_vertrag';
    });
    return found ? found.id : 'schuldrecht_bt_vertraglich';
  }

  function seedSchuldrechtBtVertragContent() {
    if (!state.meta) state.meta = {};
    if (state.meta.seededSchuldrechtBtVertragV1) return false;
    const btId = findSchuldrechtBtVertragSubjectId();
    const d = ensureSubjectData(btId);
    let changed = false;
    ['schemata', 'definitionen', 'streits'].forEach((key) => {
      const existing = d[key] || [];
      const byId = new Map(existing.map((x) => [x.id, x]));
      const byTitle = new Map(existing.map((x) => [(x.title || '').trim().toLowerCase(), x]));
      for (const item of SCHULDRECHT_BT_VERTRAG_SEED[key]) {
        const match = byId.get(item.id) || byTitle.get(item.title.trim().toLowerCase());
        if (!match) {
          existing.push({ ...item });
          changed = true;
        } else if (!match.source && item.source) {
          match.source = item.source;
          changed = true;
        }
      }
      d[key] = existing;
    });
    state.meta.seededSchuldrechtBtVertragV1 = true;
    return changed;
  }

  function findSchuldrechtBtGesetzSubjectId() {
    const found = allSubjects().find((s) => {
      const t = (s.title || '').toLowerCase().trim();
      return (t.includes('schuldrecht bt') && t.includes('gesetz')) ||
        t.includes('gesetzliche schuldverhältnisse') ||
        t.includes('gesetzliche schuldverhaeltnisse') ||
        s.id === 'schuldrecht_bt_gesetzlich' ||
        s.id === 'sr_bt_gesetz';
    });
    return found ? found.id : 'schuldrecht_bt_gesetzlich';
  }

  function seedSchuldrechtBtGesetzContent() {
    if (!state.meta) state.meta = {};
    if (state.meta.seededSchuldrechtBtGesetzV1) return false;
    const btId = findSchuldrechtBtGesetzSubjectId();
    const d = ensureSubjectData(btId);
    let changed = false;
    ['schemata', 'definitionen', 'streits'].forEach((key) => {
      const existing = d[key] || [];
      const byId = new Map(existing.map((x) => [x.id, x]));
      const byTitle = new Map(existing.map((x) => [(x.title || '').trim().toLowerCase(), x]));
      for (const item of SCHULDRECHT_BT_GESETZ_SEED[key]) {
        const match = byId.get(item.id) || byTitle.get(item.title.trim().toLowerCase());
        if (!match) {
          existing.push({ ...item });
          changed = true;
        } else if (!match.source && item.source) {
          match.source = item.source;
          changed = true;
        }
      }
      d[key] = existing;
    });
    state.meta.seededSchuldrechtBtGesetzV1 = true;
    return changed;
  }

  function findSachenrechtSubjectId() {
    const found = allSubjects().find((s) => {
      const t = (s.title || '').toLowerCase().trim();
      return t === 'sachenrecht' || t.includes('sachenrecht') || s.id === 'sachenrecht';
    });
    return found ? found.id : 'sachenrecht';
  }

  function seedSachenrechtContent() {
    if (!state.meta) state.meta = {};
    if (state.meta.seededSachenrechtV2) return false;
    const srId = findSachenrechtSubjectId();
    const d = ensureSubjectData(srId);
    let changed = false;
    ['schemata', 'definitionen', 'streits'].forEach((key) => {
      const existing = d[key] || [];
      const byId = new Map(existing.map((x) => [x.id, x]));
      const byTitle = new Map(existing.map((x) => [(x.title || '').trim().toLowerCase(), x]));
      for (const item of SACHENRECHT_SEED[key]) {
        const match = byId.get(item.id) || byTitle.get(item.title.trim().toLowerCase());
        if (!match) {
          existing.push({ ...item });
          changed = true;
        } else if (!match.source && item.source) {
          match.source = item.source;
          changed = true;
        }
      }
      d[key] = existing;
    });
    state.meta.seededSachenrechtV2 = true;
    return changed;
  }

  function findHandelsrechtSubjectId() {
    const subs = allSubjects();
    const exact = subs.find((s) => {
      const t = (s.title || '').toLowerCase().trim();
      return t === 'handelsrecht' || s.id === 'handelsrecht';
    });
    if (exact) return exact.id;
    const partial = subs.find((s) => {
      const t = (s.title || '').toLowerCase().trim();
      return t.includes('handelsrecht') || t.includes('handels-');
    });
    return partial ? partial.id : 'handelsrecht';
  }

  function seedHandelsrechtContent() {
    if (!state.meta) state.meta = {};
    if (state.meta.seededHandelsrechtV1) return false;
    const hrId = findHandelsrechtSubjectId();
    const d = ensureSubjectData(hrId);
    let changed = false;
    ['schemata', 'definitionen', 'streits'].forEach((key) => {
      const existing = d[key] || [];
      const byId = new Map(existing.map((x) => [x.id, x]));
      const byTitle = new Map(existing.map((x) => [(x.title || '').trim().toLowerCase(), x]));
      for (const item of HANDELSRECHT_SEED[key]) {
        const match = byId.get(item.id) || byTitle.get(item.title.trim().toLowerCase());
        if (!match) {
          existing.push({ ...item });
          changed = true;
        } else if (!match.source && item.source) {
          match.source = item.source;
          changed = true;
        }
      }
      d[key] = existing;
    });
    state.meta.seededHandelsrechtV1 = true;
    return changed;
  }

  function findGesellschaftsrechtSubjectId() {
    const subs = allSubjects();
    const exact = subs.find((s) => {
      const t = (s.title || '').toLowerCase().trim();
      return t === 'gesellschaftsrecht' || s.id === 'gesellschaftsrecht';
    });
    if (exact) return exact.id;
    const partial = subs.find((s) => {
      const t = (s.title || '').toLowerCase().trim();
      return t.includes('gesellschaftsrecht');
    });
    return partial ? partial.id : 'gesellschaftsrecht';
  }

  function seedGesellschaftsrechtContent() {
    if (!state.meta) state.meta = {};
    if (state.meta.seededGesellschaftsrechtV1) return false;
    const grId = findGesellschaftsrechtSubjectId();
    const d = ensureSubjectData(grId);
    let changed = false;
    ['schemata', 'definitionen', 'streits'].forEach((key) => {
      const existing = d[key] || [];
      const byId = new Map(existing.map((x) => [x.id, x]));
      const byTitle = new Map(existing.map((x) => [(x.title || '').trim().toLowerCase(), x]));
      for (const item of GESELLSCHAFTSRECHT_SEED[key]) {
        const match = byId.get(item.id) || byTitle.get(item.title.trim().toLowerCase());
        if (!match) {
          existing.push({ ...item });
          changed = true;
        } else if (!match.source && item.source) {
          match.source = item.source;
          changed = true;
        }
      }
      d[key] = existing;
    });
    state.meta.seededGesellschaftsrechtV1 = true;
    return changed;
  }

  function findErbrechtSubjectId() {
    const subs = allSubjects();
    const exact = subs.find((s) => {
      const t = (s.title || '').toLowerCase().trim();
      return t === 'erbrecht' || s.id === 'erbrecht';
    });
    if (exact) return exact.id;
    const partial = subs.find((s) => {
      const t = (s.title || '').toLowerCase().trim();
      return t.includes('erbrecht');
    });
    return partial ? partial.id : 'erbrecht';
  }

  function seedErbrechtContent() {
    if (!state.meta) state.meta = {};
    if (state.meta.seededErbrechtV1) return false;
    const erId = findErbrechtSubjectId();
    const d = ensureSubjectData(erId);
    let changed = false;
    ['schemata', 'definitionen', 'streits'].forEach((key) => {
      const existing = d[key] || [];
      const byId = new Map(existing.map((x) => [x.id, x]));
      const byTitle = new Map(existing.map((x) => [(x.title || '').trim().toLowerCase(), x]));
      for (const item of ERBRECHT_SEED[key]) {
        const match = byId.get(item.id) || byTitle.get(item.title.trim().toLowerCase());
        if (!match) {
          existing.push({ ...item });
          changed = true;
        } else if (!match.source && item.source) {
          match.source = item.source;
          changed = true;
        }
      }
      d[key] = existing;
    });
    state.meta.seededErbrechtV1 = true;
    return changed;
  }

  function findKreditsicherungsrechtSubjectId() {
    const subs = allSubjects();
    const exact = subs.find((s) => {
      const t = (s.title || '').toLowerCase().trim();
      return t === 'kreditsicherungsrecht' || s.id === 'kreditsicherungsrecht';
    });
    if (exact) return exact.id;
    const partial = subs.find((s) => {
      const t = (s.title || '').toLowerCase().trim();
      return t.includes('kreditsicherung');
    });
    if (partial) return partial.id;
    // Automatically add Kreditsicherungsrecht under Zivilrecht if not present yet
    const bgbSub = getSubject(findBgbAtSubjectId());
    const zivilAreaId = (bgbSub && bgbSub.areaId) ? bgbSub.areaId : 'zivilrecht';
    if (!state.customSubjects) state.customSubjects = [];
    state.customSubjects.push({
      id: 'kreditsicherungsrecht',
      areaId: zivilAreaId,
      title: 'Kreditsicherungsrecht',
      desc: 'Bürgschaft, Sicherungsübereignung, Sicherungszession, Eigentumsvorbehalt, Hypothek, Grundschuld & Pfandrechte (§§ 765 ff., 929 ff., 398, 1113 ff., 1191 ff. BGB)'
    });
    return 'kreditsicherungsrecht';
  }

  function seedKreditsicherungsrechtContent() {
    if (!state.meta) state.meta = {};
    if (state.meta.seededKreditsicherungV1) return false;
    const ksId = findKreditsicherungsrechtSubjectId();
    const d = ensureSubjectData(ksId);
    let changed = true;
    ['schemata', 'definitionen', 'streits'].forEach((key) => {
      const existing = d[key] || [];
      const byId = new Map(existing.map((x) => [x.id, x]));
      const byTitle = new Map(existing.map((x) => [(x.title || '').trim().toLowerCase(), x]));
      for (const item of KREDITSICHERUNG_SEED[key]) {
        const match = byId.get(item.id) || byTitle.get(item.title.trim().toLowerCase());
        if (!match) {
          existing.push({ ...item });
          changed = true;
        } else if (!match.source && item.source) {
          match.source = item.source;
          changed = true;
        }
      }
      d[key] = existing;
    });
    state.meta.seededKreditsicherungV1 = true;
    return changed;
  }

  function findZpoSubjectId() {
    const subs = allSubjects();
    const exact = subs.find((s) => {
      const t = (s.title || '').toLowerCase().trim();
      return t === 'zpo' || t === 'zivilprozessrecht' || s.id === 'zpo' || s.id === 'zivilprozessrecht';
    });
    if (exact) return exact.id;
    const partial = subs.find((s) => {
      const t = (s.title || '').toLowerCase().trim();
      return t.includes('zpo') || t.includes('zivilprozess');
    });
    if (partial) return partial.id;
    const bgbSub = getSubject(findBgbAtSubjectId());
    const zivilAreaId = (bgbSub && bgbSub.areaId) ? bgbSub.areaId : 'zivilrecht';
    if (!state.customSubjects) state.customSubjects = [];
    state.customSubjects.push({
      id: 'zpo',
      areaId: zivilAreaId,
      title: 'ZPO (Erkenntnis- & Zwangsvollstreckungsrecht)',
      desc: 'Zivilprozessrecht I & II: Klagearten, Zuständigkeit, Parteilehre, Rechtsmittel, Einstweiliger Rechtsschutz, Zwangsvollstreckung (§§ 1–945 ZPO)'
    });
    return 'zpo';
  }

  function seedZpoContent() {
    if (!state.meta) state.meta = {};
    if (state.meta.seededZpoV1) return false;
    const zpoId = findZpoSubjectId();
    const d = ensureSubjectData(zpoId);
    let changed = false;
    ['schemata', 'definitionen', 'streits'].forEach((key) => {
      const existing = d[key] || [];
      const byId = new Map(existing.map((x) => [x.id, x]));
      const byTitle = new Map(existing.map((x) => [(x.title || '').trim().toLowerCase(), x]));
      for (const item of ZPO_SEED[key]) {
        const match = byId.get(item.id) || byTitle.get(item.title.trim().toLowerCase());
        if (!match) {
          existing.push({ ...item });
          changed = true;
        } else if (!match.source && item.source) {
          match.source = item.source;
          changed = true;
        }
      }
      d[key] = existing;
    });
    state.meta.seededZpoV1 = true;
    return changed;
  }

  function formatSchemaBody(raw) {
    if (!raw) return '';
    const lineRe = /^(\s*)((?:I|II|III|IV|V|VI|VII|VIII|IX|X)\.|\d+\.|[a-z]\)|[a-z]{2}\)|\(\d+\)|\([a-z]\))\s+(.*)$/;

    function levelOf(marker) {
      if (/^(?:I|II|III|IV|V|VI|VII|VIII|IX|X)\.$/.test(marker)) return 'l1';
      if (/^\d+\.$/.test(marker)) return 'l2';
      if (/^[a-z]\)$/.test(marker)) return 'l3';
      if (/^[a-z]{2}\)$/.test(marker)) return 'l4';
      if (/^\(\d+\)$/.test(marker)) return 'l5';
      return 'l6';
    }

    function splitHeadAndNote(text) {
      // Find earliest separator (: , → , – ) or explanatory parenthesis not starting with § / Art.
      let cut = -1;
      for (const sep of [': ', ' → ', ' – ']) {
        const idx = text.indexOf(sep);
        if (idx !== -1 && (cut === -1 || idx < cut)) cut = idx;
      }
      // Check parentheses before cut (or anywhere if no cut)
      const searchEnd = cut === -1 ? text.length : cut;
      const sub = text.slice(0, searchEnd);
      const parenRe = /\s+\(([^)]*)\)/g;
      let m;
      while ((m = parenRe.exec(sub)) !== null) {
        const inner = m[1].trim();
        // Keep short statutory references like (§ 362 I BGB) or (Art. 2 I GG) as part of the bold heading
        const isPureCitation = /^(?:§§?|Art\.)\s*[0-9a-zA-Z.,\s–\-f/]+(?:BGB|HGB|ZPO|StGB|GG|InsO|UmwG|SGB|VVG|BRAO|HintG)?$/.test(inner);
        if (!isPureCitation) {
          cut = m.index;
          break;
        }
      }
      if (cut === -1) return { head: text, note: '' };
      return { head: text.slice(0, cut), note: text.slice(cut) };
    }

    return String(raw).split('\n').map((line) => {
      if (!line.trim()) return '<div class="sc-gap"></div>';
      const match = line.match(lineRe);
      if (!match) {
        return `<div class="sc-line sc-free"><span class="sc-note">${esc(line.trim())}</span></div>`;
      }
      const marker = match[2];
      const rest = match[3];
      const lvl = levelOf(marker);
      const { head, note } = splitHeadAndNote(rest);
      return `<div class="sc-line sc-${lvl}"><span class="sc-num">${esc(marker)}</span> <strong class="sc-title">${esc(head)}</strong>${note ? `<span class="sc-note">${esc(note)}</span>` : ''}</div>`;
    }).join('');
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
      <div class="home-top-whisper">
        <span class="home-whisper-date">${esc(todayPretty)}</span>
        <span class="home-whisper-quote">Ius est ars boni et aequi.</span>
      </div>

      <figure class="home-photo-banner">
        <img src="${HERO_IMG_DATA}" alt="Bibliothek" class="home-photo-img">
        <figcaption class="home-photo-overlay">
          <div class="home-banner-title">RATIO LEGIS</div>
          <div class="home-banner-star">✦</div>
          <div class="home-banner-sub">Klarheit im System · Ruhe im Denken</div>
        </figcaption>
      </figure>

      ${renderCountdownHtml()}

      <div class="editorial-script-head">
        <h2 class="editorial-script-title">Rechtsgebiete</h2>
        <div class="editorial-script-rule"><span>✦</span></div>
      </div>
      <div class="areas-grid">
        ${areas.map((a, idx) => {
          const cnt = allSubjects().filter((s) => s.areaId === a.id).length;
          return `<div class="area-folder-wrap">
            <button class="area-card" data-area="${esc(a.id)}" style="--card-bg:${a.bg};--card-ink:${a.text};--card-border:${a.border}">
              <div class="area-card-top">
                <span class="area-roman">${roman[idx] || idx + 1}</span>
                <span class="area-arrow">→</span>
              </div>
              <div class="area-card-title">${esc(a.title)}</div>
              <div class="area-card-sub">${esc(a.subtitle)}</div>
              <div class="area-card-foot">${cnt} Teilgebiete</div>
            </button>
          </div>`;
        }).join('')}
      </div>

      <div class="editorial-script-head editorial-script-head-sm">
        <h2 class="editorial-script-title">Planung &amp; Tagesfokus</h2>
        <div class="editorial-script-rule"><span>✦</span></div>
      </div>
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
          ${e.body ? (tab === 'schemata' ? `<div class="entry-body schema-body">${formatSchemaBody(e.body)}</div>` : `<div class="entry-body">${esc(e.body)}</div>`) : ''}
          ${e.image ? `<img class="entry-img" src="${e.image}" alt="${esc(e.title)}">` : ''}
          ${e.source ? `<div class="entry-source"><span class="entry-source-label">Quelle:</span> ${esc(e.source)}</div>` : ''}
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
      ${!isCard ? `<div class="field"><label>Quelle (z. B. §-Norm, Skript, Lehrbuch, BGH)</label><input id="enSource" value="${esc(existing?.source || '')}" placeholder="z. B. § 280 BGB; Looschelders, Schuldrecht AT"></div>` : ''}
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
      const s = isCard ? '' : (document.getElementById('enSource')?.value.trim() || '');
      if (!t) return;
      if (existing) {
        if (isCard) { existing.front = t; existing.back = b; }
        else { existing.title = t; existing.body = b; existing.source = s; }
      } else {
        if (isCard) d.karteikarten.push({ id: 'kk_' + Date.now(), front: t, back: b, status: 'neu' });
        else d[tab].push({ id: 'en_' + Date.now(), title: t, body: b, source: s });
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
    seedSchuldrechtAtContent();
    seedSchuldrechtBtVertragContent();
    seedSchuldrechtBtGesetzContent();
    seedSachenrechtContent();
    seedHandelsrechtContent();
    seedGesellschaftsrechtContent();
    seedErbrechtContent();
    seedKreditsicherungsrechtContent();
    seedZpoContent();
    render();
    const loaded = await window.RLSync.loadState();
    if (loaded) {
      state = { ...createEmptyState(), ...loaded };
      const addedBgb = seedBgbAtContent();
      const addedSr = seedSchuldrechtAtContent();
      const addedSrBtV = seedSchuldrechtBtVertragContent();
      const addedSrBtG = seedSchuldrechtBtGesetzContent();
      const addedSach = seedSachenrechtContent();
      const addedHr = seedHandelsrechtContent();
      const addedGr = seedGesellschaftsrechtContent();
      const addedEr = seedErbrechtContent();
      const addedKs = seedKreditsicherungsrechtContent();
      const addedZpo = seedZpoContent();
      if (addedBgb || addedSr || addedSrBtV || addedSrBtG || addedSach || addedHr || addedGr || addedEr || addedKs || addedZpo) window.RLSync.saveStateNow(state);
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
