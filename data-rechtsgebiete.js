/* =====================================================================
 * Ratio Legis — Feste Datenbasis: 4 Hauptbereiche & 37 Unterrechtsgebiete
 * Exakt nach den Foto-Vorlagen (Zivilrecht 11, Strafrecht 17, Öff. Recht 9)
 * ===================================================================== */

window.RL_AREAS = [
  {
    id: 'zivilrecht',
    title: 'Zivilrecht',
    subtitle: 'BGB, Nebengebiete & Zivilprozessrecht',
    color: '#688471',
    bg: '#EAF0EC',
    text: '#334A3B',
    border: '#C6D4CA',
    icon: 'handshake'
  },
  {
    id: 'strafrecht',
    title: 'Strafrecht',
    subtitle: 'AT, BT & Strafprozessrecht',
    color: '#A87C7A',
    bg: '#F5ECEB',
    text: '#573938',
    border: '#DFCAC8',
    icon: 'columns'
  },
  {
    id: 'oeffrecht',
    title: 'Öffentliches Recht',
    subtitle: 'Verfassungs-, Verwaltungs- & Europarecht',
    color: '#6B859E',
    bg: '#EBF0F5',
    text: '#33485C',
    border: '#C5D3E0',
    icon: 'landmark'
  },
  {
    id: 'weiteres',
    title: 'Weiteres Recht',
    subtitle: 'Schwerpunktbereich & eigene Rechtsgebiete',
    color: '#8E807A',
    bg: '#F1EEEC',
    text: '#493F3B',
    border: '#D7CFCB',
    icon: 'book'
  }
];

window.RL_SUBJECTS = [
  /* --- Zivilrecht (11) --- */
  { id: 'bgb-at', areaId: 'zivilrecht', title: 'BGB AT', desc: '§§ 1–240 BGB · Willenserklärung, Vertrag, Stellvertretung, Anfechtung' },
  { id: 'schuldrecht-at', areaId: 'zivilrecht', title: 'Schuldrecht AT', desc: '§§ 241–432 BGB · Leistungsstörungen, Rücktritt, Schadensersatz, AGB' },
  { id: 'vertragliche-schuldv', areaId: 'zivilrecht', title: 'Vertragliche Schuldverhältnisse', desc: '§§ 433–811 BGB · Kauf, Werk, Miete, Dienst, Auftrag, Bürgschaft' },
  { id: 'gesetzliche-schuldv', areaId: 'zivilrecht', title: 'Gesetzliche Schuldverhältnisse', desc: 'GoA, Bereicherungsrecht (§§ 812 ff.), Deliktsrecht (§§ 823 ff.)' },
  { id: 'sachenrecht', areaId: 'zivilrecht', title: 'Sachenrecht', desc: '§§ 854–1296 BGB · Besitz, Eigentum, EBV, Kreditsicherungsrecht' },
  { id: 'familienrecht', areaId: 'zivilrecht', title: 'Familienrecht', desc: '§§ 1297–1921 BGB · Ehewirkungen, Güterrecht, Verwandtschaft' },
  { id: 'erbrecht', areaId: 'zivilrecht', title: 'Erbrecht', desc: '§§ 1922–2385 BGB · Gesetzliche & gewillkürte Erbfolge, Pflichtteil' },
  { id: 'handelsrecht', areaId: 'zivilrecht', title: 'Handelsrecht', desc: 'HGB · Kaufmannseigenschaft, Handelsregister, Prokura, Handelsgeschäfte' },
  { id: 'gesellschaftsrecht', areaId: 'zivilrecht', title: 'Gesellschaftsrecht', desc: 'GbR, OHG, KG, Grundzüge GmbH & Aktienrecht' },
  { id: 'arbeitsrecht', areaId: 'zivilrecht', title: 'Arbeitsrecht', desc: 'Individualarbeitsrecht, Kündigungsschutz, Betriebsübergang' },
  { id: 'zpo', areaId: 'zivilrecht', title: 'Zivilprozessrecht (ZPO)', desc: 'Erkenntnisverfahren, Rechtskraft, Zwangsvollstreckung' },

  /* --- Strafrecht (17) --- */
  { id: 'strafrecht-at', areaId: 'strafrecht', title: 'Strafrecht AT', desc: '§§ 1–79b StGB · Tatbestand, Rechtswidrigkeit, Schuld, Versuch, Täterschaft' },
  { id: 'toetungsdelikte', areaId: 'strafrecht', title: 'Tötungsdelikte', desc: '§§ 211–222 StGB · Mord, Totschlag, Tötung auf Verlangen, Fahrlässige Tötung' },
  { id: 'kv-delikte', areaId: 'strafrecht', title: 'Körperverletzungsdelikte', desc: '§§ 223–231 StGB · Einfache, gefährliche, schwere KV, Beteiligung an Schlägerei' },
  { id: 'freiheitsdelikte', areaId: 'strafrecht', title: 'Freiheitsdelikte', desc: '§§ 239–241 StGB · Freiheitsberaubung, Nötigung, Bedrohung, Erpresserischer Menschenraub' },
  { id: 'beleidigungsdelikte', areaId: 'strafrecht', title: 'Beleidigungsdelikte', desc: '§§ 185–200 StGB · Beleidigung, Üble Nachrede, Verleumdung' },
  { id: 'diebstahl-unterschlagung', areaId: 'strafrecht', title: 'Diebstahl und Unterschlagung', desc: '§§ 242–248c StGB · Diebstahl, besonders schwerer Fall, Qualifikationen, Unterschlagung' },
  { id: 'raub-erpressung', areaId: 'strafrecht', title: 'Raub und Erpressung', desc: '§§ 249–256 StGB · Raub, schwerer Raub, Räuberischer Diebstahl, Räuberische Erpressung' },
  { id: 'betrug-untreue', areaId: 'strafrecht', title: 'Betrug und Untreue', desc: '§§ 263–266b StGB · Betrug, Computerbetrug, Untreue, Missbrauch von Scheck-/Kreditkarten' },
  { id: 'anschlussdelikte', areaId: 'strafrecht', title: 'Anschlussdelikte', desc: '§§ 257–261 StGB · Begünstigung, Strafvereitelung, Hehlerei, Geldwäsche' },
  { id: 'sachbeschaedigung', areaId: 'strafrecht', title: 'Sachbeschädigungsdelikte', desc: '§§ 303–305a StGB · Sachbeschädigung, Datenveränderung, Zerstörung von Bauwerken' },
  { id: 'brandstiftung', areaId: 'strafrecht', title: 'Brandstiftungsdelikte', desc: '§§ 306–306f StGB · Brandstiftung, schwere & besonders schwere Brandstiftung' },
  { id: 'urkundendelikte', areaId: 'strafrecht', title: 'Urkundendelikte', desc: '§§ 267–282 StGB · Urkundenfälschung, Urkundenunterdrückung, Falschbeurkundung' },
  { id: 'aussagedelikte', areaId: 'strafrecht', title: 'Aussagedelikte', desc: '§§ 153–163 StGB · Falsche uneidliche Aussage, Meineid, Falsche Verdächtigung' },
  { id: 'strassenverkehr', areaId: 'strafrecht', title: 'Straßenverkehrsdelikte', desc: '§§ 315b–316, 142, 323a StGB · Gefährdung des Straßenverkehrs, Unfallflucht, Vollrausch' },
  { id: 'amtsdelikte', areaId: 'strafrecht', title: 'Amtsdelikte', desc: '§§ 331–358 StGB · Vorteilsannahme, Bestechlichkeit, Rechtsbeugung, Körperverletzung im Amt' },
  { id: 'widerstand', areaId: 'strafrecht', title: 'Widerstand gegen Vollstreckungsbeamte', desc: '§§ 113–115 StGB · Widerstand, tätlicher Angriff, Schutz von Vollstreckungsbeamten' },
  { id: 'stpo', areaId: 'strafrecht', title: 'Strafprozessrecht (StPO)', desc: 'Ermittlungsverfahren, Zwangsmaßnahmen, Beweisverwertungsverbote, Rechtsmittel' },

  /* --- Öffentliches Recht (9) --- */
  { id: 'staatsorga', areaId: 'oeffrecht', title: 'Staatsorganisationsrecht', desc: 'GG · Staatsstrukturprinzipien, Bundesorgane, Gesetzgebung, Verfassungsprozessrecht' },
  { id: 'grundrechte', areaId: 'oeffrecht', title: 'Grundrechte', desc: 'Art. 1–19 GG · Schutzbereich, Eingriff, Verfassungsrechtliche Rechtfertigung, Verfassungsbeschwerde' },
  { id: 'allg-vwrecht', areaId: 'oeffrecht', title: 'Allgemeines Verwaltungsrecht', desc: 'VwVfG · Verwaltungsakt, Nebenbestimmungen, Rücknahme & Widerruf, Öffentlich-rechtlicher Vertrag' },
  { id: 'vwgo', areaId: 'oeffrecht', title: 'Verwaltungsprozessrecht (VwGO)', desc: 'Anfechtungs-, Verpflichtungs-, Leistungs-, Feststellungs- & Fortsetzungsfeststellungsklage, Eilrechtsschutz' },
  { id: 'kommunalrecht', areaId: 'oeffrecht', title: 'Kommunalrecht', desc: 'Selbstverwaltungsgarantie (Art. 28 II GG), Gemeindeorgane, Kommunalverfassungsstreit, Satzungen' },
  { id: 'polizeirecht', areaId: 'oeffrecht', title: 'Polizei- und Ordnungsrecht', desc: 'Gefahrenabwehr, Standardmaßnahmen, Generalklausel, Vollstreckung, Kostenersatz' },
  { id: 'baurecht', areaId: 'oeffrecht', title: 'Baurecht', desc: 'Bauleitplanung (BauGB), Baugenehmigung (BauO), Nachbarschutz, Bauordnungsverfügungen' },
  { id: 'europarecht', areaId: 'oeffrecht', title: 'Europarecht', desc: 'EUV / AEUV · Grundfreiheiten, Anwendungsvorrang, Richtlinienwirkung, EuGH-Verfahren' },
  { id: 'staatshaftung', areaId: 'oeffrecht', title: 'Staatshaftungsrecht', desc: 'Amtshaftung (§ 839 BGB i.V.m. Art. 34 GG), Enteignungsgleicher Eingriff, Folgenbeseitigung' }
];
