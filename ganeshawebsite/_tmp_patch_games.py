import json

fr = json.load(open('src/assets/i18n/fr.json', encoding='utf-8'))
en = json.load(open('src/assets/i18n/en.json', encoding='utf-8'))
nl = json.load(open('src/assets/i18n/nl.json', encoding='utf-8'))

fr['GAMES'] = {
  "native-banner": "100 % code natif & fait main (sans IA générative dans le code/gameplay)",
  "GanopolyDeal": {
    "title": "Ganopoly Deal",
    "description": "<p>Jeu de cartes stratégique inspiré de Monopoly.</p><ul><li>Angular 21, Bootstrap 5, parcours UX/UI Figma → implémentation</li><li>Adversaires IA (difficulté intermédiaire), responsive mobile</li></ul>"
  },
  "GaneshaBattlefield": {
    "title": "Ganesha Battlefield",
    "description": "<p>Bataille navale tactique au tour par tour.</p><ul><li>Angular 21, Bootstrap 5, design UX/UI Figma → implémentation</li><li>IA d'estimation approximative des positions, responsive mobile</li></ul>"
  },
  "GaneshaSudoku": {
    "title": "Ganesha Sudoku",
    "description": "<p>Sudoku complet avec génération de grilles par backtracking.</p><ul><li>React 19.2, Vite, Chakra UI, design & UX/UI sur mesure</li><li>Compatible mobile</li></ul>"
  },
  "GaneshaFour": {
    "title": "Ganesha Four",
    "description": "<p>Puissance 4 revisité avec animations dédiées.</p><ul><li>Angular 19, Bootstrap 5.3.3, UI & animations maison</li><li>Responsive smartphone</li></ul>"
  },
  "GaneshaOxo": {
    "title": "Ganesha Oxo",
    "description": "<p>Morpion (OXO) pensé pour des parties rapides.</p><ul><li>React 19, UI sur mesure</li><li>Compatible mobile</li></ul>"
  },
  "LangCards": {
    "title": "Ganesha - Lang Cards",
    "description": "<p>Flashcards multilingues orientées vocabulaire.</p><ul><li>Néerlandais (B2.4), espagnol (débutant), anglais (avancé)</li><li>Approche ludique et responsive</li></ul>"
  },
  "Gano": {
    "title": "Gano - Parodie d'Uno",
    "description": "<p>Jeu de cartes inspiré d'Uno, interface refondue.</p><ul><li>Angular 19, Bootstrap</li><li>Optimisé tablettes & smartphones</li></ul>"
  },
  "Champion": {
    "title": "QPUC 4 à la suite",
    "description": "<p>Quiz inspiré de Questions pour un champion (FR).</p><ul><li>React 19, Vite, Bootstrap</li><li>Responsive mobile</li></ul>"
  },
  "EscapeGame": {
    "title": "Escape Game - Thème Super Mario",
    "description": "<p>Chatbot narratif d'évasion issu du mémoire de Master en informatique (diplôme obtenu avec distinction).</p><ul><li>Thème Super Mario, mise à jour vers Angular 19</li><li>Redesign Bootstrap, responsive mobile</li></ul>"
  },
  "play": "JOUER !",
  "github": "GitHub"
}

en['GAMES'] = {
  "native-banner": "100% native, handcrafted code (no generative AI in code/gameplay)",
  "GanopolyDeal": {
    "title": "Ganopoly Deal",
    "description": "<p>Strategic card game inspired by Monopoly.</p><ul><li>Angular 21, Bootstrap 5, UX/UI journey Figma → implementation</li><li>AI opponents (medium difficulty), mobile-responsive</li></ul>"
  },
  "GaneshaBattlefield": {
    "title": "Ganesha Battlefield",
    "description": "<p>Tactical turn-based Battleship game.</p><ul><li>Angular 21, Bootstrap 5, UX/UI design Figma → implementation</li><li>AI with approximate ship-position estimation, mobile-responsive</li></ul>"
  },
  "GaneshaSudoku": {
    "title": "Ganesha Sudoku",
    "description": "<p>Complete Sudoku with backtracking grid generation.</p><ul><li>React 19.2, Vite, Chakra UI, custom design & UX/UI</li><li>Mobile-friendly</li></ul>"
  },
  "GaneshaFour": {
    "title": "Ganesha Four",
    "description": "<p>Connect Four reimagined with dedicated animations.</p><ul><li>Angular 19, Bootstrap 5.3.3, custom UI & animations</li><li>Smartphone-responsive</li></ul>"
  },
  "GaneshaOxo": {
    "title": "Ganesha Oxo",
    "description": "<p>Tic-tac-toe (OXO) built for quick matches.</p><ul><li>React 19, custom UI</li><li>Mobile-friendly</li></ul>"
  },
  "LangCards": {
    "title": "Ganesha - Lang Cards",
    "description": "<p>Multilingual flashcards focused on vocabulary.</p><ul><li>Dutch (B2.4), Spanish (beginner), English (advanced)</li><li>Playful, responsive approach</li></ul>"
  },
  "Gano": {
    "title": "Gano - Uno Parody",
    "description": "<p>Card game inspired by Uno, with a redesigned interface.</p><ul><li>Angular 19, Bootstrap</li><li>Optimized for tablets & smartphones</li></ul>"
  },
  "Champion": {
    "title": "QPUC 4 in a Row",
    "description": "<p>Quiz inspired by Questions pour un champion (FR).</p><ul><li>React 19, Vite, Bootstrap</li><li>Mobile-responsive</li></ul>"
  },
  "EscapeGame": {
    "title": "Escape Game - Super Mario Theme",
    "description": "<p>Narrative escape-game chatbot created as part of my Master's thesis in Computer Science (graduated with honors).</p><ul><li>Super Mario theme, upgraded to Angular 19</li><li>Bootstrap redesign, mobile-responsive</li></ul>"
  },
  "play": "PLAY!",
  "github": "GitHub"
}

nl['GAMES'] = {
  "native-banner": "100% native, handgemaakte code (geen generatieve AI in code/gameplay)",
  "GanopolyDeal": {
    "title": "Ganopoly Deal",
    "description": "<p>Strategisch kaartspel geïnspireerd op Monopoly.</p><ul><li>Angular 21, Bootstrap 5, UX/UI-traject Figma → implementatie</li><li>AI-tegenstanders (gemiddelde moeilijkheid), mobiel responsive</li></ul>"
  },
  "GaneshaBattlefield": {
    "title": "Ganesha Battlefield",
    "description": "<p>Tactisch Zeeslag-spel met beurten.</p><ul><li>Angular 21, Bootstrap 5, UX/UI-design Figma → implementatie</li><li>AI met benaderende positie-inschatting van schepen, mobiel responsive</li></ul>"
  },
  "GaneshaSudoku": {
    "title": "Ganesha Sudoku",
    "description": "<p>Volledige Sudoku met rastergeneratie via backtracking.</p><ul><li>React 19.2, Vite, Chakra UI, maatwerk design & UX/UI</li><li>Mobielvriendelijk</li></ul>"
  },
  "GaneshaFour": {
    "title": "Ganesha Four",
    "description": "<p>Vier op een rij herwerkt met eigen animaties.</p><ul><li>Angular 19, Bootstrap 5.3.3, eigen UI & animaties</li><li>Responsive op smartphone</li></ul>"
  },
  "GaneshaOxo": {
    "title": "Ganesha Oxo",
    "description": "<p>Boter-kaas-en-eieren (OXO) voor snelle potjes.</p><ul><li>React 19, maatwerk UI</li><li>Mobielvriendelijk</li></ul>"
  },
  "LangCards": {
    "title": "Ganesha - Lang Cards",
    "description": "<p>Meertalige flashcards gericht op woordenschat.</p><ul><li>Nederlands (B2.4), Spaans (beginner), Engels (gevorderd)</li><li>Speelse en responsive aanpak</li></ul>"
  },
  "Gano": {
    "title": "Gano - Uno-parodie",
    "description": "<p>Kaartspel geïnspireerd op Uno, met vernieuwde interface.</p><ul><li>Angular 19, Bootstrap</li><li>Geoptimaliseerd voor tablets & smartphones</li></ul>"
  },
  "Champion": {
    "title": "QPUC 4 op een rij",
    "description": "<p>Quiz geïnspireerd op Questions pour un champion (FR).</p><ul><li>React 19, Vite, Bootstrap</li><li>Mobiel responsive</li></ul>"
  },
  "EscapeGame": {
    "title": "Escape Game - Super Mario-thema",
    "description": "<p>Narratieve escape-game-chatbot gemaakt in het kader van mijn masterthesis in de informatica (diploma behaald met onderscheiding).</p><ul><li>Super Mario-thema, geüpdatet naar Angular 19</li><li>Bootstrap-redesign, mobiel responsive</li></ul>"
  },
  "play": "SPELEN!",
  "github": "GitHub"
}

for path, data in [('src/assets/i18n/fr.json', fr), ('src/assets/i18n/en.json', en), ('src/assets/i18n/nl.json', nl)]:
    open(path, 'w', encoding='utf-8', newline='\n').write(json.dumps(data, ensure_ascii=False, indent=4) + '\n')
    print('ok', path)
