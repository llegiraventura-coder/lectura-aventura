function renderChangelogPage() {
  stopSpeechSynthesis();
  window.scrollTo({ top: 0, behavior: 'instant' });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
  const app = document.getElementById('app');
  if (!app) return;
  app.scrollTop = 0;

  // FASE 2: LLISTA INVERSA (LA MÉS RECENT A DALT DE TOT)
  const phase2Versions = [
    {
      version: "v0.53.0",
      date: "3 de desembre de 2026",
      badge: "Biblioteca Paginada i Portades de Còdex",
      isCurrent: true,
      summary: "Nova biblioteca paginada de 12 lectures per pàgina amb navegació d'arxiu i portades automàtiques en miniatura amb el llibre obert per a les lectures de text.",
      highlights: [
        "<strong>Portades de Còdex en miniatura:</strong> Les lectures de text sense imatge pròpia mostren ara una vista prèvia real del llibre obert amb el títol i els primers paràgrafs en dues columnes, mantenint una alçada uniforme a tota la graella.",
        "<strong>Biblioteca paginada (12 targetes per pàgina):</strong> Navegació àgil amb barra d'estil Acadèmia Arcana (pergamí i llautó) amb botons «Anterior» / «Següent», indicador de pàgina, scroll suau i reinici automàtic en cercar o filtrar."
      ]
    },
    {
      version: "v0.52.0",
      date: "3 de desembre de 2026",
      badge: "Gestió Oberta d'Alumnes i Assignació d'Aula",
      isCurrent: false,
      summary: "Nou panell d'«Alumnes sense assignar» per als docents, ordenat per proximitat de centre, amb cerca instantània, vinculació directa a l'aula en un clic i opció de desvincular alumnes per facilitar la gestió de grups.",
      highlights: [
        "<strong>Directori obert d'alumnes lliures:</strong> Commutador clar dins el panell docent entre <em>Els meus alumnes</em> i <em>Alumnes sense assignar</em> amb comptador en temps real.",
        "<strong>Ordenació per rellevància i cerca instantània:</strong> Prioritza els alumnes del mateix centre educatiu del docent seguits de la resta d'alumnes sense mestre, amb filtre en temps real per nom, correu o centre.",
        "<strong>Vinculació i desvinculació en un clic:</strong> Botó <em>+ Assignar a la meva aula</em> per incorporar qualsevol alumne lliure a l'instant i botó discret de <em>Desvincular</em> (amb confirmació) per alliberar-lo si cal."
      ]
    },
    {
      version: "v0.51.0",
      date: "Desembre 2026",
      badge: "Visor de Lectura Il·lustrat & 4 Modes d'Accessibilitat",
      isCurrent: false,
      summary: "Nou visor de lectura amb fons de llibre obert a doble pàgina per defecte i selector exclusiu de 4 modes visuals (Llibre, Blanc, Sèpia i Fosc).",
      highlights: [
        "<strong>Mode Llibre per defecte:</strong> Experiència immersiva en dues pàgines sobre pergamí amb flux natural de columnes i scroll vertical suau dins el paper.",
        "<strong>Selector de 4 modes excloents:</strong> Canvi instantani entre Mode Llibre, Blanc net (#FFFFFF), Sèpia/Beix càlid (#F5EFE2) i Fosc d'alt contrast (#18181B), amb recordatori de preferència i adaptació automàtica a mòbil."
      ]
    },
    {
      version: "v0.50.0",
      date: "Novembre 2026",
      badge: "Vinculació d'Aules",
      isCurrent: false,
      summary: "Sistema de connexió directa entre docents i alumnes mitjançant el Codi de Docent, sincronització automàtica de centre i gestió des del perfil lector.",
      highlights: [
        "<strong>Validació del Codi de Docent al registre:</strong> En crear un compte com a alumne/a, el camp «Codi del teu Docent» valida en temps real si el codi existeix a la base de dades. Si és vàlid, vincula automàticament l'alumne al docent i sincronitza el centre educatiu evitant discrepàncies d'escriptura. Si no existeix, mostra un avís clar sense bloquejar el registre.",
        "<strong>Bloc «El meu Docent» al Perfil Lector:</strong> Apartat dedicat dins del Passaport Lector per gestionar la vinculació al docent: mostra nom, centre i codi si ja està vinculat, o ofereix un formulari compacte per introduir i validar el codi des del perfil si l'alumne no s'hi va vincular en registrar-se.",
        "<strong>Sincronització de centre automàtica:</strong> En vincular-se a un docent (tant al registre com des del perfil), el camp «centre» de l'alumne s'actualitza automàticament amb el centre del docent, garantint coherència a la vista del docent.",
        "<strong>Avís per a nous visitants al Login:</strong> Bloc informatiu en estil Acadèmia Arcana (pergamí càlid, vora de llautó, icona de ploma) que guia els nous usuaris cap al formulari de registre abans d'intentar iniciar sessió sense compte."
      ]
    },
    {
      version: "v0.49.1",
      date: "Novembre 2026",
      badge: "Marginalia del Cronista & Esbossos a Mà Alçada",
      isCurrent: false,
      summary: "Esbossos cal·ligràfics a mà alçada (marginalia medieval) als espais en blanc del Llibre de Cròniques, enriquint l'ambientació de manuscrit històric.",
      highlights: [
        "<strong>Marginalia del Cronista a mà alçada:</strong> Dibuixos cal·ligràfics en tinta d'època integrada (currentColor) que acompanyen els folis de la crònica: línia ondulada als orígens fundacionals (Foli 1, pàgs. 1 i 2), ploma i tinter (pàg. 3), rosa dels vents (pàg. 7), llibre obert amb espurnes (pàg. 14) i corona comtal d'arxiu (pàg. 19).",
        "<strong>Harmonització de l'espai en blanc:</strong> Integració subtil a la base dels folis (mt-auto) que s'adapta tant a la doble plana d'escriptori com a la lectura en dispositius mòbils."
      ]
    },
    {
      version: "v0.49.0",
      date: "Novembre 2026",
      badge: "Edició Acadèmia Arcana & Biblioteca Clàssica",
      isCurrent: false,
      summary: "Redisseny visual integral inspirat en les grans biblioteques clàssiques i arxius històrics: paleta càlida de pergamí, enquadernació en pell bordeus profund (#5c191f), rivets i filets de llautó daurat (#b89047), tipografia editorial d'època (Cinzel, Cormorant Garamond i Lora), escut del Comtat Català i de l'acadèmia, bafarades del glossari com a fitxes d'arxiu encastades i refí de la fitxa de perfil docent.",
      highlights: [
        "<strong>Paleta càlida de pergamí, tinta i llautó:</strong> Ambientació immersiva d'estudi amb fons de textura de pergamí suau (--parchment-bg: #f3ece0, --parchment-card: #fbf7f0), tinta xinesa noble (--ink-primary: #2a1f16) i rivets daurats de llautó (--brass-gold: #b89047).",
        "<strong>Tipografia clàssica i editorial:</strong> Integració des de Google Fonts de Cinzel (marca i titulars solemnes), Cormorant Garamond (capçaleres d'època) i Lora (cos del text de lectura d'alta llegibilitat).",
        "<strong>Capçalera i peu d'enquadernació de luxe:</strong> Degradat bordeus d'enquadernació artesanal (#5c191f a #3b0f13) amb filets de llautó de 2px, escut del Comtat Català i de l'acadèmia amb presència ampliada (w-14 md:w-16) i clau d'arxiu (fa-key) al Llibre de Cròniques.",
        "<strong>Fitxes d'arxiu per al glossari:</strong> La bafarada flotant adopta un marc interior encastat de llautó (inset 0 0 0 4px rgba(184, 144, 71, 0.14)) i els termes del vocabulari adquireixen un refinat subratllat discontinu daurat sobre fons càlid.",
        "<strong>Refí del perfil docent:</strong> Neteja del panell de perfil per als docents i creadors, suprimint el bloc explicatiu de punts d'alumne i centrant la vista exclusivament en la informació d'arxiu i les 8 medalles pedagògiques.",
        "<strong>Harmonització i contrast òptim:</strong> Bàner de «La Lectura del Dia» amb tons de carmesí fosc i nit, contrast lluminós a prova d'accessibilitat i compatibilitat total amb els modes DUA (dislèxia, sèpia, fosc i retoladors fluorescents)."
      ]
    },
    {
      version: "v0.48.0",
      date: "Novembre 2026",
      badge: "Viqui-Aventura: Xarxa de coneixement connectada",
      isCurrent: false,
      summary: "Interconnexió global dels glossaris de totes les lectures en un índex unificat de coneixement. Navegació interactiva d'estil Viquipèdia dins la bafarada flotant amb historial de retorn (glossaryHistoryStack), resolució intel·ligent amb prioritat local/global i suggeriment de lectures relacionades mitjançant xips clicables.",
      highlights: [
        "<strong>Índex Global del Glossari (buildGlobalGlossaryIndex):</strong> Creació d'un índex unificat que recull tots els termes del glossari de totes les lectures disponibles, preservant definició, imatge, ID de lectura d'origen i xarxa de lectures relacionades.",
        "<strong>Prioritat de resolució i etiqueta «Glossari global»:</strong> Quan un alumne consulta una paraula o llegeix el text, la cerca busca primer al glossari de la lectura actual i, si no hi és, consulta automàticament el Glossari Global identificant-lo amb una discreta etiqueta visual «Glossari global» a la bafarada.",
        "<strong>Navegació Wiki integrada a la bafarada:</strong> En renderitzar la definició dins la bafarada flotant, es detecten automàticament altres termes existents al Glossari Global (excloent el terme actiu) i es transformen en enllaços clicables.",
        "<strong>Pila d'historial (glossaryHistoryStack):</strong> En clicar un concepte dins la bafarada, s'obre la nova definició a la mateixa bafarada i s'afegeix un botó compacte «← Tornar a [terme anterior]» que permet retrocedir pas a pas.",
        "<strong>Lectures relacionades:</strong> A la part inferior de la bafarada flotant, si el terme apareix en altres lectures (diferents de la que s'està llegint), es mostra una secció «📖 Lectures relacionades» amb xips clicables que tanquen la bafarada i obren directament aquella lectura amb desplaçament a dalt de tot.",
        "<strong>Compatibilitat total:</strong> Respecta l'arquitectura modular existent, la síntesi de veu (TTS), el subratllador fluorescent i el mode dislèxia."
      ]
    },
    {
      version: "v0.47.2",
      date: "Novembre 2026",
      badge: "Glossari Visual amb Targeta Flotant (Bafarada)",
      isCurrent: false,
      summary: "Camp opcional d'imatge al glossari de l'editor, targeta flotant centrada (bafarada) en clicar una paraula del vocabulari dins el text per consultar la definició i la imatge sense perdre el fil de lectura, i glossari visual amb imatges al peu de la lectura. Ara reconeix plurals i flexions.",
      highlights: [
        "<strong>Camp d'imatge al glossari de l'editor:</strong> Cada fila del glossari dins el formulari de crear/editar lectura incorpora un tercer camp opcional per a la URL d'una imatge il·lustrativa, amb miniatura de previsualització en temps real i compatibilitat total amb les lectures existents que no en tinguin.",
        "<strong>Targeta flotant (Bafarada) en clicar una paraula del glossari:</strong> En lloc de desplaçar-se al peu de pàgina, en fer clic sobre qualsevol paraula del glossari dins el text o les preguntes s'obre un modal compacte centrat amb el terme destacat, la imatge (si en té, ben enquadrada i clicable per ampliar) i la definició, amb botó de tancar (✕) i tancament en clicar fora per continuar llegint sense perdre el fil.",
        "<strong>Glossari visual al peu de la lectura:</strong> La secció de Glossari al final de la lectura mostra la imatge de cada terme al costat de la seva definició quan n'hi ha, conservant el disseny net original quan no en té.",
        "<strong>Compatibilitat íntegra:</strong> El retolador fluorescent, el mode dislèxia (OpenDyslexic) i la lectura en veu alta (TTS) funcionen exactament igual amb la nova funcionalitat del glossari visual.",
        "<strong>Retrocompatibilitat Firestore:</strong> Les lectures existents sense camp image al glossari segueixen funcionant perfectament; el camp s'afegeix només quan el docent el proporciona."
      ]
    },
    {
      version: "v0.47.1",
      date: "Novembre 2026",
      badge: "Glossari Visual amb Targeta Flotant (Bafarada)",
      isCurrent: false,
      summary: "Camp opcional d'imatge al glossari de l'editor, targeta flotant centrada (bafarada) en clicar una paraula del vocabulari dins el text per consultar la definició i la imatge sense perdre el fil de lectura, i glossari visual amb imatges al peu de la lectura.",
      highlights: [
        "<strong>Camp d'imatge al glossari de l'editor:</strong> Cada fila del glossari dins el formulari de crear/editar lectura incorpora un tercer camp opcional per a la URL d'una imatge il·lustrativa, amb miniatura de previsualització en temps real i compatibilitat total amb les lectures existents que no en tinguin.",
        "<strong>Targeta flotant (Bafarada) en clicar una paraula del glossari:</strong> En lloc de desplaçar-se al peu de pàgina, en fer clic sobre qualsevol paraula del glossari dins el text o les preguntes s'obre un modal compacte centrat amb el terme destacat, la imatge (si en té, ben enquadrada i clicable per ampliar) i la definició, amb botó de tancar (✕) i tancament en clicar fora per continuar llegint sense perdre el fil.",
        "<strong>Glossari visual al peu de la lectura:</strong> La secció de Glossari al final de la lectura mostra la imatge de cada terme al costat de la seva definició quan n'hi ha, conservant el disseny net original quan no en té.",
        "<strong>Compatibilitat íntegra:</strong> El retolador fluorescent, el mode dislèxia (OpenDyslexic) i la lectura en veu alta (TTS) funcionen exactament igual amb la nova funcionalitat del glossari visual.",
        "<strong>Retrocompatibilitat Firestore:</strong> Les lectures existents sense camp image al glossari segueixen funcionant perfectament; el camp s'afegeix només quan el docent el proporciona."
      ]
    },
    {
      version: "v0.47.0",
      date: "Novembre 2026",
      badge: "La Lectura del Dia — Repte x3 Punts",
      isCurrent: false,
      summary: "Bàner destacat de «🔥 La Lectura del Dia · Repte x3 Punts» a la part superior del catàleg, amb selecció automàtica de la lectura protagonista (prioritat a publicacions recents <36h o selecció determinista per data), multiplicador x3 de punts en completar el repte del dia per primera vegada i opció d'admin per fixar la lectura manualment.",
      highlights: [
        "<strong>Selecció automàtica de la Lectura del Dia:</strong> Prioritat 1: lectura publicada en les últimes 36 h (la més recent); prioritat 2: selecció determinista per hash de la data (YYYY-MM-DD) perquè tots els usuaris vegin la mateixa lectura durant tot el dia sense escriure res a Firestore.",
        "<strong>Bàner destacat al catàleg (bilingüe CA/EN):</strong> Targeta visual compacta just a sobre de la barra de filtres amb el distintiu ⚡ TRIPLE DE PUNTS (x3), el codi #CL, el títol, el nivell, la durada i el botó principal «Acceptar Repte (x3)».",
        "<strong>Estat «Completat» per a l'usuari:</strong> Si l'usuari ja ha fet el repte del dia, el bàner mostra ✅ Repte d'avui completat! (+3x aconseguit) i el botó passa a «Revisar lectura» sense reclamar el multiplicador.",
        "<strong>Multiplicador x3 a la correcció del qüestionari:</strong> Quan un alumne o adult (no docent en mode vista prèvia) finalitza la lectura del dia per primera vegada, earnedPoints = earnedPoints × 3, es desa lastDailyChallengeDate al perfil Firestore i apareix una insígnia de celebració 🔥 Bonificació Repte del Dia aplicada: Punts x3! a la pantalla de resultats.",
        "<strong>Opció d'administrador per fixar la Lectura del Dia:</strong> L'admin pot forçar qualsevol lectura com a «Repte del Dia» manualment des de cada targeta del catàleg (es desa a config/daily_challenge a Firestore amb prioritat màxima).",
        "<strong>Distintiu «Repte x3» a les targetes del catàleg:</strong> Les targetes de la lectura del dia mostren una pastilla de foc 🔥 Repte x3 per facilitar-ne la identificació visual."
      ]
    },
    {
      version: "v0.46.1",
      date: "Novembre 2026",
      badge: "Edició i Reordenació de Carpetes / Situacions d'Aprenentatge",
      isCurrent: false,
      summary: "Nou modal d'edició completa de Carpetes i Situacions d'Aprenentatge (SA) per modificar metadades, reordenar la seqüència didàctica i afegir o treure lectures del catàleg.",
      highlights: [
        "<strong>Edició completa de metadades:</strong> Botó «Editar» tant a la llista de carpetes del docent com dins la vista de cada carpeta per actualitzar el títol, la descripció i el nivell educatiu.",
        "<strong>Gestió i reordenació de lectures de l'itinerari:</strong> Permet treure lectures existents i reordenar-ne la seqüència amb controls de pujar/baixar per adaptar l'ordre pedagògic.",
        "<strong>Cercador integrat del catàleg:</strong> Cerca ràpida per títol, codi o nivell dins el mateix modal d'edició per incorporar noves lectures amb un sol clic.",
        "<strong>Eliminació segura de carpetes:</strong> Opció d'eliminar carpetes o SA amb confirmació prèvia per mantenir endreçat l'espai docent."
      ]
    },
    {
      version: "v0.46",
      date: "Novembre 2026",
      badge: "Medalles de Docent / Creador i Bloqueig de Punts en Vista Prèvia",
      isCurrent: false,
      summary: "Catàleg exclusiu de 8 medalles pedagògiques i de creació per a docents i creadors (X/8), bloqueig de punts i medalles d'alumne en mode prova de lectura docent, i manteniment íntegre de les 11 medalles lectores per a alumnes (X/11).",
      highlights: [
        "<strong>Catàleg exclusiu de 8 medalles docents:</strong> Primera Llavor, Artesà de la Comprensió, Mestre Polivalent, Lectura Estimada, Èxit d'Aula, Best-Seller Educatiu, Amfitrió d'Aula i Guia Lector, amb comptador dedicat (X/8) a la capçalera blava.",
        "<strong>Bloqueig de punts d'alumne per a docents en proves:</strong> Els mestres i administradors poden provar i enviar qualsevol qüestionari per comprovar la correcció i feedback sense alterar els seus punts, lectures completades ni desbloquejar medalles d'alumne, amb avís discret de mode vista prèvia docent.",
        "<strong>Targetes de medalla coherents i bilingües:</strong> Mateixa estètica que els rangs docents (actives a tot color amb marc daurat, o en gris claret amb requisit i progrés visible per a les pendents), amb textos complets en català i anglès."
      ]
    },
    {
      version: "v0.45.1",
      date: "Novembre 2026",
      badge: "Graella Completa de les 11 Medalles al Perfil",
      isCurrent: false,
      summary: "Renderitzat complet de la graella de les 11 medalles al perfil (amb estat desbloquejat a color i pendent en gris claret amb requisits visibles).",
      highlights: [
        "<strong>Visibilitat universal de les 11 medalles:</strong> La secció de medalles s'activa ara per a tots els perfils (docents i alumnat), mostrant les 11 fites disponibles amb sincronització exacta amb el comptador de la capçalera (X/11).",
        "<strong>Disseny coherent amb els rangs:</strong> Targetes a tot color i marc daurat per a les medalles aconseguides, i targetes atenuades en gris claret (amb indicació clara de requisits i progrés) per a les medalles pendents.",
        "<strong>Descripcions i requisits bilingües:</strong> Cada medalla inclou icona representativa, títol bilingüe (CA/EN), descripció explicativa i requisit específic per desbloquejar-la."
      ]
    },
    {
      version: "v0.45",
      date: "Novembre 2026",
      badge: "Assignació de Lectures per Aula i Nova Vista d'Avaluació",
      isCurrent: false,
      summary: "Sistema d'assignació de lectures per aula, vista en dues pestanyes a la Taula de notes (Avaluació vs. Totes les lectures), exportació Excel adaptada i distintiu «Assignada per l'aula» al catàleg per als alumnes.",
      highlights: [
        "<strong>Assignació de lectures per grup-classe:</strong> Cada docent pot seleccionar quines lectures són obligatòries/avaluables per a cada aula mitjançant un modal interactiu amb cercador ràpid per títol, nivell o codi, selecció massiva i desat directe a Firestore.",
        "<strong>Taula de notes amb doble pestanya:</strong> Vista d'«Avaluació» que mostra exclusivament les lectures assignades amb comptador compacte de «Lectures extra» (per visibilitzar la lectura autònoma) i vista de «Totes les lectures» amb la graella completa.",
        "<strong>Exportació Excel (.xlsx) intel·ligent:</strong> La descàrrega del full de càlcul s'adapta a la pestanya activa, generant un registre oficial net de les lectures avaluades o el recull complet de lectura lliure.",
        "<strong>Distintiu visual i filtre al catàleg per als alumnes:</strong> Els alumnes veuen un distintiu verd destacat «Assignada per l'aula» a les seves lectures indicades, amb filtre directe al catàleg per trobar ràpidament la feina assignada pel docent."
      ]
    },
    {
      version: "v0.44.2",
      date: "Novembre 2026",
      badge: "Neteja de la barra docent i estil verd unificat",
      isCurrent: false,
      summary: "Eliminació dels botons redundants de taula i descàrrega a la barra superior docent i unificació d'estil en verd destacat per als botons d'aula i taules de notes.",
      highlights: [
        "<strong>Neteja de la barra superior docent:</strong> Eliminació del botó redundant «Taula de notes d'aula» del bloc de capçalera de les pestanyes d'aules (ja present individualment a cada grup-classe).",
        "<strong>Estil verd unificat:</strong> Tots els botons d'acció d'aula (Taula de notes i Descarrega Excel) adopten la paleta <code>bg-emerald-600 hover:bg-emerald-700</code> coherent i destacada, amb icones Lucide alineades.",
        "<strong>Millora visual del docent:</strong> Cada grup-classe disposa exclusivament dels seus propis botons específics, eliminant la redundància i clarificant el flux d'acció docent."
      ]
    },
    {
      version: "v0.44.1",
      date: "Novembre 2026",
      badge: "Detall de Taxonomies i Exportació Excel (.xlsx)",
      isCurrent: false,
      summary: "Activació del modal de desglossament per tipus de pregunta a la Taula de notes d'aula, botó d'accés amb text visible (\"Taula de notes d'aula\") i generació nativa de fitxers Excel (.xlsx) reals amb SheetJS amb dues pestanyes (Notes Globals i Desglossament per Habilitats).",
      highlights: [
        "<strong>Modal de desglossament cognitiu:</strong> En clicar sobre la nota d'un alumne a la Taula de notes d'aula, s'obre un modal complet amb percentatge d'encert, PPM i desglossament per les 5 habilitats cognitives (Literal, Inferencial, Sentit Figurat, Opinió i Creativa).",
        "<strong>Botó d'accés amb text visible:</strong> Substitució del botó d'icona sola per un botó rectangular ben visible i autoexplicatiu «Taula de notes d'aula» tant a les aules com a la barra d'eines docent.",
        "<strong>Descàrrega nativa a Excel (.xlsx) amb SheetJS:</strong> Generació d'un fitxer Excel (.xlsx) real amb dues pestanyes («Notes Globals» amb valors numèrics i mitjana de classe, i «Desglossament Habilitats») amb ajust automàtic d'amplada de columnes."
      ]
    },

    {
      version: "v0.44",
      date: "Novembre 2026",
      badge: "Quadern d'Aula amb Graella de Notes",
      isCurrent: false,
      summary: "Nova vista de Quadern d'Aula clicable des del panell del docent: graella de notes (alumnes × lectures) amb semàfor d'encert, PPM, mitjanes automàtiques per alumne i per aula, i exportació a CSV compatible amb Excel (UTF-8 BOM).",
      highlights: [
        "<strong>Aules clicables amb icona de graella:</strong> Cada aula del panell del docent incorpora ara un botó de taula (<i class=\"fa-solid fa-table-cells-large\"></i>) que obre directament el Quadern d'Aula per a aquell grup específic.",
        "<strong>Graella d'avaluació Alumnes × Lectures:</strong> Taula interactiva amb la columna d'alumne fixa (sticky) i totes les lectures de l'aula en columnes ordenades per codi, mostrant el percentatge d'encert amb semàfor de colors (verd ≥75%, ambre 50-74%, vermell &lt;50%) i les PPM de cada alumne per a cada lectura.",
        "<strong>Resums automàtics:</strong> Columna final de Mitjana per alumne (% encert + PPM) i fila de Mitjana de l'Aula per a cada lectura, amb el mateix codi de colors.",
        "<strong>Exportació a CSV (UTF-8 BOM):</strong> Botó «Exportar taula (CSV)» que genera un fitxer descarregable compatible amb Excel i LibreOffice, respectant els accents i caràcters catalans."
      ]
    },
    {
      version: "v0.43.4",
      date: "Novembre 2026",
      badge: "Velocitat Lectora (PPM) & Retolador",
      isCurrent: false,
      summary: "Nova eina de mesura silenciosa de velocitat lectora (PPM) en segon pla per al seguiment docent i consolidació de l'eina de retolador fluorescent per a l'alumnat.",
      highlights: [
        "<strong>Nou subratllador fluorescent per a l'alumnat:</strong> Eina de marcatge contextual amb colors fluorescents (Groc: <em>Important</em>, Verd: <em>Pista</em>, Rosa: <em>Paraula difícil</em>) compatible amb ratolí i pantalles tàctils, amb opció d'esborrar marques i persistència durant tota la lectura.",
        "<strong>Mesura silenciosa de velocitat lectora (PPM):</strong> Cronòmetre invisible en segon pla que calcula automàticament les paraules per minut (PPM) de la primera lectura (amb pausa automàtica en canviar de pestanya i aturada intel·ligent en iniciar les preguntes) i envia la mètrica al panell de seguiment del docent."
      ]
    },
    {
      version: "v0.43.3",
      date: "Novembre 2026",
      badge: "Retolador Fluorescent (Highlighter)",
      isCurrent: false,
      summary: "Nova eina de retolador fluorescent a la vista de lectura per a ratolí i pantalles tàctils (Chromebooks/iPads) amb 3 colors, llegenda en català, persistència en sessió i respecte total pel glossari, TTS i modes de lectura.",
      highlights: [
        "<strong>Barra flotant compacta (popover):</strong> En seleccionar text (o en fer clic sobre una marca existent), apareix una barra flotant just sobre la selecció amb 3 colors fluorescents: Groc (#fef08a, «Important»), Verd (#bbf7d0, «Pista») i Rosa (#fbcfe8, «Paraula difícil»), a més del botó «Treure marca».",
        "<strong>Etiqueta de retolador realista:</strong> Embolcalla la selecció en <code>&lt;mark class=\"user-highlight\" data-color=\"...\"&gt;</code> amb vores arrodonides, padding equilibrat i contrast cromàtic òptim tant en mode estàndard com sèpia i fosc.",
        "<strong>Suport tàctil i d'escriptori:</strong> Detecció fluida d'esdeveniments per a ratolí (<code>mouseup</code>) i pantalles tàctils de tauletes i Chromebooks (<code>touchend</code>).",
        "<strong>Compatibilitat total:</strong> Respecta íntegrament els enllaços del glossari clicable, la lectura en veu alta (TTS) i el mode dislèxia.",
        "<strong>Persistència en memòria i neteja ràpida:</strong> Guarda els subratllats durant la sessió entre preguntes i text, i afegeix el botó discret «Netejar subratllats» a la barra d'eines del lector."
      ]
    },
    {
      version: "v0.43.2",
      date: "Novembre 2026",
      badge: "Traducció Completa de les Targetes del Catàleg",
      isCurrent: false,
      summary: "Traducció completa dels rètols, etiquetes de tipus, rangs docents i botons de previsualització de les targetes de lectura en el mode anglès (EN).",
      highlights: [
        "<strong>Traducció de les targetes del catàleg en mode anglès:</strong> S'han traduït tots els rètols, etiquetes de tipus de text, rangs docents i botons de previsualització de les targetes de lectura en el mode anglès (EN).",
        "<strong>Consistència d'interfície bilingüe:</strong> Visualització contextual coherent en anglès a tots els components de les fitxes de lectura en el catàleg principal."
      ]
    },
    {
      version: "v0.43.1",
      date: "Novembre 2026",
      badge: "Selector d'Idioma Compacte",
      isCurrent: false,
      summary: "Optimització compacta en vertical del selector d'idioma al menú superior per aprofitar millor l'espai horitzontal.",
      highlights: [
        "<strong>Selector d'idioma compacte en vertical:</strong> Nova disposició dels botons de selecció d'idioma un a sota de l'altre (<code>flex-col</code>) amb mida reduïda, ocupant la meitat d'amplada horitzontal a la capçalera.",
        "<strong>Conservació d'estils i accessibilitat:</strong> Manteniment íntegre de les banderes gràfiques, esdeveniments de canvi d'idioma i contrast visual dels estats actiu i inactiu."
      ]
    },
    {
      version: "v0.43.0",
      date: "Novembre 2026",
      badge: "Sistema Bilingüe Català / Anglès",
      isCurrent: false,
      summary: "Nou sistema bilingüe integral Català / Anglès amb col·leccions independents de Firestore, selector d'idioma i adaptació completa de totes les eines pedagògiques.",
      highlights: [
        "<strong>Sistema bilingüe Català / Anglès complet:</strong> Selector dinàmic d'idioma (CA / EN) a la capçalera que tradueix la navegació, catàleg, filtres, lector de textos, passaport lector, eines docents i missatgeria.",
        "<strong>Col·leccions independents a la base de dades:</strong> Gestió separada a Firestore per a les lectures (<code>lectures_en</code>) i carpetes d'aprenentatge en anglès, garantint itineraris pedagògics diferenciats i preservant intacte el corpus en català.",
        "<strong>Passaport Lector, Bústia i Seguiment adaptats:</strong> Traducció bilingüe completa del Passaport Lector (medalles, rangs i desglossament per habilitats cognitives), de la Bústia de Suggeriments Docents i del Panell de Seguiment d'Alumnes i Aules."
      ]
    },
    {
      version: "v0.42.0",
      date: "Novembre 2026",
      badge: "Divisió per Capítols o Pàgines",
      isCurrent: false,
      summary: "Paginació de lectures llargues i divisió per capítols en llibres amb botó «Següent part» i preguntes associades a cada capítol.",
      highlights: [
        "<strong>Divisió en parts, pàgines o capítols (<code>=== Títol ===</code>):</strong> Disponible tant per a lectures escrites llargues com per a fitxes de llibres des del botó <em>«Dividir per Capítol / Pàgina»</em> de l'editor.",
        "<strong>Navegació progressiva al lector amb botó «Següent part»:</strong> L'alumne llegeix el text fragment a fragment sense veure's aclaparat per blocs extensos, amb índex superior i control de lectura en veu alta adaptat a la part activa.",
        "<strong>Preguntes comprensives per capítol:</strong> En els llibres i lectures dividides, el docent pot vincular cada pregunta a un capítol concret perquè l'alumne les vagi responent a mesura que avança."
      ]
    },
    {
      version: "v0.41.0",
      date: "Novembre 2026",
      badge: "Nou Format Omplir Buits (Cloze)",
      isCurrent: false,
      summary: "Nou format de pregunta interactiva «Omplir buits (Cloze)» amb desplegables o escriptura de mots per treballar el vocabulari en context i la cohesió gramatical.",
      highlights: [
        "<strong>Dos modes d'interacció al lector:</strong> Permet triar entre <em>desplegables integrats a la frase</em> (amb opcions barrejades automàticament) o <em>caselles d'escriptura directa</em> amb tolerància a majúscules, accents i petites errades ortogràfiques.",
        "<strong>Editor visual amb vista prèvia en directe:</strong> Sintaxi senzilla <code>[[resposta|distractor1|distractor2]]</code>, botó ràpid d'inserció i previsualització instantània dels buits detectats.",
        "<strong>Avaluació proporcional i feedback detallat:</strong> Calcula la puntuació proporcional segons els buits encertats, mostra el detall buit per buit en acabar el qüestionari i inclou revelació de solucions al Mode Projecció a l'Aula (PDI)."
      ]
    },
    {
      version: "v0.40.3",
      date: "Novembre 2026",
      badge: "Bústia i Missatgeria entre Docents",
      isCurrent: false,
      summary: "Activació completa de la missatgeria i suggeriments de millora entre docents amb bústia de recepció i enviats.",
      highlights: [
        "<strong>Enviament de propostes de millora des del lector:</strong> El botó «Enviar Suggeriment» obre un modal per redactar propostes pedagògiques, correccions o peticions d'adaptació DUA adreçades directament a l'autor/a de la lectura.",
        "<strong>Bústia de Suggeriments Docents:</strong> Des del botó «Suggeriments» de la barra superior, cada docent pot consultar els missatges rebuts sobre les seves lectures i els suggeriments que ha enviat.",
        "<strong>Gestió d'estat (Pendent / Revisat / Aplicat) i resposta directa:</strong> Permet marcar els suggeriments com a revisats o aplicats, obrir la lectura directament i respondre al docent remitent."
      ]
    },
    {
      version: "v0.40.2",
      date: "Novembre 2026",
      badge: "Passaport Lector Desplegable",
      isCurrent: false,
      summary: "Desplegable interactiu al Passaport Lector de l'alumnat per consultar totes les lectures completades, puntuacions i desglossament per tipologia cognitiva.",
      highlights: [
        "<strong>Targeta de lectures completades interactiva:</strong> En fer clic a les lectures completades del Passaport Lector s'obre el llistat detallat de cada lectura feta.",
        "<strong>Puntuació i taxonomia per lectura:</strong> Mostra la nota d'encerts, els punts aconseguits i el detall per tipologia (<em>Literal</em>, <em>Inferencial</em>, <em>Sentit Figurat</em>, <em>Opinió</em> i <em>Creativa</em>).",
        "<strong>Estabilització completa:</strong> Consolidació de totes les funcions d'avaluació, Mode Projecció a l'Aula (PDI), carpetes SA i seguiment docent."
      ]
    },
    {
      version: "v0.40.0",
      date: "Novembre 2026",
      badge: "Mode Projecció a l'Aula (PDI)",
      isCurrent: false,
      summary: "Nou Mode Projecció per al Panell Digital Interactiu per fer comprensions lectores col·lectives a l'aula sense sumar punts.",
      highlights: [
        "<strong>Botó «🖥️ Projectar a l'Aula» a totes les lectures:</strong> Disponible per a docents dins del lector per treballar la lectura en gran grup.",
        "<strong>Format optimitzat per a pissarra digital:</strong> Lletra ampliada automàticament, vista de totes les preguntes o <em>una a una (diapositives PDI)</em> i botó opcional per <em>revelar la solució</em> en directe.",
        "<strong>Feedback col·lectiu sense puntuació:</strong> Corregeix entre tots (inclosa l'avaluació IA de preguntes obertes) i mostra el resultat de la classe sense alterar els punts ni l'historial del compte docent, amb reinici ràpid per repetir-ho amb un altre grup."
      ]
    },
    {
      version: "v0.39.3",
      date: "Novembre 2026",
      badge: "Desglossament Docent per Alumne",
      isCurrent: false,
      summary: "Desplegable interactiu al panell 'Els meus Alumnes' amb les lectures fetes, puntuació i desglossament per taxonomia.",
      highlights: [
        "<strong>Comptador desplegable per alumne:</strong> En clicar sobre el nombre de lectures d'un alumne a <em>Els meus Alumnes</em>, s'obre un panell amb totes les seves lectures completades.",
        "<strong>Puntuació global i per tipologia cognitiva:</strong> Mostra la nota d'encerts i punts de cada lectura juntament amb el detall per taxonomia (<em>Literal</em>, <em>Inferencial</em>, <em>Sentit Figurat</em>, <em>Opinió</em> i <em>Creativa</em>).",
        "<strong>Registre històric per lectura (<code>readingHistory</code>):</strong> Cada qüestionari enviat desa automàticament el rendiment detallat de l'alumne mantenint compatibilitat total amb les lectures anteriors."
      ]
    },
    {
      version: "v0.39.2",
      date: "Novembre 2026",
      badge: "Revisió Detallada per Pregunta",
      isCurrent: false,
      summary: "Feedback formatiu complet pregunta per pregunta en acabar el qüestionari.",
      highlights: [
        "<strong>Revisió numerada de totes les preguntes (1, 2, 3...):</strong> En acabar la lectura, l'alumne veu cada pregunta amb el seu estat (<em>Correcte</em>, <em>Parcial 50%</em> o <em>Incorrecte</em>).",
        "<strong>Comparativa de respostes en preguntes tancades:</strong> Mostra què havia seleccionat l'alumne i quina era l'opció o seqüència correcta en cas d'errada.",
        "<strong>Feedback coherent amb IA en preguntes obertes:</strong> Quan s'ha corregit amb Gemini, es mostra l'etiqueta <em>Correcció amb IA</em> i una frase explicativa adaptada a l'alumne."
      ]
    },
    {
      version: "v0.39.0 - v0.40.0",
      date: "Novembre 2026",
      badge: "Avaluació IA amb Rúbrica",
      isCurrent: false,
      summary: "Correcció Intel·ligent de Preguntes Obertes amb Gemini 2.5 Flash i Rúbrica Docent.",
      highlights: [
        "<strong>Rúbrica docent personalitzada en preguntes de resposta oberta:</strong> El docent defineix els criteris de validesa invisibles per a l'alumne i rep una avaluació semàntica amb 3 nivells (<em>100% Correcta</em>, <em>50% Parcial</em> o <em>0% A millorar</em>).",
        "<strong>Feedback formatiu personalitzat en català:</strong> Missatge adreçat directament a l'alumne després de completar la lectura explicant què ha argumentat bé o què pot millorar.",
        "<strong>Configuració centralitzada per a tot l'alumnat:</strong> El docent enganxa la seva API Key gratuïta de Google AI Studio i es desa automàticament al núvol per a tota la classe.",
        "<strong>Doble xarxa de seguretat (Fallback intel·ligent):</strong> Si no hi ha connexió o clau configurada, el sistema passa automàticament al motor local de paraules clau amb tolerància ortogràfica."
      ]
    },
    {
      version: "v0.38.0",
      date: "Novembre 2026",
      badge: "Gestió d'Aules i Grups Classe",
      isCurrent: false,
      summary: "Nou gestor d'aules, nivells i classes dins el panell docent 'Els meus Alumnes'.",
      highlights: [
        "<strong>Creació i gestió d'Aules / Grups:</strong> Els docents poden crear aules personalitzades (ex. <em>4t A</em>, <em>5è B</em>, <em>Grup Reforç</em>), canviar-ne el nom o eliminar-les amb seguretat.",
        "<strong>Assignació individual i massiva:</strong> Desplegable ràpid a cada alumne i selecció múltiple amb checkboxes per assignar tot un grup de cop.",
        "<strong>Filtres per aula i mètriques:</strong> Pestanyes per aula amb comptador, vista de <em>Pendents d'assignar</em> i càlcul de mitjana de punts per classe.",
        "<strong>Classificació per classe real:</strong> La pestanya <em>El meu Grup</em> del rànquing d'alumnes filtra automàticament pels companys de la mateixa aula assignada."
      ]
    },
    {
      version: "v0.37.4",
      date: "Novembre 2026",
      badge: "Passaport Blindat · 11 Medalles Funcionals",
      isCurrent: false,
      summary: "Ampliació del Passaport Lector amb 5 noves medalles funcionals de superació, taxonomies cognitives i llibres.",
      highlights: [
        "<strong>El Fènix Lector:</strong> Nova medalla que premia la resiliència quan un lector repeteix una lectura i millora la seva puntuació anterior.",
        "<strong>Devorador/a de Capítols:</strong> Reconeixement per completar qüestionaris de fitxes de <em>Llibre de lectura</em>.",
        "<strong>3 Medalles d'Especialització Cognitiva:</strong> <em>Detectiu de Pistes</em> (10 encerts inferencials), <em>Mestre/a del Doble Sentit</em> (5 encerts de sentit figurat) i <em>Ment Creativa i Crítica</em> (5 respostes d'opinió o creatives).",
        "Registre automàtic al núvol de l'historial d'encerts per taxonomia i millora de marques personals."
      ]
    },
    {
      version: "v0.37.2",
      date: "Novembre 2026",
      badge: "Passaport & Medalles Base",
      isCurrent: false,
      summary: "Passaport Oficial del Lector, Vitrina de Medalles i Restauració de l'Historial.",
      highlights: [
        "Nou <strong>Passaport Oficial de Lectura Aventura</strong> accessible des de la capçalera i el bàner superior.",
        "<strong>Escala completa de Rangs</strong> (lectors i docents) amb barra de progrés visual i càlcul de punts pendents.",
        "<strong>Col·lecció de 6 Medalles i Reptes Especials</strong>: <em>Primera Aventura</em>, <em>Lector/a Constant (5)</em>, <em>Devorador/a de Llibres (15)</em>, <em>Ment Brillant (100%)</em>, <em>Explorador/a Multiformat</em> i <em>Viatger/a de Gèneres</em>.",
        "Recuperació de l'<strong>Historial de Versions</strong> combinant la llista inversa de la Fase 2 i les 4 files de 3 blocs de la Fase 1."
      ]
    },
    {
      version: "v0.37.1",
      date: "Novembre 2026",
      badge: "Estabilització DUA & Visual",
      isCurrent: false,
      summary: "Millores en Lectures Visuals, pestanyes DUA i síntesi de veu per a transcripcions.",
      highlights: [
        "Suport per a <strong>Lectures Visuals</strong> amb imatge de referència (cartells, pictogrames, infografies, còmics) i modal d'ampliació amb Zoom.",
        "<strong>Versions Adaptades / Simplificades (DUA)</strong> annexades mitjançant pestanyes dins el mateix lector.",
        "Transcripció opcional d'àudio en lectures visuals per activar la lectura en veu alta en català.",
        "Unificació dels nivells educatius i comptador automàtic de codis <code>#CL-00001</code>."
      ]
    },
    {
      version: "v0.37.0",
      date: "Novembre 2026",
      badge: "Inici Fase 2 · Motor Ampliat",
      isCurrent: false,
      summary: "Nou tipus de pregunta de resposta oberta, lector visual i pestanyes adaptades.",
      highlights: [
        "Incorporació de la <strong>6a modalitat de pregunta</strong>: <em>Resposta oberta amb detecció de paraules clau</em>.",
        "Introducció del format de lectura visual i pestanyes multi-versió dins del lector."
      ]
    }
  ];

  // FASE 1: LES 4 FILES AMB 3 BLOCS ORIGINALS (12 FITES)
  const phase1Rows = [
    {
      title: "🚀 TANCAMENT DE LA FASE 1 (v0.34 – v0.36)",
      blocks: [
        {
          version: "v0.36.0",
          date: "Novembre 2026",
          badge: "Google Classroom",
          color: "bg-emerald-500 text-white font-bold border-emerald-600",
          summary: "Integració directa amb Google Classroom i gestió de rols.",
          highlights: [
            "Botó de compartició directa de lectures cap a Google Classroom amb un sol clic.",
            "Ampliació de permisos de gestió per a l'administració i millores de seguretat."
          ]
        },
        {
          version: "v0.35.0",
          date: "Novembre 2026",
          badge: "Experiència Lectora",
          color: "bg-indigo-500 text-white font-bold border-indigo-600",
          summary: "Optimització de filtres del catàleg i seguiment docent.",
          highlights: [
            "Millores en el cercador combinat per codi #CL, autor/a de l'obra, nivell i durada.",
            "Refinament del panell 'Els meus Alumnes' amb còpia ràpida del codi UID docent."
          ]
        },
        {
          version: "v0.34.0",
          date: "Novembre 2026",
          badge: "Format Llibre & Pàgines",
          color: "bg-purple-500 text-white font-bold border-purple-600",
          summary: "Millores en fitxes de llibres i puntuació configurable.",
          highlights: [
            "Indicador de nombre de pàgines per a llibres de lectura i puntuació per encert (1 o 2 pts).",
            "Consolidació de l'arquitectura de carpetes i Situacions d'Aprenentatge (SA)."
          ]
        }
      ]
    },
    {
      title: "⚡ DARRERES VERSIONS DE LA FASE 1 (v0.31 – v0.33)",
      blocks: [
        {
          version: "v0.33.0 - v0.33.2",
          date: "Novembre 2026",
          badge: "Clonació & Navegació 360º",
          color: "bg-amber-400 text-slate-900 font-bold border-amber-500",
          summary: "Mòdul de Clonació i Navegació Bidireccional de Bateries.",
          highlights: [
            "Botó '🌱 Adaptar Preguntes' des del Lector per a duplicar i adaptar qüestionaris.",
            "Navegació fluida bidireccional entre la lectura mare original i qualsevol adaptació de la comunitat."
          ]
        },
        {
          version: "v0.32.0",
          date: "Novembre 2026",
          badge: "Àudio-Lectura Nativa",
          color: "bg-indigo-600 text-white font-bold border-indigo-700",
          summary: "Síntesi de veu (Web Speech API) integrada al lector.",
          highlights: [
            "Botó d'àudio-lectura en català natiu sense dependències externes.",
            "Control de Pausa/Reprendre, Aturada i selector de velocitat (0.8x, 1x, 1.2x)."
          ]
        },
        {
          version: "v0.31.0 - v0.31.1",
          date: "Novembre 2026",
          badge: "Lectura Adaptativa",
          color: "bg-indigo-400 text-white font-bold border-indigo-500",
          summary: "Mode Dislèxia, mida de font, contrast i harmonització visual.",
          highlights: [
            "Font OpenDyslexic i major espaiat de lletres commutables des del lector.",
            "Ajust de mida de font (A-/A+), modes Sèpia/Fosc i requadre #CL harmonitzat."
          ]
        }
      ]
    },
    {
      title: "📚 HISTORIAL D'AVANÇOS RECENT (v0.27 – v0.30)",
      blocks: [
        {
          version: "v0.30.0",
          date: "Novembre 2026",
          badge: "Glossari & Vocabulari",
          color: "bg-teal-400 text-slate-900 font-bold border-teal-500",
          summary: "Mòdul de Vocabulari Clau amb desplaçament suau.",
          highlights: [
            "Creació de glossaris terme-definició des de l'editor de la lectura.",
            "Enllaços directes al text i preguntes amb scroll suau al peu de pàgina."
          ]
        },
        {
          version: "v0.29.0",
          date: "Novembre 2026",
          badge: "Codi Únic + Feedback",
          color: "bg-amber-400 text-slate-900 font-bold border-amber-500",
          summary: "Identificador #CL-00001 i Bústia entre Docents.",
          highlights: [
            "Generació automàtica de matrícula numèrica en format #CL-XXXXX.",
            "Bústia de suggeriments i millores en línia entre docents per a fer comunitat."
          ]
        },
        {
          version: "v0.27.0 - v0.28.0",
          date: "Novembre 2026",
          badge: "Noves Preguntes",
          color: "bg-teal-100 text-teal-900 border-teal-300",
          summary: "Respostes visuals amb imatge i ordenació cronològica.",
          highlights: [
            "5è tipus: Selecció d'Imatges (4 URLs) i 4t tipus: Ordenació temporal (▲/▼).",
            "Reordenació dinàmica de preguntes i doble botó UX a l'editor."
          ]
        }
      ]
    },
    {
      title: "🏛️ ORÍGENS I INFRAESTRUCTURA BASE (v0.1 – v0.26)",
      blocks: [
        {
          version: "v0.20.0 - v0.26.3",
          date: "Tardor 2026",
          badge: "Taxonomia & Carpetes",
          color: "bg-purple-100 text-purple-900 border-purple-300",
          summary: "Taxonomies en 5 nivells cognitius i carpetes SA.",
          highlights: [
            "Classificació cognitiva (Literal, Inferencial, Figurat, Opinió, Creativa).",
            "Creació i agrupació real de lectures en Situacions d'Aprenentatge (SA)."
          ]
        },
        {
          version: "v0.16.0 - v0.19.0",
          date: "Inici 2026",
          badge: "Comunitat & Rols",
          color: "bg-slate-100 text-slate-800 border-slate-300",
          summary: "Gestió d'Usuaris, 4 Rols i Rànquing en 3 Nivells.",
          highlights: [
            "Inici de sessió amb selecció entre Alumne, Adult, Docent i Col·laborador.",
            "Panell 'Els meus Alumnes' i Classificació per Grup, Centre i Global."
          ]
        },
        {
          version: "v0.1.0 - v0.15.0",
          date: "2025",
          badge: "Gènesi del Projecte",
          color: "bg-slate-50 text-slate-600 border-slate-200",
          summary: "Primera versió del lector, qüestionaris bàsics i Firebase.",
          highlights: [
            "Motor de lectures curtes integrades i llibres amb coberta.",
            "Connexió inicial en temps real amb Firebase Firestore."
          ]
        }
      ]
    }
  ];

  // CONSOLIDACIÓ ÍNTEGRA DE TOTES LES CRÒNIQUES (ORDRE CRONOLÒGIC REAL: DEL PASSAT AL PRESENT)
  const allChronicleEntries = [
    ...phase2Versions,
    ...phase1Rows.flatMap(row => row.blocks)
  ].reverse();
  window.allChronicleEntries = allChronicleEntries;

  const entriesPerFolio = 4;
  const totalFolios = Math.max(1, Math.ceil(allChronicleEntries.length / entriesPerFolio));
  const currentPage = totalFolios;
  window.chronicleTotalFolios = totalFolios;
  window.chronicleCurrentFolio = currentPage;

  window.renderBookEntryCard = function(v) {
    if (!v) return '';
    const isCur = !!v.isCurrent;
    const badgeText = v.badge || '';
    const titleText = isCur ? (badgeText || v.summary) : (v.summary || badgeText);

    return `
      <div class="${isCur ? 'book-archival-entry-current p-4 sm:p-5 rounded-2xl' : 'book-archival-entry p-3.5 sm:p-4 rounded-xl'} space-y-2.5 transition">
        <div class="flex items-center justify-between gap-2 flex-wrap">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="font-mono text-xs font-black px-2.5 py-0.5 rounded-md ${isCur ? 'bg-[#5C191F] text-amber-300 border border-amber-400/60 shadow-xs' : 'bg-[#4A1217] text-amber-200 border border-amber-500/40'} tracking-wider shrink-0">
              ${escapeHtmlAttr(v.version)}
            </span>
            ${isCur ? `
              <span class="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 shadow-xs border border-amber-600/50">
                <i class="fa-solid fa-crown text-[9px] mr-1"></i>${isEn() ? 'CURRENT EDITION' : 'EDICIÓ ACTUAL'}
              </span>
            ` : `
              <span class="text-[11px] font-bold px-2 py-0.5 rounded-md bg-amber-100/80 text-amber-950 border border-amber-300/70">
                ${escapeHtmlAttr(badgeText)}
              </span>
            `}
          </div>
          <span class="text-[11px] font-mono text-amber-900/70 font-semibold">
            <i class="fa-regular fa-calendar mr-1 text-amber-700/80"></i>${escapeHtmlAttr(v.date || '')}
          </span>
        </div>

        <div>
          <h3 class="font-academy-brand text-xs sm:text-sm font-bold text-[#3B0F13] leading-snug tracking-wide">
            ${escapeHtmlAttr(titleText)}
          </h3>
          ${isCur ? `
            <p class="text-xs text-[#2A1F16]/90 font-serif leading-relaxed mt-1">
              ${escapeHtmlAttr(v.summary)}
            </p>
          ` : ''}
        </div>

        ${v.highlights && v.highlights.length > 0 ? `
          <ul class="space-y-1.5 text-xs text-[#2A1F16]/90 font-serif leading-snug pt-1">
            ${v.highlights.map(h => `
              <li class="flex items-start gap-1.5">
                <i class="fa-solid fa-feather-pointed text-[10px] text-amber-700 mt-0.5 shrink-0"></i>
                <span class="leading-relaxed">${h}</span>
              </li>
            `).join('')}
          </ul>
        ` : ''}
      </div>
    `;
  };

  function getChronicleMarginaliaSVG(pageNum) {
    if (pageNum === 1 || pageNum === 2) {
      return `
        <div class="mt-auto pt-3 flex justify-center items-center pointer-events-none select-none">
          <svg viewBox="0 0 240 24" class="text-[#3B2618]/50 w-48 sm:w-60 h-6" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">
            <path d="M 10 12 C 35 6, 65 18, 95 12 C 105 10, 112 5, 118 9 C 122 12, 118 18, 114 16 C 110 13, 114 7, 122 7 C 128 7, 134 14, 145 12 C 175 6, 205 18, 230 12" />
          </svg>
        </div>
      `;
    }
    if (pageNum === 3) {
      return `
        <div class="mt-auto pt-3 flex justify-center items-center pointer-events-none select-none">
          <svg viewBox="0 0 120 48" class="text-[#3B2618]/50 w-28 sm:w-32 h-11" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">
            <ellipse cx="80" cy="30" rx="9" ry="3" />
            <path d="M 71 30 L 66 41 C 66 43.5, 94 43.5, 94 41 L 89 30" />
            <path d="M 68 41 C 73 42.5, 87 42.5, 92 41" />
            <line x1="58" y1="43.5" x2="102" y2="43.5" />
            <path d="M 77 31 Q 54 20 28 8" />
            <path d="M 28 8 C 36 6, 52 10, 68 24" />
            <path d="M 32 10 C 42 17, 56 22, 69 29" />
            <path d="M 44 10 L 40 14" />
            <path d="M 55 16 L 51 20" />
            <path d="M 37 9 L 34 12" />
          </svg>
        </div>
      `;
    }
    if (pageNum === 7) {
      return `
        <div class="mt-auto pt-3 flex justify-center items-center pointer-events-none select-none">
          <svg viewBox="0 0 120 48" class="text-[#3B2618]/50 w-28 sm:w-32 h-11" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="60" cy="24" r="11" stroke-dasharray="1.5 2.5" />
            <circle cx="60" cy="24" r="3" />
            <polygon points="60,6 63,21 60,24 57,21" />
            <polygon points="60,42 63,27 60,24 57,27" />
            <polygon points="78,24 63,21 60,24 63,27" />
            <polygon points="42,24 57,21 60,24 57,27" />
            <line x1="60" y1="10" x2="60" y2="38" />
            <line x1="46" y1="24" x2="74" y2="24" />
            <path d="M 27 12 L 28 15 L 31 16 L 28 17 L 27 20 L 26 17 L 23 16 L 26 15 Z" />
            <path d="M 93 28 L 94 31 L 97 32 L 94 33 L 93 36 L 92 33 L 89 32 L 92 31 Z" />
          </svg>
        </div>
      `;
    }
    if (pageNum === 14) {
      return `
        <div class="mt-auto pt-3 flex justify-center items-center pointer-events-none select-none">
          <svg viewBox="0 0 120 48" class="text-[#3B2618]/50 w-28 sm:w-32 h-11" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">
            <line x1="60" y1="26" x2="60" y2="40" />
            <path d="M 60 26 C 50 23, 38 23, 26 27 L 26 39 C 38 35, 50 35, 60 38" />
            <path d="M 60 29 C 50 26, 40 26, 28 30" />
            <path d="M 60 26 C 70 23, 82 23, 94 27 L 94 39 C 82 35, 70 35, 60 38" />
            <path d="M 60 29 C 70 26, 80 26, 92 30" />
            <path d="M 60 6 L 61.2 9.5 L 64.5 10.5 L 61.2 11.5 L 60 15 L 58.8 11.5 L 55.5 10.5 L 58.8 9.5 Z" />
            <path d="M 43 13 L 44 15.2 L 46.2 16 L 44 16.8 L 43 19 L 42 16.8 L 39.8 16 L 42 15.2 Z" />
            <path d="M 77 13 L 78 15.2 L 80.2 16 L 78 16.8 L 77 19 L 76 16.8 L 73.8 16 L 76 15.2 Z" />
          </svg>
        </div>
      `;
    }
    if (pageNum === 19) {
      return `
        <div class="mt-auto pt-3 flex justify-center items-center pointer-events-none select-none">
          <svg viewBox="0 0 120 48" class="text-[#3B2618]/50 w-28 sm:w-32 h-11" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">
            <path d="M 36 34 C 48 37, 72 37, 84 34" />
            <path d="M 36 37 C 48 40, 72 40, 84 37" />
            <line x1="36" y1="34" x2="36" y2="37" />
            <line x1="84" y1="34" x2="84" y2="37" />
            <circle cx="48" cy="36.5" r="0.75" />
            <circle cx="60" cy="37.5" r="0.75" />
            <circle cx="72" cy="36.5" r="0.75" />
            <path d="M 36 34 L 34 23 C 36 28, 41 28, 44 18 C 48 26, 54 26, 60 14 C 66 26, 72 26, 76 18 C 79 28, 84 28, 86 23 L 84 34" />
            <circle cx="60" cy="12.5" r="1.8" />
            <circle cx="44" cy="16.5" r="1.5" />
            <circle cx="76" cy="16.5" r="1.5" />
            <circle cx="33.5" cy="22" r="1.2" />
            <circle cx="86.5" cy="22" r="1.2" />
            <path d="M 34 36 C 26 37, 21 34, 23 30 C 25 27, 29 28, 28 32" />
            <path d="M 86 36 C 94 37, 99 34, 97 30 C 95 27, 91 28, 92 32" />
          </svg>
        </div>
      `;
    }
    return '';
  }

  window.renderBookSpreadHTML = function(folio) {
    const leftPageNum = (folio * 2) - 1;
    const rightPageNum = folio * 2;
    const startIdx = (folio - 1) * entriesPerFolio;
    const leftEntries = allChronicleEntries.slice(startIdx, startIdx + 2);
    const rightEntries = allChronicleEntries.slice(startIdx + 2, startIdx + 4);

    return `
      <div class="book-parchment-spread rounded-2xl relative overflow-hidden min-h-[500px]">
        <!-- Plec central (llom del llibre) visible en pantalles grans -->
        <div class="hidden md:block absolute inset-y-0 left-1/2 -translate-x-1/2 w-10 book-spine-crease pointer-events-none z-10"></div>

        <div class="grid grid-cols-1 md:grid-cols-2 relative z-0">
          <!-- PÀGINA ESQUERRA -->
          <div class="p-4 sm:p-5 md:p-6 md:border-r md:border-amber-900/15 space-y-4 flex flex-col justify-between">
            <div class="space-y-4">
              <div class="flex items-center justify-between pb-2 border-b border-amber-900/15 text-[11px] font-serif text-amber-900/60 uppercase tracking-widest">
                <span>📖 ${isEn() ? 'Left Folio' : 'Pàgina Esquerra'}</span>
                <span>Lectura Aventura</span>
              </div>
              ${leftEntries.map(window.renderBookEntryCard).join('')}
            </div>
            ${getChronicleMarginaliaSVG(leftPageNum)}
            <div class="pt-2 text-center text-[10px] font-mono text-amber-900/40">
              · ${leftPageNum} ·
            </div>
          </div>

          <!-- PÀGINA DRETA -->
          <div class="p-4 sm:p-5 md:p-6 space-y-4 flex flex-col justify-between border-t md:border-t-0 border-amber-900/15">
            <div class="space-y-4">
              <div class="flex items-center justify-between pb-2 border-b border-amber-900/15 text-[11px] font-serif text-amber-900/60 uppercase tracking-widest">
                <span>${isEn() ? 'Chronicles Codex' : 'Còdex de Cròniques'}</span>
                <span>${isEn() ? 'Right Folio' : 'Pàgina Dreta'} 📖</span>
              </div>
              ${rightEntries.length > 0 ? rightEntries.map(window.renderBookEntryCard).join('') : `
                <div class="p-8 text-center text-amber-900/50 italic font-serif flex flex-col items-center justify-center space-y-2 py-16">
                  <i class="fa-solid fa-scroll text-3xl text-amber-800/30"></i>
                  <p>${isEn() ? 'End of the historical record.' : 'Final del registre històric de cròniques.'}</p>
                  <span class="text-xs font-mono text-amber-800/40">Lectura Aventura · Anno Domini MMXXVI</span>
                </div>
              `}
            </div>
            ${getChronicleMarginaliaSVG(rightPageNum)}
            <div class="pt-2 text-center text-[10px] font-mono text-amber-900/40">
              · ${rightPageNum} ·
            </div>
          </div>
        </div>
      </div>
    `;
  };

  window.changeChronicleFolio = function(action) {
    const total = window.chronicleTotalFolios || 1;
    let cur = window.chronicleCurrentFolio || total;

    if (action === 'prev') {
      if (cur > 1) cur--;
    } else if (action === 'next') {
      if (cur < total) cur++;
    } else if (typeof action === 'number') {
      cur = Math.max(1, Math.min(total, action));
    }

    window.chronicleCurrentFolio = cur;

    if (cur === 1 && typeof unlockChronicleReaderMedal === 'function') {
      unlockChronicleReaderMedal();
    }

    const container = document.getElementById('chronicle-pages-container');
    if (container && typeof window.renderBookSpreadHTML === 'function') {
      container.classList.remove('page-turn-anim');
      void container.offsetWidth; // Force reflow
      container.innerHTML = window.renderBookSpreadHTML(cur);
      container.classList.add('page-turn-anim');
    }

    const indicator = document.getElementById('chronicle-folio-indicator');
    if (indicator) {
      indicator.textContent = isEn() ? ('Folio ' + cur + ' of ' + total) : ('Foli ' + cur + ' de ' + total);
    }

    const prevBtn = document.getElementById('chronicle-prev-btn');
    const nextBtn = document.getElementById('chronicle-next-btn');
    if (prevBtn) prevBtn.disabled = (cur <= 1);
    if (nextBtn) nextBtn.disabled = (cur >= total);

    const topAnchor = document.getElementById('chronicle-book-top');
    if (topAnchor) {
      topAnchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (!window._chronicleKeyNavRegistered) {
    window._chronicleKeyNavRegistered = true;
    document.addEventListener('keydown', function(e) {
      const el = document.getElementById('chronicle-pages-container');
      if (!el) return;
      if (e.key === 'ArrowLeft') {
        window.changeChronicleFolio('prev');
      } else if (e.key === 'ArrowRight') {
        window.changeChronicleFolio('next');
      }
    });
  }

  app.innerHTML = `
    <div id="chronicle-book-top" class="max-w-6xl mx-auto space-y-4 pb-12 px-2 sm:px-4">
      <!-- Barra superior: retorn al catàleg -->
      <div class="flex items-center justify-between">
        <button onclick="resetFiltersAndRenderCatalog()" class="text-amber-900 hover:text-amber-950 font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 transition">
          <i class="fa-solid fa-arrow-left"></i> ${isEn() ? 'Back to catalog' : 'Tornar al catàleg'}
        </button>
        <span class="text-xs font-serif italic text-amber-900/80">
          ${isEn() ? 'Reading Adventure Chronicles Codex' : 'Còdex de Cròniques de Lectura Aventura'}
        </span>
      </div>

      <!-- EL LLIBRE ENQUADERNAT (COBERTA EN PELL BORDEUS AMB FILET DE LLAUTÓ I CANTONERES) -->
      <div class="book-leather-binding rounded-3xl p-3 sm:p-5 md:p-7 relative shadow-2xl">
        <!-- Cantoneres de llautó daurades -->
        <div class="book-corner book-corner-tl"></div>
        <div class="book-corner book-corner-tr"></div>
        <div class="book-corner book-corner-bl"></div>
        <div class="book-corner book-corner-br"></div>

        <!-- Capçalera del volum sobre pell i llautó -->
        <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 mb-4 border-b border-amber-400/40">
          <div class="space-y-1">
            <div class="inline-flex items-center gap-2 px-3 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest bg-black/40 text-amber-300 border border-amber-400/40">
              <i class="fa-solid fa-scroll text-amber-300"></i> ${isEn() ? 'ACADEMY ARCHIVE' : 'ARXIU DE L\'ACADÈMIA'}
            </div>
            <h1 class="text-xl sm:text-2xl md:text-3xl font-extrabold font-academy-brand text-amber-50 tracking-wide flex items-center gap-2.5">
              <i class="fa-solid fa-book-journal-whills text-amber-300"></i>
              <span>${isEn() ? 'Academy Book of Chronicles' : 'Llibre de Cròniques de l\'Acadèmia'}</span>
            </h1>
            <p class="text-xs text-amber-200/90 font-serif italic">
              ${isEn() ? 'Historical record of editions and milestones of Reading Adventure' : 'Registre històric d\'edicions i fites de Lectura Aventura'}
            </p>
          </div>

          <div class="shrink-0 flex items-center gap-2.5 bg-black/35 border border-amber-400/50 px-3.5 py-2 rounded-xl">
            <div class="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 text-slate-950 flex items-center justify-center text-xs font-bold shadow">
              <i class="fa-solid fa-crown"></i>
            </div>
            <div class="text-left font-mono">
              <span class="block text-[9px] uppercase font-bold text-amber-300/80 tracking-wider">${isEn() ? 'Active Edition' : 'Edició Vigent'}</span>
              <span class="text-xs font-black text-amber-100">v0.53.0</span>
            </div>
          </div>
        </div>

        <!-- LES PÀGINES DEL LLIBRE (DOBLE PÀGINA DE PERGAMÍ AMB PLECS I 4 EDICIONS) -->
        <div id="chronicle-pages-container" class="page-turn-anim">
          ${window.renderBookSpreadHTML(currentPage)}
        </div>

        <!-- BARRA INFERIOR DE PEU DE PÀGINA DEL LLIBRE (PAGINACIÓ INTERACTIVA) -->
        <div class="mt-4 pt-4 border-t border-amber-400/40 flex items-center justify-between gap-2 flex-wrap">
          <button id="chronicle-prev-btn" onclick="changeChronicleFolio('prev')" ${currentPage <= 1 ? 'disabled' : ''} class="book-nav-plate px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-serif font-bold flex items-center gap-2 cursor-pointer">
            <i class="fa-solid fa-chevron-left text-xs"></i>
            <span>${isEn() ? '◄ Previous page' : '◄ Pàgina anterior'}</span>
          </button>

          <div class="text-center">
            <span id="chronicle-folio-indicator" class="font-serif italic font-bold text-sm sm:text-base text-amber-100 tracking-wide">
              ${isEn() ? ('Folio ' + currentPage + ' of ' + totalFolios) : ('Foli ' + currentPage + ' de ' + totalFolios)}
            </span>
            <span class="block text-[9px] uppercase font-mono text-amber-300/80 tracking-widest">
              ${isEn() ? '4 EDITIONS PER SPREAD' : '4 EDICIONS PER DOBLE PÀGINA'}
            </span>
          </div>

          <button id="chronicle-next-btn" onclick="changeChronicleFolio('next')" ${currentPage >= totalFolios ? 'disabled' : ''} class="book-nav-plate px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-serif font-bold flex items-center gap-2 cursor-pointer">
            <span>${isEn() ? 'Next page ►' : 'Pàgina següent ►'}</span>
            <i class="fa-solid fa-chevron-right text-xs"></i>
          </button>
        </div>
      </div>
    </div>
  `;
  window.scrollTo({ top: 0, behavior: 'instant' });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
  if (app) app.scrollTop = 0;

  if (currentPage === 1 && typeof unlockChronicleReaderMedal === 'function') {
    unlockChronicleReaderMedal();
  }
}

function renderLogin() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="max-w-md mx-auto bg-white p-8 rounded-2xl shadow-sm border border-slate-200 space-y-6">
      <div class="text-center">
        <h2 class="text-2xl font-bold text-slate-800">${isEn() ? 'Sign in to Lectura Aventura' : 'Accés a Lectura Aventura'}</h2>
        <p class="text-sm text-slate-500">${isEn() ? 'Log in with your account or register' : 'Inicia sessió amb el teu compte o registra\'t'}</p>
      </div>

      <!-- Avís per a nous visitants — Estil Acadèmia Arcana -->
      <div class="flex gap-3 items-start rounded-xl px-4 py-3"
           style="background:#F5EFE2; border:1px solid #B89047;">
        <i class="fa-solid fa-feather-pointed mt-0.5 text-base" style="color:#B89047; flex-shrink:0;"></i>
        <div class="text-sm leading-snug" style="color:#3b2a18;">
          <span class="font-semibold">${isEn() ? 'First time at the Academy?' : 'És la primera vegada que entres a l\'Acadèmia?'}</span>
          ${isEn()
            ? ' Before logging in, you need to create your account. '
            : ' Abans d\'iniciar sessió cal crear el teu compte. '}
          <button onclick="renderRegister()"
                  class="font-bold underline underline-offset-2 hover:opacity-80 transition"
                  style="color:#7F4F11;">
            ${isEn() ? 'Register here →' : 'Registra\'t aquí →'}
          </button>
        </div>
      </div>

      <button onclick="loginWithGoogle()" class="w-full bg-white hover:bg-slate-50 text-slate-700 font-bold py-2.5 rounded-xl border border-slate-300 shadow-xs flex items-center justify-center gap-2 text-sm">
        <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" class="w-5 h-5" alt="Google">
        <span>${isEn() ? 'Continue with Google' : 'Continua amb Google'}</span>
      </button>

      <div class="relative flex items-center py-1"><div class="flex-grow border-t border-slate-200"></div><span class="shrink mx-3 text-xs text-slate-400">${isEn() ? 'Or with email' : 'O amb correu'}</span><div class="flex-grow border-t border-slate-200"></div></div>

      <form onsubmit="handleAuth(event, false)" class="space-y-3">
        <input type="email" id="auth-email" placeholder="${isEn() ? 'Email address' : 'Correu electrònic'}" required class="w-full p-2.5 border border-slate-300 rounded-xl text-sm">
        <input type="password" id="auth-pass" placeholder="${isEn() ? 'Password' : 'Contrasenya'}" required class="w-full p-2.5 border border-slate-300 rounded-xl text-sm">
        <button type="submit" class="w-full bg-indigo-600 text-white font-bold py-2.5 rounded-xl text-sm shadow">${isEn() ? 'Log In' : 'Inicia Sessió'}</button>
      </form>

      <div class="pt-2 border-t border-slate-100 text-center">
        <button onclick="renderRegister()" class="text-xs font-bold text-indigo-600 hover:underline">${isEn() ? 'No account? Register here' : 'No tens compte? Registra\'t aquí'}</button>
      </div>
    </div>
  `;
}

function renderRegister() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="max-w-md mx-auto bg-white p-8 rounded-2xl shadow-sm border border-slate-200 space-y-5">
      <h2 class="text-2xl font-bold text-slate-800 text-center">${isEn() ? 'Create an Account' : 'Crea un Compte'}</h2>
      <form onsubmit="handleAuth(event, true)" class="space-y-3">
        <div><label class="block text-xs font-bold text-slate-700">${isEn() ? 'Name / Alias *' : 'Nom / Àlies *'}</label><input type="text" id="reg-name" required class="w-full p-2 border border-slate-300 rounded-xl text-sm"></div>
        <div><label class="block text-xs font-bold text-slate-700">${isEn() ? 'Profile *' : 'Perfil *'}</label>
          <select id="reg-role" onchange="toggleRegSchool(this.value)" class="w-full p-2 border border-slate-300 rounded-xl text-sm font-bold">
            <option value="alumne">${isEn() ? '🎒 Student' : '🎒 Alumne / Estudiant'}</option>
            <option value="adult">${isEn() ? '🧑‍💼 Adult Reader (No school)' : '🧑‍💼 Lector Adult (Sense centre escolar)'}</option>
            <option value="docent">${isEn() ? '👨‍🏫 Teacher / Creator' : '👨‍🏫 Docent / Creador'}</option>
          </select>
        </div>
        <div id="reg-school-box"><label class="block text-xs font-bold text-slate-700">${isEn() ? 'School / Institution' : 'Centre Educatiu'}</label><input type="text" id="reg-school" class="w-full p-2 border border-slate-300 rounded-xl text-sm"></div>
        <div id="reg-teacher-box">
          <label class="block text-xs font-bold text-slate-700">${isEn() ? 'Teacher Code (Optional)' : 'Codi del teu Docent (Opcional)'}</label>
          <input type="text" id="reg-teacher-uid"
                 placeholder="${isEn() ? 'Paste the code your teacher gave you' : 'Enganxa el codi que t\'ha donat el teu docent'}"
                 oninput="this.value=this.value.trim().toUpperCase()"
                 class="w-full p-2 border border-slate-300 rounded-xl text-sm font-mono uppercase tracking-wider">
          <p id="reg-teacher-uid-hint" class="text-[11px] text-slate-400 mt-1">${isEn() ? 'Optional. If you have it, we\'ll automatically link you to your teacher\'s class.' : 'Opcional. Si en tens un, et vincularem automàticament a la classe del teu docent.'}</p>
        </div>
        <div><label class="block text-xs font-bold text-slate-700">${isEn() ? 'Email address *' : 'Correu electrònic *'}</label><input type="email" id="auth-email" required class="w-full p-2 border border-slate-300 rounded-xl text-sm"></div>
        <div><label class="block text-xs font-bold text-slate-700">${isEn() ? 'Password *' : 'Contrasenya *'}</label><input type="password" id="auth-pass" required class="w-full p-2 border border-slate-300 rounded-xl text-sm"></div>
        <button type="submit" class="w-full bg-indigo-600 text-white font-bold py-2.5 rounded-xl text-sm shadow">${isEn() ? 'Register' : 'Registrar-me'}</button>
      </form>
      <div class="text-center"><button onclick="renderLogin()" class="text-xs font-bold text-slate-500 hover:underline">${isEn() ? 'Back to Log In' : 'Tornar a Iniciar Sessió'}</button></div>
    </div>
  `;
}

function toggleRegSchool(role) {
  const sBox = document.getElementById('reg-school-box');
  const tBox = document.getElementById('reg-teacher-box');
  if (role === 'adult') { sBox.classList.add('hidden'); tBox.classList.add('hidden'); }
  else if (role === 'docent') { sBox.classList.remove('hidden'); tBox.classList.add('hidden'); }
  else { sBox.classList.remove('hidden'); tBox.classList.remove('hidden'); }
}

// --- v0.50.0: Validació i resolució del Codi de Docent ---
async function resolveTeacherCode(code) {
  if (!code || !db) return null;
  const cleanCode = code.trim().toUpperCase();
  if (!cleanCode) return null;
  try {
    // El codi de docent és el UID de Firebase del docent (tal com s'usa a teacherUid)
    const tDoc = await db.collection('users').doc(cleanCode).get();
    if (tDoc.exists) {
      const tData = tDoc.data() || {};
      const role = tData.role || '';
      if (role === 'docent' || role === 'mestre') {
        return { uid: cleanCode, name: tData.displayName || '', school: tData.school || '' };
      }
    }
    // Suport secundari: cerca per camp teacherCode personalitzat (si s'hagués implementat)
    const snap = await db.collection('users').where('teacherCode', '==', cleanCode).limit(1).get();
    if (!snap.empty) {
      const tData = snap.docs[0].data() || {};
      return { uid: snap.docs[0].id, name: tData.displayName || '', school: tData.school || '' };
    }
    return null;
  } catch (e) {
    console.warn('resolveTeacherCode error:', e);
    return null;
  }
}

async function handleAuth(e, isRegister) {
  e.preventDefault();
  const email = document.getElementById('auth-email').value.trim();
  const pass = document.getElementById('auth-pass').value;
  try {
    if (isRegister) {
      const name = document.getElementById('reg-name').value.trim();
      const role = document.getElementById('reg-role').value;
      const schoolInput = document.getElementById('reg-school') ? document.getElementById('reg-school').value.trim() : '';
      const rawCode = document.getElementById('reg-teacher-uid') ? document.getElementById('reg-teacher-uid').value.trim().toUpperCase() : '';

      let resolvedTeacherUid = '';
      let resolvedSchool = schoolInput;

      // --- Validació del codi de docent al registre ---
      if (rawCode && (role === 'alumne' || role === 'adult')) {
        const submitBtn = e.target.querySelector('button[type="submit"]');
        if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = isEn() ? 'Validating code…' : 'Validant el codi…'; }

        const teacher = await resolveTeacherCode(rawCode);

        if (teacher) {
          resolvedTeacherUid = teacher.uid;
          if (teacher.school) resolvedSchool = teacher.school; // Sincronitza el centre
          // Actualitza l'indicador visual a OK
          const hint = document.getElementById('reg-teacher-uid-hint');
          if (hint) {
            hint.textContent = (isEn() ? '✅ Linked to: ' : '✅ Vinculat a: ') + (teacher.name || teacher.uid) + (teacher.school ? ' · ' + teacher.school : '');
            hint.className = 'text-[11px] text-emerald-700 mt-1 font-bold';
          }
        } else {
          // Codi no trobat — avís clar però no bloquejant
          const hint = document.getElementById('reg-teacher-uid-hint');
          if (hint) {
            hint.textContent = isEn()
              ? '⚠️ No teacher found with that code. You can leave it blank and link later from your profile.'
              : '⚠️ No s\'ha trobat cap docent amb aquest codi. Pots deixar-lo en blanc i vincular-lo més endavant des del teu perfil.';
            hint.className = 'text-[11px] text-amber-700 mt-1 font-bold';
          }
          if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = isEn() ? 'Register' : 'Registrar-me'; }
          return; // Atura el registre fins que l'usuari decideixi
        }
        if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = isEn() ? 'Register' : 'Registrar-me'; }
      }

      const cred = await auth.createUserWithEmailAndPassword(email, pass);
      await db.collection('users').doc(cred.user.uid).set({
        email: email,
        displayName: name,
        role: role,
        school: resolvedSchool,
        teacherUid: resolvedTeacherUid,
        points: 0,
        completedReadings: []
      });
    } else {
      await auth.signInWithEmailAndPassword(email, pass);
    }
  } catch (err) {
    alert((isEn() ? 'Authentication error: ' : "Error d'autenticació: ") + err.message);
  }
}

async function loginWithGoogle() {
  const provider = new firebase.auth.GoogleAuthProvider();
  try {
    const result = await auth.signInWithPopup(provider);
    const uDoc = await db.collection("users").doc(result.user.uid).get();
    if (!uDoc.exists) {
      await db.collection("users").doc(result.user.uid).set({
        email: result.user.email,
        displayName: result.user.displayName || result.user.email.split('@')[0],
        role: result.user.email === ADMIN_SUPREMO_EMAIL ? 'docent' : 'alumne',
        points: 0,
        completedReadings: []
      });
    }
  } catch (err) {
    alert((isEn() ? 'Google sign-in error: ' : 'Error amb Google: ') + err.message);
  }
}

function logout() {
  if (auth) auth.signOut();
}
