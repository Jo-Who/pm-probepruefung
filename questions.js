// Probeprüfung Projektmanagement – Fragenpool
// Basierend auf den Vorlesungen U1–U6 (Thomas Frehner, HWZ, 2026)
// Jede Frage: { cat, q, options:[...], correct: index, expl }

const QUESTIONS = [
  // ===================== METHODEN / WISSENSBEREICHE (10) =====================
  {
    cat: "Methoden / Wissensbereiche",
    q: "Woran orientiert sich der Lehrgang gemäss Kursunterlagen für seine Definitionen im Projektmanagement?",
    options: ["Am ITIL-Framework", "Am PMBOK-Standard", "Am COBIT-Modell", "An der ISO 27001"],
    correct: 1,
    expl: "Laut U1 orientiert sich der Lehrgang für Definitionen am PMBOK-Standard (Project Management Institute)."
  },
  {
    cat: "Methoden / Wissensbereiche",
    q: "Welches Modell beschreibt die Teamentwicklungsphasen Forming, Storming, Norming, Performing und Adjourning?",
    options: ["Modell von Tuckman", "Stacey-Matrix", "Cynefin-Framework", "Golden Circle"],
    correct: 0,
    expl: "Bruce Tuckman beschreibt die fünf Teamentwicklungsphasen: Forming, Storming, Norming, Performing und Adjourning (U4)."
  },
  {
    cat: "Methoden / Wissensbereiche",
    q: "Wofür stehen die Buchstaben der SMART-Methode zur Zielsetzung?",
    options: [
      "Strategisch, Messbar, Agil, Realistisch, Terminiert",
      "Spezifisch, Messbar, Ausführbar, Realistisch, Terminiert",
      "Simpel, Modular, Ambitioniert, Robust, Testbar",
      "Spezifisch, Modern, Attraktiv, Reaktiv, Transparent"
    ],
    correct: 1,
    expl: "SMART = Spezifisch, Messbar, Ausführbar (erreichbar), Realistisch und Terminiert (U4)."
  },
  {
    cat: "Methoden / Wissensbereiche",
    q: "Was beschreibt die CO-STAR-Methode?",
    options: [
      "Ein Risikoklassifizierungs-Schema",
      "Eine Value Proposition / Vorlage zur Ideenentwicklung",
      "Ein Phasenmodell für Bauprojekte",
      "Eine Methode zur Kostenschätzung"
    ],
    correct: 1,
    expl: "CO-STAR ist eine Value Proposition zur Entwicklung von Projektideen: Customer, Opportunity, Solution, Team, Advantage, Results (U2)."
  },
  {
    cat: "Methoden / Wissensbereiche",
    q: "Wofür stehen die drei Ebenen des Golden Circle nach Simon Sinek?",
    options: ["Plan, Do, Check", "Why, How, What", "Who, When, Where", "Cost, Time, Quality"],
    correct: 1,
    expl: "Der Golden Circle umfasst WHY, HOW und WHAT und wird u.a. für die Projektkommunikation genutzt (U2)."
  },
  {
    cat: "Methoden / Wissensbereiche",
    q: "Was berechnet die Earned Value Analyse (EVA / EVM)?",
    options: [
      "Nur die verbleibende Projektdauer",
      "Kennzahlen zum Projektfortschritt hinsichtlich Kosten, Zeit und Leistungsumfang aus Plan- und Ist-Daten",
      "Die Eintrittswahrscheinlichkeit von Risiken",
      "Die Anzahl benötigter Stakeholder"
    ],
    correct: 1,
    expl: "Die Earned Value Analyse berechnet mit Plan- und Ist-Daten Kennzahlen, die den Fortschritt bezüglich Kosten, Zeit und Leistungsumfang bewerten (U6)."
  },
  {
    cat: "Methoden / Wissensbereiche",
    q: "Wofür stehen die Schritte des PDCA-Zyklus im Qualitätsmanagement?",
    options: ["Plan, Develop, Control, Adjust", "Prepare, Do, Confirm, Act", "Plan, Do, Check, Act", "Predict, Deploy, Check, Audit"],
    correct: 2,
    expl: "Der PDCA-Zyklus steht für Plan, Do, Check und Act (U6)."
  },
  {
    cat: "Methoden / Wissensbereiche",
    q: "Welche Methode hilft, anhand des Verhältnisses von Anforderungen und Technologie/Vorgehen (z.B. einfach bis chaotisch) das passende Vorgehen zu wählen?",
    options: ["Tuckman-Modell", "Stacey-Matrix bzw. Cynefin-Framework", "SMART-Methode", "Earned Value Analyse"],
    correct: 1,
    expl: "Stacey-Matrix und Cynefin-Framework helfen bei der Wahl zwischen klassischem und agilem Vorgehen (U3)."
  },
  {
    cat: "Methoden / Wissensbereiche",
    q: "Was ist der kritische Pfad in einem Projekt?",
    options: [
      "Die Aufgaben mit dem höchsten Budget",
      "Die Folge von Vorgängen, welche die Gesamtdauer des Projekts bestimmt",
      "Der Weg mit den meisten Meilensteinen",
      "Die Aufgaben ohne zugewiesene Verantwortliche"
    ],
    correct: 1,
    expl: "Der kritische Pfad folgt den Aufgaben, welche die Gesamtdauer des Projekts bestimmen; Verzögerungen dort sind besonders riskant (U5)."
  },
  {
    cat: "Methoden / Wissensbereiche",
    q: "Welche zwei Dimensionen werden zur Klassifizierung von Projektrisiken verwendet?",
    options: [
      "Kosten und Termin",
      "Eintrittswahrscheinlichkeit und negatives Ausmass",
      "Komplexität und Neuartigkeit",
      "Dringlichkeit und Einfluss"
    ],
    correct: 1,
    expl: "Risiken werden nach Eintrittswahrscheinlichkeit (niedrig–hoch) und negativem Ausmass (klein–gross) klassifiziert (U5)."
  },

  // ===================== ORGANISATION, ROLLEN UND AKV (5) =====================
  {
    cat: "Organisation, Rollen und AKV",
    q: "Wer ist verantwortlich für die Ergebnisse des Projekts und die Erreichung der Ziele innerhalb des Kosten- und Terminrahmens?",
    options: ["Der Projektleiter", "Der Auftraggeber", "Der Projektausschuss", "Der Stakeholder"],
    correct: 1,
    expl: "Der Auftraggeber ist verantwortlich für die Ergebnisse und die Zielerreichung innerhalb des Kosten- und Terminrahmens. Er ist immer eine einzelne natürliche Person aus der Stammorganisation (U1)."
  },
  {
    cat: "Organisation, Rollen und AKV",
    q: "Welche Aussage zur Rolle des Auftraggebers ist gemäss Hermes korrekt?",
    options: [
      "Es können mehrere Auftraggeber gleichzeitig benannt werden",
      "Der Auftraggeber ist immer eine einzelne natürliche Person aus der Stammorganisation",
      "Der Auftraggeber wird vom Projektleiter ernannt",
      "Der Auftraggeber ist Teil des Projektteams"
    ],
    correct: 1,
    expl: "Der Auftraggeber ist immer eine einzelne natürliche Person aus der Stammorganisation – es darf nur einen Auftraggeber geben (U1)."
  },
  {
    cat: "Organisation, Rollen und AKV",
    q: "In welchem Verhältnis stehen Projektleiter und Auftraggeber?",
    options: [
      "Der Projektleiter ernennt und führt den Auftraggeber",
      "Der Projektleiter führt das Projekt im Auftrag des Auftraggebers und wird von diesem ernannt und geführt",
      "Beide sind gleichgestellt und unabhängig",
      "Der Projektleiter berichtet ausschliesslich an den Projektausschuss"
    ],
    correct: 1,
    expl: "Der Projektleiter führt das Projekt im Auftrag des Auftraggebers und wird von diesem ernannt und geführt (U1)."
  },
  {
    cat: "Organisation, Rollen und AKV",
    q: "Was ist eine zentrale Aufgabe des Projektausschusses?",
    options: [
      "Operative Durchführung der Arbeitspakete",
      "Beratung und Unterstützung des Auftraggebers sowie Verankerung des Projekts in der Organisation",
      "Erstellung des Gantt-Charts",
      "Ernennung des Auftraggebers"
    ],
    correct: 1,
    expl: "Der Projektausschuss berät und unterstützt den Auftraggeber und verankert das Projekt in der vertretenen Organisation (U1)."
  },
  {
    cat: "Organisation, Rollen und AKV",
    q: "Wofür steht die Abkürzung AKV im Kontext von Projektrollen?",
    options: [
      "Aufgaben, Kompetenzen, Verantwortung",
      "Auftrag, Kosten, Vorgehen",
      "Analyse, Konzept, Validierung",
      "Aufwand, Kalkulation, Vertrag"
    ],
    correct: 0,
    expl: "AKV steht für Aufgaben, Kompetenzen und Verantwortung – sie sollten jeder Rolle klar mitgegeben werden (U1)."
  },

  // ===================== PHASEN UND MEILENSTEINE (10) =====================
  {
    cat: "Phasen und Meilensteine",
    q: "Womit endet jede Phase in einem Phasenplan?",
    options: ["Mit einem Statusbericht", "Mit einem Meilenstein", "Mit einem Arbeitspaket", "Mit einer Risikoanalyse"],
    correct: 1,
    expl: "Jede Phase endet mit einem Meilenstein; zu diesem Zeitpunkt sollen die Zwischenergebnisse vorliegen (U2)."
  },
  {
    cat: "Phasen und Meilensteine",
    q: "Welche Eigenschaft kennzeichnet den einfachen Phasenplan?",
    options: [
      "Phasen werden in Schleifen wiederholt durchlaufen",
      "Alle Phasen bauen aufeinander auf; eine neue Phase beginnt erst nach Abschluss der vorherigen",
      "Aufgaben werden gleichzeitig (parallel) erledigt",
      "Es gibt keine Meilensteine"
    ],
    correct: 1,
    expl: "Im einfachen Phasenplan bauen alle Phasen aufeinander auf – übersichtlich, aber unflexibel, da eine Phase erst nach Abschluss der vorherigen beginnt (U2)."
  },
  {
    cat: "Phasen und Meilensteine",
    q: "Was zeichnet den iterativen Phasenplan aus?",
    options: [
      "Einzelne Phasen werden in Schleifen immer wieder durchlaufen, um sich dem Ergebnis schrittweise anzunähern",
      "Alle Phasen laufen strikt nacheinander ab",
      "Es gibt nur eine einzige Phase",
      "Phasen dürfen nicht überlappen"
    ],
    correct: 0,
    expl: "Beim iterativen Phasenplan werden Phasen in Schleifen wiederholt durchlaufen und das Ergebnis Schritt für Schritt angenähert (U2)."
  },
  {
    cat: "Phasen und Meilensteine",
    q: "Welcher Vorteil ergibt sich beim parallelen Phasenplan?",
    options: [
      "Maximale Übersichtlichkeit durch strikte Reihenfolge",
      "Komplexe Projekte können in kürzerer Zeit fertiggestellt werden, da Aufgaben gleichzeitig erledigt werden",
      "Es werden keine Meilensteine benötigt",
      "Die Planung wird vollständig vermieden"
    ],
    correct: 1,
    expl: "Beim parallelen Phasenplan können Aufgaben gleichzeitig erledigt werden; oft reicht der teilweise Abschluss einer Phase, um die nächste zu beginnen (U2)."
  },
  {
    cat: "Phasen und Meilensteine",
    q: "Welches Ziel verfolgt die Phase Initialisierung (Vorprojekt)?",
    options: [
      "Das fertige Produkt zu realisieren und zu testen",
      "Eine definierte Ausgangslage zu schaffen und sicherzustellen, dass die Projektziele mit den Zielen/Strategien der Organisation abgestimmt sind",
      "Die Einführung beim Kunden durchzuführen",
      "Das Projekt abzuschliessen und das Team zu entlasten"
    ],
    correct: 1,
    expl: "Die Initialisierung schafft eine definierte Ausgangslage und stellt die Abstimmung der Projektziele mit den Organisationszielen sicher; der Entscheid zur Projektfreigabe wird getroffen (U4)."
  },
  {
    cat: "Phasen und Meilensteine",
    q: "Was geschieht in der Phase Konzept?",
    options: [
      "Die in der Initialisierung gewählte Variante wird konkretisiert und detailliert ausgearbeitet",
      "Das Produkt wird produktiv eingeführt",
      "Die Projektidee wird erstmals erfunden",
      "Das Team wird aufgelöst"
    ],
    correct: 0,
    expl: "In der Phase Konzept wird die gewählte Variante konkretisiert, z.B. Anforderungen detailliert, Systemarchitektur, Geschäfts-, System- und Betriebskonzept (U6)."
  },
  {
    cat: "Phasen und Meilensteine",
    q: "Welche Tätigkeit ist typisch für die Phase Realisierung?",
    options: [
      "Festlegung der ersten Projektidee",
      "Realisierung und Testen der Lösung sowie Vorbereitung der Einführung",
      "Abstimmung der Ziele mit der Unternehmensstrategie",
      "Auswahl des Auftraggebers"
    ],
    correct: 1,
    expl: "In der Realisierung wird das Produkt realisiert und getestet, Dokumentationen erstellt, Migration/Einführung vorbereitet und Einführungsrisiken abgewogen (U6)."
  },
  {
    cat: "Phasen und Meilensteine",
    q: "Wozu dienen Meilensteine im Phasenplan zusätzlich zur Strukturierung?",
    options: [
      "Zur Erhöhung der Projektkosten",
      "Zur Überprüfung der Zielvorgaben, damit der Projektleiter bei Abweichungen rechtzeitig eingreifen kann",
      "Zur Vermeidung von Dokumentation",
      "Zum automatischen Abschluss des Projekts"
    ],
    correct: 1,
    expl: "An jedem Meilenstein können die Zielvorgaben überprüft werden; bei Abweichungen kann der Projektleiter rechtzeitig eingreifen (U2)."
  },
  {
    cat: "Phasen und Meilensteine",
    q: "Was bildet die verbindliche Grundlage für die Projektfreigabe und ist die Vereinbarung zwischen Auftraggeber und Projektleiter?",
    options: ["Der Projektstrukturplan", "Der Durchführungsauftrag", "Der Statusbericht", "Die Stakeholderliste"],
    correct: 1,
    expl: "Der Durchführungsauftrag ist die verbindliche Grundlage für die Projektfreigabe und die Vereinbarung zwischen Auftraggeber und Projektleiter (U4)."
  },
  {
    cat: "Phasen und Meilensteine",
    q: "Was beinhaltet der Projektmanagementplan?",
    options: [
      "Nur das Budget des Projekts",
      "Die Gesamtplanung des Projekts und wesentliche Regelungen zu Methoden, Techniken, Rollen und Hilfsmitteln",
      "Ausschliesslich die Risikoliste",
      "Nur den Kommunikationsplan"
    ],
    correct: 1,
    expl: "Der Projektmanagementplan enthält die Gesamtplanung sowie wesentliche Regelungen zu Methoden, Techniken, Rollen und Hilfsmitteln; er wird nach dem Prinzip der rollenden Planung nachgeführt (U4)."
  },

  // ===================== PORTFOLIO MANAGEMENT (5) =====================
  {
    cat: "Portfolio Management",
    q: "Was versteht man unter Projektportfoliomanagement?",
    options: [
      "Die einmalige Planung eines einzelnen Projekts",
      "Die permanente Planung, Priorisierung, übergreifende Steuerung und Überwachung aller Projekte einer Organisation",
      "Die Erstellung des Gantt-Charts für ein Projekt",
      "Die operative Durchführung von Arbeitspaketen"
    ],
    correct: 1,
    expl: "Projektportfoliomanagement ist die permanente Planung, Priorisierung, übergreifende Steuerung und Überwachung aller Projekte einer Organisation bzw. eines Teilbereichs (U3, nach Seidl)."
  },
  {
    cat: "Portfolio Management",
    q: "Was unterscheidet ein Programm von einem Portfolio?",
    options: [
      "Ein Programm ist zeitlich unbegrenzt, ein Portfolio befristet",
      "Ein Programm ist eine zeitlich befristete Managementaufgabe für zusammengehörige Projekte mit gemeinsamem Ziel; ein Portfolio ist zeitlich unbegrenzt",
      "Programm und Portfolio sind identische Begriffe",
      "Ein Programm umfasst immer nur ein einziges Projekt"
    ],
    correct: 1,
    expl: "Programmmanagement ist eine zeitlich befristete Aufgabe für eine definierte Menge zusammengehöriger Projekte mit gemeinsamem Ziel; ein Portfolio ist hingegen zeitlich unbegrenzt (U3)."
  },
  {
    cat: "Portfolio Management",
    q: "Welches Ziel verfolgt das Portfoliomanagement primär?",
    options: [
      "Die technische Umsetzung einzelner Arbeitspakete",
      "Die Abstimmung der Projekte mit der Strategie und den wirtschaftlichen Ressourceneinsatz sicherzustellen",
      "Die Erstellung des Drehbuchs eines E-Learnings",
      "Die Auswahl der Programmiersprache"
    ],
    correct: 1,
    expl: "Beim Portfoliomanagement geht es u.a. um die Abstimmung der Projekte mit der Strategie, gezielte Projektauswahl, wirtschaftlichen Ressourceneinsatz und das Terminieren schwacher Projekte (U3)."
  },
  {
    cat: "Portfolio Management",
    q: "Welche Aussage zu einem Portfolio (gemäss Hermes) trifft zu?",
    options: [
      "Es umfasst genau ein Projekt",
      "Es ist zeitlich unbegrenzt und umfasst mehrere Projekte und möglicherweise Programme",
      "Es basiert auf einem festen Phasenmodell",
      "Es ist auf maximal ein Jahr befristet"
    ],
    correct: 1,
    expl: "Ein Portfolio ist zeitlich unbegrenzt und umfasst mehrere Projekte und möglicherweise Programme; es basiert auf Prozessen, nicht auf einem Phasenmodell (U3)."
  },
  {
    cat: "Portfolio Management",
    q: "Welche Aufgabe gehört zur Rolle des Portfoliomanagers?",
    options: [
      "Programmierung der Softwarelösung",
      "Leitung der Auswahl, Priorisierung und Ausgewogenheit des Portfolios sowie Ausrichtung an den strategischen Zielen",
      "Tägliche Führung eines einzelnen Projektteams",
      "Erstellung des Teaser-Videos"
    ],
    correct: 1,
    expl: "Der Portfoliomanager leitet Auswahl, Priorisierung und Ausgewogenheit des Portfolios und sorgt für die Ausrichtung an den strategischen Zielen (U3)."
  },

  // ===================== WERKZEUGE (5) =====================
  {
    cat: "Werkzeuge",
    q: "Was ist der Projektstrukturplan (PSP) bzw. Work Breakdown Structure (WBS)?",
    options: [
      "Ein Zeitstrahl mit Meilensteinen",
      "Eine Gliederung des Projekts in Teilaufgaben und Arbeitspakete als Grundlage für Termin-, Ablauf-, Ressourcen- und Kostenplanung",
      "Eine Liste aller Stakeholder",
      "Ein Bericht über den Projektstatus"
    ],
    correct: 1,
    expl: "Der PSP/WBS teilt das Projekt in Teilaufgaben und Arbeitspakete und bildet die Grundlage für Termin-, Ablauf-, Ressourcen- und Kostenplanung (U5)."
  },
  {
    cat: "Werkzeuge",
    q: "Welches Werkzeug war über viele Jahre der Standard im klassischen Projektmanagement zur Erstellung von Gantt-Charts?",
    options: ["Microsoft Project", "Microsoft Teams", "Miro", "Hermes Online"],
    correct: 0,
    expl: "Microsoft Project war über viele Jahre der Standard im klassischen Projektmanagement (U5)."
  },
  {
    cat: "Werkzeuge",
    q: "Was ist ProjectLibre?",
    options: [
      "Eine kostenpflichtige Cloud-Lösung von SAP",
      "Ein kostenloser Microsoft-Project-'Klon' (Client), der auch Mac, Linux und Solaris unterstützt",
      "Ein Add-On für PowerPoint",
      "Ein Risikomanagement-Tool"
    ],
    correct: 1,
    expl: "ProjectLibre ist ein kostenloser Microsoft-Project-'Klon' in der Client-Version und unterstützt auch non-Windows-Systeme wie Mac, Linux und Solaris (U5)."
  },
  {
    cat: "Werkzeuge",
    q: "Welcher Online-Standard / Werkzeugkasten mit etablierten Vorlagen wird im Kurs genutzt?",
    options: ["Jira", "Hermes Online (hermes.admin.ch)", "Trello", "Asana"],
    correct: 1,
    expl: "Als Online-Projektmanagement-Werkzeugkasten mit etablierten Vorlagen wird Hermes Online (hermes.admin.ch) genutzt (U1)."
  },
  {
    cat: "Werkzeuge",
    q: "Was ist Office Timeline?",
    options: [
      "Ein kostenpflichtiges Gantt-Chart-Add-On für Microsoft PowerPoint mit Fokus auf optisch ansprechende Darstellungen",
      "Eine Enterprise-PPM-Lösung von SAP",
      "Ein kostenloses Whiteboard-Tool",
      "Ein Standard für Risikobewertung"
    ],
    correct: 0,
    expl: "Office Timeline ist ein kostenpflichtiges Gantt-Chart-Add-On für PowerPoint mit Fokus auf optisch ansprechende Darstellungen (U5)."
  },

  // ===================== VERSCHIEDENES (5) =====================
  {
    cat: "Verschiedenes",
    q: "Was bezeichnet 'Scope Creep'?",
    options: [
      "Das frühzeitige Beenden eines Projekts",
      "Die schleichende Erweiterung der Anforderungen über den ursprünglich festgelegten Umfang hinaus",
      "Die Reduktion des Budgets während des Projekts",
      "Den Wechsel des Projektleiters"
    ],
    correct: 1,
    expl: "Scope Creep ist die schleichende Erweiterung der Anforderungen; das Projekt überschreitet den ursprünglich festgelegten Umfang (U4)."
  },
  {
    cat: "Verschiedenes",
    q: "Was beschreibt das 'magische Dreieck' des Projektmanagements?",
    options: [
      "Auftraggeber, Projektleiter, Team",
      "Die Zielgrössen Zeit, Kosten und Qualität/Leistung",
      "Plan, Do, Check",
      "Initialisierung, Konzept, Realisierung"
    ],
    correct: 1,
    expl: "Das magische Projektmanagement-Dreieck umfasst die konkurrierenden Zielgrössen Zeit, Kosten und Qualität/Leistung (U1)."
  },
  {
    cat: "Verschiedenes",
    q: "Welche Aussage entspricht der Charakteristik eines Projekts (gemäss DIN 69901 / Kursunterlagen)?",
    options: [
      "Es handelt sich um wiederkehrende Routinetätigkeiten",
      "Es ist durch Einmaligkeit, ein messbares Ziel, zeitliche Befristung und eine projektspezifische Organisation gekennzeichnet",
      "Es hat weder Anfang noch Ende",
      "Es benötigt keine eigene Organisation"
    ],
    correct: 1,
    expl: "Projekte sind u.a. durch Einmaligkeit, ein messbares Ziel, zeitliche Befristung, finanzielle Abgrenzung, eine projektspezifische Organisation und Komplexität gekennzeichnet (U1)."
  },
  {
    cat: "Verschiedenes",
    q: "Wann sollte gemäss Kursunterlagen eher KEIN Projekt aufgesetzt werden?",
    options: [
      "Wenn Komplexität und Neuartigkeit sehr hoch sind",
      "Wenn das Vorhaben auch ohne (interdisziplinäre) Projektorganisation umsetzbar ist",
      "Wenn viele verschiedene Technologien beteiligt sind",
      "Wenn das Ziel messbar ist"
    ],
    correct: 1,
    expl: "Ein Projekt sollte nur initialisiert werden, wenn es ohne (interdisziplinäre) Projektorganisation nicht geht – Projekte sind aufwändig, teuer und verursachen Overhead (U1)."
  },
  {
    cat: "Verschiedenes",
    q: "Wozu dient der Projektstatusbericht?",
    options: [
      "Zur einmaligen Definition der Projektidee",
      "Zur periodischen Berichterstattung über Projektstand, Fortschritt und Prognosen zum weiteren Verlauf",
      "Zur Auswahl des Auftraggebers",
      "Zur Berechnung des kritischen Pfads"
    ],
    correct: 1,
    expl: "Der Projektstatusbericht dient der periodischen Berichterstattung über Stand, Fortschritt und Prognosen; Art und Frequenz sind im Projektmanagementplan geregelt (U6)."
  }
];
