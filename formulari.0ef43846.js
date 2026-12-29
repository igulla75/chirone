chironeDati("formulari",{},function(){
(function(){
  const FORMULARI = {
    "Aritmetica (primaria)": [
      { argomento:"Le quattro operazioni", formule:[
        {nome:"Proprietà commutativa (addizione)", formula:"a + b = b + a"},
        {nome:"Proprietà commutativa (moltiplicazione)", formula:"a × b = b × a"},
        {nome:"Proprietà associativa (addizione)", formula:"(a + b) + c = a + (b + c)"},
        {nome:"Proprietà distributiva", formula:"a × (b + c) = a×b + a×c"},
        {nome:"Elemento neutro dell'addizione", formula:"a + 0 = a"},
        {nome:"Elemento neutro della moltiplicazione", formula:"a × 1 = a"}
      ]},
      { argomento:"Le tabelline", formule:[
        {nome:"Tabellina del 2", formula:"2, 4, 6, 8, 10, 12, 14, 16, 18, 20"},
        {nome:"Tabellina del 3", formula:"3, 6, 9, 12, 15, 18, 21, 24, 27, 30"},
        {nome:"Tabellina del 4", formula:"4, 8, 12, 16, 20, 24, 28, 32, 36, 40"},
        {nome:"Tabellina del 5", formula:"5, 10, 15, 20, 25, 30, 35, 40, 45, 50"},
        {nome:"Tabellina del 6", formula:"6, 12, 18, 24, 30, 36, 42, 48, 54, 60"},
        {nome:"Tabellina del 7", formula:"7, 14, 21, 28, 35, 42, 49, 56, 63, 70"},
        {nome:"Tabellina dell'8", formula:"8, 16, 24, 32, 40, 48, 56, 64, 72, 80"},
        {nome:"Tabellina del 9", formula:"9, 18, 27, 36, 45, 54, 63, 72, 81, 90"},
        {nome:"Tabellina del 10", formula:"10, 20, 30, 40, 50, 60, 70, 80, 90, 100"}
      ]},
      { argomento:"Perimetri delle figure piane", formule:[
        {nome:"Perimetro del quadrato", formula:"P = lato × 4"},
        {nome:"Perimetro del rettangolo", formula:"P = (base + altezza) × 2"},
        {nome:"Perimetro del triangolo", formula:"P = lato1 + lato2 + lato3 (somma dei tre lati)"},
        {nome:"Perimetro del triangolo equilatero", formula:"P = lato × 3"},
        {nome:"Perimetro del parallelogramma", formula:"P = (lato obliquo + base) × 2"},
        {nome:"Perimetro del rombo", formula:"P = lato × 4"},
        {nome:"Perimetro del trapezio", formula:"P = base maggiore + base minore + lato1 + lato2"},
        {nome:"Perimetro del trapezio isoscele", formula:"P = base maggiore + base minore + (lato obliquo × 2)"}
      ]},
      { argomento:"Aree delle figure piane", formule:[
        {nome:"Area del quadrato", formula:"A = lato × lato"},
        {nome:"Area del rettangolo", formula:"A = base × altezza"},
        {nome:"Area del triangolo", formula:"A = (base × altezza) ÷ 2"},
        {nome:"Area del parallelogramma", formula:"A = base × altezza"},
        {nome:"Area del rombo", formula:"A = (diagonale maggiore × diagonale minore) ÷ 2"},
        {nome:"Area del trapezio", formula:"A = ((base maggiore + base minore) × altezza) ÷ 2"}
      ]},
      { argomento:"Geometria solida — i solidi principali", formule:[
        {nome:"Il cubo — facce, spigoli, vertici", formula:"6 facce quadrate, 12 spigoli, 8 vertici"},
        {nome:"Volume del cubo", formula:"V = lato × lato × lato"},
        {nome:"Il parallelepipedo — facce, spigoli, vertici", formula:"6 facce rettangolari, 12 spigoli, 8 vertici"},
        {nome:"Volume del parallelepipedo", formula:"V = base × altezza × profondità (lunghezza × larghezza × altezza)"},
        {nome:"Altri solidi da riconoscere", formula:"sfera (nessuna faccia piana), cilindro (2 basi circolari), cono (1 base circolare e una punta), piramide (base poligonale e facce triangolari)"}
      ]},
      { argomento:"Equivalenze — unità di misura di lunghezza", formule:[
        {nome:"Ordine (dal più grande al più piccolo)", formula:"km, hm, dam, m, dm, cm, mm"},
        {nome:"Da un'unità a quella immediatamente più piccola", formula:"si moltiplica per 10 (si sposta la virgola a destra)"},
        {nome:"Da un'unità a quella immediatamente più grande", formula:"si divide per 10 (si sposta la virgola a sinistra)"},
        {nome:"1 metro in centimetri", formula:"1 m = 100 cm"},
        {nome:"1 chilometro in metri", formula:"1 km = 1000 m"},
        {nome:"1 centimetro in metri", formula:"1 cm = 0,01 m"}
      ]},
      { argomento:"Equivalenze — peso e capacità", formule:[
        {nome:"Ordine del peso (dal più grande al più piccolo)", formula:"kg, hg, dag, g, dg, cg, mg"},
        {nome:"1 chilogrammo in grammi", formula:"1 kg = 1000 g"},
        {nome:"1 grammo in chilogrammi", formula:"1 g = 0,001 kg"},
        {nome:"Ordine della capacità (dal più grande al più piccolo)", formula:"kl, hl, dal, l (litro), dl (decilitro), cl (centilitro), ml (millilitro)"},
        {nome:"1 litro in decilitri", formula:"1 l = 10 dl"},
        {nome:"1 litro in centilitri", formula:"1 l = 100 cl"},
        {nome:"1 litro in millilitri", formula:"1 l = 1000 ml"},
        {nome:"1 decilitro in centilitri", formula:"1 dl = 10 cl"}
      ]},
      { argomento:"Frazioni — le basi", formule:[
        {nome:"Frazione di un numero", formula:"3/4 di 20 = (20 ÷ 4) × 3 = 15"},
        {nome:"Frazione equivalente", formula:"1/2 = 2/4 = 3/6 (moltiplicando sopra e sotto per lo stesso numero)"}
      ]},
      { argomento:"Problemi di compravendita — spesa, ricavo, guadagno", formule:[
        {nome:"Spesa", formula:"il costo sostenuto per acquistare la merce"},
        {nome:"Ricavo", formula:"il prezzo a cui la merce viene venduta"},
        {nome:"Guadagno", formula:"Guadagno = Ricavo − Spesa (quando il ricavo è maggiore della spesa)"},
        {nome:"Perdita", formula:"Perdita = Spesa − Ricavo (quando la spesa è maggiore del ricavo)"},
        {nome:"Trovare il ricavo", formula:"Ricavo = Spesa + Guadagno"},
        {nome:"Trovare la spesa", formula:"Spesa = Ricavo − Guadagno"}
      ]},
      { argomento:"Problemi con peso lordo, netto e tara", formule:[
        {nome:"Peso lordo", formula:"il peso della merce insieme al contenitore/imballaggio"},
        {nome:"Peso netto", formula:"il peso della sola merce, senza il contenitore"},
        {nome:"Tara", formula:"il peso del solo contenitore/imballaggio"},
        {nome:"Relazione fondamentale", formula:"Peso lordo = Peso netto + Tara"},
        {nome:"Trovare la tara", formula:"Tara = Peso lordo − Peso netto"},
        {nome:"Trovare il peso netto", formula:"Peso netto = Peso lordo − Tara"}
      ]},
      { argomento:"Le percentuali", formule:[
        {nome:"Cosa significa", formula:"una percentuale è una frazione con denominatore 100 (25% = 25/100)"},
        {nome:"Calcolare una percentuale di un numero", formula:"valore percentuale = (numero × percentuale) ÷ 100"},
        {nome:"Esempio: il 20% di 150", formula:"(150 × 20) ÷ 100 = 30"},
        {nome:"Lo sconto", formula:"nuovo prezzo = prezzo iniziale − (prezzo iniziale × sconto% ÷ 100)"},
        {nome:"L'aumento", formula:"nuovo prezzo = prezzo iniziale + (prezzo iniziale × aumento% ÷ 100)"}
      ]}
    ],
    "Storia (primaria)": [
      { argomento:"Classi prima e seconda — le basi del pensiero storico", formule:[
        {nome:"Successione", formula:"prima, poi, infine, dopo, quando"},
        {nome:"Contemporaneità", formula:"mentre, nello stesso momento, intanto"},
        {nome:"Durata e ciclicità", formula:"per tutto il tempo che, finché, durante; i cicli naturali (giorno/notte, stagioni)"},
        {nome:"La propria storia personale", formula:"usare fotografie, oggetti e racconti di famiglia per ricostruire la propria storia e quella dei propri cari"},
        {nome:"I grandi racconti fondativi", formula:"narrazioni semplificate da Bibbia, Iliade, Odissea ed Eneide — come primo contatto con le radici della cultura occidentale, non come storia vera e propria"},
        {nome:"Primi elementi di identità nazionale (classe seconda)", formula:"l'Inno di Mameli, episodi del Risorgimento (i prigionieri dello Spielberg, Anita Garibaldi, i martiri di Belfiore), racconti tratti da 'Cuore' di Edmondo De Amicis"}
      ]},
      { argomento:"Classe terza — comincia la storia vera e propria", formule:[
        {nome:"Le fonti storiche", formula:"scritte (documenti, libri), materiali (oggetti, resti), orali (racconti tramandati), iconografiche (immagini, dipinti)"},
        {nome:"Paleolitico ('pietra antica')", formula:"i primi strumenti in pietra scheggiata, l'uomo è nomade, caccia e raccoglie cibo"},
        {nome:"Scoperta del fuoco", formula:"Paleolitico — riscaldamento, cottura dei cibi, protezione dai predatori"},
        {nome:"Neolitico ('pietra nuova')", formula:"nascita dell'agricoltura e dell'allevamento, l'uomo diventa sedentario, nascono i primi villaggi"},
        {nome:"Invenzione della scrittura", formula:"segna convenzionalmente la fine della preistoria e l'inizio della storia (circa 3200 a.C., Mesopotamia)"},
        {nome:"Mesopotamia", formula:"tra i fiumi Tigri ed Eufrate — Sumeri, Babilonesi, Assiri; scrittura cuneiforme"},
        {nome:"Egitto", formula:"lungo il fiume Nilo — faraoni, piramidi, scrittura geroglifica"},
        {nome:"Perché le prime civiltà nascono vicino ai fiumi", formula:"l'acqua per irrigare i campi permette l'agricoltura stabile, base delle prime città"},
        {nome:"Primi elementi di cittadinanza", formula:"la vita pubblica italiana, i principi base della Costituzione, le regole del governo locale"}
      ]},
      { argomento:"Classe quarta — Grecia e Roma delle origini, intrecciate", formule:[
        {nome:"La polis greca", formula:"la città-stato, indipendente dalle altre; Atene (democrazia) e Sparta (disciplina militare)"},
        {nome:"Il confronto con l'impero persiano", formula:"le guerre persiane (492-479 a.C.) — i Greci respingono l'invasione"},
        {nome:"I Greci in Italia", formula:"colonizzazione e Magna Grecia — colonie greche nel sud Italia e in Sicilia"},
        {nome:"I popoli italici", formula:"le diverse popolazioni presenti in Italia prima e durante l'espansione romana (Latini, Sanniti, e altri)"},
        {nome:"Le origini di Roma", formula:"il mito di Romolo e Remo (753 a.C.) e il racconto di Enea; la monarchia romana, con re di origine anche etrusca"},
        {nome:"Gli Etruschi", formula:"popolo dell'Etruria, organizzato in una lega di città indipendenti; grande influenza su Roma (arco, fognature, aruspicina)"},
        {nome:"La romanizzazione della penisola", formula:"il progressivo controllo di Roma sui popoli italici, che diventano alleati o cittadini"},
        {nome:"La famiglia romana e la cittadinanza", formula:"il ruolo del pater familias; la distinzione tra cittadini liberi e schiavi"},
        {nome:"Religione greca e romana", formula:"divinità e miti condivisi, spesso con nomi diversi (es. Zeus/Giove)"},
        {nome:"L'eredità di Roma", formula:"lascito linguistico (il latino all'origine dell'italiano), giuridico (il diritto romano) e territoriale (città, strade)"}
      ]},
      { argomento:"Classe quinta — la Repubblica, l'Impero e la fine del mondo antico", formule:[
        {nome:"La Repubblica romana — il governo", formula:"il potere è nelle mani del Senato e di magistrati eletti (consoli), non più di un re"},
        {nome:"Le guerre puniche", formula:"tre guerre contro Cartagine (264-146 a.C.); Roma diventa la potenza dominante nel Mediterraneo"},
        {nome:"La crisi della Repubblica", formula:"guerre civili e concentrazione del potere in poche mani, fino alla fine della Repubblica"},
        {nome:"Nascita dell'Impero", formula:"27 a.C. — Ottaviano Augusto diventa il primo imperatore"},
        {nome:"L'età imperiale", formula:"massima espansione (II secolo d.C.): gran parte d'Europa, nord Africa, Medio Oriente"},
        {nome:"Il Cristianesimo", formula:"nasce in Palestina, si diffonde nell'Impero nonostante le persecuzioni, poi viene riconosciuto (editto di Milano, 313 d.C.)"},
        {nome:"Le migrazioni germaniche", formula:"popoli provenienti da nord ed est Europa si spostano dentro i confini dell'Impero"},
        {nome:"Il crollo dell'Impero Romano d'Occidente", formula:"476 d.C. — deposizione dell'ultimo imperatore, Romolo Augustolo, da parte del germanico Odoacre"},
        {nome:"I regni romano-barbarici", formula:"i popoli germanici fondano propri regni sul territorio dell'ex Impero d'Occidente"},
        {nome:"L'Impero Romano d'Oriente e Giustiniano", formula:"Costantinopoli resta capitale di un impero che sopravvive; Giustiniano riorganizza le leggi romane in un codice"},
        {nome:"Il monachesimo e le biblioteche", formula:"i monasteri diventano luoghi che conservano e copiano i testi antichi, salvandoli per il futuro"},
        {nome:"La nascita e l'espansione dell'Islam", formula:"VII secolo — nuova religione e civiltà che si espande rapidamente in Medio Oriente, nord Africa e Spagna"}
      ]},
      { argomento:"Identità e cittadinanza (approfondimento)", formule:[
        {nome:"Il Risorgimento", formula:"il processo che ha portato all'Unità d'Italia (1861)"},
        {nome:"La Resistenza", formula:"la lotta contro il nazifascismo durante la Seconda guerra mondiale (1943-45)"},
        {nome:"La Costituzione italiana", formula:"la legge fondamentale dello Stato italiano, in vigore dal 1948"}
      ]}
    ],
    "Geografia (primaria)": [
      { argomento:"Classi prima e seconda — i concetti topologici", formule:[
        {nome:"Sopra / Sotto", formula:"indica la posizione di un oggetto rispetto a un altro in altezza"},
        {nome:"Davanti / Dietro", formula:"indica la posizione di un oggetto rispetto a un altro nella profondità"},
        {nome:"Dentro / Fuori", formula:"indica se un oggetto è all'interno o all'esterno di uno spazio"},
        {nome:"Vicino / Lontano", formula:"indica la distanza tra due oggetti o luoghi"},
        {nome:"Destra / Sinistra", formula:"indica la posizione rispetto al proprio corpo — cambia a seconda di chi guarda (concetto di relatività della posizione)"},
        {nome:"I percorsi", formula:"descrivere ed eseguire un tragitto, anche con cambi di direzione (es. per andare da casa a scuola)"},
        {nome:"Gli spazi della casa e della scuola", formula:"riconoscere gli ambienti e la loro funzione (cucina, aula, palestra...)"},
        {nome:"Il reticolo", formula:"una griglia con righe e colonne, usata per indicare la posizione precisa di un oggetto con una coppia di coordinate (es. B3)"}
      ]},
      { argomento:"Classe terza — orientarsi e leggere lo spazio", formule:[
        {nome:"I quattro punti cardinali", formula:"Nord, Sud, Est, Ovest"},
        {nome:"Come trovare il Nord col Sole", formula:"al mattino il Sole sorge a Est, di sera tramonta a Ovest"},
        {nome:"Strumenti per orientarsi", formula:"bussola (indica sempre il Nord), mappa, GPS"},
        {nome:"Pianta (o mappa)", formula:"rappresenta uno spazio piccolo, visto dall'alto (es. la propria aula, la propria casa)"},
        {nome:"Legenda", formula:"spiega il significato dei simboli usati sulla carta"},
        {nome:"Il paesaggio locale", formula:"osservare e descrivere il territorio in cui si vive, distinguendo elementi fisici e antropici"}
      ]},
      { argomento:"Classe quarta — i paesaggi italiani", formule:[
        {nome:"Elementi fisici (naturali)", formula:"montagna, collina, pianura, fiume, lago, mare, vulcano"},
        {nome:"Elementi antropici (fatti dall'uomo)", formula:"città, strade, ponti, campi coltivati, dighe"},
        {nome:"Montagna", formula:"rilievo molto alto, sopra i 600 metri"},
        {nome:"Collina", formula:"rilievo di altezza moderata, sotto i 600 metri, forme arrotondate"},
        {nome:"Pianura", formula:"territorio pianeggiante, quasi senza dislivelli"},
        {nome:"Le Alpi", formula:"catena montuosa a nord dell'Italia, a forma di arco, monti più alti d'Italia (Monte Bianco)"},
        {nome:"Gli Appennini", formula:"catena montuosa che attraversa l'Italia da nord a sud, la 'spina dorsale' della penisola"},
        {nome:"I vulcani in Italia", formula:"Etna (Sicilia), Vesuvio (Campania), Stromboli (Isole Eolie)"},
        {nome:"Il paesaggio costiero", formula:"coste basse e sabbiose o alte e rocciose; isole, lagune"},
        {nome:"Carta topografica e carta geografica", formula:"la prima rappresenta un territorio limitato con molti dettagli (un comune), la seconda un territorio ampio (una regione, uno stato)"}
      ]},
      { argomento:"Classe quarta — le prime attività economiche", formule:[
        {nome:"Settore primario", formula:"agricoltura, allevamento, pesca — attività che sfruttano direttamente le risorse naturali"},
        {nome:"Settore secondario", formula:"industria — trasforma le materie prime in prodotti"},
        {nome:"Settore terziario", formula:"servizi — commercio, trasporti, scuola, sanità, turismo"},
        {nome:"Il concetto di regione geografica", formula:"può essere fisica, climatica, storico-culturale o amministrativa — lo stesso territorio letto in modi diversi"}
      ]},
      { argomento:"Classe quinta — l'Italia e la sua organizzazione", formule:[
        {nome:"L'organizzazione dello Stato italiano", formula:"regioni (20), a loro volta divise in province e comuni"},
        {nome:"Le regioni italiane", formula:"conoscere nome, capoluogo e posizione delle venti regioni sulla carta"},
        {nome:"Le fasce climatiche in Italia", formula:"alpina, padana, appenninica, mediterranea — il clima cambia con la latitudine e l'altitudine"},
        {nome:"Popolazione e lavoro", formula:"come sono distribuiti gli abitanti sul territorio, e quali attività economiche prevalgono nelle diverse zone"}
      ]},
      { argomento:"Classe quinta — l'Italia nel mondo", formule:[
        {nome:"Planisfero", formula:"rappresenta tutta la Terra su una superficie piatta"},
        {nome:"I sette continenti", formula:"Europa, Asia, Africa, America del Nord, America del Sud, Oceania, Antartide"},
        {nome:"I cinque oceani", formula:"Atlantico, Pacifico, Indiano, Artico, Antartico (o Australe)"},
        {nome:"L'Unione Europea", formula:"unione politica ed economica di stati europei, nata per favorire pace e collaborazione dopo la Seconda guerra mondiale"}
      ]}
    ],
    "Grammatica italiana (primaria)": [
      { argomento:"Analisi grammaticale — le nove parti del discorso", formule:[
        {nome:"Articolo", formula:"determinativo (il, lo, la, i, gli, le), indeterminativo (un, uno, una), partitivo (del, dello, della...)"},
        {nome:"Nome", formula:"comune/proprio, concreto/astratto, maschile/femminile, singolare/plurale"},
        {nome:"Aggettivo qualificativo", formula:"descrive una qualità del nome (es. la casa grande)"},
        {nome:"Aggettivo possessivo", formula:"indica a chi appartiene qualcosa (mio, tuo, suo, nostro, vostro, loro)"},
        {nome:"Pronome personale", formula:"sostituisce il nome (io, tu, lui, lei, noi, voi, loro; mi, ti, lo, la, ci, vi, li, le)"},
        {nome:"Verbo", formula:"indica un'azione, uno stato o un modo di essere"},
        {nome:"Avverbio", formula:"modifica un verbo, un aggettivo o un altro avverbio (bene, male, presto, tardi, molto, qui, là)"},
        {nome:"Preposizione", formula:"semplice (di, a, da, in, con, su, per, tra/fra) o articolata (del, alla, dallo...)"},
        {nome:"Congiunzione", formula:"unisce parole o frasi (e, ma, o, perché, quando, se)"},
        {nome:"Interiezione", formula:"esprime un'emozione improvvisa (ah!, oh!, ahi!, urrà!)"}
      ]},
      { argomento:"Il nome — genere e numero", formule:[
        {nome:"Nomi maschili", formula:"di solito finiscono in -o al singolare, -i al plurale (es. gatto/gatti)"},
        {nome:"Nomi femminili", formula:"di solito finiscono in -a al singolare, -e al plurale (es. gatta/gatte)"},
        {nome:"Nomi invariabili", formula:"restano uguali al plurale (es. la crisi/le crisi, il re/i re)"}
      ]},
      { argomento:"Analisi logica — le basi", formule:[
        {nome:"Soggetto", formula:"chi compie l'azione o di cui si dice qualcosa (es. Il gatto dorme → 'il gatto')"},
        {nome:"Predicato verbale", formula:"il verbo che da solo esprime un'azione (es. Il gatto dorme → 'dorme')"},
        {nome:"Predicato nominale", formula:"essere + un nome o aggettivo (es. Il gatto è nero → 'è nero')"},
        {nome:"Complemento oggetto", formula:"risponde a chi? che cosa?, senza preposizione (es. Mangio la mela → 'la mela')"},
        {nome:"Complemento di specificazione", formula:"di chi? di che cosa? (es. la casa di Marco)"},
        {nome:"Complemento di luogo", formula:"dove? (es. Vado a scuola → 'a scuola')"},
        {nome:"Complemento di tempo", formula:"quando? (es. Esco domani → 'domani')"}
      ]},
      { argomento:"Essere e avere — tutti i modi e i tempi", formule:[
        {nome:"Essere — indicativo presente", formula:"sono, sei, è, siamo, siete, sono"},
        {nome:"Essere — indicativo imperfetto", formula:"ero, eri, era, eravamo, eravate, erano"},
        {nome:"Essere — indicativo passato remoto", formula:"fui, fosti, fu, fummo, foste, furono"},
        {nome:"Essere — indicativo futuro semplice", formula:"sarò, sarai, sarà, saremo, sarete, saranno"},
        {nome:"Essere — congiuntivo presente", formula:"sia, sia, sia, siamo, siate, siano"},
        {nome:"Essere — congiuntivo imperfetto", formula:"fossi, fossi, fosse, fossimo, foste, fossero"},
        {nome:"Essere — condizionale presente", formula:"sarei, saresti, sarebbe, saremmo, sareste, sarebbero"},
        {nome:"Essere — imperativo", formula:"—, sii, sia, siamo, siate, siano"},
        {nome:"Essere — infinito, participio, gerundio", formula:"essere; stato; essendo"},
        {nome:"Avere — indicativo presente", formula:"ho, hai, ha, abbiamo, avete, hanno"},
        {nome:"Avere — indicativo imperfetto", formula:"avevo, avevi, aveva, avevamo, avevate, avevano"},
        {nome:"Avere — indicativo passato remoto", formula:"ebbi, avesti, ebbe, avemmo, aveste, ebbero"},
        {nome:"Avere — indicativo futuro semplice", formula:"avrò, avrai, avrà, avremo, avrete, avranno"},
        {nome:"Avere — congiuntivo presente", formula:"abbia, abbia, abbia, abbiamo, abbiate, abbiano"},
        {nome:"Avere — congiuntivo imperfetto", formula:"avessi, avessi, avesse, avessimo, aveste, avessero"},
        {nome:"Avere — condizionale presente", formula:"avrei, avresti, avrebbe, avremmo, avreste, avrebbero"},
        {nome:"Avere — imperativo", formula:"—, abbi, abbia, abbiamo, abbiate, abbiano"},
        {nome:"Avere — infinito, participio, gerundio", formula:"avere; avuto; avendo"}
      ]},
      { argomento:"1ª coniugazione (amare) — tutti i modi e i tempi", formule:[
        {nome:"Indicativo presente", formula:"amo, ami, ama, amiamo, amate, amano"},
        {nome:"Indicativo imperfetto", formula:"amavo, amavi, amava, amavamo, amavate, amavano"},
        {nome:"Indicativo passato remoto", formula:"amai, amasti, amò, amammo, amaste, amarono"},
        {nome:"Indicativo futuro semplice", formula:"amerò, amerai, amerà, ameremo, amerete, ameranno"},
        {nome:"Congiuntivo presente", formula:"ami, ami, ami, amiamo, amiate, amino"},
        {nome:"Congiuntivo imperfetto", formula:"amassi, amassi, amasse, amassimo, amaste, amassero"},
        {nome:"Condizionale presente", formula:"amerei, ameresti, amerebbe, ameremmo, amereste, amerebbero"},
        {nome:"Imperativo", formula:"—, ama, ami, amiamo, amate, amino"},
        {nome:"Infinito, participio, gerundio", formula:"amare; amato; amando"}
      ]},
      { argomento:"2ª coniugazione (temere) — tutti i modi e i tempi", formule:[
        {nome:"Indicativo presente", formula:"temo, temi, teme, temiamo, temete, temono"},
        {nome:"Indicativo imperfetto", formula:"temevo, temevi, temeva, temevamo, temevate, temevano"},
        {nome:"Indicativo passato remoto", formula:"temei (o temetti), temesti, temé (o temette), tememmo, temeste, temerono (o temettero)"},
        {nome:"Indicativo futuro semplice", formula:"temerò, temerai, temerà, temeremo, temerete, temeranno"},
        {nome:"Congiuntivo presente", formula:"tema, tema, tema, temiamo, temiate, temano"},
        {nome:"Congiuntivo imperfetto", formula:"temessi, temessi, temesse, temessimo, temeste, temessero"},
        {nome:"Condizionale presente", formula:"temerei, temeresti, temerebbe, temeremmo, temereste, temerebbero"},
        {nome:"Imperativo", formula:"—, temi, tema, temiamo, temete, temano"},
        {nome:"Infinito, participio, gerundio", formula:"temere; temuto; temendo"}
      ]},
      { argomento:"3ª coniugazione (dormire) — tutti i modi e i tempi", formule:[
        {nome:"Indicativo presente", formula:"dormo, dormi, dorme, dormiamo, dormite, dormono"},
        {nome:"Indicativo imperfetto", formula:"dormivo, dormivi, dormiva, dormivamo, dormivate, dormivano"},
        {nome:"Indicativo passato remoto", formula:"dormii, dormisti, dormì, dormimmo, dormiste, dormirono"},
        {nome:"Indicativo futuro semplice", formula:"dormirò, dormirai, dormirà, dormiremo, dormirete, dormiranno"},
        {nome:"Congiuntivo presente", formula:"dorma, dorma, dorma, dormiamo, dormiate, dormano"},
        {nome:"Congiuntivo imperfetto", formula:"dormissi, dormissi, dormisse, dormissimo, dormiste, dormissero"},
        {nome:"Condizionale presente", formula:"dormirei, dormiresti, dormirebbe, dormiremmo, dormireste, dormirebbero"},
        {nome:"Imperativo", formula:"—, dormi, dorma, dormiamo, dormite, dormano"},
        {nome:"Infinito, participio, gerundio", formula:"dormire; dormito; dormendo"}
      ]},
      { argomento:"I tempi composti — come si formano", formule:[
        {nome:"Passato prossimo", formula:"presente di essere/avere + participio passato (es. ho amato, sono stato)"},
        {nome:"Trapassato prossimo", formula:"imperfetto di essere/avere + participio passato (es. avevo amato, ero stato)"},
        {nome:"Futuro anteriore", formula:"futuro di essere/avere + participio passato (es. avrò amato, sarò stato)"}
      ]}
    ],
    "Scienze (primaria)": [
      { argomento:"Viventi e non viventi", formule:[
        {nome:"Esseri viventi", formula:"nascono, crescono, si nutrono, si riproducono, muoiono (es. piante, animali, funghi)"},
        {nome:"Esseri non viventi", formula:"non nascono né crescono da soli (es. sassi, acqua, aria)"},
        {nome:"I regni della natura", formula:"animale, vegetale, funghi, protisti, monere (batteri)"}
      ]},
      { argomento:"Le piante", formule:[
        {nome:"Le parti della pianta", formula:"radici (assorbono acqua e sali), fusto (sostiene e trasporta), foglie (fotosintesi), fiore (riproduzione), frutto (contiene i semi)"},
        {nome:"La fotosintesi (versione semplice)", formula:"la pianta usa luce del sole, acqua e aria per produrre il proprio nutrimento e liberare ossigeno"},
        {nome:"Ciclo vitale di una pianta", formula:"seme → germinazione → crescita → fiore → frutto e nuovi semi"}
      ]},
      { argomento:"Gli animali e i funghi", formule:[
        {nome:"Vertebrati", formula:"hanno lo scheletro interno — mammiferi, uccelli, pesci, rettili, anfibi"},
        {nome:"Invertebrati", formula:"non hanno lo scheletro interno — insetti, molluschi, vermi"},
        {nome:"Erbivori, carnivori, onnivori", formula:"in base a cosa si nutrono: solo piante, solo altri animali, o entrambi"},
        {nome:"Il regno dei funghi", formula:"non sono piante: non fanno la fotosintesi, si nutrono di materia organica in decomposizione"}
      ]},
      { argomento:"Catena alimentare ed ecosistema", formule:[
        {nome:"Ecosistema", formula:"l'insieme di esseri viventi e ambiente fisico (acqua, aria, suolo) che interagiscono in un territorio"},
        {nome:"Produttori", formula:"piante e alghe, che producono energia tramite la fotosintesi"},
        {nome:"Consumatori", formula:"animali che si nutrono di piante (erbivori) o di altri animali (carnivori, onnivori)"},
        {nome:"Decompositori", formula:"funghi e batteri, trasformano i resti di organismi morti in sostanze utili al terreno"},
        {nome:"La catena alimentare", formula:"il percorso dell'energia da un organismo all'altro: produttore → consumatore → decompositore"}
      ]},
      { argomento:"Il corpo umano e i cinque sensi", formule:[
        {nome:"I cinque sensi", formula:"vista (occhi), udito (orecchie), olfatto (naso), gusto (lingua), tatto (pelle)"},
        {nome:"Lo scheletro", formula:"sostiene il corpo e protegge gli organi interni"},
        {nome:"I muscoli", formula:"permettono il movimento del corpo"},
        {nome:"Apparato digerente (versione semplice)", formula:"bocca → esofago → stomaco → intestino: trasforma il cibo in nutrimento"},
        {nome:"Apparato respiratorio (versione semplice)", formula:"naso/bocca → polmoni: permette di respirare aria"},
        {nome:"I principi nutritivi", formula:"proteine, carboidrati, grassi, vitamine, sali minerali — presenti negli alimenti in proporzioni diverse"}
      ]},
      { argomento:"Gli stati della materia e l'acqua", formule:[
        {nome:"I tre stati", formula:"solido (es. ghiaccio), liquido (es. acqua), gassoso (es. vapore)"},
        {nome:"Il ciclo dell'acqua", formula:"evaporazione (dal mare/fiumi) → condensazione (nuvole) → precipitazione (pioggia/neve) → di nuovo nei fiumi e nel mare"}
      ]},
      { argomento:"L'aria, il suolo, i rifiuti", formule:[
        {nome:"L'atmosfera", formula:"lo strato d'aria che avvolge la Terra, composta soprattutto da azoto e ossigeno"},
        {nome:"Perché l'aria è importante", formula:"serve per respirare e protegge la Terra da raggi solari troppo forti"},
        {nome:"Il suolo — gli strati", formula:"dall'alto in basso: humus (materiale organico), terreno vero e proprio, roccia madre"},
        {nome:"La raccolta differenziata", formula:"separare i rifiuti per tipo (carta, vetro, plastica, organico) per poterli riciclare invece di gettarli via tutti insieme"}
      ]},
      { argomento:"I fenomeni atmosferici", formule:[
        {nome:"Le stagioni", formula:"primavera, estate, autunno, inverno — causate dall'inclinazione della Terra mentre gira attorno al Sole"},
        {nome:"Fenomeni comuni", formula:"pioggia, neve, vento, nebbia, temporale con fulmini e tuoni"}
      ]},
      { argomento:"L'energia", formule:[
        {nome:"Cos'è l'energia", formula:"la capacità di compiere un lavoro o produrre un cambiamento"},
        {nome:"Le fonti di energia", formula:"solare, eolica, idrica, chimica, elettrica, muscolare"},
        {nome:"La catena energetica", formula:"l'energia parte da una sorgente, viene trasmessa, e infine utilizzata, trasformandosi in altre forme"},
        {nome:"Energia rinnovabile", formula:"fonti che non si esauriscono (sole, vento, acqua)"},
        {nome:"Energia non rinnovabile", formula:"fonti che si esauriscono nel tempo (petrolio, carbone, gas)"}
      ]}
    ],
    "Inglese (primaria)": [
      { argomento:"Saluti e presentazioni", formule:[
        {nome:"Salutare", formula:"Hello / Hi (ciao), Goodbye / Bye (arrivederci)"},
        {nome:"Chiedere il nome", formula:"What's your name? — My name is... (mi chiamo...)"},
        {nome:"Chiedere l'età", formula:"How old are you? — I'm ... years old (ho ... anni)"},
        {nome:"Cortesia", formula:"Please (per favore), Thank you (grazie), You're welcome (prego)"}
      ]},
      { argomento:"I numeri da 1 a 20", formule:[
        {nome:"1-10", formula:"one, two, three, four, five, six, seven, eight, nine, ten"},
        {nome:"11-20", formula:"eleven, twelve, thirteen, fourteen, fifteen, sixteen, seventeen, eighteen, nineteen, twenty"}
      ]},
      { argomento:"I colori", formule:[
        {nome:"Colori primari", formula:"red (rosso), blue (blu), yellow (giallo)"},
        {nome:"Altri colori comuni", formula:"green (verde), black (nero), white (bianco), orange (arancione), purple (viola), pink (rosa), brown (marrone)"}
      ]},
      { argomento:"I giorni, i mesi, le stagioni", formule:[
        {nome:"I giorni della settimana", formula:"Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday"},
        {nome:"I mesi dell'anno", formula:"January, February, March, April, May, June, July, August, September, October, November, December"},
        {nome:"Le stagioni", formula:"spring (primavera), summer (estate), autumn/fall (autunno), winter (inverno)"}
      ]},
      { argomento:"La famiglia e il corpo", formule:[
        {nome:"I membri della famiglia", formula:"mother/mum (mamma), father/dad (papà), sister (sorella), brother (fratello), grandmother (nonna), grandfather (nonno)"},
        {nome:"Le parti del corpo", formula:"head (testa), arm (braccio), hand (mano), leg (gamba), foot (piede), eye (occhio), ear (orecchio), nose (naso), mouth (bocca)"}
      ]},
      { argomento:"Il verbo essere (to be) — presente", formule:[
        {nome:"Forma affermativa", formula:"I am (io sono), you are (tu sei), he/she/it is (lui/lei/esso è), we are (noi siamo), you are (voi siete), they are (loro sono)"},
        {nome:"Forme contratte", formula:"I'm, you're, he's/she's/it's, we're, you're, they're"}
      ]},
      { argomento:"Have got — per dire cosa si possiede", formule:[
        {nome:"Forma affermativa", formula:"I have got (I've got), you have got, he/she/it has got (he's got), we have got, you have got, they have got"},
        {nome:"Forma negativa", formula:"I haven't got, he/she/it hasn't got"},
        {nome:"Forma interrogativa", formula:"Have you got...? Has he/she got...?"}
      ]},
      { argomento:"Gli articoli — a, an, the", formule:[
        {nome:"A", formula:"davanti a una parola che inizia con suono di consonante (a book, a dog)"},
        {nome:"An", formula:"davanti a una parola che inizia con suono di vocale (an apple, an hour)"},
        {nome:"The", formula:"l'articolo determinativo, usato per qualcosa di già noto o specifico"}
      ]},
      { argomento:"Il plurale dei nomi", formule:[
        {nome:"Regola generale", formula:"si aggiunge -s (cat → cats, book → books)"},
        {nome:"Nomi che finiscono in -s, -x, -ch, -sh", formula:"si aggiunge -es (box → boxes, watch → watches)"},
        {nome:"Nomi che finiscono in consonante + y", formula:"y diventa -ies (baby → babies)"},
        {nome:"Alcuni plurali irregolari", formula:"man → men, woman → women, child → children, foot → feet, mouse → mice"}
      ]},
      { argomento:"There is / There are", formule:[
        {nome:"There is", formula:"per il singolare (There is a cat = C'è un gatto)"},
        {nome:"There are", formula:"per il plurale (There are two cats = Ci sono due gatti)"},
        {nome:"Forma negativa", formula:"There isn't / There aren't"},
        {nome:"Forma interrogativa", formula:"Is there...? / Are there...?"}
      ]},
      { argomento:"Aggettivi possessivi e dimostrativi", formule:[
        {nome:"Aggettivi possessivi", formula:"my (mio), your (tuo), his (suo, di lui), her (suo, di lei), its (suo, di esso), our (nostro), your (vostro), their (loro)"},
        {nome:"This / These", formula:"questo/questi — per cose vicine (this book, these books)"},
        {nome:"That / Those", formula:"quello/quelli — per cose lontane (that book, those books)"}
      ]},
      { argomento:"Il verbo can", formule:[
        {nome:"Cosa esprime", formula:"la capacità di fare qualcosa (potere, saper fare)"},
        {nome:"Forma affermativa", formula:"I can swim (So nuotare) — uguale per tutte le persone"},
        {nome:"Forma negativa", formula:"I can't swim (Non so nuotare)"},
        {nome:"Forma interrogativa", formula:"Can you swim? (Sai nuotare?)"}
      ]},
      { argomento:"Preposizioni di luogo", formule:[
        {nome:"In", formula:"dentro (in the box = nella scatola)"},
        {nome:"On", formula:"sopra, a contatto (on the table = sul tavolo)"},
        {nome:"Under", formula:"sotto (under the bed = sotto il letto)"},
        {nome:"Next to", formula:"accanto a (next to the door = accanto alla porta)"},
        {nome:"Between", formula:"tra, in mezzo a due cose (between the books)"}
      ]},
      { argomento:"Il tempo atmosferico", formule:[
        {nome:"Espressioni comuni", formula:"It's sunny (c'è il sole), It's raining (piove), It's cold (fa freddo), It's hot (fa caldo), It's windy (tira vento)"}
      ]}
    ],
    "Musica (primaria)": [
      { argomento:"Le qualità del suono", formule:[
        {nome:"Altezza", formula:"quanto un suono è acuto (alto) o grave (basso)"},
        {nome:"Intensità", formula:"quanto un suono è forte (piano/forte, dal pianissimo al fortissimo)"},
        {nome:"Timbro", formula:"il 'colore' del suono, ciò che permette di distinguere uno strumento (o una voce) da un altro anche sulla stessa nota"},
        {nome:"Durata", formula:"quanto tempo dura un suono, da brevissimo a molto lungo"}
      ]},
      { argomento:"Ritmo e pulsazione", formule:[
        {nome:"La pulsazione", formula:"il battito regolare che scandisce il tempo di un brano, come i battiti del cuore"},
        {nome:"Il ritmo", formula:"il modo in cui suoni di diversa durata si combinano sopra la pulsazione"},
        {nome:"Body percussion", formula:"creare ritmi usando il corpo (battere le mani, i piedi, schioccare le dita), senza strumenti"}
      ]},
      { argomento:"Il pentagramma e le note", formule:[
        {nome:"Il pentagramma", formula:"cinque linee e quattro spazi su cui si scrivono le note musicali"},
        {nome:"Le sette note", formula:"Do, Re, Mi, Fa, Sol, La, Si"},
        {nome:"La chiave di violino (o di Sol)", formula:"il simbolo all'inizio del pentagramma che indica dove si trova la nota Sol"}
      ]},
      { argomento:"La durata delle note (figure musicali)", formule:[
        {nome:"Semibreve", formula:"la nota più lunga tra quelle di base — dura 4 tempi"},
        {nome:"Minima", formula:"dura 2 tempi (metà della semibreve)"},
        {nome:"Semiminima", formula:"dura 1 tempo (un quarto della semibreve)"},
        {nome:"Croma", formula:"dura mezzo tempo (un ottavo della semibreve)"}
      ]},
      { argomento:"Le famiglie degli strumenti musicali", formule:[
        {nome:"Strumenti a fiato", formula:"il suono nasce soffiando aria (es. flauto, tromba, clarinetto)"},
        {nome:"Strumenti a corda", formula:"il suono nasce facendo vibrare delle corde (es. chitarra, violino, arpa)"},
        {nome:"Strumenti a percussione", formula:"il suono nasce colpendo lo strumento (es. tamburo, batteria, xilofono)"},
        {nome:"Lo strumentario Orff", formula:"strumenti didattici usati spesso nella scuola primaria: legnetti, metallofoni, xilofoni, maracas — pensati per essere facili da suonare fin da piccoli"},
        {nome:"La progressione tipica nella scuola primaria", formula:"metallofono nelle classi prima-terza (più semplice, non richiede il respiro), flauto dolce dalla classe quarta (richiede più coordinazione)"}
      ]},
      { argomento:"Canto corale e musica d'insieme", formule:[
        {nome:"Canto corale", formula:"cantare insieme ad altri, spesso a una sola voce (all'unisono)"},
        {nome:"Il canone", formula:"più gruppi cantano la stessa melodia, ma partendo in momenti diversi, creando un intreccio di voci"},
        {nome:"Polifonia", formula:"più voci o strumenti che suonano parti diverse ma armoniche insieme, non tutte la stessa cosa"},
        {nome:"Le danze popolari", formula:"balli tradizionali legati a una cultura o un territorio, spesso praticati in gruppo (es. tarantella, saltarello)"}
      ]}
    ],
    "Arte e immagine (primaria)": [
      { argomento:"I colori", formule:[
        {nome:"Colori primari", formula:"rosso, blu, giallo — non si ottengono mescolando altri colori"},
        {nome:"Colori secondari", formula:"si ottengono mescolando due colori primari: rosso+giallo=arancione, giallo+blu=verde, rosso+blu=viola"},
        {nome:"Colori caldi", formula:"rosso, arancione, giallo — danno sensazione di calore"},
        {nome:"Colori freddi", formula:"blu, verde, viola — danno sensazione di freschezza"}
      ]},
      { argomento:"Le linee e le forme", formule:[
        {nome:"Tipi di linea", formula:"retta, curva, spezzata, orizzontale, verticale, obliqua"},
        {nome:"Forme geometriche di base", formula:"cerchio, quadrato, triangolo, rettangolo"}
      ]},
      { argomento:"Gli strumenti e le tecniche pittoriche", formule:[
        {nome:"Matite colorate e pastelli", formula:"tecnica a secco, tratto preciso, colori sovrapponibili"},
        {nome:"Pennarelli", formula:"colore pieno e uniforme, tratto netto"},
        {nome:"Tempere", formula:"colore denso e coprente, steso con il pennello, si diluisce con l'acqua"},
        {nome:"Acquerelli", formula:"colore trasparente e delicato, diluito con molta acqua, gli strati si vedono in trasparenza"},
        {nome:"Tecnica mista", formula:"usare più tecniche insieme nella stessa opera (es. pastelli e collage)"}
      ]},
      { argomento:"Il linguaggio delle immagini", formule:[
        {nome:"Il campo", formula:"quanto è ampia l'inquadratura: campo lungo (molto spazio), campo medio, primo piano (da vicino)"},
        {nome:"I piani di profondità", formula:"primo piano (vicino), secondo piano, sfondo (lontano) — danno l'idea di profondità in un disegno"},
        {nome:"La figura umana", formula:"rappresentare proporzioni, movimento ed espressioni del viso"},
        {nome:"Il ritratto", formula:"rappresentazione del volto o della figura di una persona"}
      ]},
      { argomento:"La prospettiva (classe quinta)", formule:[
        {nome:"Cos'è la prospettiva", formula:"la tecnica per rappresentare la profondità e la distanza su una superficie piatta"},
        {nome:"Regola pratica", formula:"gli oggetti più lontani si disegnano più piccoli e più in alto nel foglio"}
      ]},
      { argomento:"Leggere e apprezzare un'opera d'arte", formule:[
        {nome:"Osservare un'opera", formula:"descrivere cosa si vede (soggetto, colori, forme) prima di interpretarne il significato"},
        {nome:"Bene artistico-culturale", formula:"un'opera o un monumento che appartiene al patrimonio storico e artistico di un territorio, da conoscere e rispettare"}
      ]}
    ],
    "Educazione civica (primaria)": [
      { argomento:"I simboli dello Stato italiano", formule:[
        {nome:"La bandiera", formula:"tricolore: verde, bianco, rosso, a bande verticali"},
        {nome:"L'inno nazionale", formula:"'Il Canto degli Italiani' (Fratelli d'Italia), musica di Michele Novaro, testo di Goffredo Mameli"},
        {nome:"Il Presidente della Repubblica", formula:"rappresenta l'unità nazionale, non fa parte del governo"},
        {nome:"La Costituzione", formula:"la legge fondamentale dello Stato italiano, in vigore dal 1° gennaio 1948"}
      ]},
      { argomento:"I diritti dei bambini", formule:[
        {nome:"Convenzione ONU sui diritti dell'infanzia", formula:"1989 — il documento internazionale che elenca i diritti di ogni bambino nel mondo"},
        {nome:"Alcuni diritti fondamentali", formula:"diritto all'istruzione, alla salute, al gioco, a essere protetti da ogni forma di violenza, a esprimere la propria opinione"}
      ]},
      { argomento:"Regole di convivenza", formule:[
        {nome:"Perché servono le regole", formula:"permettono a tutti di vivere insieme rispettando i diritti di ciascuno"},
        {nome:"L'Agenda 2030", formula:"17 obiettivi globali dell'ONU per uno sviluppo sostenibile (es. sconfiggere la povertà, istruzione di qualità, parità di genere)"}
      ]},
      { argomento:"Educazione stradale", formule:[
        {nome:"Il pedone", formula:"attraversa sulle strisce pedonali, guarda prima a sinistra poi a destra"},
        {nome:"I principali segnali stradali", formula:"di pericolo (triangolari), di divieto (rotondi, bordo rosso), di obbligo (rotondi, blu)"},
        {nome:"Il semaforo", formula:"rosso = stop, giallo = attenzione, verde = via libera"}
      ]},
      { argomento:"Educazione ambientale e digitale", formule:[
        {nome:"Smaltimento dei rifiuti", formula:"differenziare correttamente carta, vetro, plastica, organico e indifferenziato"},
        {nome:"Uso corretto di internet", formula:"non condividere dati personali, verificare le fonti, chiedere aiuto a un adulto se qualcosa mette a disagio"},
        {nome:"Il diritto d'autore", formula:"un'immagine, un testo o una musica trovati online spesso appartengono a chi li ha creati e non si possono usare liberamente senza permesso"}
      ]}
    ],
    "Matematica (medie)": [
      { argomento:"Numeri relativi", formule:[
        {nome:"Somma di numeri concordi", formula:"si sommano i valori assoluti, si mantiene il segno"},
        {nome:"Somma di numeri discordi", formula:"si sottrae il valore assoluto minore dal maggiore, si mantiene il segno del maggiore"},
        {nome:"Prodotto: segni uguali", formula:"(+)×(+) = +   e   (−)×(−) = +"},
        {nome:"Prodotto: segni diversi", formula:"(+)×(−) = −   e   (−)×(+) = −"}
      ]},
      { argomento:"Potenze — le basi", formule:[
        {nome:"Definizione", formula:"aⁿ = a × a × ... × a (n volte)"},
        {nome:"Prodotto di potenze, stessa base", formula:"aᵐ × aⁿ = aᵐ⁺ⁿ"},
        {nome:"Quoziente di potenze, stessa base", formula:"aᵐ ÷ aⁿ = aᵐ⁻ⁿ"},
        {nome:"Potenza di potenza", formula:"(aᵐ)ⁿ = aᵐˣⁿ"},
        {nome:"Esponente zero", formula:"a⁰ = 1 (con a≠0)"}
      ]},
      { argomento:"Frazioni", formule:[
        {nome:"Somma tra frazioni (stesso denominatore)", formula:"a/c + b/c = (a+b)/c"},
        {nome:"Prodotto tra frazioni", formula:"a/b × c/d = (a×c)/(b×d)"},
        {nome:"Divisione tra frazioni", formula:"a/b ÷ c/d = a/b × d/c"},
        {nome:"Frazione di un numero", formula:"a/b di N = (N ÷ b) × a"}
      ]},
      { argomento:"Proporzioni e percentuali", formule:[
        {nome:"Proprietà fondamentale", formula:"a:b = c:d  →  a×d = b×c"},
        {nome:"Termine incognito (estremo)", formula:"a:b = c:x  →  x = (b×c) ÷ a"},
        {nome:"Percentuale di un numero", formula:"P% di N = (N × P) ÷ 100"}
      ]},
      { argomento:"Equivalenze e aree", formule:[
        {nome:"Area del rettangolo", formula:"A = base × altezza"},
        {nome:"Area del quadrato", formula:"A = lato²"},
        {nome:"Area del triangolo", formula:"A = (base × altezza) ÷ 2"},
        {nome:"Area del parallelogramma", formula:"A = base × altezza"},
        {nome:"Area del rombo", formula:"A = (diagonale1 × diagonale2) ÷ 2"},
        {nome:"Area del trapezio", formula:"A = ((B+b) × altezza) ÷ 2"},
        {nome:"Circonferenza", formula:"C = 2 × π × raggio"},
        {nome:"Area del cerchio", formula:"A = π × raggio²"}
      ]},
      { argomento:"Teorema di Pitagora", formule:[
        {nome:"Ipotenusa nota i due cateti", formula:"ipotenusa = √(cateto1² + cateto2²)"},
        {nome:"Cateto noto l'altro cateto e l'ipotenusa", formula:"cateto = √(ipotenusa² − cateto²)"}
      ]}
    ],
    "Matematica (superiori)": [
      { argomento:"Potenze", formule:[
        {nome:"Prodotto di potenze, stessa base", formula:"aᵐ × aⁿ = aᵐ⁺ⁿ"},
        {nome:"Quoziente di potenze, stessa base", formula:"aᵐ ÷ aⁿ = aᵐ⁻ⁿ"},
        {nome:"Potenza di potenza", formula:"(aᵐ)ⁿ = aᵐˣⁿ"},
        {nome:"Esponente negativo", formula:"a⁻ⁿ = 1 ÷ aⁿ"},
        {nome:"Esponente zero", formula:"a⁰ = 1 (con a≠0)"},
        {nome:"Esponente frazionario (radice)", formula:"aᵐ/ⁿ = ⁿ√(aᵐ)"}
      ]},
      { argomento:"Proporzioni", formule:[
        {nome:"Proprietà fondamentale", formula:"a:b = c:d  →  a×d = b×c"}
      ]},
      { argomento:"Prodotti notevoli", formule:[
        {nome:"Quadrato di binomio (somma)", formula:"(a+b)² = a² + 2ab + b²"},
        {nome:"Quadrato di binomio (differenza)", formula:"(a−b)² = a² − 2ab + b²"},
        {nome:"Somma per differenza", formula:"(a+b)(a−b) = a² − b²"},
        {nome:"Cubo di binomio", formula:"(a+b)³ = a³ + 3a²b + 3ab² + b³"},
        {nome:"Quadrato di trinomio", formula:"(a+b+c)² = a²+b²+c²+2ab+2ac+2bc"}
      ]},
      { argomento:"Equazioni e disequazioni di secondo grado", formule:[
        {nome:"Forma generale", formula:"ax² + bx + c = 0"},
        {nome:"Formula risolutiva", formula:"x = (−b ± √(b²−4ac)) ÷ 2a"},
        {nome:"Formula ridotta (b pari)", formula:"x = (−b/2 ± √((b/2)²−ac)) ÷ a"},
        {nome:"Discriminante", formula:"Δ = b² − 4ac"},
        {nome:"Somma e prodotto delle radici", formula:"x₁+x₂ = −b/a   e   x₁×x₂ = c/a"},
        {nome:"Disequazione ax²+bx+c>0", formula:"se Δ>0: esterno alle radici (a>0) o interno (a<0)"}
      ]},
      { argomento:"Logaritmi ed esponenziali", formule:[
        {nome:"Definizione", formula:"logₐ(b) = c  ⟺  aᶜ = b"},
        {nome:"Prodotto", formula:"log(a×b) = log(a) + log(b)"},
        {nome:"Quoziente", formula:"log(a÷b) = log(a) − log(b)"},
        {nome:"Potenza", formula:"log(aⁿ) = n × log(a)"},
        {nome:"Cambio di base", formula:"log_b(a) = log(a) ÷ log(b)"},
        {nome:"Logaritmo di 1", formula:"logₐ(1) = 0"},
        {nome:"Logaritmo della base", formula:"logₐ(a) = 1"}
      ]},
      { argomento:"Geometria piana — perimetri e aree", formule:[
        {nome:"Area del rettangolo", formula:"A = base × altezza"},
        {nome:"Area del triangolo", formula:"A = (base × altezza) ÷ 2"},
        {nome:"Area del quadrato", formula:"A = lato²"},
        {nome:"Circonferenza", formula:"C = 2 × π × raggio"},
        {nome:"Area del cerchio", formula:"A = π × raggio²"},
        {nome:"Area del settore circolare", formula:"A = (angolo÷360°) × π × raggio²"},
        {nome:"Area del trapezio", formula:"A = ((B+b) × altezza) ÷ 2"}
      ]},
      { argomento:"Geometria — teoremi", formule:[
        {nome:"Teorema di Pitagora", formula:"ipotenusa² = cateto1² + cateto2²"},
        {nome:"Diagonale del quadrato", formula:"d = lato × √2"},
        {nome:"Altezza del triangolo equilatero", formula:"h = lato × (√3÷2)"},
        {nome:"Somma angoli interni di un triangolo", formula:"180°"},
        {nome:"Somma angoli interni di un poligono", formula:"(n−2) × 180°"}
      ]},
      { argomento:"Geometria solida — volumi", formule:[
        {nome:"Volume del cubo", formula:"V = lato³"},
        {nome:"Volume del parallelepipedo", formula:"V = base × altezza × profondità"},
        {nome:"Volume del cilindro", formula:"V = π × raggio² × altezza"},
        {nome:"Volume della sfera", formula:"V = (4÷3) × π × raggio³"},
        {nome:"Volume del cono", formula:"V = (π × raggio² × altezza) ÷ 3"},
        {nome:"Volume della piramide", formula:"V = (Area base × altezza) ÷ 3"}
      ]},
      { argomento:"Geometria analitica — la retta", formule:[
        {nome:"Equazione della retta (forma esplicita)", formula:"y = mx + q"},
        {nome:"Coefficiente angolare tra due punti", formula:"m = (y₂−y₁) ÷ (x₂−x₁)"},
        {nome:"Distanza tra due punti", formula:"d = √((x₂−x₁)² + (y₂−y₁)²)"},
        {nome:"Punto medio di un segmento", formula:"M = ((x₁+x₂)÷2 , (y₁+y₂)÷2)"},
        {nome:"Rette parallele", formula:"m₁ = m₂"},
        {nome:"Rette perpendicolari", formula:"m₁ × m₂ = −1"}
      ]},
      { argomento:"Geometria analitica — coniche", formule:[
        {nome:"Circonferenza (forma generale)", formula:"x² + y² + ax + by + c = 0"},
        {nome:"Centro della circonferenza", formula:"C = (−a/2 , −b/2)"},
        {nome:"Parabola con asse verticale", formula:"y = ax² + bx + c"},
        {nome:"Vertice della parabola", formula:"V = (−b/2a , −Δ/4a)"},
        {nome:"Ellisse (forma canonica)", formula:"x²/a² + y²/b² = 1"},
        {nome:"Iperbole (forma canonica)", formula:"x²/a² − y²/b² = 1"}
      ]},
      { argomento:"Trigonometria — relazioni fondamentali", formule:[
        {nome:"Relazione fondamentale", formula:"sin²(α) + cos²(α) = 1"},
        {nome:"Tangente", formula:"tan(α) = sin(α) ÷ cos(α)"},
        {nome:"Seno di 30°, 45°, 60°", formula:"1/2, √2/2, √3/2"},
        {nome:"Coseno di 30°, 45°, 60°", formula:"√3/2, √2/2, 1/2"},
        {nome:"Formula di addizione (seno)", formula:"sin(α±β) = sin(α)cos(β) ± cos(α)sin(β)"},
        {nome:"Formula di addizione (coseno)", formula:"cos(α±β) = cos(α)cos(β) ∓ sin(α)sin(β)"},
        {nome:"Formula di duplicazione (seno)", formula:"sin(2α) = 2sin(α)cos(α)"},
        {nome:"Formula di duplicazione (coseno)", formula:"cos(2α) = cos²(α) − sin²(α)"}
      ]},
      { argomento:"Trigonometria — triangoli", formule:[
        {nome:"Teorema dei seni", formula:"a/sin(A) = b/sin(B) = c/sin(C)"},
        {nome:"Teorema del coseno (Carnot)", formula:"a² = b² + c² − 2bc×cos(A)"},
        {nome:"Area di un triangolo (due lati e l'angolo)", formula:"A = (lato1 × lato2 × sin(angolo)) ÷ 2"}
      ]},
      { argomento:"Limiti notevoli", formule:[
        {nome:"Limite fondamentale del seno", formula:"lim (x→0) sin(x)/x = 1"},
        {nome:"Limite del numero di Nepero", formula:"lim (x→∞) (1+1/x)ˣ = e"},
        {nome:"Limite notevole con logaritmo", formula:"lim (x→0) ln(1+x)/x = 1"}
      ]},
      { argomento:"Derivate fondamentali", formule:[
        {nome:"Derivata di una costante", formula:"D(k) = 0"},
        {nome:"Derivata di xⁿ", formula:"D(xⁿ) = n × xⁿ⁻¹"},
        {nome:"Derivata di sin(x)", formula:"D(sin x) = cos(x)"},
        {nome:"Derivata di cos(x)", formula:"D(cos x) = −sin(x)"},
        {nome:"Derivata di eˣ", formula:"D(eˣ) = eˣ"},
        {nome:"Derivata di ln(x)", formula:"D(ln x) = 1/x"},
        {nome:"Derivata di un prodotto", formula:"D(f×g) = f'×g + f×g'"},
        {nome:"Derivata di un quoziente", formula:"D(f/g) = (f'×g − f×g') ÷ g²"},
        {nome:"Derivata di una funzione composta", formula:"D(f(g(x))) = f'(g(x)) × g'(x)"}
      ]},
      { argomento:"Integrali fondamentali", formule:[
        {nome:"Integrale di xⁿ", formula:"∫xⁿdx = xⁿ⁺¹/(n+1) + c"},
        {nome:"Integrale di 1/x", formula:"∫(1/x)dx = ln|x| + c"},
        {nome:"Integrale di eˣ", formula:"∫eˣdx = eˣ + c"},
        {nome:"Integrale di sin(x)", formula:"∫sin(x)dx = −cos(x) + c"},
        {nome:"Integrale di cos(x)", formula:"∫cos(x)dx = sin(x) + c"},
        {nome:"Integrazione per parti", formula:"∫f×g'dx = f×g − ∫f'×g dx"}
      ]},
      { argomento:"Statistica e probabilità", formule:[
        {nome:"Media aritmetica", formula:"x̄ = (somma dei valori) ÷ (numero dei valori)"},
        {nome:"Varianza", formula:"σ² = (somma degli scarti al quadrato) ÷ n"},
        {nome:"Deviazione standard", formula:"σ = √(varianza)"},
        {nome:"Probabilità di un evento", formula:"P = (casi favorevoli) ÷ (casi possibili)"},
        {nome:"Probabilità dell'unione (eventi incompatibili)", formula:"P(A∪B) = P(A) + P(B)"},
        {nome:"Probabilità dell'intersezione (eventi indipendenti)", formula:"P(A∩B) = P(A) × P(B)"}
      ]}
    ],
    "Fisica (superiori)": [
      { argomento:"Cinematica", formule:[
        {nome:"Velocità media", formula:"v = Δs ÷ Δt"},
        {nome:"Accelerazione", formula:"a = Δv ÷ Δt"},
        {nome:"Moto rettilineo uniforme", formula:"s = s₀ + v×t"},
        {nome:"Moto uniformemente accelerato (spazio)", formula:"s = s₀ + v₀t + ½at²"},
        {nome:"Moto uniformemente accelerato (velocità)", formula:"v = v₀ + a×t"},
        {nome:"Equazione di Torricelli", formula:"v² = v₀² + 2aΔs"}
      ]},
      { argomento:"Dinamica — le leggi di Newton", formule:[
        {nome:"Primo principio (inerzia)", formula:"se F=0, un corpo mantiene il suo stato di moto"},
        {nome:"Secondo principio", formula:"F = m × a"},
        {nome:"Terzo principio (azione e reazione)", formula:"F(A su B) = −F(B su A)"},
        {nome:"Forza peso", formula:"P = m × g"},
        {nome:"Legge di Hooke", formula:"F = k × x"},
        {nome:"Attrito radente", formula:"F = μ × N"},
        {nome:"Densità", formula:"d = m ÷ V"}
      ]},
      { argomento:"Lavoro, energia, potenza", formule:[
        {nome:"Lavoro di una forza", formula:"L = F × s × cos(θ)"},
        {nome:"Energia cinetica", formula:"Ec = ½ × m × v²"},
        {nome:"Energia potenziale gravitazionale", formula:"Ep = m × g × h"},
        {nome:"Energia potenziale elastica", formula:"Ep = ½ × k × x²"},
        {nome:"Conservazione dell'energia meccanica", formula:"Ec₁ + Ep₁ = Ec₂ + Ep₂"},
        {nome:"Potenza", formula:"P = L ÷ t"}
      ]},
      { argomento:"Termodinamica", formule:[
        {nome:"Calore scambiato", formula:"Q = m × c × ΔT"},
        {nome:"Dilatazione termica lineare", formula:"ΔL = L₀ × λ × ΔT"},
        {nome:"Primo principio della termodinamica", formula:"ΔU = Q − L"},
        {nome:"Equazione di stato dei gas perfetti", formula:"p × V = n × R × T"},
        {nome:"Legge di Boyle (T costante)", formula:"p₁V₁ = p₂V₂"},
        {nome:"Legge di Gay-Lussac (V costante)", formula:"p₁/T₁ = p₂/T₂"}
      ]},
      { argomento:"Onde e suono", formule:[
        {nome:"Relazione tra periodo e frequenza", formula:"T = 1 ÷ f"},
        {nome:"Velocità di un'onda", formula:"v = λ × f"},
        {nome:"Velocità del suono in aria (20°C)", formula:"≈ 343 m/s"}
      ]},
      { argomento:"Ottica", formule:[
        {nome:"Legge della riflessione", formula:"angolo di incidenza = angolo di riflessione"},
        {nome:"Legge di Snell (rifrazione)", formula:"n₁ × sin(θ₁) = n₂ × sin(θ₂)"},
        {nome:"Equazione dei punti coniugati (lenti)", formula:"1/p + 1/q = 1/f"}
      ]},
      { argomento:"Elettricità", formule:[
        {nome:"Legge di Coulomb", formula:"F = k × (q₁×q₂) ÷ r²"},
        {nome:"Legge di Ohm", formula:"V = R × I"},
        {nome:"Resistenze in serie", formula:"Rtot = R₁ + R₂ + ..."},
        {nome:"Resistenze in parallelo", formula:"1/Rtot = 1/R₁ + 1/R₂ + ..."},
        {nome:"Potenza elettrica", formula:"P = V × I"},
        {nome:"Capacità di un condensatore", formula:"C = Q ÷ V"}
      ]},
      { argomento:"Magnetismo", formule:[
        {nome:"Forza di Lorentz", formula:"F = q × v × B × sin(θ)"},
        {nome:"Campo magnetico di un filo rettilineo", formula:"B = (μ₀ × I) ÷ (2π × r)"}
      ]},
      { argomento:"Gravitazione", formule:[
        {nome:"Legge di gravitazione universale", formula:"F = G × (m₁×m₂) ÷ r²"},
        {nome:"Velocità orbitale (orbita circolare)", formula:"v = √(G×M ÷ r)"}
      ]}
    ],
    "Chimica (superiori)": [
      { argomento:"Struttura della materia", formule:[
        {nome:"Numero di massa", formula:"A = numero di protoni + numero di neutroni"},
        {nome:"Numero atomico", formula:"Z = numero di protoni"},
        {nome:"Numero di Avogadro", formula:"Nₐ = 6,022 × 10²³"}
      ]},
      { argomento:"Mole e stechiometria", formule:[
        {nome:"Numero di moli", formula:"n = massa ÷ massa molare"},
        {nome:"Numero di particelle", formula:"N = n × Nₐ"},
        {nome:"Massa molare (unità)", formula:"g/mol"}
      ]},
      { argomento:"Concentrazione delle soluzioni", formule:[
        {nome:"Molarità", formula:"M = moli di soluto ÷ litri di soluzione"},
        {nome:"Percentuale in massa", formula:"%m/m = (massa soluto ÷ massa soluzione) × 100"},
        {nome:"Diluizione", formula:"M₁ × V₁ = M₂ × V₂"}
      ]},
      { argomento:"Gas", formule:[
        {nome:"Equazione di stato dei gas perfetti", formula:"p × V = n × R × T"},
        {nome:"Volume molare a condizioni standard (STP)", formula:"22,4 litri/mol"}
      ]},
      { argomento:"Equilibrio acido-base", formule:[
        {nome:"pH", formula:"pH = −log[H⁺]"},
        {nome:"pOH", formula:"pOH = −log[OH⁻]"},
        {nome:"Relazione tra pH e pOH", formula:"pH + pOH = 14 (a 25°C)"},
        {nome:"Prodotto ionico dell'acqua", formula:"Kw = [H⁺][OH⁻] = 10⁻¹⁴"}
      ]}
    ],
    "Scienze naturali / Biologia (superiori)": [
      { argomento:"La cellula — struttura essenziale", formule:[
        {nome:"Membrana cellulare", formula:"delimita la cellula, regola gli scambi con l'esterno"},
        {nome:"Nucleo", formula:"contiene il DNA, controlla le attività cellulari"},
        {nome:"Mitocondri", formula:"producono energia (ATP) tramite respirazione cellulare"},
        {nome:"Ribosomi", formula:"sintetizzano le proteine"},
        {nome:"Differenza cellula animale/vegetale", formula:"la vegetale ha anche parete cellulare, cloroplasti, grande vacuolo"}
      ]},
      { argomento:"Divisione cellulare — mitosi", formule:[
        {nome:"Fasi, in ordine", formula:"profase → metafase → anafase → telofase"},
        {nome:"Risultato", formula:"2 cellule figlie identiche alla cellula madre (stesso numero di cromosomi)"}
      ]},
      { argomento:"Divisione cellulare — meiosi", formule:[
        {nome:"Numero di divisioni", formula:"2 divisioni successive (meiosi I e meiosi II)"},
        {nome:"Risultato", formula:"4 cellule figlie con metà dei cromosomi della cellula madre (aploidi)"},
        {nome:"Dove avviene", formula:"nella formazione dei gameti (cellule sessuali)"}
      ]},
      { argomento:"Fotosintesi e respirazione cellulare", formule:[
        {nome:"Fotosintesi clorofilliana", formula:"6CO₂ + 6H₂O + luce → C₆H₁₂O₆ + 6O₂"},
        {nome:"Respirazione cellulare", formula:"C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + energia (ATP)"}
      ]},
      { argomento:"Le tre leggi di Mendel", formule:[
        {nome:"I legge — della dominanza", formula:"incrociando due linee pure con caratteri diversi, la F1 mostra solo il carattere dominante"},
        {nome:"II legge — della segregazione", formula:"gli alleli si separano nella formazione dei gameti; ogni gamete riceve un solo allele per carattere"},
        {nome:"III legge — dell'assortimento indipendente", formula:"alleli di geni su cromosomi diversi si distribuiscono nei gameti in modo indipendente l'uno dall'altro"},
        {nome:"Proporzione fenotipica F2 (incrocio Aa×Aa, un carattere)", formula:"3 dominante : 1 recessivo"},
        {nome:"Proporzione fenotipica F2 (incrocio AaBb×AaBb, due caratteri)", formula:"9 : 3 : 3 : 1"}
      ]},
      { argomento:"Codice genetico", formule:[
        {nome:"Codone di inizio", formula:"AUG (codifica per la metionina)"},
        {nome:"Codoni di stop", formula:"UAA, UAG, UGA"},
        {nome:"Complementarità delle basi (DNA)", formula:"A−T   e   C−G"},
        {nome:"Complementarità delle basi (RNA)", formula:"A−U   e   C−G"}
      ]},
      { argomento:"Ecologia", formule:[
        {nome:"Piramide energetica — efficienza di trasferimento", formula:"circa il 10% tra un livello trofico e il successivo"}
      ]}
    ],
    "Scienze della Terra (superiori)": [
      { argomento:"Minerali e rocce", formule:[
        {nome:"Scala di Mohs (durezza, da 1 a 10)", formula:"talco, gesso, calcite, fluorite, apatite, ortoclasio, quarzo, topazio, corindone, diamante"},
        {nome:"Le tre famiglie di rocce", formula:"magmatiche (o ignee), sedimentarie, metamorfiche"},
        {nome:"Ciclo litogenetico (schema)", formula:"magma → roccia magmatica → sedimenti → roccia sedimentaria → (calore/pressione) → roccia metamorfica → (fusione) → magma"}
      ]},
      { argomento:"Sismologia", formule:[
        {nome:"Scala Richter (magnitudo)", formula:"scala logaritmica: ogni grado in più = scossa circa 32 volte più energetica"},
        {nome:"Scala Mercalli", formula:"misura gli effetti/danni del terremoto, non l'energia (a differenza della Richter)"},
        {nome:"Onde sismiche P (primarie)", formula:"le più veloci, longitudinali, attraversano anche i liquidi"},
        {nome:"Onde sismiche S (secondarie)", formula:"più lente delle P, trasversali, non attraversano i liquidi"}
      ]},
      { argomento:"Tettonica delle placche", formule:[
        {nome:"Margine divergente", formula:"le placche si allontanano — es. dorsali oceaniche"},
        {nome:"Margine convergente", formula:"le placche si scontrano — es. catene montuose, subduzione"},
        {nome:"Margine trasforme", formula:"le placche scorrono lateralmente l'una rispetto all'altra"}
      ]},
      { argomento:"Astronomia — le leggi di Keplero", formule:[
        {nome:"I legge — delle orbite ellittiche", formula:"i pianeti percorrono orbite ellittiche, con il Sole in uno dei due fuochi"},
        {nome:"II legge — delle aree", formula:"il raggio vettore Sole-pianeta descrive aree uguali in tempi uguali (più veloce vicino al Sole)"},
        {nome:"III legge — armonica", formula:"T² = k × a³ (il quadrato del periodo è proporzionale al cubo del semiasse maggiore dell'orbita)"}
      ]},
      { argomento:"Astronomia — distanze e unità", formule:[
        {nome:"Unità astronomica (UA)", formula:"distanza media Terra-Sole ≈ 150 milioni di km"},
        {nome:"Anno luce", formula:"distanza percorsa dalla luce in un anno ≈ 9.460 miliardi di km"}
      ]}
    ],
    "Informatica (superiori)": [
      { argomento:"Sistemi di numerazione", formule:[
        {nome:"Da binario a decimale", formula:"somma di (cifra × 2^posizione), da destra (posizione 0)"},
        {nome:"Da decimale a binario", formula:"divisioni successive per 2, resti letti dal basso verso l'alto"},
        {nome:"Un byte", formula:"8 bit = valori da 0 a 255"},
        {nome:"Da binario a esadecimale", formula:"si raggruppano i bit a 4 a 4, da destra"}
      ]},
      { argomento:"Logica booleana", formule:[
        {nome:"AND (vero solo se entrambi veri)", formula:"1 AND 1 = 1;  1 AND 0 = 0;  0 AND 0 = 0"},
        {nome:"OR (vero se almeno uno vero)", formula:"1 OR 0 = 1;  0 OR 0 = 0;  1 OR 1 = 1"},
        {nome:"NOT (nega il valore)", formula:"NOT 1 = 0;  NOT 0 = 1"},
        {nome:"XOR (vero solo se diversi)", formula:"1 XOR 0 = 1;  1 XOR 1 = 0"}
      ]},
      { argomento:"Complessità algoritmica (notazione O-grande)", formule:[
        {nome:"Costante", formula:"O(1) — tempo indipendente dai dati in ingresso"},
        {nome:"Logaritmica", formula:"O(log n) — es. ricerca binaria"},
        {nome:"Lineare", formula:"O(n) — es. scorrere un array una volta"},
        {nome:"Quadratica", formula:"O(n²) — es. confrontare ogni coppia di elementi"}
      ]}
    ],
    "Geografia (medie)": [
      { argomento:"Scala cartografica", formule:[
        {nome:"Definizione", formula:"scala = distanza sulla carta ÷ distanza reale"},
        {nome:"Distanza reale da una carta 1:100.000", formula:"1 cm sulla carta = 1 km nella realtà"},
        {nome:"Scala grande vs scala piccola", formula:"scala grande = più dettaglio, area più piccola (es. 1:5.000)"}
      ]},
      { argomento:"Coordinate e fusi orari", formule:[
        {nome:"Coordinate geografiche", formula:"latitudine (nord/sud dell'equatore) + longitudine (est/ovest di Greenwich)"},
        {nome:"Numero di fusi orari sulla Terra", formula:"24 fusi, ciascuno di 15° di longitudine"},
        {nome:"Differenza oraria tra due fusi", formula:"differenza in gradi di longitudine ÷ 15"}
      ]}
    ],
    "Scienze (medie)": [
      { argomento:"Il metodo scientifico", formule:[
        {nome:"Le fasi, in ordine", formula:"osservazione → ipotesi → esperimento → analisi dei dati → conclusione (conferma o smentita dell'ipotesi)"}
      ]},
      { argomento:"Stati della materia", formule:[
        {nome:"I tre stati", formula:"solido (forma e volume propri), liquido (volume proprio, forma del contenitore), gassoso (nessuna forma né volume propri)"},
        {nome:"Passaggi di stato: solido→liquido", formula:"fusione (assorbe calore)"},
        {nome:"Passaggi di stato: liquido→solido", formula:"solidificazione (cede calore)"},
        {nome:"Passaggi di stato: liquido→gas", formula:"evaporazione/ebollizione (assorbe calore)"},
        {nome:"Passaggi di stato: gas→liquido", formula:"condensazione (cede calore)"},
        {nome:"Passaggi di stato: solido→gas", formula:"sublimazione (assorbe calore, es. ghiaccio secco)"}
      ]},
      { argomento:"Sostanze, miscugli e tecniche di separazione", formule:[
        {nome:"Elemento", formula:"sostanza pura fatta di un solo tipo di atomo (es. ossigeno, ferro)"},
        {nome:"Composto", formula:"sostanza pura fatta di più elementi legati chimicamente (es. acqua, H₂O)"},
        {nome:"Miscuglio omogeneo", formula:"componenti non distinguibili, uniformi (es. acqua e sale sciolto)"},
        {nome:"Miscuglio eterogeneo", formula:"componenti distinguibili a occhio (es. acqua e sabbia)"},
        {nome:"Filtrazione", formula:"separa un solido da un liquido, tramite un filtro"},
        {nome:"Distillazione", formula:"separa liquidi con temperature di ebollizione diverse"},
        {nome:"Evaporazione", formula:"separa un solido disciolto da un liquido, facendo evaporare il liquido"}
      ]},
      { argomento:"Acidi, basi e pH", formule:[
        {nome:"Scala del pH", formula:"da 0 a 14"},
        {nome:"Sostanza acida", formula:"pH minore di 7 (es. succo di limone, aceto)"},
        {nome:"Sostanza neutra", formula:"pH uguale a 7 (es. acqua distillata)"},
        {nome:"Sostanza basica (alcalina)", formula:"pH maggiore di 7 (es. detersivi, bicarbonato)"},
        {nome:"Come si misura", formula:"cartina al tornasole (rosso in ambiente acido, blu in ambiente basico) o pHmetro"}
      ]},
      { argomento:"Il moto e la velocità", formule:[
        {nome:"Velocità media", formula:"v = spazio percorso ÷ tempo impiegato"},
        {nome:"Moto rettilineo uniforme", formula:"velocità costante, stessa distanza in tempi uguali"},
        {nome:"Accelerazione", formula:"a = variazione di velocità ÷ tempo impiegato"},
        {nome:"Caduta libera", formula:"tutti i corpi, senza attrito dell'aria, cadono con la stessa accelerazione"}
      ]},
      { argomento:"Le forze", formule:[
        {nome:"Effetto di una forza", formula:"può mettere in moto, fermare, deviare o deformare un corpo"},
        {nome:"Composizione di forze sulla stessa retta, stesso verso", formula:"si sommano"},
        {nome:"Composizione di forze sulla stessa retta, verso opposto", formula:"si sottraggono"},
        {nome:"Inerzia", formula:"tendenza di un corpo a mantenere il proprio stato di quiete o moto"},
        {nome:"Attrito", formula:"forza che si oppone al movimento tra due superfici a contatto"},
        {nome:"Equilibrio", formula:"quando la somma delle forze agenti su un corpo è nulla"}
      ]},
      { argomento:"Il corpo umano — apparati principali", formule:[
        {nome:"Apparato digerente", formula:"bocca → esofago → stomaco → intestino tenue → intestino crasso: scompone il cibo e assorbe i nutrienti"},
        {nome:"Apparato respiratorio", formula:"naso/bocca → trachea → bronchi → polmoni: scambio di ossigeno e anidride carbonica"},
        {nome:"Apparato circolatorio", formula:"cuore, arterie, vene, capillari: trasporta sangue, ossigeno e nutrienti in tutto il corpo"},
        {nome:"Sistema nervoso", formula:"cervello, midollo spinale, nervi: controlla e coordina le funzioni del corpo"},
        {nome:"Apparato escretore", formula:"reni, vescica: filtra il sangue ed elimina le sostanze di scarto (urina)"},
        {nome:"Apparato scheletrico e muscolare", formula:"ossa (sostegno e protezione) e muscoli (movimento, collegati alle ossa da tendini)"}
      ]},
      { argomento:"Energia", formule:[
        {nome:"Energia cinetica", formula:"energia posseduta da un corpo in movimento"},
        {nome:"Energia potenziale", formula:"energia posseduta da un corpo per la sua posizione (es. in altezza)"},
        {nome:"Principio di conservazione dell'energia", formula:"l'energia non si crea né si distrugge, si trasforma da una forma all'altra"},
        {nome:"Fonti di energia rinnovabili", formula:"solare, eolica, idroelettrica, geotermica — non si esauriscono"},
        {nome:"Fonti di energia non rinnovabili", formula:"petrolio, carbone, gas naturale — si esauriscono nel tempo"}
      ]},
      { argomento:"Il Sistema Solare", formule:[
        {nome:"Ordine dei pianeti dal Sole", formula:"Mercurio, Venere, Terra, Marte, Giove, Saturno, Urano, Nettuno"},
        {nome:"Pianeti rocciosi (interni)", formula:"Mercurio, Venere, Terra, Marte"},
        {nome:"Pianeti gassosi (esterni)", formula:"Giove, Saturno, Urano, Nettuno"},
        {nome:"Rivoluzione terrestre", formula:"giro della Terra attorno al Sole: 365 giorni e 6 ore circa, causa le stagioni"},
        {nome:"Rotazione terrestre", formula:"giro della Terra su se stessa: 24 ore, causa il dì e la notte"}
      ]},
      { argomento:"Genetica ed ereditarietà — le basi", formule:[
        {nome:"DNA", formula:"la molecola che contiene le informazioni genetiche di un organismo"},
        {nome:"Gene", formula:"un tratto di DNA che contiene l'informazione per una caratteristica specifica"},
        {nome:"Cromosoma", formula:"struttura che contiene il DNA organizzato; l'uomo ne ha 23 coppie (46 in totale)"},
        {nome:"Carattere dominante", formula:"si manifesta anche con una sola copia del gene"},
        {nome:"Carattere recessivo", formula:"si manifesta solo con due copie del gene (una da ciascun genitore)"}
      ]}
    ],
    "Storia (medie)": [
      { argomento:"Alto Medioevo — dai Longobardi ai Comuni", formule:[
        {nome:"I Longobardi in Italia", formula:"568 d.C. — popolo germanico, si insediano nel nord Italia (Regno longobardo)"},
        {nome:"Carlo Magno", formula:"800 d.C. — incoronato imperatore dal Papa, unifica gran parte dell'Europa occidentale"},
        {nome:"Il feudalesimo", formula:"il re concede terre (feudi) ai nobili in cambio di fedeltà e servizio militare"},
        {nome:"Nascita dei Comuni", formula:"XI-XII secolo — città italiane che si governano da sole, potere alla borghesia mercantile"}
      ]},
      { argomento:"Basso Medioevo — verso l'età moderna", formule:[
        {nome:"Le monarchie nazionali europee", formula:"XIII-XV secolo — Francia, Inghilterra, Spagna si uniscono sotto un potere centrale forte"},
        {nome:"Umanesimo", formula:"XIV-XV secolo — riscoperta dei classici greci e latini, l'uomo al centro dell'interesse culturale"},
        {nome:"Rinascimento", formula:"XV-XVI secolo — grande fioritura artistica e culturale, soprattutto in Italia"},
        {nome:"Le scoperte geografiche", formula:"1492 — Colombo raggiunge l'America; inizia l'espansione coloniale europea"}
      ]},
      { argomento:"Riforma e nuova scienza", formule:[
        {nome:"Riforma protestante", formula:"1517 — Lutero, nascita del protestantesimo, divisione della Chiesa occidentale"},
        {nome:"Controriforma cattolica", formula:"Concilio di Trento (1545-1563) — risposta della Chiesa cattolica"},
        {nome:"La rivoluzione scientifica", formula:"XVI-XVII secolo — Galileo, il metodo scientifico sperimentale"},
        {nome:"Guerra dei Trent'anni", formula:"1618-1648 — conflitto religioso e politico che coinvolge gran parte d'Europa"}
      ]},
      { argomento:"Assolutismo e rivoluzioni (XVII-XVIII secolo)", formule:[
        {nome:"Assolutismo", formula:"il potere del re non ha limiti — esempio: Luigi XIV di Francia"},
        {nome:"Illuminismo", formula:"XVIII secolo — fiducia nella ragione, critica alla superstizione e ai privilegi"},
        {nome:"Rivoluzione americana", formula:"1776 — indipendenza degli Stati Uniti dall'Inghilterra"},
        {nome:"Rivoluzione francese", formula:"1789 — fine della monarchia assoluta, Dichiarazione dei diritti dell'uomo"}
      ]},
      { argomento:"Ottocento — Risorgimento e industria", formule:[
        {nome:"Età napoleonica", formula:"1799-1815 — Napoleone conquista gran parte d'Europa, poi sconfitto a Waterloo"},
        {nome:"Restaurazione", formula:"Congresso di Vienna (1815) — ripristino degli antichi confini e sovrani"},
        {nome:"Risorgimento italiano", formula:"movimento per l'unità d'Italia, conclusosi nel 1861 con il Regno d'Italia"},
        {nome:"Rivoluzione industriale", formula:"macchina a vapore, fabbriche, nascita della classe operaia"}
      ]},
      { argomento:"Novecento — le guerre mondiali", formule:[
        {nome:"Prima guerra mondiale", formula:"1914-1918 — Triplice Alleanza contro Triplice Intesa"},
        {nome:"Rivoluzione russa", formula:"1917 — fine dello zar, nascita dell'Unione Sovietica"},
        {nome:"Fascismo in Italia", formula:"1922 — Mussolini al potere, dittatura dal 1925"},
        {nome:"Seconda guerra mondiale", formula:"1939-1945 — nazismo, Shoah, bombe atomiche su Hiroshima e Nagasaki"},
        {nome:"Nascita della Repubblica Italiana", formula:"2 giugno 1946 — referendum, fine della monarchia"}
      ]},
      { argomento:"Il mondo contemporaneo", formule:[
        {nome:"Guerra fredda", formula:"1947-1989 — contrapposizione tra Stati Uniti e Unione Sovietica"},
        {nome:"Caduta del Muro di Berlino", formula:"9 novembre 1989 — simbolo della fine della Guerra fredda"},
        {nome:"Unione Europea", formula:"nata come Comunità Economica Europea (1957), poi Unione Europea dal 1993"}
      ]}
    ],
    "Grammatica italiana (medie e superiori)": [
      { argomento:"Coniugazione di essere e avere (indicativo)", formule:[
        {nome:"Essere — presente", formula:"sono, sei, è, siamo, siete, sono"},
        {nome:"Essere — imperfetto", formula:"ero, eri, era, eravamo, eravate, erano"},
        {nome:"Avere — presente", formula:"ho, hai, ha, abbiamo, avete, hanno"},
        {nome:"Avere — imperfetto", formula:"avevo, avevi, aveva, avevamo, avevate, avevano"}
      ]},
      { argomento:"Verbi regolari — indicativo presente", formule:[
        {nome:"1ª coniugazione (amare)", formula:"amo, ami, ama, amiamo, amate, amano"},
        {nome:"2ª coniugazione (temere)", formula:"temo, temi, teme, temiamo, temete, temono"},
        {nome:"3ª coniugazione (dormire)", formula:"dormo, dormi, dorme, dormiamo, dormite, dormono"}
      ]},
      { argomento:"Verbi regolari — congiuntivo presente", formule:[
        {nome:"1ª coniugazione (amare)", formula:"ami, ami, ami, amiamo, amiate, amino"},
        {nome:"2ª coniugazione (temere)", formula:"tema, tema, tema, temiamo, temiate, temano"},
        {nome:"3ª coniugazione (dormire)", formula:"dorma, dorma, dorma, dormiamo, dormiate, dormano"}
      ]},
      { argomento:"Verbi regolari — congiuntivo imperfetto", formule:[
        {nome:"1ª coniugazione (amare)", formula:"amassi, amassi, amasse, amassimo, amaste, amassero"},
        {nome:"2ª coniugazione (temere)", formula:"temessi, temessi, temesse, temessimo, temeste, temessero"},
        {nome:"3ª coniugazione (dormire)", formula:"dormissi, dormissi, dormisse, dormissimo, dormiste, dormissero"}
      ]},
      { argomento:"Verbi regolari — condizionale presente", formule:[
        {nome:"1ª coniugazione (amare)", formula:"amerei, ameresti, amerebbe, ameremmo, amereste, amerebbero"},
        {nome:"2ª coniugazione (temere)", formula:"temerei, temeresti, temerebbe, temeremmo, temereste, temerebbero"},
        {nome:"3ª coniugazione (dormire)", formula:"dormirei, dormiresti, dormirebbe, dormiremmo, dormireste, dormirebbero"}
      ]},
      { argomento:"Verbi irregolari comuni — indicativo presente", formule:[
        {nome:"Andare", formula:"vado, vai, va, andiamo, andate, vanno"},
        {nome:"Fare", formula:"faccio, fai, fa, facciamo, fate, fanno"},
        {nome:"Dare", formula:"do, dai, dà, diamo, date, danno"},
        {nome:"Stare", formula:"sto, stai, sta, stiamo, state, stanno"},
        {nome:"Dire", formula:"dico, dici, dice, diciamo, dite, dicono"},
        {nome:"Venire", formula:"vengo, vieni, viene, veniamo, venite, vengono"},
        {nome:"Volere", formula:"voglio, vuoi, vuole, vogliamo, volete, vogliono"},
        {nome:"Potere", formula:"posso, puoi, può, possiamo, potete, possono"},
        {nome:"Dovere", formula:"devo, devi, deve, dobbiamo, dovete, devono"}
      ]},
      { argomento:"Analisi grammaticale — l'articolo", formule:[
        {nome:"Determinativo", formula:"il, lo, la, i, gli, le"},
        {nome:"Indeterminativo", formula:"un, uno, una"},
        {nome:"Partitivo", formula:"del, dello, della, dei, degli, delle (indica una parte)"}
      ]},
      { argomento:"Analisi grammaticale — il nome", formule:[
        {nome:"Genere", formula:"maschile / femminile"},
        {nome:"Numero", formula:"singolare / plurale"},
        {nome:"Per significato", formula:"comune / proprio; concreto / astratto; individuale / collettivo"},
        {nome:"Per struttura", formula:"primitivo / derivato / alterato (diminutivo, accrescitivo, vezzeggiativo, dispregiativo) / composto"}
      ]},
      { argomento:"Analisi grammaticale — l'aggettivo", formule:[
        {nome:"Qualificativo — grado positivo", formula:"esprime la qualità senza confronto (es. alto)"},
        {nome:"Qualificativo — comparativo", formula:"di maggioranza (più... di/che), minoranza (meno... di/che), uguaglianza (tanto... quanto)"},
        {nome:"Qualificativo — superlativo relativo", formula:"il più/meno... di (confronto con un gruppo)"},
        {nome:"Qualificativo — superlativo assoluto", formula:"grado massimo senza confronto (-issimo, molto + aggettivo)"},
        {nome:"Determinativo", formula:"possessivo, dimostrativo, indefinito, numerale, interrogativo, esclamativo"}
      ]},
      { argomento:"Analisi grammaticale — il pronome", formule:[
        {nome:"Personale", formula:"soggetto (io, tu...) o complemento (mi, ti, lo, la, gli, le, ne...)"},
        {nome:"Possessivo", formula:"mio, tuo, suo, nostro, vostro, loro"},
        {nome:"Dimostrativo", formula:"questo, quello, codesto, stesso, medesimo"},
        {nome:"Relativo", formula:"che, il quale, cui"},
        {nome:"Indefinito", formula:"alcuno, qualcuno, nessuno, ognuno, ciascuno, tutto..."},
        {nome:"Interrogativo / esclamativo", formula:"chi?, che cosa?, quale?, quanto?"}
      ]},
      { argomento:"Analisi grammaticale — il verbo", formule:[
        {nome:"Modo", formula:"indicativo, congiuntivo, condizionale, imperativo (finiti); infinito, participio, gerundio (indefiniti)"},
        {nome:"Tempo", formula:"semplice (una parola) o composto (ausiliare + participio passato)"},
        {nome:"Persona e numero", formula:"1ª/2ª/3ª persona, singolare/plurale"},
        {nome:"Coniugazione", formula:"1ª (-are), 2ª (-ere), 3ª (-ire)"},
        {nome:"Genere (transitivo/intransitivo)", formula:"transitivo: ha un complemento oggetto; intransitivo: non ce l'ha"},
        {nome:"Forma", formula:"attiva, passiva, riflessiva"}
      ]},
      { argomento:"Analisi grammaticale — avverbio (tutti i tipi)", formule:[
        {nome:"Di modo/maniera", formula:"bene, male, così, volentieri, velocemente..."},
        {nome:"Di tempo", formula:"oggi, ieri, domani, sempre, mai, presto, tardi..."},
        {nome:"Di luogo", formula:"qui, qua, lì, là, sopra, sotto, dentro, fuori, altrove..."},
        {nome:"Di quantità", formula:"molto, poco, troppo, abbastanza, tanto, niente..."},
        {nome:"Di giudizio — affermazione", formula:"sì, certo, davvero, sicuramente"},
        {nome:"Di giudizio — negazione", formula:"no, non, neppure, nemmeno, neanche"},
        {nome:"Di giudizio — dubbio", formula:"forse, probabilmente, magari, quasi"},
        {nome:"Interrogativo", formula:"come?, dove?, quando?, perché?, quanto?"},
        {nome:"Esclamativo", formula:"come!, quanto!"},
        {nome:"Presentativo", formula:"ecco"}
      ]},
      { argomento:"Analisi grammaticale — preposizione, congiunzione, interiezione", formule:[
        {nome:"Preposizione semplice", formula:"di, a, da, in, con, su, per, tra/fra"},
        {nome:"Preposizione articolata", formula:"preposizione + articolo (del, alla, dallo, nei...)"},
        {nome:"Congiunzione coordinante", formula:"unisce elementi di pari grado (e, ma, o, quindi)"},
        {nome:"Congiunzione subordinante", formula:"introduce una subordinata (che, perché, se, quando)"},
        {nome:"Interiezione", formula:"propria (ah!, oh!, ahimè!) o impropria (Coraggio!, Peccato!, Attenzione!)"}
      ]},
      { argomento:"Analisi logica — soggetto e predicato", formule:[
        {nome:"Soggetto", formula:"chi compie l'azione o di cui si dice qualcosa"},
        {nome:"Soggetto partitivo", formula:"indica una parte di un insieme (Alcuni di voi verranno)"},
        {nome:"Predicato verbale", formula:"il verbo che da solo esprime un'azione"},
        {nome:"Predicato nominale", formula:"essere (copula) + nome/aggettivo (parte nominale)"},
        {nome:"Attributo", formula:"aggettivo riferito a un nome (la casa grande)"},
        {nome:"Apposizione", formula:"nome che si riferisce a un altro nome (Roma, la capitale, è antica)"}
      ]},
      { argomento:"Analisi logica — complementi diretti e predicativi", formule:[
        {nome:"Complemento oggetto", formula:"chi?/che cosa?, senza preposizione, con verbi transitivi attivi"},
        {nome:"Complemento oggetto partitivo", formula:"una parte, introdotto da di (Mangio del pane)"},
        {nome:"Complemento predicativo del soggetto", formula:"con verbi copulativi (sembrare, diventare, essere eletto...)"},
        {nome:"Complemento predicativo dell'oggetto", formula:"con verbi come nominare, eleggere, ritenere (Lo nominarono capitano)"}
      ]},
      { argomento:"Analisi logica — specificazione, termine, denominazione, partitivo", formule:[
        {nome:"Complemento di specificazione", formula:"di chi?/di che cosa? (di)"},
        {nome:"Complemento di denominazione", formula:"specifica un nome proprio (la città di Roma)"},
        {nome:"Complemento di termine", formula:"a chi?/a che cosa? (a)"},
        {nome:"Complemento partitivo", formula:"tra chi?/tra che cosa? (tra/fra, di, su)"}
      ]},
      { argomento:"Analisi logica — agente, causa, fine, mezzo, modo", formule:[
        {nome:"Complemento d'agente", formula:"da chi è compiuta l'azione, persona (frasi passive)"},
        {nome:"Complemento di causa efficiente", formula:"da cosa è compiuta l'azione, cosa (frasi passive)"},
        {nome:"Complemento di causa", formula:"perché? per quale motivo? (per, di, a causa di)"},
        {nome:"Complemento di fine/scopo", formula:"per quale fine? (per, a scopo di)"},
        {nome:"Complemento di mezzo/strumento", formula:"per mezzo di che cosa? (con, per, tramite)"},
        {nome:"Complemento di modo/maniera", formula:"come? in che modo? (con, a, di)"}
      ]},
      { argomento:"Analisi logica — compagnia, unione, luogo, tempo", formule:[
        {nome:"Complemento di compagnia", formula:"con persone (con)"},
        {nome:"Complemento di unione", formula:"con cose (con)"},
        {nome:"Complemento di stato in luogo", formula:"dove si è/si trova? (in, a, su, presso)"},
        {nome:"Complemento di moto a luogo", formula:"verso dove si va? (a, in, verso)"},
        {nome:"Complemento di moto da luogo", formula:"da dove si viene? (da)"},
        {nome:"Complemento di moto per luogo", formula:"attraverso dove si passa? (per, attraverso)"},
        {nome:"Complemento di tempo determinato", formula:"quando? (in, a, di)"},
        {nome:"Complemento di tempo continuato", formula:"per quanto tempo? (per, da)"}
      ]},
      { argomento:"Analisi logica — paragone, qualità, quantità, materia", formule:[
        {nome:"Complemento di paragone", formula:"di, che (in un confronto: più alto di te)"},
        {nome:"Complemento di qualità", formula:"con quali caratteristiche? (di, con, dai/dalle)"},
        {nome:"Complemento di quantità/misura", formula:"quanto? (di, per)"},
        {nome:"Complemento di età", formula:"un uomo di trent'anni"},
        {nome:"Complemento di peso", formula:"un sacco di dieci chili"},
        {nome:"Complemento di prezzo/stima", formula:"quanto vale? quanto costa? (a, di, per)"},
        {nome:"Complemento di materia", formula:"di quale materiale? (di, in)"},
        {nome:"Complemento di argomento", formula:"di che cosa si parla? (di, su, circa, intorno a)"}
      ]},
      { argomento:"Analisi logica — complementi meno comuni", formule:[
        {nome:"Complemento di limitazione", formula:"sotto quale aspetto? (in, per, quanto a)"},
        {nome:"Complemento di vantaggio/svantaggio", formula:"a favore/a danno di chi? (per, a favore di, contro)"},
        {nome:"Complemento concessivo", formula:"nonostante che cosa? (nonostante, malgrado + nome)"},
        {nome:"Complemento di esclusione", formula:"tranne chi/che cosa? (senza, tranne, eccetto)"},
        {nome:"Complemento di sostituzione/scambio", formula:"al posto di chi/che cosa? (al posto di, invece di, in cambio di)"},
        {nome:"Complemento distributivo", formula:"indica una distribuzione (a due a due, uno per volta)"},
        {nome:"Complemento di abbondanza/privazione", formula:"ricco/privo di che cosa? (di)"},
        {nome:"Complemento di colpa", formula:"accusato di che cosa? (di, per)"},
        {nome:"Complemento di pena", formula:"condannato a quale pena? (a, con, in)"},
        {nome:"Complemento vocativo", formula:"invoca direttamente qualcuno (Marco, vieni qui!)"},
        {nome:"Complemento esclamativo", formula:"esprime un'esclamazione (Che caldo!)"}
      ]},
      { argomento:"Analisi del periodo — principale e coordinate", formule:[
        {nome:"Proposizione principale (o indipendente)", formula:"non dipende da nessun'altra, regge tutte le altre"},
        {nome:"Proposizioni coordinate", formula:"stesso livello di un'altra, unite da congiunzioni (e, ma, o, quindi) o per asindeto/polisindeto"}
      ]},
      { argomento:"Analisi del periodo — subordinate sostantive", formule:[
        {nome:"Soggettiva", formula:"funge da soggetto della principale (È necessario che tu venga)"},
        {nome:"Oggettiva", formula:"funge da complemento oggetto (Penso che tu abbia ragione)"},
        {nome:"Dichiarativa", formula:"spiega un elemento della principale (Ho la certezza che verrà)"},
        {nome:"Interrogativa indiretta", formula:"riporta una domanda senza punto interrogativo (Mi chiedo se verrà)"}
      ]},
      { argomento:"Analisi del periodo — subordinate relative e avverbiali (1)", formule:[
        {nome:"Relativa", formula:"introdotta da che, il quale, cui — riferita a un nome della principale"},
        {nome:"Finale", formula:"esprime lo scopo: affinché, perché (+ congiuntivo), per + infinito"},
        {nome:"Causale", formula:"esprime la causa: perché, poiché, dato che, siccome"},
        {nome:"Consecutiva", formula:"esprime una conseguenza: così... che, tanto... che, al punto di"},
        {nome:"Temporale", formula:"colloca l'azione nel tempo: quando, mentre, dopo che, prima che"}
      ]},
      { argomento:"Analisi del periodo — subordinate avverbiali (2)", formule:[
        {nome:"Concessiva", formula:"esprime un ostacolo non impediente: sebbene, benché, nonostante, per quanto"},
        {nome:"Condizionale (periodo ipotetico)", formula:"esprime una condizione: se + congiuntivo/indicativo"},
        {nome:"Comparativa", formula:"esprime un confronto: come, più/meno di quanto"},
        {nome:"Modale", formula:"esprime il modo: come, nel modo in cui, senza + infinito"},
        {nome:"Strumentale", formula:"esprime il mezzo: mediante, con il + infinito"},
        {nome:"Eccettuativa", formula:"esprime un'eccezione: tranne che, a meno che, fuorché"},
        {nome:"Limitativa", formula:"esprime un limite: per quanto, a quanto"},
        {nome:"Aggiuntiva", formula:"aggiunge un'informazione: oltre al fatto che"},
        {nome:"Esclusiva", formula:"esprime un'esclusione: senza che + congiuntivo"}
      ]}
    ],
    "Latino (superiori)": [
      { argomento:"Le cinque declinazioni — desinenze del singolare", formule:[
        {nome:"1ª decl. (rosa, -ae)", formula:"Nom -a, Gen -ae, Dat -ae, Acc -am, Abl -a"},
        {nome:"2ª decl. (dominus, -i)", formula:"Nom -us, Gen -i, Dat -o, Acc -um, Abl -o"},
        {nome:"3ª decl. (consul, -is)", formula:"Nom varia, Gen -is, Dat -i, Acc -em, Abl -e"},
        {nome:"4ª decl. (manus, -us)", formula:"Nom -us, Gen -us, Dat -ui, Acc -um, Abl -u"},
        {nome:"5ª decl. (dies, -ei)", formula:"Nom -es, Gen -ei, Dat -ei, Acc -em, Abl -e"}
      ]},
      { argomento:"Le cinque declinazioni — desinenze del plurale", formule:[
        {nome:"1ª decl. (rosa, -ae)", formula:"Nom -ae, Gen -arum, Dat -is, Acc -as, Abl -is"},
        {nome:"2ª decl. (dominus, -i)", formula:"Nom -i, Gen -orum, Dat -is, Acc -os, Abl -is"},
        {nome:"3ª decl. (consul, -is)", formula:"Nom -es, Gen -um, Dat -ibus, Acc -es, Abl -ibus"},
        {nome:"4ª decl. (manus, -us)", formula:"Nom -us, Gen -uum, Dat -ibus, Acc -us, Abl -ibus"},
        {nome:"5ª decl. (dies, -ei)", formula:"Nom -es, Gen -erum, Dat -ebus, Acc -es, Abl -ebus"}
      ]},
      { argomento:"Presente indicativo attivo", formule:[
        {nome:"1ª coniugazione (amo, amare)", formula:"amo, amas, amat, amamus, amatis, amant"},
        {nome:"2ª coniugazione (moneo, monere)", formula:"moneo, mones, monet, monemus, monetis, monent"},
        {nome:"3ª coniugazione (lego, legere)", formula:"lego, legis, legit, legimus, legitis, legunt"},
        {nome:"4ª coniugazione (audio, audire)", formula:"audio, audis, audit, audimus, auditis, audiunt"},
        {nome:"Sum, esse (essere)", formula:"sum, es, est, sumus, estis, sunt"}
      ]},
      { argomento:"Coniugazione perifrastica attiva", formule:[
        {nome:"Formazione", formula:"participio futuro (-urus, -ura, -urum) + voce del verbo sum"},
        {nome:"Cosa esprime", formula:"imminenza (stare per...), intenzione (avere intenzione di...), destino (essere destinato a...)"},
        {nome:"Esempio", formula:"amaturus sum = sto per amare / ho intenzione di amare"},
        {nome:"Esempio con tempo diverso", formula:"amaturus eram = stavo per amare (participio + imperfetto di sum)"}
      ]},
      { argomento:"Coniugazione perifrastica passiva", formule:[
        {nome:"Formazione", formula:"gerundivo (-ndus, -nda, -ndum) + voce del verbo sum"},
        {nome:"Cosa esprime", formula:"necessità, dovere (deve essere fatto, bisogna fare)"},
        {nome:"Costruzione personale", formula:"il soggetto latino concorda con gerundivo e sum; il complemento d'agente è in dativo"},
        {nome:"Esempio personale", formula:"epistula scribenda est (mihi) = la lettera deve essere scritta (da me) / devo scrivere la lettera"},
        {nome:"Costruzione impersonale", formula:"con verbi intransitivi: gerundivo neutro + sum alla 3ª persona singolare"},
        {nome:"Esempio impersonale", formula:"pugnandum est (militibus) = bisogna combattere / i soldati devono combattere"}
      ]},
      { argomento:"Verbi deponenti — forma passiva, significato attivo", formule:[
        {nome:"Cosa sono", formula:"si coniugano come la forma passiva, ma si traducono come attivi"},
        {nome:"1ª coniugazione — hortor (esortare)", formula:"hortor, hortaris, hortatus sum, hortari"},
        {nome:"2ª coniugazione — vereor (temere)", formula:"vereor, vereris, veritus sum, vereri"},
        {nome:"3ª coniugazione — sequor (seguire)", formula:"sequor, sequeris, secutus sum, sequi"},
        {nome:"4ª coniugazione — largior (donare)", formula:"largior, largiris, largitus sum, largiri"},
        {nome:"Coniugazione mista — patior (soffrire)", formula:"patior, pateris, passus sum, pati"},
        {nome:"Forme che restano attive", formula:"participio presente e futuro, infinito futuro, gerundio, supino attivo"},
        {nome:"Forme passive per forma e significato", formula:"gerundivo e supino passivo"}
      ]},
      { argomento:"Letteratura latina — età arcaica (dalle origini a Silla)", formule:[
        {nome:"Livio Andronico", formula:"III sec. a.C. — tradusse l'Odissea in latino, prima opera letteraria latina"},
        {nome:"Nevio", formula:"III sec. a.C. — Bellum Poenicum, poema epico sulla prima guerra punica"},
        {nome:"Ennio", formula:"239-169 a.C. — Annales, poema epico sulla storia di Roma, introduce l'esametro"},
        {nome:"Plauto", formula:"254-184 a.C. circa — commedie (palliata): Aulularia, Miles gloriosus, Menaechmi"},
        {nome:"Terenzio", formula:"II sec. a.C. — commedie più raffinate e introspettive di Plauto: Andria, Adelphoe"},
        {nome:"Catone il Censore", formula:"234-149 a.C. — prosa: Origines, De agri cultura; difensore del mos maiorum"},
        {nome:"Lucilio", formula:"II sec. a.C. — inventore della satira latina in forma letteraria"}
      ]},
      { argomento:"Letteratura latina — età di Cesare (I sec. a.C.)", formule:[
        {nome:"Cesare", formula:"100-44 a.C. — De bello Gallico, De bello civili: prosa storica, stile essenziale"},
        {nome:"Cicerone", formula:"106-43 a.C. — orazioni, trattati filosofici e retorici, epistolario: il modello della prosa latina"},
        {nome:"Lucrezio", formula:"98-55 a.C. circa — De rerum natura, poema didascalico sulla filosofia epicurea"},
        {nome:"Catullo", formula:"84-54 a.C. circa — Carmina, poesia lirica soggettiva, il neoterismo, amore per Lesbia"},
        {nome:"Sallustio", formula:"86-35 a.C. circa — De coniuratione Catilinae, Bellum Iugurthinum: storiografia con analisi morale"}
      ]},
      { argomento:"Letteratura latina — età augustea (31 a.C. - 14 d.C.)", formule:[
        {nome:"Virgilio", formula:"70-19 a.C. — Bucoliche, Georgiche, Eneide: il poeta ufficiale del principato augusteo"},
        {nome:"Orazio", formula:"65-8 a.C. — Satire, Odi, Epistole: la misura, il carpe diem, l'aurea mediocritas"},
        {nome:"Properzio e Tibullo", formula:"I sec. a.C. — elegia amorosa latina"},
        {nome:"Ovidio", formula:"43 a.C.-17 d.C. circa — Metamorfosi, Amores, Ars amatoria: mito e ironia"},
        {nome:"Livio", formula:"59 a.C.-17 d.C. — Ab Urbe condita, storia di Roma dalle origini, tono celebrativo"}
      ]},
      { argomento:"Letteratura latina — età imperiale (I-II sec. d.C.)", formule:[
        {nome:"Seneca", formula:"4 a.C.-65 d.C. — Epistulae morales, dialoghi filosofici, tragedie: lo stoicismo"},
        {nome:"Lucano", formula:"39-65 d.C. — Pharsalia, poema epico sulla guerra civile, anti-virgiliano"},
        {nome:"Petronio", formula:"I sec. d.C. — Satyricon, romanzo satirico, il realismo (Cena di Trimalchione)"},
        {nome:"Quintiliano", formula:"35-100 d.C. circa — Institutio oratoria, trattato sulla formazione dell'oratore"},
        {nome:"Marziale", formula:"40-104 d.C. circa — Epigrammata, poesia breve e mordace sulla vita quotidiana"},
        {nome:"Giovenale", formula:"I-II sec. d.C. — Satire, tono indignato contro i vizi della società romana"},
        {nome:"Tacito", formula:"56-120 d.C. circa — Annales, Historiae, Germania: storiografia critica verso il principato"},
        {nome:"Svetonio", formula:"70-140 d.C. circa — De vita Caesarum, biografie degli imperatori"},
        {nome:"Apuleio", formula:"II sec. d.C. — Metamorfosi (l'Asino d'oro), unico romanzo latino arrivato per intero"}
      ]},
      { argomento:"Letteratura latina — tardoantica e cristiana", formule:[
        {nome:"Tertulliano", formula:"II-III sec. d.C. — Apologeticum, tra i primi grandi autori cristiani in latino"},
        {nome:"Agostino", formula:"354-430 d.C. — Confessiones, De civitate Dei: il pensiero cristiano occidentale"}
      ]}
    ],
    "Greco (superiori)": [
      { argomento:"Letteratura greca — età arcaica: epica e poesia didascalica", formule:[
        {nome:"Omero", formula:"VIII sec. a.C. (tradizionale) — Iliade e Odissea, poemi epici fondativi"},
        {nome:"Esiodo", formula:"VIII-VII sec. a.C. — Teogonia, Opere e giorni: poesia didascalica"}
      ]},
      { argomento:"Letteratura greca — età arcaica: elegia, giambo, lirica", formule:[
        {nome:"Tirteo", formula:"VII sec. a.C. — elegia guerresca, poeta di Sparta"},
        {nome:"Archiloco", formula:"VII sec. a.C. — giambo, poesia aggressiva e autobiografica"},
        {nome:"Saffo", formula:"VII-VI sec. a.C. — lirica monodica, i sentimenti personali e l'amore"},
        {nome:"Alceo", formula:"VII-VI sec. a.C. — lirica monodica, temi politici e conviviali"},
        {nome:"Pindaro", formula:"VI-V sec. a.C. — lirica corale, epinici (odi per i vincitori delle gare atletiche)"}
      ]},
      { argomento:"Letteratura greca — età classica: tragedia e commedia", formule:[
        {nome:"Eschilo", formula:"525-456 a.C. — Orestea, Persiani: il conflitto tra giustizia umana e divina"},
        {nome:"Sofocle", formula:"496-406 a.C. — Antigone, Edipo re: l'eroe tragico e il destino"},
        {nome:"Euripide", formula:"480-406 a.C. — Medea, Baccanti: la crisi dei valori, la psicologia dei personaggi"},
        {nome:"Aristofane", formula:"445-386 a.C. circa — Nuvole, Rane: commedia antica, satira politica"}
      ]},
      { argomento:"Letteratura greca — età classica: storiografia e oratoria", formule:[
        {nome:"Erodoto", formula:"484-425 a.C. circa — Storie, le guerre persiane: il 'padre della storia'"},
        {nome:"Tucidide", formula:"460-400 a.C. circa — Storie della guerra del Peloponneso: metodo rigoroso, analisi politica"},
        {nome:"Senofonte", formula:"430-354 a.C. circa — Anabasi, Elleniche: storiografia e memorialistica"},
        {nome:"Lisia", formula:"V-IV sec. a.C. — oratoria giudiziaria"},
        {nome:"Isocrate", formula:"436-338 a.C. — oratoria e pubblicistica politica"},
        {nome:"Demostene", formula:"384-322 a.C. — Filippiche, il più grande oratore politico ateniese"}
      ]},
      { argomento:"Letteratura greca — età classica: filosofia", formule:[
        {nome:"Platone", formula:"428-348 a.C. circa — dialoghi filosofici (Simposio, Repubblica): la teoria delle idee"},
        {nome:"Aristotele", formula:"384-322 a.C. — trattati su logica, fisica, etica, poetica: sistematizzazione del sapere"}
      ]},
      { argomento:"Letteratura greca — età ellenistica", formule:[
        {nome:"Callimaco", formula:"III sec. a.C. — poesia dotta e raffinata (poeta doctus), Aitia"},
        {nome:"Teocrito", formula:"III sec. a.C. — Idilli, nascita della poesia bucolica"},
        {nome:"Apollonio Rodio", formula:"III sec. a.C. — Argonautiche, poema epico-erudito"},
        {nome:"Menandro", formula:"IV-III sec. a.C. — commedia nuova, temi privati e quotidiani"},
        {nome:"Polibio", formula:"II sec. a.C. — Storie, l'ascesa di Roma vista da uno storico greco"}
      ]},
      { argomento:"Prima declinazione — desinenze femminili (-η)", formule:[
        {nome:"Singolare", formula:"Nom -η, Gen -ης, Dat -ῃ, Acc -ην, Voc -η"},
        {nome:"Plurale", formula:"Nom -αι, Gen -ων, Dat -αις, Acc -ας, Voc -αι"}
      ]},
      { argomento:"Seconda declinazione — desinenze maschili (-ος)", formule:[
        {nome:"Singolare", formula:"Nom -ος, Gen -ου, Dat -ῳ, Acc -ον, Voc -ε"},
        {nome:"Plurale", formula:"Nom -οι, Gen -ων, Dat -οις, Acc -ους, Voc -οι"}
      ]},
      { argomento:"Terza declinazione — desinenze (temi in consonante)", formule:[
        {nome:"Singolare", formula:"Nom varia, Gen -ος, Dat -ι, Acc -α/-ν, Voc varia"},
        {nome:"Plurale", formula:"Nom -ες, Gen -ων, Dat -σι(ν), Acc -ας, Voc -ες"}
      ]},
      { argomento:"Il sistema verbale — i sette tempi", formule:[
        {nome:"Tempi principali (senza aumento)", formula:"presente, futuro, perfetto"},
        {nome:"Tempi storici (con aumento)", formula:"imperfetto, aoristo, piuccheperfetto"},
        {nome:"Settimo tempo", formula:"futuro perfetto"},
        {nome:"I quattro modi finiti", formula:"indicativo, congiuntivo, ottativo, imperativo"}
      ]},
      { argomento:"L'aumento (tempi storici)", formule:[
        {nome:"Aumento sillabico (temi che iniziano per consonante)", formula:"si aggiunge ἐ- davanti al tema: λύω → ἔλυον"},
        {nome:"Aumento temporale (temi che iniziano per vocale)", formula:"la vocale iniziale si allunga, invece di aggiungere una sillaba"}
      ]},
      { argomento:"Presente e imperfetto indicativo attivo (verbi in -ω)", formule:[
        {nome:"Presente: λύω (sciolgo)", formula:"λύω, λύεις, λύει, λύομεν, λύετε, λύουσι(ν)"},
        {nome:"Imperfetto: ἔλυον (scioglievo)", formula:"ἔλυον, ἔλυες, ἔλυε(ν), ἐλύομεν, ἐλύετε, ἔλυον"}
      ]},
      { argomento:"I sei tempi principali del verbo (paradigma)", formule:[
        {nome:"Ordine del paradigma", formula:"presente, futuro attivo, aoristo attivo, perfetto attivo, perfetto medio-passivo, aoristo passivo"},
        {nome:"Esempio: λύω (sciogliere)", formula:"λύω, λύσω, ἔλυσα, λέλυκα, λέλυμαι, ἐλύθην"}
      ]},
      { argomento:"L'aoristo — le tre formazioni", formule:[
        {nome:"Aoristo I (debole/sigmatico)", formula:"tema + σα (es. ἔλυσα, da λύω)"},
        {nome:"Aoristo II (forte/tematico)", formula:"radice al grado zero + vocale tematica ο/ε (es. ἔλιπον, da λείπω)"},
        {nome:"Aoristo III (fortissimo/atematico)", formula:"radice + desinenze, senza suffisso né vocale tematica (verbi anomali)"}
      ]}
    ],
    "Grammatica inglese (medie e superiori)": [
      { argomento:"I tempi verbali principali — formazione", formule:[
        {nome:"Present Simple", formula:"soggetto + verbo base (+s alla 3ª persona)"},
        {nome:"Present Continuous", formula:"soggetto + am/is/are + verbo-ing"},
        {nome:"Past Simple (verbi regolari)", formula:"soggetto + verbo + ed"},
        {nome:"Present Perfect", formula:"soggetto + have/has + participio passato"},
        {nome:"Future Simple", formula:"soggetto + will + verbo base"}
      ]},
      { argomento:"Verbi irregolari comuni (base — passato — participio)", formule:[
        {nome:"Be (essere)", formula:"be — was/were — been"},
        {nome:"Have (avere)", formula:"have — had — had"},
        {nome:"Go (andare)", formula:"go — went — gone"},
        {nome:"Do (fare)", formula:"do — did — done"},
        {nome:"See (vedere)", formula:"see — saw — seen"},
        {nome:"Take (prendere)", formula:"take — took — taken"},
        {nome:"Make (fare, creare)", formula:"make — made — made"},
        {nome:"Get (ottenere)", formula:"get — got — got/gotten"}
      ]}
    ],
    "Tedesco (superiori)": [
      { argomento:"Articolo determinativo — declinazione", formule:[
        {nome:"Nominativo (m, f, n, pl)", formula:"der, die, das, die"},
        {nome:"Accusativo (m, f, n, pl)", formula:"den, die, das, die"},
        {nome:"Dativo (m, f, n, pl)", formula:"dem, der, dem, den"},
        {nome:"Genitivo (m, f, n, pl)", formula:"des, der, des, der"}
      ]},
      { argomento:"Presente indicativo — verbo regolare (machen)", formule:[
        {nome:"Coniugazione", formula:"ich mache, du machst, er/sie/es macht, wir machen, ihr macht, sie machen"}
      ]}
    ],
    "Francese (superiori)": [
      { argomento:"Presente indicativo — i tre gruppi verbali", formule:[
        {nome:"1° gruppo, -er (parler)", formula:"parle, parles, parle, parlons, parlez, parlent"},
        {nome:"2° gruppo, -ir (finir)", formula:"finis, finis, finit, finissons, finissez, finissent"},
        {nome:"3° gruppo, -re (vendre)", formula:"vends, vends, vend, vendons, vendez, vendent"}
      ]}
    ],
    "Spagnolo (superiori)": [
      { argomento:"Presente indicativo — i tre gruppi verbali", formule:[
        {nome:"1° gruppo, -ar (hablar)", formula:"hablo, hablas, habla, hablamos, habláis, hablan"},
        {nome:"2° gruppo, -er (comer)", formula:"como, comes, come, comemos, coméis, comen"},
        {nome:"3° gruppo, -ir (vivir)", formula:"vivo, vives, vive, vivimos, vivís, viven"}
      ]}
    ],
    "Filosofia (superiori)": [
      { argomento:"Filosofia antica — dai presocratici ai sofisti", formule:[
        {nome:"Talete", formula:"VI sec. a.C. — l'acqua come principio (arché) di tutte le cose"},
        {nome:"Anassimandro", formula:"VI sec. a.C. — l'apeiron (indeterminato) come principio"},
        {nome:"Eraclito", formula:"VI-V sec. a.C. — panta rei (tutto scorre), il divenire e il logos"},
        {nome:"Parmenide", formula:"VI-V sec. a.C. — l'essere è, il non essere non è; l'essere immutabile"},
        {nome:"Pitagora", formula:"VI sec. a.C. — il numero come principio della realtà"},
        {nome:"Democrito", formula:"V sec. a.C. — l'atomismo: la realtà fatta di atomi e vuoto"},
        {nome:"Sofisti (Protagora, Gorgia)", formula:"V sec. a.C. — relativismo (l'uomo è misura di tutte le cose), retorica"}
      ]},
      { argomento:"Filosofia antica — Socrate, Platone, Aristotele", formule:[
        {nome:"Socrate", formula:"V sec. a.C. — il dialogo, l'ironia, la maieutica, 'so di non sapere'"},
        {nome:"Platone", formula:"428-348 a.C. — la teoria delle idee, il mito della caverna, l'anima immortale"},
        {nome:"Aristotele", formula:"384-322 a.C. — logica, metafisica (atto/potenza), etica (la virtù come giusto mezzo)"}
      ]},
      { argomento:"Filosofia ellenistico-romana e patristica", formule:[
        {nome:"Epicureismo", formula:"il piacere come assenza di dolore (atarassia), il ruolo degli dei negato nella vita umana"},
        {nome:"Stoicismo", formula:"vivere secondo natura e ragione, l'apatia, il fato accettato"},
        {nome:"Scetticismo", formula:"sospensione del giudizio (epoché) per raggiungere la serenità"},
        {nome:"Plotino (Neoplatonismo)", formula:"III sec. d.C. — l'Uno, l'emanazione, il ritorno dell'anima all'Uno"},
        {nome:"Agostino", formula:"354-430 d.C. — fede e ragione, il tempo come esperienza interiore, la grazia"}
      ]},
      { argomento:"Filosofia medievale — la scolastica", formule:[
        {nome:"Anselmo d'Aosta", formula:"XI sec. — argomento ontologico: l'esistenza di Dio dedotta dal concetto stesso di Dio"},
        {nome:"Tommaso d'Aquino", formula:"1225-1274 — sintesi tra aristotelismo e fede cristiana, le cinque vie per provare Dio"},
        {nome:"Duns Scoto", formula:"XIII-XIV sec. — il primato della volontà su intelletto"},
        {nome:"Guglielmo di Ockham", formula:"XIV sec. — il 'rasoio di Ockham': non moltiplicare gli enti oltre il necessario"}
      ]},
      { argomento:"Filosofia moderna — Rinascimento e rivoluzione scientifica", formule:[
        {nome:"Giordano Bruno", formula:"1548-1600 — l'universo infinito, panteismo"},
        {nome:"Galileo Galilei", formula:"1564-1642 — il metodo scientifico sperimentale, la matematizzazione della natura"},
        {nome:"Francesco Bacone", formula:"1561-1626 — il metodo induttivo, gli 'idola' che ostacolano la conoscenza"}
      ]},
      { argomento:"Filosofia moderna — razionalismo ed empirismo", formule:[
        {nome:"Cartesio", formula:"1596-1650 — il dubbio metodico, 'cogito ergo sum', il dualismo res cogitans/res extensa"},
        {nome:"Spinoza", formula:"1632-1677 — panteismo, Dio identificato con la natura (Deus sive natura)"},
        {nome:"Leibniz", formula:"1646-1716 — le monadi, l'armonia prestabilita, il migliore dei mondi possibili"},
        {nome:"Locke", formula:"1632-1704 — empirismo: la mente come tabula rasa, l'esperienza come fonte di conoscenza"},
        {nome:"Hume", formula:"1711-1776 — scetticismo empirista, critica al principio di causalità"}
      ]},
      { argomento:"Filosofia moderna — pensiero politico e illuminismo", formule:[
        {nome:"Hobbes", formula:"1588-1679 — lo stato di natura come guerra di tutti contro tutti, il Leviatano"},
        {nome:"Locke (pensiero politico)", formula:"il contratto sociale per tutelare i diritti naturali (vita, libertà, proprietà)"},
        {nome:"Rousseau", formula:"1712-1778 — il contratto sociale, la volontà generale, il buon selvaggio"},
        {nome:"Illuminismo", formula:"XVIII sec. — fiducia nella ragione, critica alla superstizione e all'autorità costituita"}
      ]},
      { argomento:"Filosofia moderna — Kant e l'idealismo", formule:[
        {nome:"Kant", formula:"1724-1804 — le tre Critiche: conoscenza (a priori/a posteriori), etica (imperativo categorico), estetica"},
        {nome:"Fichte", formula:"1762-1814 — l'Io assoluto che pone se stesso e il non-Io"},
        {nome:"Schelling", formula:"1775-1854 — la filosofia della natura, l'identità di spirito e natura"},
        {nome:"Hegel", formula:"1770-1831 — la dialettica (tesi-antitesi-sintesi), lo Spirito assoluto, 'il reale è razionale'"}
      ]},
      { argomento:"Filosofia dell'Ottocento", formule:[
        {nome:"Schopenhauer", formula:"1788-1860 — la Volontà come essenza irrazionale del mondo, il pessimismo"},
        {nome:"Kierkegaard", formula:"1813-1855 — l'esistenza del singolo, i tre stadi (estetico, etico, religioso), l'angoscia"},
        {nome:"Feuerbach", formula:"1804-1872 — Dio come proiezione dei bisogni umani (alienazione religiosa)"},
        {nome:"Marx", formula:"1818-1883 — materialismo storico, lotta di classe, alienazione del lavoro, comunismo"},
        {nome:"Comte (Positivismo)", formula:"1798-1857 — la scienza come unico sapere valido, la legge dei tre stadi"},
        {nome:"Nietzsche", formula:"1844-1900 — la morte di Dio, l'oltre-uomo, l'eterno ritorno, la volontà di potenza"}
      ]},
      { argomento:"Filosofia del Novecento", formule:[
        {nome:"Husserl", formula:"1859-1938 — la fenomenologia, il ritorno 'alle cose stesse', l'epoché fenomenologica"},
        {nome:"Freud", formula:"1856-1939 — la psicoanalisi, l'inconscio, Es/Io/Super-io"},
        {nome:"Heidegger", formula:"1889-1976 — l'esistenzialismo, l'essere-per-la-morte, l'Esserci (Dasein)"},
        {nome:"Croce e Gentile", formula:"neoidealismo italiano — lo spirito come unica realtà (Croce: storicismo; Gentile: attualismo)"},
        {nome:"Wittgenstein", formula:"1889-1951 — 'i limiti del mio linguaggio sono i limiti del mio mondo', filosofia del linguaggio"},
        {nome:"Scuola di Francoforte", formula:"Horkheimer, Adorno — teoria critica della società, critica all'industria culturale"},
        {nome:"Hannah Arendt", formula:"1906-1975 — la banalità del male, le origini del totalitarismo"}
      ]}
    ],
    "Storia (superiori)": [
      { argomento:"Civiltà antiche e Grecia", formule:[
        {nome:"Civiltà mesopotamiche", formula:"III millennio a.C. — Sumeri, Babilonesi, Assiri: scrittura cuneiforme, prime leggi (Hammurabi)"},
        {nome:"Egitto antico", formula:"III millennio-I millennio a.C. — faraoni, geroglifici, piramidi"},
        {nome:"Nascita delle poleis greche", formula:"VIII-VI sec. a.C. — Atene (democrazia) e Sparta (oligarchia militare)"},
        {nome:"Guerre persiane", formula:"492-479 a.C. — Maratona (490), Termopili e Salamina (480): vittoria greca"},
        {nome:"Guerra del Peloponneso", formula:"431-404 a.C. — Atene contro Sparta, vittoria spartana, crisi delle poleis"},
        {nome:"Alessandro Magno ed ellenismo", formula:"336-323 a.C. — conquista dell'impero persiano, diffusione della cultura greca"}
      ]},
      { argomento:"Roma antica", formule:[
        {nome:"Fondazione di Roma", formula:"753 a.C. (tradizionale) — monarchia (753-509 a.C.)"},
        {nome:"Nascita della Repubblica", formula:"509 a.C. — cacciata dell'ultimo re, potere a consoli e senato"},
        {nome:"Guerre puniche", formula:"264-146 a.C. — Roma contro Cartagine (Annibale nella seconda), Roma domina il Mediterraneo"},
        {nome:"Fine della Repubblica", formula:"I sec. a.C. — Cesare, guerra civile, 44 a.C. assassinio di Cesare"},
        {nome:"Nascita dell'Impero", formula:"27 a.C. — Ottaviano Augusto, primo imperatore, inizio del principato"},
        {nome:"Editto di Milano", formula:"313 d.C. — Costantino concede libertà di culto ai cristiani"},
        {nome:"Caduta dell'Impero Romano d'Occidente", formula:"476 d.C. — deposizione di Romolo Augustolo da parte di Odoacre"}
      ]},
      { argomento:"Alto Medioevo", formule:[
        {nome:"Regni romano-barbarici", formula:"V-VI sec. — Ostrogoti, Longobardi si insediano in Italia"},
        {nome:"Feudalesimo", formula:"vassallaggio, beneficio (feudo) in cambio di fedeltà e servizio militare"},
        {nome:"Impero Carolingio", formula:"800 d.C. — incoronazione di Carlo Magno a imperatore da parte del Papa"},
        {nome:"Sacro Romano Impero", formula:"962 d.C. — Ottone I incoronato, unione tra Impero e Chiesa"}
      ]},
      { argomento:"Basso Medioevo", formule:[
        {nome:"Le Crociate", formula:"1096-1291 — spedizioni militari cristiane per la Terra Santa"},
        {nome:"Nascita dei Comuni", formula:"XI-XII sec. — città italiane autonome, borghesia mercantile"},
        {nome:"Scomunica e lotta per le investiture", formula:"XI sec. — conflitto tra Papato e Impero (Canossa, 1077)"},
        {nome:"Peste nera", formula:"1347-1351 — epidemia che uccide tra un terzo e la metà della popolazione europea (stime moderne)"},
        {nome:"Guerra dei Cent'anni", formula:"1337-1453 — Francia contro Inghilterra"},
        {nome:"Caduta di Costantinopoli", formula:"1453 — fine dell'Impero Romano d'Oriente (bizantino), convenzionalmente fine del Medioevo"}
      ]},
      { argomento:"Età moderna — scoperte e riforma", formule:[
        {nome:"Scoperta dell'America", formula:"1492 — Cristoforo Colombo arriva nel continente americano"},
        {nome:"Riforma protestante", formula:"1517 — Lutero e le 95 tesi, nascita del protestantesimo"},
        {nome:"Controriforma cattolica", formula:"Concilio di Trento (1545-1563) — risposta della Chiesa cattolica alla Riforma"},
        {nome:"Guerra dei Trent'anni", formula:"1618-1648 — conflitto religioso e politico europeo, pace di Vestfalia"}
      ]},
      { argomento:"Età moderna — assolutismo e rivoluzioni", formule:[
        {nome:"Assolutismo francese", formula:"Luigi XIV (1643-1715), 'lo Stato sono io', Versailles"},
        {nome:"Rivoluzione inglese", formula:"1642-1689 — guerra civile, Glorious Revolution, monarchia costituzionale"},
        {nome:"Rivoluzione americana", formula:"1776 — Dichiarazione d'Indipendenza degli Stati Uniti"},
        {nome:"Rivoluzione francese", formula:"1789 — presa della Bastiglia, fine dell'Ancien Régime, Dichiarazione dei diritti dell'uomo"},
        {nome:"Età napoleonica", formula:"1799-1815 — Napoleone console poi imperatore (1804), sconfitta a Waterloo (1815)"},
        {nome:"Congresso di Vienna", formula:"1814-1815 — Restaurazione dell'ordine europeo pre-napoleonico"}
      ]},
      { argomento:"Ottocento — Risorgimento e questione sociale", formule:[
        {nome:"Moti del 1820-21 e 1830-31", formula:"insurrezioni liberali represse dalle potenze della Restaurazione"},
        {nome:"Moti del 1848", formula:"'Primavera dei popoli' — rivoluzioni liberali e nazionali in tutta Europa"},
        {nome:"Unità d'Italia", formula:"1861 — proclamazione del Regno d'Italia, Vittorio Emanuele II re"},
        {nome:"Unità di Germania", formula:"1871 — Bismarck, proclamazione dell'Impero tedesco"},
        {nome:"Rivoluzione industriale", formula:"dalla fine del XVIII sec. — macchina a vapore, fabbriche, nascita del proletariato"},
        {nome:"Imperialismo e colonialismo", formula:"fine Ottocento — spartizione dell'Africa e dell'Asia tra le potenze europee"}
      ]},
      { argomento:"Novecento — le guerre mondiali", formule:[
        {nome:"Prima guerra mondiale", formula:"1914-1918 — Triplice Alleanza contro Triplice Intesa, guerra di trincea"},
        {nome:"Rivoluzione russa", formula:"1917 — rivoluzione di febbraio e di ottobre, presa del potere bolscevico (Lenin)"},
        {nome:"Fine della Prima guerra mondiale", formula:"1918 — Trattato di Versailles, umiliazione della Germania"},
        {nome:"Fascismo in Italia", formula:"1922 — marcia su Roma, Mussolini al potere; 1925 inizio della dittatura"},
        {nome:"Crisi del 1929", formula:"crollo di Wall Street, Grande Depressione mondiale"},
        {nome:"Nazismo in Germania", formula:"1933 — Hitler cancelliere, leggi razziali di Norimberga (1935)"},
        {nome:"Seconda guerra mondiale", formula:"1939-1945 — invasione della Polonia (1939), Shoah, bombe atomiche (1945)"},
        {nome:"Resistenza italiana", formula:"1943-1945 — lotta partigiana contro nazifascismo dopo l'8 settembre 1943"}
      ]},
      { argomento:"Novecento — dopoguerra e mondo contemporaneo", formule:[
        {nome:"Nascita della Repubblica Italiana", formula:"2 giugno 1946 — referendum istituzionale, fine della monarchia"},
        {nome:"Guerra fredda", formula:"1947-1989 — contrapposizione USA-URSS, blocco occidentale/orientale"},
        {nome:"Nascita dell'ONU", formula:"1945 — organizzazione per la pace e la cooperazione internazionale"},
        {nome:"Decolonizzazione", formula:"dagli anni '50 — indipendenza delle colonie africane e asiatiche"},
        {nome:"Caduta del Muro di Berlino", formula:"9 novembre 1989 — simbolo della fine della Guerra fredda"},
        {nome:"Dissoluzione dell'URSS", formula:"1991 — fine dell'Unione Sovietica"},
        {nome:"Nascita dell'Unione Europea", formula:"1993 (Trattato di Maastricht) — dall'iniziale Comunità Economica Europea (1957)"}
      ]}
    ]
  };

  /* ---- FORMULARI: ampliamenti (scienze e matematica) ---- */
  const FORMULARI_EXTRA_1 = {
    "Matematica (medie)": [
      { argomento:"Calcolo letterale — monomi e polinomi", formule:[
        {nome:"Monomio", formula:"coefficiente × parte letterale, es. 3a²b — grado = somma degli esponenti (qui 3)"},
        {nome:"Somma di monomi simili", formula:"3a²b + 5a²b = 8a²b (si sommano i coefficienti, la parte letterale resta)"},
        {nome:"Prodotto di monomi", formula:"(2a²)·(3a³b) = 6a⁵b (si moltiplicano i coefficienti e si sommano gli esponenti delle stesse lettere)"},
        {nome:"Potenza di un monomio", formula:"(2a²b)³ = 8a⁶b³"},
        {nome:"Polinomio", formula:"somma di monomi; grado = grado massimo dei suoi monomi"},
        {nome:"Prodotto di un monomio per un polinomio", formula:"a·(b + c) = ab + ac"},
        {nome:"Quadrato di un binomio", formula:"(a + b)² = a² + 2ab + b²"},
        {nome:"Prodotto di somma per differenza", formula:"(a + b)(a − b) = a² − b²"}
      ]},
      { argomento:"Equazioni di primo grado", formule:[
        {nome:"Forma normale", formula:"ax + b = 0, con a ≠ 0 → x = −b/a"},
        {nome:"Primo principio di equivalenza", formula:"si può sommare o sottrarre la stessa quantità ai due membri"},
        {nome:"Secondo principio di equivalenza", formula:"si possono moltiplicare o dividere i due membri per la stessa quantità diversa da zero"},
        {nome:"Esempio", formula:"3x + 5 = 20 → 3x = 15 → x = 5"},
        {nome:"Equazione impossibile", formula:"0·x = k, con k ≠ 0: nessuna soluzione"},
        {nome:"Equazione indeterminata", formula:"0·x = 0: infinite soluzioni (ogni numero va bene)"}
      ]},
      { argomento:"Volumi dei solidi", formule:[
        {nome:"Cubo", formula:"V = l³ — superficie totale S = 6l²"},
        {nome:"Parallelepipedo rettangolo", formula:"V = a · b · c — S = 2(ab + ac + bc)"},
        {nome:"Prisma retto", formula:"V = Area di base · altezza"},
        {nome:"Piramide", formula:"V = (Area di base · altezza) / 3"},
        {nome:"Cilindro", formula:"V = π r² h — superficie laterale = 2π r h"},
        {nome:"Cono", formula:"V = (π r² h) / 3 — apotema a = √(r² + h²), sup. laterale = π r a"},
        {nome:"Sfera", formula:"V = (4/3) π r³ — superficie S = 4π r²"}
      ]},
      { argomento:"Statistica e probabilità", formule:[
        {nome:"Media aritmetica", formula:"somma dei valori : numero dei valori"},
        {nome:"Moda", formula:"il valore che si presenta più spesso"},
        {nome:"Mediana", formula:"il valore centrale dei dati messi in ordine (se sono pari: la media dei due centrali)"},
        {nome:"Frequenza relativa", formula:"frequenza assoluta : numero totale dei dati (si può esprimere in %)"},
        {nome:"Probabilità di un evento", formula:"P = casi favorevoli / casi possibili (0 ≤ P ≤ 1)"},
        {nome:"Evento impossibile / certo", formula:"P = 0 / P = 1"},
        {nome:"Eventi indipendenti", formula:"P(A e B) = P(A) · P(B)"}
      ]},
      { argomento:"Il piano cartesiano e le funzioni", formule:[
        {nome:"Punto nel piano", formula:"P(x ; y): x = ascissa (asse orizzontale), y = ordinata (asse verticale)"},
        {nome:"Quadranti", formula:"I: (+,+) — II: (−,+) — III: (−,−) — IV: (+,−)"},
        {nome:"Proporzionalità diretta", formula:"y = k·x — il grafico è una retta per l'origine"},
        {nome:"Proporzionalità inversa", formula:"y = k/x (x·y = costante) — il grafico è un'iperbole"},
        {nome:"Distanza tra due punti con stessa ordinata", formula:"d = |x₂ − x₁|"},
        {nome:"Funzione lineare", formula:"y = m·x + q (m = pendenza, q = intersezione con l'asse y)"}
      ]}
    ],
    "Geografia (medie)": [
      { argomento:"Climi e biomi", formule:[
        {nome:"Clima", formula:"insieme delle condizioni atmosferiche medie di un luogo su molti anni (diverso dal tempo meteorologico, che è quello di un momento)"},
        {nome:"Fattori del clima", formula:"latitudine, altitudine, distanza dal mare, correnti marine, venti, rilievi"},
        {nome:"Clima equatoriale", formula:"caldo e piovoso tutto l'anno → foresta pluviale"},
        {nome:"Clima desertico", formula:"pochissima pioggia, forte escursione termica giorno/notte → deserto"},
        {nome:"Clima mediterraneo", formula:"estati calde e secche, inverni miti e piovosi → macchia mediterranea"},
        {nome:"Clima temperato", formula:"quattro stagioni marcate → foreste di latifoglie"},
        {nome:"Clima polare", formula:"molto freddo tutto l'anno → tundra e ghiacci"}
      ]},
      { argomento:"Popolazione e migrazioni", formule:[
        {nome:"Densità di popolazione", formula:"abitanti / superficie in km² (ab/km²)"},
        {nome:"Tasso di natalità", formula:"nati vivi in un anno ogni 1000 abitanti"},
        {nome:"Tasso di mortalità", formula:"morti in un anno ogni 1000 abitanti"},
        {nome:"Saldo naturale", formula:"nati − morti"},
        {nome:"Migrazione", formula:"spostamento di persone da un luogo a un altro: emigrazione (si lascia un paese), immigrazione (si arriva in un paese)"},
        {nome:"Cause delle migrazioni", formula:"lavoro, guerre e persecuzioni, povertà, clima e disastri ambientali, ricongiungimento familiare"},
        {nome:"Rifugiato", formula:"chi lascia il proprio paese per fuggire da persecuzioni o guerre (Convenzione di Ginevra, 1951)"}
      ]},
      { argomento:"Economia e settori produttivi", formule:[
        {nome:"Settore primario", formula:"agricoltura, allevamento, pesca, silvicoltura, estrazione di materie prime"},
        {nome:"Settore secondario", formula:"industria: trasformazione delle materie prime in prodotti"},
        {nome:"Settore terziario", formula:"servizi: commercio, trasporti, turismo, scuola, sanità, banche"},
        {nome:"PIL", formula:"Prodotto Interno Lordo = valore dei beni e servizi prodotti da un paese in un anno"},
        {nome:"PIL pro capite", formula:"PIL : numero di abitanti"},
        {nome:"Paesi sviluppati e in via di sviluppo", formula:"distinti per reddito, istruzione, sanità, aspettativa di vita"}
      ]},
      { argomento:"L'Unione Europea", formule:[
        {nome:"Origini", formula:"1957 Trattati di Roma (CEE) → 1992-93 Trattato di Maastricht → Unione Europea"},
        {nome:"Istituzioni principali", formula:"Parlamento europeo, Consiglio dell'UE, Commissione europea, Consiglio europeo, Corte di giustizia"},
        {nome:"Quattro libertà", formula:"libera circolazione di merci, persone, servizi e capitali"},
        {nome:"Euro", formula:"moneta unica in circolazione dal 2002 (adottata da una parte degli Stati membri)"},
        {nome:"Spazio Schengen", formula:"area senza controlli sistematici alle frontiere interne tra i paesi aderenti"},
        {nome:"Cittadinanza europea", formula:"ogni cittadino di uno Stato membro è anche cittadino dell'Unione"}
      ]},
      { argomento:"Globalizzazione e organizzazioni internazionali", formule:[
        {nome:"Globalizzazione", formula:"crescente interdipendenza economica, culturale e politica tra i paesi del mondo"},
        {nome:"ONU", formula:"fondata nel 1945 per mantenere la pace e promuovere cooperazione e diritti umani"},
        {nome:"UNESCO", formula:"agenzia ONU per educazione, scienza e cultura (tutela il patrimonio mondiale)"},
        {nome:"OMS", formula:"Organizzazione mondiale della sanità"},
        {nome:"FAO", formula:"agenzia ONU per l'alimentazione e l'agricoltura"},
        {nome:"Agenda 2030", formula:"17 obiettivi di sviluppo sostenibile adottati dall'ONU nel 2015"}
      ]}
    ],
    "Chimica (superiori)": [
      { argomento:"Il legame chimico", formule:[
        {nome:"Regola dell'ottetto", formula:"gli atomi tendono ad avere 8 elettroni nel livello più esterno"},
        {nome:"Legame ionico", formula:"trasferimento di elettroni tra metallo e non metallo → ioni di carica opposta che si attraggono (es. NaCl)"},
        {nome:"Legame covalente", formula:"condivisione di coppie di elettroni tra non metalli (es. H₂O, CO₂)"},
        {nome:"Legame covalente polare", formula:"la coppia è spostata verso l'atomo più elettronegativo (es. H–Cl)"},
        {nome:"Legame metallico", formula:"cationi in un 'mare' di elettroni delocalizzati → conducibilità e malleabilità"},
        {nome:"Legame a idrogeno", formula:"attrazione tra H legato a O, N o F e un atomo molto elettronegativo di un'altra molecola (spiega le proprietà dell'acqua)"},
        {nome:"Geometria molecolare (VSEPR)", formula:"CH₄ tetraedrica (109,5°) — NH₃ piramidale — H₂O angolare (≈104,5°) — CO₂ lineare (180°)"}
      ]},
      { argomento:"Nomenclatura dei composti inorganici", formule:[
        {nome:"Ossido", formula:"metallo/non metallo + O (es. Na₂O ossido di sodio, CO₂ diossido di carbonio)"},
        {nome:"Idrossido", formula:"ossido basico + H₂O → M(OH)ₙ (es. NaOH idrossido di sodio)"},
        {nome:"Acido (idracido)", formula:"H + non metallo (es. HCl acido cloridrico)"},
        {nome:"Acido (ossiacido)", formula:"ossido acido + H₂O (es. H₂SO₄ acido solforico, HNO₃ acido nitrico)"},
        {nome:"Sale", formula:"acido + base → sale + acqua (es. HCl + NaOH → NaCl + H₂O)"},
        {nome:"Numero di ossidazione", formula:"carica ipotetica che avrebbe l'atomo se gli elettroni di legame fossero assegnati all'atomo più elettronegativo; la somma in un composto neutro è 0"}
      ]},
      { argomento:"Termodinamica e cinetica chimica", formule:[
        {nome:"Entalpia di reazione", formula:"ΔH < 0 reazione esotermica (cede calore); ΔH > 0 endotermica (assorbe calore)"},
        {nome:"Legge di Hess", formula:"ΔH totale = somma dei ΔH degli stadi (non dipende dal cammino)"},
        {nome:"Energia libera di Gibbs", formula:"ΔG = ΔH − T·ΔS — la reazione è spontanea se ΔG < 0"},
        {nome:"Velocità di reazione", formula:"v = variazione di concentrazione / tempo (es. mol/(L·s))"},
        {nome:"Legge cinetica", formula:"v = k·[A]ᵐ·[B]ⁿ (k = costante di velocità; gli ordini m, n si trovano sperimentalmente)"},
        {nome:"Fattori che aumentano la velocità", formula:"concentrazione, temperatura, superficie di contatto, catalizzatore (abbassa l'energia di attivazione)"}
      ]},
      { argomento:"L'equilibrio chimico", formule:[
        {nome:"Reazione all'equilibrio", formula:"aA + bB ⇌ cC + dD (velocità diretta = velocità inversa)"},
        {nome:"Costante di equilibrio", formula:"Kc = [C]ᶜ·[D]ᵈ / ([A]ᵃ·[B]ᵇ)"},
        {nome:"Significato di K", formula:"K > 1 favoriti i prodotti; K < 1 favoriti i reagenti"},
        {nome:"Principio di Le Châtelier", formula:"se si perturba un sistema all'equilibrio, esso si sposta in modo da contrastare la perturbazione"},
        {nome:"Effetto della temperatura", formula:"aumentandola, l'equilibrio si sposta verso la reazione endotermica"},
        {nome:"Effetto della pressione (gas)", formula:"aumentandola, l'equilibrio si sposta dove ci sono meno moli gassose"}
      ]},
      { argomento:"Elettrochimica", formule:[
        {nome:"Ossidazione e riduzione", formula:"ossidazione = perdita di elettroni; riduzione = acquisto di elettroni"},
        {nome:"Ossidante e riducente", formula:"l'ossidante si riduce; il riducente si ossida"},
        {nome:"Pila (cella galvanica)", formula:"reazione redox spontanea → corrente elettrica; anodo (−) = ossidazione, catodo (+) = riduzione"},
        {nome:"Pila Daniell", formula:"Zn → Zn²⁺ + 2e⁻ (anodo); Cu²⁺ + 2e⁻ → Cu (catodo); E° = 1,10 V"},
        {nome:"Potenziale della pila", formula:"E° = E°(catodo) − E°(anodo)"},
        {nome:"Elettrolisi", formula:"corrente elettrica forza una reazione non spontanea (es. scomposizione dell'acqua)"},
        {nome:"Legge di Faraday", formula:"massa depositata = (M · I · t) / (n · F), con F ≈ 96 485 C/mol"}
      ]},
      { argomento:"Chimica organica di base", formule:[
        {nome:"Alcani", formula:"CₙH₂ₙ₊₂ (solo legami singoli): metano CH₄, etano C₂H₆, propano C₃H₈, butano C₄H₁₀"},
        {nome:"Alcheni", formula:"CₙH₂ₙ (un doppio legame): etene C₂H₄"},
        {nome:"Alchini", formula:"CₙH₂ₙ₋₂ (un triplo legame): etino C₂H₂"},
        {nome:"Gruppi funzionali", formula:"alcol –OH; aldeide –CHO; chetone >C=O; acido carbossilico –COOH; ammina –NH₂"},
        {nome:"Isomeri", formula:"composti con stessa formula molecolare ma diversa struttura"},
        {nome:"Idrocarburi aromatici", formula:"contengono l'anello benzenico C₆H₆"}
      ]},
      { argomento:"Chimica nucleare", formule:[
        {nome:"Decadimento alfa (α)", formula:"emissione di un nucleo di elio ⁴₂He: Z diminuisce di 2, A di 4"},
        {nome:"Decadimento beta meno (β⁻)", formula:"un neutrone diventa protone ed emette un elettrone: Z aumenta di 1, A invariato"},
        {nome:"Raggi gamma (γ)", formula:"radiazione elettromagnetica molto energetica, non cambia Z né A"},
        {nome:"Legge del decadimento", formula:"N(t) = N₀ · (1/2)^(t / t½)"},
        {nome:"Tempo di dimezzamento (t½)", formula:"tempo dopo il quale la metà dei nuclei si è trasformata"},
        {nome:"Fissione e fusione", formula:"fissione = scissione di un nucleo pesante (centrali nucleari); fusione = unione di nuclei leggeri (Sole)"}
      ]}
    ],
    "Scienze della Terra (superiori)": [
      { argomento:"L'atmosfera e i fenomeni meteorologici", formule:[
        {nome:"Composizione dell'aria secca", formula:"≈ 78% azoto (N₂), 21% ossigeno (O₂), 0,9% argon, 0,04% CO₂"},
        {nome:"Strati dell'atmosfera", formula:"troposfera (meteo) → stratosfera (ozono) → mesosfera → termosfera → esosfera"},
        {nome:"Pressione atmosferica", formula:"al livello del mare ≈ 1013 hPa (1 atm); diminuisce con la quota"},
        {nome:"Alta pressione (anticiclone)", formula:"aria che scende, tempo stabile e sereno"},
        {nome:"Bassa pressione (ciclone)", formula:"aria che sale, nuvole e precipitazioni"},
        {nome:"Umidità relativa", formula:"rapporto tra il vapore presente e quello massimo possibile a quella temperatura (%)"},
        {nome:"Effetto serra", formula:"gas come CO₂, CH₄ e vapore acqueo trattengono parte del calore terrestre; l'aumento dei gas serra di origine umana provoca il riscaldamento globale"}
      ]},
      { argomento:"Vulcani e terremoti", formule:[
        {nome:"Vulcano effusivo", formula:"magma fluido (basico), lave che scorrono (es. Etna, Hawaii)"},
        {nome:"Vulcano esplosivo", formula:"magma viscoso (acido), eruzioni violente con nubi di cenere (es. Vesuvio)"},
        {nome:"Distribuzione", formula:"vulcani e terremoti si concentrano ai margini delle placche (es. Cintura di fuoco del Pacifico)"},
        {nome:"Ipocentro ed epicentro", formula:"ipocentro = punto di origine del sisma in profondità; epicentro = punto in superficie sopra di esso"},
        {nome:"Magnitudo", formula:"misura l'energia rilasciata (scala Richter / magnitudo momento); ogni punto in più ≈ 32 volte più energia"},
        {nome:"Intensità", formula:"misura gli effetti in un luogo (scala Mercalli)"}
      ]}
    ],
    "Informatica (superiori)": [
      { argomento:"Reti di computer", formule:[
        {nome:"Modello a strati (TCP/IP)", formula:"applicazione (HTTP, e-mail) → trasporto (TCP, UDP) → rete (IP) → collegamento (Ethernet, Wi-Fi)"},
        {nome:"Indirizzo IP", formula:"identifica un dispositivo in rete: IPv4 = 32 bit (es. 192.168.1.10), IPv6 = 128 bit"},
        {nome:"DNS", formula:"traduce un nome di dominio (es. esempio.it) nell'indirizzo IP"},
        {nome:"Protocollo HTTP / HTTPS", formula:"protocollo del web; HTTPS = HTTP cifrato con TLS"},
        {nome:"Topologie di rete", formula:"stella, bus, anello, maglia"},
        {nome:"LAN / WAN", formula:"rete locale (casa, scuola) / rete geografica (Internet)"},
        {nome:"Router e switch", formula:"il router collega reti diverse; lo switch collega dispositivi nella stessa rete"}
      ]},
      { argomento:"Basi di dati", formule:[
        {nome:"Database relazionale", formula:"dati organizzati in tabelle (righe = record, colonne = campi)"},
        {nome:"Chiave primaria", formula:"campo (o insieme di campi) che identifica in modo univoco ogni record"},
        {nome:"Chiave esterna", formula:"campo che fa riferimento alla chiave primaria di un'altra tabella (collegamento tra tabelle)"},
        {nome:"SQL — leggere dati", formula:"SELECT campo FROM tabella WHERE condizione ORDER BY campo;"},
        {nome:"SQL — inserire / modificare / cancellare", formula:"INSERT INTO … VALUES …; UPDATE … SET … WHERE …; DELETE FROM … WHERE …;"},
        {nome:"Relazioni tra tabelle", formula:"uno-a-uno, uno-a-molti, molti-a-molti"}
      ]},
      { argomento:"Strutture dati fondamentali", formule:[
        {nome:"Array (vettore)", formula:"sequenza di elementi dello stesso tipo, accessibili tramite indice"},
        {nome:"Lista collegata", formula:"elementi (nodi) collegati da puntatori: inserimento facile, accesso per indice lento"},
        {nome:"Pila (stack)", formula:"LIFO: l'ultimo a entrare è il primo a uscire (push, pop)"},
        {nome:"Coda (queue)", formula:"FIFO: il primo a entrare è il primo a uscire (enqueue, dequeue)"},
        {nome:"Albero", formula:"nodi collegati in gerarchia: radice, figli, foglie"},
        {nome:"Tabella hash", formula:"associa chiavi a valori con accesso in media O(1)"}
      ]},
      { argomento:"Linguaggi di programmazione", formule:[
        {nome:"Compilato / interpretato", formula:"un compilatore traduce tutto il programma prima dell'esecuzione (C, C++); un interprete lo esegue riga per riga (Python)"},
        {nome:"Variabile", formula:"nome che indica un'area di memoria che contiene un valore"},
        {nome:"Tipi di dato comuni", formula:"intero, reale (float), stringa, booleano"},
        {nome:"Strutture di controllo", formula:"sequenza, selezione (if/else), iterazione (for, while)"},
        {nome:"Funzione", formula:"blocco di codice con un nome, che può ricevere parametri e restituire un valore"},
        {nome:"Paradigmi", formula:"procedurale, orientato agli oggetti (classi e oggetti), funzionale"}
      ]},
      { argomento:"Sicurezza informatica", formule:[
        {nome:"Triade CIA", formula:"Confidenzialità, Integrità, Disponibilità (Availability)"},
        {nome:"Crittografia simmetrica", formula:"una sola chiave per cifrare e decifrare (es. AES)"},
        {nome:"Crittografia asimmetrica", formula:"coppia di chiavi: pubblica (cifra) e privata (decifra) (es. RSA)"},
        {nome:"Hash", formula:"funzione che trasforma un dato in un'impronta di lunghezza fissa; non è reversibile (usata per le password)"},
        {nome:"Phishing", formula:"messaggio falso che induce a rivelare dati personali o password"},
        {nome:"Malware", formula:"software dannoso: virus, worm, trojan, ransomware, spyware"},
        {nome:"Buone pratiche", formula:"password lunghe e diverse, autenticazione a due fattori, aggiornamenti, backup"}
      ]}
    ],
    "Fisica (superiori)": [
      { argomento:"Relatività ristretta", formule:[
        {nome:"Postulati", formula:"1) le leggi della fisica sono uguali in tutti i sistemi inerziali; 2) la velocità della luce nel vuoto c ≈ 3·10⁸ m/s è la stessa per tutti gli osservatori"},
        {nome:"Fattore di Lorentz", formula:"γ = 1 / √(1 − v²/c²)"},
        {nome:"Dilatazione dei tempi", formula:"Δt = γ · Δt₀ (un orologio in moto va più lento)"},
        {nome:"Contrazione delle lunghezze", formula:"L = L₀ / γ (nella direzione del moto)"},
        {nome:"Equivalenza massa-energia", formula:"E = m·c²"},
        {nome:"Energia relativistica", formula:"E = γ·m·c²; energia a riposo E₀ = m·c²"}
      ]},
      { argomento:"Fisica quantistica", formule:[
        {nome:"Energia di un fotone", formula:"E = h·f = h·c/λ (h ≈ 6,626·10⁻³⁴ J·s)"},
        {nome:"Effetto fotoelettrico", formula:"Ec max = h·f − W (W = lavoro di estrazione del metallo)"},
        {nome:"Lunghezza d'onda di De Broglie", formula:"λ = h / (m·v) = h / p"},
        {nome:"Principio di indeterminazione di Heisenberg", formula:"Δx · Δp ≥ h / 4π"},
        {nome:"Livelli energetici dell'atomo", formula:"un atomo emette/assorbe un fotone di energia pari alla differenza tra due livelli: hf = E₂ − E₁"},
        {nome:"Dualismo onda-particella", formula:"la luce e la materia mostrano sia comportamento ondulatorio sia corpuscolare"}
      ]}
    ],
    "Matematica (superiori)": [
      { argomento:"Numeri complessi", formule:[
        {nome:"Unità immaginaria", formula:"i² = −1"},
        {nome:"Forma algebrica", formula:"z = a + ib (a = parte reale, b = parte immaginaria)"},
        {nome:"Somma", formula:"(a + ib) + (c + id) = (a + c) + i(b + d)"},
        {nome:"Prodotto", formula:"(a + ib)(c + id) = (ac − bd) + i(ad + bc)"},
        {nome:"Coniugato", formula:"z̄ = a − ib; z · z̄ = a² + b²"},
        {nome:"Modulo", formula:"|z| = √(a² + b²)"},
        {nome:"Forma trigonometrica", formula:"z = ρ(cos θ + i sin θ)"},
        {nome:"Formula di De Moivre", formula:"zⁿ = ρⁿ (cos nθ + i sin nθ)"}
      ]},
      { argomento:"Calcolo combinatorio", formule:[
        {nome:"Fattoriale", formula:"n! = n·(n−1)·…·2·1 ; 0! = 1"},
        {nome:"Permutazioni semplici", formula:"Pₙ = n!"},
        {nome:"Disposizioni semplici", formula:"Dₙ,ₖ = n! / (n − k)!"},
        {nome:"Disposizioni con ripetizione", formula:"D′ₙ,ₖ = nᵏ"},
        {nome:"Combinazioni semplici", formula:"Cₙ,ₖ = n! / (k!·(n − k)!) = (n k)"},
        {nome:"Coefficiente binomiale e Tartaglia", formula:"(a + b)ⁿ = Σ (n k)·aⁿ⁻ᵏ·bᵏ"},
        {nome:"Permutazioni con ripetizione", formula:"n! / (k₁!·k₂!·…)"}
      ]}
    ],
    "Scienze naturali / Biologia (superiori)": [
      { argomento:"Il corpo umano — apparati e sistemi", formule:[
        {nome:"Apparato digerente", formula:"bocca → faringe → esofago → stomaco → intestino tenue (assorbimento) → intestino crasso (acqua)"},
        {nome:"Apparato respiratorio", formula:"vie aeree → bronchi → alveoli polmonari (scambio O₂/CO₂ per diffusione)"},
        {nome:"Apparato circolatorio", formula:"cuore a 4 cavità; piccola circolazione (cuore–polmoni), grande circolazione (cuore–corpo)"},
        {nome:"Sistema nervoso", formula:"centrale (encefalo + midollo spinale) e periferico; l'unità è il neurone"},
        {nome:"Sistema endocrino", formula:"ghiandole che producono ormoni (insulina, tiroxina, adrenalina…)"},
        {nome:"Sistema immunitario", formula:"difese aspecifiche (barriere, infiammazione) e specifiche (linfociti B e T, anticorpi)"},
        {nome:"Apparato escretore", formula:"il rene filtra il sangue (nefroni) e produce l'urina"},
        {nome:"Omeostasi", formula:"mantenimento delle condizioni interne stabili (temperatura, glicemia, pH) tramite feedback negativo"}
      ]},
      { argomento:"Biotecnologie", formule:[
        {nome:"DNA ricombinante", formula:"un gene di un organismo viene inserito nel DNA di un altro usando enzimi di restrizione e ligasi"},
        {nome:"PCR", formula:"reazione a catena della polimerasi: amplifica un frammento di DNA in milioni di copie"},
        {nome:"Elettroforesi su gel", formula:"separa frammenti di DNA in base alla lunghezza"},
        {nome:"CRISPR-Cas9", formula:"tecnica di editing genomico che taglia il DNA in un punto scelto"},
        {nome:"OGM", formula:"organismo il cui genoma è stato modificato con tecniche di ingegneria genetica"},
        {nome:"Clonazione", formula:"produzione di un organismo geneticamente identico a quello donatore"},
        {nome:"Cellule staminali", formula:"cellule non specializzate in grado di dare origine a diversi tipi cellulari"}
      ]}
    ]
  };

  /* ---- FORMULARI: ampliamenti (lingue, latino, greco, primaria) ---- */
  const FORMULARI_EXTRA_2 = {
    "Grammatica inglese (medie e superiori)": [
      { argomento:"Comparativi e superlativi", formule:[
        {nome:"Aggettivi corti (1 sillaba)", formula:"comparativo: aggettivo + -er (taller than); superlativo: the + aggettivo + -est (the tallest)"},
        {nome:"Aggettivi lunghi (2+ sillabe)", formula:"more + aggettivo + than (more interesting than); the most + aggettivo (the most interesting)"},
        {nome:"Aggettivi in -y", formula:"y → i: happy → happier → the happiest"},
        {nome:"Raddoppio della consonante", formula:"big → bigger → the biggest"},
        {nome:"Irregolari", formula:"good → better → the best; bad → worse → the worst; far → farther/further → the farthest/furthest"},
        {nome:"Uguaglianza", formula:"as + aggettivo + as (as tall as); negativo: not as … as"}
      ]},
      { argomento:"I pronomi", formule:[
        {nome:"Pronomi personali soggetto", formula:"I, you, he, she, it, we, you, they"},
        {nome:"Pronomi personali complemento", formula:"me, you, him, her, it, us, you, them"},
        {nome:"Aggettivi possessivi", formula:"my, your, his, her, its, our, your, their (+ nome)"},
        {nome:"Pronomi possessivi", formula:"mine, yours, his, hers, ours, yours, theirs (senza nome)"},
        {nome:"Pronomi riflessivi", formula:"myself, yourself, himself, herself, itself, ourselves, yourselves, themselves"},
        {nome:"Pronomi relativi", formula:"who (persone), which (cose), that (persone/cose), whose (possesso)"}
      ]},
      { argomento:"Il periodo ipotetico (conditionals)", formule:[
        {nome:"Zero conditional (verità generale)", formula:"If + present simple, present simple — If you heat ice, it melts."},
        {nome:"First conditional (possibile, futuro)", formula:"If + present simple, will + verbo base — If it rains, I will stay home."},
        {nome:"Second conditional (irreale, presente)", formula:"If + past simple, would + verbo base — If I had time, I would travel."},
        {nome:"Third conditional (irreale, passato)", formula:"If + past perfect, would have + participio — If I had studied, I would have passed."},
        {nome:"Nota", formula:"nel second conditional con 'be' si usa spesso 'were' per tutte le persone: If I were you…"}
      ]},
      { argomento:"Preposizioni di tempo e di luogo", formule:[
        {nome:"at", formula:"orari e punti precisi: at 5 o'clock, at night, at the station"},
        {nome:"on", formula:"giorni e date: on Monday, on 5 May; superfici: on the table"},
        {nome:"in", formula:"mesi, anni, stagioni: in June, in 2024, in winter; spazi chiusi o città: in the room, in Rome"},
        {nome:"for / since", formula:"for + durata (for two hours); since + punto di inizio (since 2010)"},
        {nome:"during / while", formula:"during + nome (during the film); while + frase (while I was reading)"},
        {nome:"between / among", formula:"between = tra due; among = tra molti"}
      ]},
      { argomento:"La forma passiva", formule:[
        {nome:"Formazione", formula:"to be (al tempo giusto) + participio passato"},
        {nome:"Present simple", formula:"The letter is written. (Active: He writes the letter.)"},
        {nome:"Past simple", formula:"The letter was written."},
        {nome:"Present perfect", formula:"The letter has been written."},
        {nome:"Futuro", formula:"The letter will be written."},
        {nome:"Complemento d'agente", formula:"by + agente: The book was written by Orwell."}
      ]},
      { argomento:"Il discorso indiretto (reported speech)", formule:[
        {nome:"Regola generale", formula:"se il verbo introduttivo è al passato, il tempo del discorso diretto 'arretra' di un passo"},
        {nome:"Present simple → past simple", formula:"'I work' → He said (that) he worked."},
        {nome:"Present continuous → past continuous", formula:"'I am working' → She said she was working."},
        {nome:"Past simple → past perfect", formula:"'I went' → He said he had gone."},
        {nome:"will → would; can → could", formula:"'I will come' → She said she would come."},
        {nome:"Indicatori di tempo e luogo", formula:"now → then; today → that day; tomorrow → the next day; here → there"}
      ]}
    ],
    "Tedesco (superiori)": [
      { argomento:"I verbi modali", formule:[
        {nome:"Elenco", formula:"können (potere/sapere), müssen (dovere), wollen (volere), sollen (dovere morale), dürfen (avere il permesso), mögen (piacere)"},
        {nome:"Coniugazione di können", formula:"ich kann, du kannst, er/sie/es kann, wir können, ihr könnt, sie/Sie können"},
        {nome:"Posizione nella frase", formula:"il modale è in seconda posizione, l'infinito va in fondo: Ich muss heute lernen."},
        {nome:"Möchte", formula:"ich möchte, du möchtest, er möchte… (forma di cortesia: 'vorrei')"}
      ]},
      { argomento:"Il Perfekt (passato prossimo)", formule:[
        {nome:"Formazione", formula:"haben o sein (presente, in 2ª posizione) + participio passato (in fondo)"},
        {nome:"Participio dei verbi deboli", formula:"ge- + radice + -t (machen → gemacht)"},
        {nome:"Participio dei verbi forti", formula:"ge- + radice + -en, spesso con cambio vocalico (gehen → gegangen, sehen → gesehen)"},
        {nome:"Quando 'sein'", formula:"verbi di movimento e cambiamento di stato (gehen, kommen, fahren) e sein, bleiben, werden"},
        {nome:"Esempio", formula:"Ich habe Pizza gegessen. / Ich bin nach Hause gegangen."}
      ]},
      { argomento:"Le preposizioni e i casi", formule:[
        {nome:"Con l'accusativo", formula:"durch, für, gegen, ohne, um, bis"},
        {nome:"Con il dativo", formula:"aus, bei, mit, nach, seit, von, zu, gegenüber"},
        {nome:"Con il genitivo", formula:"während, wegen, trotz, statt"},
        {nome:"Wechselpräpositionen (accusativo o dativo)", formula:"an, auf, hinter, in, neben, über, unter, vor, zwischen — accusativo se c'è moto verso un luogo (Wohin?), dativo se si è in un luogo (Wo?)"},
        {nome:"Esempio", formula:"Ich gehe in die Schule (Akk.) — Ich bin in der Schule (Dat.)"}
      ]},
      { argomento:"Le frasi secondarie (Nebensätze)", formule:[
        {nome:"Regola fondamentale", formula:"nella frase secondaria il verbo coniugato va in fondo alla frase"},
        {nome:"weil (perché)", formula:"Ich bleibe zu Hause, weil ich krank bin."},
        {nome:"dass (che)", formula:"Ich glaube, dass er kommt."},
        {nome:"wenn (se / quando)", formula:"Wenn es regnet, bleibe ich zu Hause."},
        {nome:"obwohl (sebbene)", formula:"Er geht, obwohl er müde ist."},
        {nome:"Frase secondaria in prima posizione", formula:"se la secondaria apre la frase, il verbo della principale segue subito la virgola"}
      ]},
      { argomento:"Comparativo e superlativo", formule:[
        {nome:"Comparativo", formula:"aggettivo + -er (schnell → schneller) + als"},
        {nome:"Superlativo", formula:"am + aggettivo + -sten (am schnellsten)"},
        {nome:"Con Umlaut", formula:"alt → älter → am ältesten; groß → größer → am größten"},
        {nome:"Irregolari", formula:"gut → besser → am besten; viel → mehr → am meisten; gern → lieber → am liebsten"},
        {nome:"Uguaglianza", formula:"so + aggettivo + wie (so groß wie)"}
      ]}
    ],
    "Francese (superiori)": [
      { argomento:"Il passé composé", formule:[
        {nome:"Formazione", formula:"avoir o être (al presente) + participio passato"},
        {nome:"Participi dei verbi in -er / -ir / -re", formula:"-é (parlé), -i (fini), -u (vendu)"},
        {nome:"Verbi con 'être'", formula:"i verbi di moto e cambiamento (aller, venir, arriver, partir, naître, mourir…) e tutti i riflessivi; il participio concorda con il soggetto"},
        {nome:"Participi irregolari comuni", formula:"avoir → eu; être → été; faire → fait; prendre → pris; voir → vu; dire → dit"},
        {nome:"Esempio", formula:"J'ai mangé. — Elle est partie. — Ils se sont levés."}
      ]},
      { argomento:"Imparfait e futur simple", formule:[
        {nome:"Imparfait — formazione", formula:"radice della 1ª persona plurale del presente (nous parlons → parl-) + -ais, -ais, -ait, -ions, -iez, -aient"},
        {nome:"Imparfait — eccezione", formula:"être: j'étais, tu étais, il était, nous étions, vous étiez, ils étaient"},
        {nome:"Uso", formula:"azioni abituali o descrittive nel passato, sfondo di una narrazione"},
        {nome:"Futur simple — formazione", formula:"infinito (senza la -e dei verbi in -re) + -ai, -as, -a, -ons, -ez, -ont"},
        {nome:"Futur irregolari", formula:"être → ser-; avoir → aur-; aller → ir-; faire → fer-; pouvoir → pourr-; venir → viendr-"}
      ]},
      { argomento:"I pronomi complemento", formule:[
        {nome:"Complemento oggetto diretto", formula:"me, te, le/la, nous, vous, les — Je le vois."},
        {nome:"Complemento di termine", formula:"me, te, lui, nous, vous, leur — Je lui parle."},
        {nome:"Pronome 'y'", formula:"sostituisce à + cosa/luogo: J'y vais. (Vado lì.)"},
        {nome:"Pronome 'en'", formula:"sostituisce de + cosa, o quantità: J'en veux. (Ne voglio.)"},
        {nome:"Posizione", formula:"prima del verbo coniugato (con passé composé: prima dell'ausiliare)"}
      ]},
      { argomento:"Il congiuntivo (subjonctif présent)", formule:[
        {nome:"Formazione", formula:"radice della 3ª persona plurale del presente (ils parlent → parl-) + -e, -es, -e, -ions, -iez, -ent"},
        {nome:"Si usa dopo", formula:"il faut que, vouloir que, il est important que, bien que, pour que, avant que…"},
        {nome:"Irregolari", formula:"être: sois, sois, soit, soyons, soyez, soient; avoir: aie, aies, ait, ayons, ayez, aient; aller: aille…; faire: fasse…"},
        {nome:"Esempio", formula:"Il faut que tu fasses tes devoirs."}
      ]},
      { argomento:"Comparativi e superlativi", formule:[
        {nome:"Comparativo di maggioranza", formula:"plus + aggettivo + que (plus grand que)"},
        {nome:"Comparativo di minoranza", formula:"moins + aggettivo + que"},
        {nome:"Comparativo di uguaglianza", formula:"aussi + aggettivo + que"},
        {nome:"Superlativo relativo", formula:"le/la/les plus (moins) + aggettivo (le plus grand)"},
        {nome:"Irregolari", formula:"bon → meilleur → le meilleur; bien → mieux → le mieux"}
      ]}
    ],
    "Spagnolo (superiori)": [
      { argomento:"I passati: pretérito perfecto, indefinido, imperfecto", formule:[
        {nome:"Pretérito perfecto", formula:"haber (he, has, ha, hemos, habéis, han) + participio (hablado, comido, vivido) — azione recente o in un periodo non concluso"},
        {nome:"Pretérito indefinido (-ar)", formula:"hablé, hablaste, habló, hablamos, hablasteis, hablaron"},
        {nome:"Pretérito indefinido (-er/-ir)", formula:"comí, comiste, comió, comimos, comisteis, comieron"},
        {nome:"Pretérito imperfecto", formula:"-ar: hablaba, hablabas, hablaba, hablábamos, hablabais, hablaban; -er/-ir: comía, comías, comía, comíamos, comíais, comían"},
        {nome:"Imperfetti irregolari", formula:"ser: era, eras, era…; ir: iba, ibas, iba…; ver: veía…"},
        {nome:"Uso", formula:"indefinido = azione conclusa; imperfecto = azione abituale o descrizione"}
      ]},
      { argomento:"Ser e estar", formule:[
        {nome:"Ser", formula:"identità, origine, professione, caratteristiche permanenti, materiale, ora: Soy italiana. Es alto. Son las tres."},
        {nome:"Estar", formula:"posizione, stati temporanei, emozioni, azione in corso: Estoy en casa. Está cansado. Estoy estudiando."},
        {nome:"Con alcuni aggettivi cambia il senso", formula:"ser aburrido = essere noioso; estar aburrido = essere annoiato"},
        {nome:"Presente di ser", formula:"soy, eres, es, somos, sois, son"},
        {nome:"Presente di estar", formula:"estoy, estás, está, estamos, estáis, están"}
      ]},
      { argomento:"I pronomi complemento", formule:[
        {nome:"Oggetto diretto", formula:"me, te, lo/la, nos, os, los/las"},
        {nome:"Oggetto indiretto", formula:"me, te, le, nos, os, les"},
        {nome:"Le + lo = se lo", formula:"quando due pronomi di terza persona si incontrano, 'le/les' diventa 'se': Se lo doy."},
        {nome:"Posizione", formula:"prima del verbo coniugato; attaccati all'infinito, al gerundio e all'imperativo affermativo (dámelo)"}
      ]},
      { argomento:"Subjuntivo e imperativo", formule:[
        {nome:"Presente de subjuntivo — formazione", formula:"radice della 1ª persona del presente indicativo + desinenze 'opposte': -ar → -e, -es, -e, -emos, -éis, -en; -er/-ir → -a, -as, -a, -amos, -áis, -an"},
        {nome:"Si usa dopo", formula:"deseo, quiero que, ojalá, es posible que, cuando (futuro), para que…"},
        {nome:"Imperativo affermativo (tú)", formula:"3ª persona singolare del presente (habla, come, vive); irregolari: ven, di, haz, ve, pon, sal, sé, ten"},
        {nome:"Imperativo negativo", formula:"no + congiuntivo: no hables, no comas"}
      ]},
      { argomento:"Comparativos y superlativos", formule:[
        {nome:"Maggioranza", formula:"más + aggettivo + que"},
        {nome:"Minoranza", formula:"menos + aggettivo + que"},
        {nome:"Uguaglianza", formula:"tan + aggettivo + como; tanto/a/os/as + nome + como"},
        {nome:"Superlativo relativo", formula:"el/la más + aggettivo + de"},
        {nome:"Irregolari", formula:"bueno → mejor; malo → peor; grande → mayor; pequeño → menor"},
        {nome:"Superlativo assoluto", formula:"aggettivo + -ísimo: muy bonito = bonitísimo"}
      ]}
    ],
    "Latino (superiori)": [
      { argomento:"Sintassi del periodo", formule:[
        {nome:"Cum narrativo", formula:"cum + congiuntivo imperfetto/piuccheperfetto → 'avendo… / quando…' (valore temporale-causale)"},
        {nome:"Ablativo assoluto", formula:"nome + participio concordati in ablativo, senza legame sintattico con la frase: 'Caesare duce' (essendo Cesare il capo); 'urbe capta' (presa la città)"},
        {nome:"Consecutio temporum", formula:"tempo principale (presente/futuro) → congiuntivo presente (contemporaneità), perfetto (anteriorità); tempo storico (passato) → imperfetto (contemporaneità), piuccheperfetto (anteriorità)"},
        {nome:"Ut finale", formula:"ut + congiuntivo = affinché; negativo: ne"},
        {nome:"Ut consecutivo", formula:"ut + congiuntivo = cosicché; negativo: ut non (spesso con 'tam, ita, adeo' nella principale)"},
        {nome:"Periodo ipotetico — realtà", formula:"si + indicativo, indicativo (si hoc dicis, erras)"},
        {nome:"Periodo ipotetico — possibilità", formula:"si + congiuntivo presente/perfetto, congiuntivo presente/perfetto"},
        {nome:"Periodo ipotetico — irrealtà", formula:"si + congiuntivo imperfetto/piuccheperfetto, congiuntivo imperfetto/piuccheperfetto"},
        {nome:"Infinitiva (proposizione infinitiva)", formula:"soggetto in accusativo + verbo all'infinito, dopo verba dicendi e sentiendi: Dico te venire."}
      ]}
    ],
    "Greco (superiori)": [
      { argomento:"Sintassi del periodo", formule:[
        {nome:"Participio congiunto", formula:"concorda con un elemento della frase (soggetto o complemento): temporale, causale, concessivo, finale (futuro), ipotetico"},
        {nome:"Genitivo assoluto", formula:"nome + participio in genitivo, indipendenti dalla frase (equivale all'ablativo assoluto latino)"},
        {nome:"Finali", formula:"ἵνα / ὅπως + congiuntivo (ottativo dopo tempo storico); participio futuro"},
        {nome:"Infinitiva", formula:"dopo verba dicendi/sentiendi: soggetto in accusativo + infinito; oppure ὅτι/ὡς + indicativo"},
        {nome:"Periodo ipotetico della realtà", formula:"εἰ + indicativo, indicativo"},
        {nome:"Periodo ipotetico della possibilità", formula:"εἰ + ottativo, ottativo + ἄν"},
        {nome:"Periodo ipotetico dell'irrealtà", formula:"εἰ + indicativo storico, indicativo storico + ἄν"}
      ]}
    ],
    "Grammatica italiana (medie e superiori)": [
      { argomento:"Le principali figure retoriche", formule:[
        {nome:"Similitudine", formula:"paragone esplicito con 'come', 'simile a': forte come un leone"},
        {nome:"Metafora", formula:"paragone implicito: Achille è un leone"},
        {nome:"Metonimia", formula:"sostituzione per rapporto di vicinanza: bere un bicchiere (= il contenuto)"},
        {nome:"Sineddoche", formula:"la parte per il tutto: un tetto (= una casa)"},
        {nome:"Personificazione", formula:"attribuire qualità umane a cose o animali: il sole sorride"},
        {nome:"Anafora", formula:"ripetizione di una parola all'inizio di più frasi o versi"},
        {nome:"Iperbole", formula:"esagerazione: ti ho aspettato un secolo"},
        {nome:"Ossimoro", formula:"unione di due termini contrari: silenzio assordante"},
        {nome:"Allitterazione", formula:"ripetizione di suoni: nel mezzo del cammin"},
        {nome:"Enjambement", formula:"la frase prosegue al verso successivo"},
        {nome:"Sinestesia", formula:"fusione di sensi diversi: voce calda, colore squillante"}
      ]}
    ],
    "Educazione civica (primaria)": [
      { argomento:"Il Comune e la Costituzione", formule:[
        {nome:"Costituzione", formula:"la legge fondamentale della Repubblica italiana, in vigore dal 1° gennaio 1948"},
        {nome:"Il Comune", formula:"l'ente più vicino ai cittadini; è guidato dal sindaco, con la giunta e il consiglio comunale"},
        {nome:"Cosa fa il Comune", formula:"anagrafe, scuole d'infanzia ed elementari, rifiuti, strade, polizia locale, servizi sociali"},
        {nome:"Gli enti territoriali", formula:"Comune → Provincia/Città metropolitana → Regione → Stato"},
        {nome:"Principio di uguaglianza", formula:"tutti i cittadini sono uguali davanti alla legge (art. 3)"}
      ]}
    ],
    "Storia (primaria)": [
      { argomento:"Le fonti storiche e la linea del tempo", formule:[
        {nome:"Fonti materiali", formula:"oggetti, edifici, utensili, resti: ci dicono come si viveva"},
        {nome:"Fonti scritte", formula:"documenti, lettere, libri, iscrizioni"},
        {nome:"Fonti orali", formula:"racconti e testimonianze di chi ha vissuto un fatto"},
        {nome:"Fonti iconografiche", formula:"dipinti, mosaici, fotografie, disegni"},
        {nome:"Il lavoro dello storico", formula:"cerca le fonti, le confronta, le interpreta per ricostruire il passato"},
        {nome:"Prima e dopo Cristo", formula:"a.C. = avanti Cristo; d.C. = dopo Cristo; l'anno 1 d.C. segue l'1 a.C. (non c'è l'anno 0)"},
        {nome:"Secolo e millennio", formula:"un secolo = 100 anni, un millennio = 1000 anni; il XXI secolo va dal 2001 al 2100"}
      ]}
    ],
    "Geografia (primaria)": [
      { argomento:"Punti cardinali e orientamento", formule:[
        {nome:"Punti cardinali", formula:"Nord (N), Sud (S), Est (E), Ovest (O)"},
        {nome:"Come trovare il Nord", formula:"con la bussola, con la Stella Polare (di notte) o con il Sole"},
        {nome:"Il Sole", formula:"sorge a Est e tramonta a Ovest; a mezzogiorno indica il Sud (nel nostro emisfero)"},
        {nome:"Punti intermedi", formula:"Nord-Est (NE), Nord-Ovest (NO), Sud-Est (SE), Sud-Ovest (SO)"},
        {nome:"Leggere una mappa", formula:"si guarda il titolo, la legenda (simboli) e la scala"}
      ]}
    ],
    "Musica (primaria)": [
      { argomento:"Ritmo e lettura musicale", formule:[
        {nome:"Pulsazione", formula:"il battito regolare della musica (come il battito del cuore)"},
        {nome:"Battuta", formula:"gruppo di pulsazioni delimitato da stanghette"},
        {nome:"Tempo in 2/4, 3/4, 4/4", formula:"numero in alto = quante pulsazioni in una battuta; numero in basso = il valore di ogni pulsazione (4 = semiminima)"},
        {nome:"Valori delle note", formula:"semibreve = 4 quarti; minima = 2 quarti; semiminima = 1 quarto; croma = ½ quarto"},
        {nome:"Pause", formula:"ogni figura musicale ha la sua pausa corrispondente, di uguale durata"},
        {nome:"Dinamica", formula:"p = piano (piano); f = forte; crescendo e diminuendo"}
      ]}
    ],
    "Arte e immagine (primaria)": [
      { argomento:"I generi artistici", formule:[
        {nome:"Ritratto", formula:"raffigura il volto o la figura di una persona"},
        {nome:"Autoritratto", formula:"l'artista ritrae se stesso"},
        {nome:"Paesaggio", formula:"raffigura la natura o l'ambiente"},
        {nome:"Natura morta", formula:"oggetti inanimati (frutta, fiori, vasi)"},
        {nome:"Scena di genere", formula:"scene di vita quotidiana"},
        {nome:"Pittura storica e religiosa", formula:"racconta fatti storici o episodi sacri"}
      ]}
    ]
  };

/* ---- FORMULARI: ampliamenti 3 — programmi dalla 1ª primaria alla 5ª superiore ---- */
const FORMULARI_EXTRA_3 = {};
function FX3A(materia, ramo, titolo, righe){
  (FORMULARI_EXTRA_3[materia] || (FORMULARI_EXTRA_3[materia] = [])).push({
    argomento: titolo, ramo: ramo,
    formule: righe.map(r => ({nome: r[0], formula: r[1]}))
  });
}
/* ===== Aritmetica (primaria): classi 1ª-5ª ===== */
(function(){ const M="Aritmetica (primaria)";
FX3A(M,"Classi 1ª-2ª","Classi 1ª-2ª — Numeri e calcolo",[
[`Pari e dispari`,`pari: finiscono per 0, 2, 4, 6, 8 — dispari: finiscono per 1, 3, 5, 7, 9`],
[`Precedente e successivo`,`il precedente di n è n − 1, il successivo è n + 1 (precedente di 20 = 19, successivo = 21)`],
[`Il doppio e la metà`,`doppio di n = n × 2 = n + n — metà di n = n ÷ 2 (doppio di 7 = 14, metà di 14 = 7)`],
[`Il triplo e la terza parte`,`triplo di n = n × 3 — terza parte di n = n ÷ 3`],
[`Valore posizionale`,`1 decina (da) = 10 unità (u) — 1 centinaio (h) = 10 da = 100 u — 1 migliaio (k) = 10 h = 1000 u`],
[`Scomposizione di un numero`,`274 = 2 h + 7 da + 4 u = 200 + 70 + 4`],
[`Complementi a 10`,`1 + 9 = 10, 2 + 8 = 10, 3 + 7 = 10, 4 + 6 = 10, 5 + 5 = 10`],
[`Addizione e sottrazione sono operazioni inverse`,`se a + b = c allora c − b = a e c − a = b`],
[`Prova della sottrazione`,`resto + sottraendo = minuendo (12 − 5 = 7 → 7 + 5 = 12)`],
[`Moltiplicazione come addizione ripetuta`,`3 × 4 = 4 + 4 + 4 = 12`],
[`Divisione come ripartizione`,`12 ÷ 3 = 4 perché 3 × 4 = 12 (12 oggetti in 3 gruppi uguali: 4 per gruppo)`],
[`Moltiplicazione e divisione sono operazioni inverse`,`se a × b = c allora c ÷ b = a e c ÷ a = b`],
[`Confronto tra numeri`,`> maggiore, < minore, = uguale (la punta del segno guarda il numero più piccolo)`]
]);
FX3A(M,"Classi 1ª-2ª","Classi 1ª-2ª — Tempo e denaro",[
[`Ore, minuti e secondi`,`1 ora = 60 minuti — 1 minuto = 60 secondi`],
[`Mezz'ora e quarto d'ora`,`mezz'ora = 30 minuti — un quarto d'ora = 15 minuti — tre quarti d'ora = 45 minuti`],
[`Il giorno e la settimana`,`1 giorno = 24 ore — 1 settimana = 7 giorni (lunedì, martedì, mercoledì, giovedì, venerdì, sabato, domenica)`],
[`L'anno`,`1 anno = 12 mesi = 365 giorni (366 se bisestile) — 52 settimane circa`],
[`Giorni dei mesi`,`30 giorni: aprile, giugno, settembre, novembre — 31 giorni: gennaio, marzo, maggio, luglio, agosto, ottobre, dicembre — febbraio: 28 (29 negli anni bisestili)`],
[`Le stagioni`,`primavera, estate, autunno, inverno — ognuna dura circa 3 mesi`],
[`L'euro`,`1 € = 100 centesimi (c)`],
[`Monete`,`1 c, 2 c, 5 c, 10 c, 20 c, 50 c, 1 €, 2 €`],
[`Banconote`,`5 €, 10 €, 20 €, 50 €, 100 €, 200 €, 500 €`],
[`Resto`,`resto = somma data − prezzo pagato (pago 20 €, spendo 13 € → resto 7 €)`]
]);
FX3A(M,"Classe 3ª","Classe 3ª — Le tabelline: completamento",[
[`Tabellina dell'1`,`1, 2, 3, 4, 5, 6, 7, 8, 9, 10`],
[`Tabellina dell'11`,`11, 22, 33, 44, 55, 66, 77, 88, 99, 110`],
[`Tabellina del 12`,`12, 24, 36, 48, 60, 72, 84, 96, 108, 120`],
[`Quadrati dei numeri`,`1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196, 225`],
[`Trucco del 9`,`la somma delle cifre dei multipli di 9 (fino a 90) è sempre 9: 18 → 1+8, 27 → 2+7, 36 → 3+6`],
[`Trucco del 5`,`i multipli di 5 finiscono sempre con 0 o con 5`],
[`Trucco del 4`,`il quadruplo = doppio del doppio (4 × 7 = 14 × 2 = 28)`]
]);
FX3A(M,"Classe 3ª","Classe 3ª — Numeri grandi, decimali e proprietà",[
[`Le classi dei numeri`,`classe delle unità semplici (u, da, h) — classe delle migliaia (uk, dak, hk) — classe dei milioni (uM, daM, hM) — classe dei miliardi`],
[`Un milione`,`1 000 000 = 1000 migliaia = 10⁶ — un miliardo = 1 000 000 000 = 10⁹`],
[`Scomposizione`,`3 472 = 3 uk + 4 h + 7 da + 2 u = 3000 + 400 + 70 + 2`],
[`Moltiplicare per 10, 100, 1000`,`si aggiungono 1, 2, 3 zeri a destra (45 × 100 = 4500)`],
[`Dividere per 10, 100, 1000`,`si tolgono 1, 2, 3 zeri a destra (4500 ÷ 100 = 45), se ci sono`],
[`Decimi, centesimi, millesimi`,`1 unità = 10 decimi = 100 centesimi = 1000 millesimi`],
[`Frazioni decimali e numeri decimali`,`0,1 = 1/10 — 0,01 = 1/100 — 0,001 = 1/1000 — 0,7 = 7/10 — 0,25 = 25/100`],
[`Proprietà associativa (moltiplicazione)`,`(a × b) × c = a × (b × c)`],
[`Proprietà dissociativa`,`si scompone un addendo: 8 + 7 = 8 + 2 + 5 = 10 + 5 = 15`],
[`Proprietà compensativa (addizione)`,`a + b = (a + c) + (b − c): 48 + 29 = 50 + 27 = 77`],
[`Proprietà invariantiva della sottrazione`,`a − b = (a + c) − (b + c) = (a − c) − (b − c): 83 − 28 = 85 − 30 = 55`],
[`Proprietà invariantiva della divisione`,`a ÷ b = (a × c) ÷ (b × c) = (a ÷ c) ÷ (b ÷ c): 1200 ÷ 300 = 12 ÷ 3 = 4`],
[`Moltiplicazione e divisione con 0 e 1`,`a × 0 = 0 — a × 1 = a — a ÷ 1 = a — 0 ÷ a = 0 — a ÷ a = 1 (a ≠ 0)`],
[`Divisione per zero`,`a ÷ 0 è impossibile (non si può fare)`]
]);
FX3A(M,"Classe 3ª","Classe 3ª — Divisione con resto",[
[`Elementi della divisione`,`dividendo (D) ÷ divisore (d) = quoziente (q), con resto (r)`],
[`Relazione fondamentale`,`D = d × q + r (con r < d)`],
[`Esempio`,`17 ÷ 5 = 3 con resto 2, perché 5 × 3 + 2 = 17`],
[`Divisione esatta`,`il resto è 0: D = d × q`],
[`Il resto è sempre minore del divisore`,`r < d (se r ≥ d si può ancora dividere)`],
[`Trovare il dividendo`,`D = d × q + r`],
[`Trovare il divisore`,`d = (D − r) ÷ q`],
[`Prova della divisione`,`quoziente × divisore + resto = dividendo`]
]);
FX3A(M,"Classe 3ª","Classe 3ª — Frazioni: significato",[
[`Frazione`,`n/d: il denominatore d dice in quante parti uguali è diviso l'intero, il numeratore n quante parti si prendono`],
[`Frazione unitaria`,`ha numeratore 1: 1/2, 1/3, 1/4 …`],
[`Frazione propria`,`numeratore < denominatore (3/4): vale meno dell'intero`],
[`Frazione impropria`,`numeratore > denominatore (5/4): vale più dell'intero`],
[`Frazione apparente`,`numeratore multiplo del denominatore (6/3 = 2): rappresenta uno o più interi`],
[`Frazioni complementari`,`sommate fanno 1 intero: 1/4 + 3/4 = 4/4 = 1`],
[`Confronto: stesso denominatore`,`è maggiore la frazione con il numeratore più grande (5/8 > 3/8)`],
[`Confronto: stesso numeratore`,`è maggiore la frazione con il denominatore più piccolo (1/3 > 1/5)`],
[`Metà, terzo, quarto`,`1/2 = metà — 1/3 = un terzo — 1/4 = un quarto — 1/10 = un decimo`]
]);
FX3A(M,"Classe 4ª","Classe 4ª — Multipli, divisori e criteri di divisibilità",[
[`Multipli di n`,`n × 1, n × 2, n × 3 … (multipli di 6: 6, 12, 18, 24 …) — sono infiniti`],
[`Divisori di n`,`i numeri che dividono n con resto 0 (divisori di 12: 1, 2, 3, 4, 6, 12)`],
[`Divisori sempre presenti`,`1 e il numero stesso sono divisori di ogni numero`],
[`Divisibile per 2`,`l'ultima cifra è pari (0, 2, 4, 6, 8)`],
[`Divisibile per 3`,`la somma delle cifre è multiplo di 3 (231 → 2+3+1 = 6 ✓)`],
[`Divisibile per 4`,`le ultime due cifre formano un multiplo di 4 (o sono 00)`],
[`Divisibile per 5`,`l'ultima cifra è 0 oppure 5`],
[`Divisibile per 9`,`la somma delle cifre è multiplo di 9 (729 → 18 ✓)`],
[`Divisibile per 10`,`l'ultima cifra è 0`],
[`Numero primo`,`ha solo due divisori: 1 e se stesso (2, 3, 5, 7, 11, 13 …)`],
[`Primi fino a 50`,`2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47`],
[`Numero composto`,`ha più di due divisori (4, 6, 8, 9, 10 …)`],
[`Il numero 1 e il numero 2`,`1 non è né primo né composto — 2 è l'unico numero primo pari`]
]);
FX3A(M,"Classe 4ª","Classe 4ª — Frazioni: equivalenza, intero e operazioni semplici",[
[`Frazioni equivalenti`,`n/d = (n × k)/(d × k) = (n ÷ k)/(d ÷ k) (1/2 = 2/4 = 4/8)`],
[`Riduzione ai minimi termini`,`si divide numeratore e denominatore per lo stesso numero (6/8 = 3/4)`],
[`Trovare l'intero dalla sua frazione`,`intero = (parte ÷ numeratore) × denominatore: se 3/5 dell'intero = 12 → (12 ÷ 3) × 5 = 20`],
[`Somma e differenza (stesso denominatore)`,`a/c ± b/c = (a ± b)/c (2/7 + 3/7 = 5/7)`],
[`Frazione impropria e numero misto`,`7/3 = 2 + 1/3 = 2 1/3 (si divide: quoziente = interi, resto = numeratore)`],
[`Confronto con denominatori diversi`,`si portano allo stesso denominatore (3/4 e 5/8 → 6/8 e 5/8: 3/4 > 5/8)`],
[`Frazioni e percentuali comuni`,`1/2 = 50% — 1/4 = 25% — 3/4 = 75% — 1/5 = 20% — 1/10 = 10% — 1/100 = 1%`],
[`Frazioni e numeri decimali`,`1/2 = 0,5 — 1/4 = 0,25 — 3/4 = 0,75 — 1/5 = 0,2 — 1/8 = 0,125`],
[`Da frazione a decimale`,`si divide il numeratore per il denominatore (3 ÷ 8 = 0,375)`]
]);
FX3A(M,"Classe 4ª","Classe 4ª — Numeri decimali: le operazioni",[
[`Addizione e sottrazione`,`si incolonnano le virgole una sotto l'altra, si può aggiungere zeri a destra (2,5 = 2,50)`],
[`Moltiplicazione`,`si moltiplica come per gli interi; nel risultato si mettono tante cifre decimali quante ne hanno in tutto i due fattori (0,3 × 0,2 = 0,06)`],
[`Moltiplicare per 10, 100, 1000`,`la virgola si sposta a destra di 1, 2, 3 posti (3,45 × 100 = 345)`],
[`Dividere per 10, 100, 1000`,`la virgola si sposta a sinistra di 1, 2, 3 posti (45 ÷ 100 = 0,45)`],
[`Divisione per un decimale`,`si moltiplicano dividendo e divisore per 10, 100 … fino a rendere intero il divisore (7,5 ÷ 0,5 = 75 ÷ 5 = 15)`],
[`Confronto`,`prima la parte intera, poi decimi, centesimi … (0,5 > 0,45 perché 5 decimi > 4 decimi)`],
[`Arrotondamento`,`cifra successiva < 5 → per difetto; cifra ≥ 5 → per eccesso (3,47 ≈ 3,5 al decimo)`]
]);
FX3A(M,"Classe 4ª","Classe 4ª — Angoli e rette",[
[`Angolo retto`,`90°`],
[`Angolo acuto / ottuso`,`acuto: minore di 90° — ottuso: maggiore di 90° e minore di 180°`],
[`Angolo piatto e angolo giro`,`piatto = 180° — giro = 360° (2 piatti = 4 retti)`],
[`Angolo nullo`,`0° (lati sovrapposti)`],
[`Angoli complementari`,`la somma è 90° (30° + 60°)`],
[`Angoli supplementari`,`la somma è 180° (110° + 70°)`],
[`Angoli opposti al vertice`,`sono uguali`],
[`Rette parallele`,`non si incontrano mai (stessa direzione)`],
[`Rette incidenti e perpendicolari`,`incidenti: si incontrano in un punto — perpendicolari: formano 4 angoli retti`],
[`Misurare un angolo`,`con il goniometro (semicerchio graduato da 0° a 180°)`]
]);
FX3A(M,"Classe 4ª","Classe 4ª — Poligoni, triangoli e quadrilateri",[
[`Poligono con n lati`,`ha n lati, n angoli, n vertici (triangolo 3, quadrilatero 4, pentagono 5, esagono 6, ettagono 7, ottagono 8, decagono 10)`],
[`Somma degli angoli interni del triangolo`,`180°`],
[`Somma degli angoli interni del quadrilatero`,`360°`],
[`Triangoli secondo i lati`,`equilatero (3 lati uguali, angoli 60°) — isoscele (2 lati uguali) — scaleno (3 lati diversi)`],
[`Triangoli secondo gli angoli`,`acutangolo (3 acuti) — rettangolo (1 retto) — ottusangolo (1 ottuso)`],
[`Altezza di un triangolo`,`segmento perpendicolare dal vertice alla retta del lato opposto (la base)`],
[`Parallelogramma`,`lati opposti paralleli e uguali, angoli opposti uguali`],
[`Rettangolo`,`parallelogramma con 4 angoli retti; diagonali uguali`],
[`Rombo`,`parallelogramma con 4 lati uguali; diagonali perpendicolari`],
[`Quadrato`,`4 lati uguali e 4 angoli retti (rettangolo + rombo)`],
[`Trapezio`,`ha una sola coppia di lati paralleli (basi): isoscele (lati obliqui uguali), rettangolo (un lato obliquo ⊥ alle basi), scaleno`],
[`Poligono regolare`,`lati tutti uguali e angoli tutti uguali`],
[`Poligono concavo / convesso`,`convesso: ogni segmento tra due punti sta dentro; concavo: ha una "rientranza"`]
]);
FX3A(M,"Classe 4ª","Classe 4ª — Formule inverse di perimetri e aree",[
[`Quadrato dal perimetro`,`l = P ÷ 4`],
[`Quadrato dall'area`,`l = √A (es. A = 49 → l = 7)`],
[`Rettangolo: lato incognito dal perimetro`,`b = P ÷ 2 − h (la somma base + altezza è metà perimetro)`],
[`Rettangolo: lato dall'area`,`b = A ÷ h — h = A ÷ b`],
[`Triangolo: base e altezza dall'area`,`b = (A × 2) ÷ h — h = (A × 2) ÷ b`],
[`Parallelogramma dall'area`,`b = A ÷ h — h = A ÷ b`],
[`Rombo: una diagonale`,`d₁ = (A × 2) ÷ d₂`],
[`Trapezio: somma delle basi`,`B + b = (A × 2) ÷ h`],
[`Trapezio: altezza`,`h = (A × 2) ÷ (B + b)`],
[`Triangolo equilatero dal perimetro`,`l = P ÷ 3`],
[`Lato mancante di un poligono`,`lato = perimetro − somma degli altri lati`]
]);
FX3A(M,"Classe 4ª","Classe 4ª — Equivalenze di superficie e di tempo",[
[`Unità di superficie`,`km², hm², dam², m², dm², cm², mm²`],
[`Passo tra unità di superficie`,`ogni unità vale 100 volte la successiva (spostamento di 2 cifre)`],
[`Metro quadrato`,`1 m² = 100 dm² = 10 000 cm² = 1 000 000 mm²`],
[`Chilometro quadrato`,`1 km² = 1 000 000 m²`],
[`Misure agrarie`,`1 ettaro (ha) = 1 hm² = 10 000 m² — 1 ara (a) = 1 dam² = 100 m² — 1 centiara (ca) = 1 m²`],
[`Ora, minuto, secondo`,`1 h = 60 min = 3600 s — 1 min = 60 s`],
[`Il giorno`,`1 giorno = 24 h = 1440 min = 86 400 s`],
[`Sistema sessagesimale`,`2,5 h = 2 h 30 min (0,5 h = 30 min) — 1,25 h = 1 h 15 min`],
[`Durata`,`durata = ora di fine − ora di inizio (dalle 14:40 alle 16:10 → 1 h 30 min)`],
[`Lustro, decennio, secolo, millennio`,`5 anni — 10 anni — 100 anni — 1000 anni`],
[`Anno bisestile`,`ha 366 giorni (febbraio 29): si ripete ogni 4 anni`]
]);
FX3A(M,"Classe 5ª","Classe 5ª — Potenze, numeri romani ed espressioni",[
[`Potenza`,`aⁿ = a × a × … × a (n fattori): a base, n esponente (2³ = 2 × 2 × 2 = 8)`],
[`Esponente 1 e 0`,`a¹ = a — a⁰ = 1`],
[`Potenze di 10`,`10² = 100 — 10³ = 1000 — 10⁶ = 1 000 000 (un milione) — 10⁹ = un miliardo`],
[`Cubi dei numeri`,`1, 8, 27, 64, 125, 216, 343, 512, 729, 1000`],
[`Numeri romani: simboli`,`I = 1 — V = 5 — X = 10 — L = 50 — C = 100 — D = 500 — M = 1000`],
[`Numeri romani: regole`,`uno stesso simbolo si ripete al massimo 3 volte — simbolo minore a sinistra si sottrae (IV = 4, IX = 9, XL = 40, XC = 90, CD = 400, CM = 900)`],
[`Esempio di numero romano`,`MCMXCIV = 1000 + 900 + 90 + 4 = 1994`],
[`Ordine delle operazioni`,`1) parentesi (tonde, quadre, graffe) — 2) potenze — 3) moltiplicazioni e divisioni (da sinistra a destra) — 4) addizioni e sottrazioni`],
[`Esempio di espressione`,`3 + 4 × 2 = 11 (e non 14) — (3 + 4) × 2 = 14`]
]);
FX3A(M,"Classe 5ª","Classe 5ª — Circonferenza e cerchio",[
[`Pi greco`,`π ≈ 3,14 (rapporto tra circonferenza e diametro, uguale per ogni cerchio)`],
[`Diametro e raggio`,`d = 2 × r — r = d ÷ 2`],
[`Circonferenza`,`C = 2 × π × r = π × d`],
[`Raggio dalla circonferenza`,`r = C ÷ (2 × π)`],
[`Diametro dalla circonferenza`,`d = C ÷ π`],
[`Area del cerchio`,`A = π × r²`],
[`Raggio dall'area`,`r = √(A ÷ π)`],
[`Corona circolare`,`A = π × (R² − r²) (R raggio esterno, r raggio interno)`],
[`Semicirconferenza e semicerchio`,`semicirconferenza = π × r — semicerchio: A = π × r² ÷ 2`],
[`Figure composte`,`si scompone in figure note e si somma (o si sottrae) l'area di ciascuna`]
]);
FX3A(M,"Classe 5ª","Classe 5ª — Poligoni regolari",[
[`Perimetro`,`P = n × l (n numero dei lati, l lato)`],
[`Apotema`,`segmento dal centro al punto medio di un lato (perpendicolare al lato)`],
[`Area di un poligono regolare`,`A = (P × a) ÷ 2 (a = apotema)`],
[`Apotema dall'area`,`a = (A × 2) ÷ P`],
[`Numero fisso: apotema`,`a = l × f — triangolo 0,289 — quadrato 0,5 — pentagono 0,688 — esagono 0,866 — ettagono 1,038 — ottagono 1,207`],
[`Numero fisso: raggio`,`r = l × k — triangolo 0,577 — quadrato 0,707 — pentagono 0,851 — esagono 1 — ottagono 1,307`],
[`Esagono regolare`,`il lato è uguale al raggio della circonferenza circoscritta; è formato da 6 triangoli equilateri`],
[`Angolo interno di un poligono regolare`,`quadrato 90° — pentagono 108° — esagono 120° — ottagono 135° — decagono 144°`],
[`Angolo al centro`,`360° ÷ n (esagono 60°, ottagono 45°)`]
]);
FX3A(M,"Classe 5ª","Classe 5ª — Volumi, superfici e peso specifico",[
[`Cubo`,`V = l³ — superficie totale S = 6 × l²`],
[`Parallelepipedo rettangolo`,`V = a × b × c — S = 2 × (ab + ac + bc)`],
[`Superficie laterale di un prisma retto`,`Sl = perimetro di base × altezza`],
[`Superficie totale di un prisma retto`,`St = Sl + 2 × area di base`],
[`Volume del prisma`,`V = area di base × altezza`],
[`Cilindro`,`V = π × r² × h — Sl = 2 × π × r × h — St = Sl + 2 × π × r²`],
[`Unità di volume`,`km³, hm³, dam³, m³, dm³, cm³, mm³: ogni unità vale 1000 volte la successiva (3 cifre)`],
[`Equivalenze volume-capacità`,`1 dm³ = 1 litro — 1 cm³ = 1 millilitro — 1 m³ = 1000 litri`],
[`Metro cubo`,`1 m³ = 1000 dm³ = 1 000 000 cm³`],
[`Peso specifico`,`ps = peso ÷ volume — peso = ps × V — V = peso ÷ ps (unità: kg/dm³ o g/cm³)`],
[`Peso specifico dell'acqua`,`1 kg/dm³ = 1 g/cm³ (1 litro d'acqua pesa 1 kg)`],
[`Alcuni pesi specifici (g/cm³)`,`ghiaccio 0,92 — olio ≈ 0,9 — alluminio 2,7 — ferro 7,9 — rame 8,9 — piombo 11,3 — mercurio 13,6 — oro 19,3`]
]);
FX3A(M,"Classe 5ª","Classe 5ª — Percentuali, sconti e interesse",[
[`Percentuale di un numero`,`valore = (numero × p) ÷ 100`],
[`Trovare la percentuale`,`p% = (parte ÷ intero) × 100 (12 su 48 → 25%)`],
[`Trovare l'intero`,`intero = (parte × 100) ÷ p (il 20% è 30 → intero = 150)`],
[`Prezzo scontato`,`prezzo finale = prezzo × (100 − sconto) ÷ 100 (sconto 20% → ×0,8)`],
[`Prezzo aumentato`,`prezzo finale = prezzo × (100 + aumento) ÷ 100 (aumento 10% → ×1,1)`],
[`IVA al 22%`,`prezzo con IVA = prezzo × 1,22 — prezzo senza IVA = prezzo ÷ 1,22`],
[`Interesse semplice`,`I = C × r × t ÷ 100 (C capitale, r tasso annuo %, t anni)`],
[`Montante`,`M = C + I (capitale + interesse)`],
[`Capitale iniziale`,`C = (I × 100) ÷ (r × t)`],
[`Guadagno percentuale`,`(guadagno ÷ spesa) × 100`]
]);
FX3A(M,"Classe 5ª","Classe 5ª — Costo, velocità e media",[
[`Costo totale`,`costo totale = prezzo unitario × quantità`],
[`Prezzo unitario`,`prezzo unitario = costo totale ÷ quantità`],
[`Velocità`,`v = s ÷ t (spazio diviso tempo) — km/h, m/s`],
[`Spazio e tempo`,`s = v × t — t = s ÷ v`],
[`Da km/h a m/s`,`si divide per 3,6 (36 km/h = 10 m/s); da m/s a km/h si moltiplica per 3,6`],
[`Media aritmetica`,`somma dei valori ÷ numero dei valori`],
[`Dalla media alla somma`,`somma = media × numero dei valori`],
[`Ripartizione in parti uguali`,`parte = totale ÷ numero delle parti`],
[`Ripartizione proporzionale`,`parte di A = totale × a ÷ (a + b + c)`]
]);
FX3A(M,"Classe 5ª","Classe 5ª — Statistica, probabilità e trasformazioni",[
[`Moda`,`il valore che compare più volte`],
[`Mediana`,`valore centrale dei dati ordinati (se pari: media dei due centrali)`],
[`Frequenza assoluta e relativa`,`f = quante volte compare — fr = f ÷ N (N = numero totale dei dati)`],
[`Frequenza percentuale`,`(f ÷ N) × 100`],
[`Areogramma (grafico a torta)`,`ampiezza del settore = frequenza relativa × 360°`],
[`Probabilità`,`P = casi favorevoli ÷ casi possibili (da 0 a 1)`],
[`Evento contrario`,`P(non A) = 1 − P(A)`],
[`Isometrie`,`traslazione, rotazione e simmetria (ribaltamento) non cambiano forma e dimensioni: la figura resta congruente`],
[`Simmetria assiale`,`punto e immagine sono alla stessa distanza dall'asse, su una retta perpendicolare all'asse`],
[`Scala di riduzione`,`distanza reale = distanza sulla carta × denominatore (1:100 → 1 cm sulla carta = 100 cm reali)`]
]);
})();
/* ===== Matematica (medie): classi 1ª-3ª ===== */
(function(){ const M="Matematica (medie)";
FX3A(M,"Classe 1ª","Classe 1ª — Divisibilità, primi, MCD e mcm",[
[`Criterio del 3 e del 9`,`somma delle cifre multiplo di 3 (o di 9)`],
[`Criterio dell'11`,`la differenza tra la somma delle cifre di posto pari e di posto dispari è 0 o multiplo di 11 (121: 1+1 − 2 = 0 ✓)`],
[`Criterio del 4 e del 25`,`le ultime due cifre formano un multiplo di 4 (o di 25: 00, 25, 50, 75)`],
[`Criterio dell'8`,`le ultime tre cifre formano un multiplo di 8`],
[`Numeri primi fino a 100`,`2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97 (sono 25)`],
[`Scomposizione in fattori primi`,`ogni numero composto si scrive in un solo modo come prodotto di primi: 360 = 2³ × 3² × 5`],
[`MCD`,`prodotto dei soli fattori comuni, ciascuno con l'esponente minore (MCD(12, 18) = 2 × 3 = 6)`],
[`mcm`,`prodotto di tutti i fattori, comuni e non comuni, con l'esponente maggiore (mcm(12, 18) = 2² × 3² = 36)`],
[`Relazione tra MCD e mcm`,`MCD(a, b) × mcm(a, b) = a × b`],
[`Numeri primi tra loro`,`MCD = 1 (es. 8 e 15), il loro mcm è il prodotto`],
[`Numero di divisori`,`se n = p^a · q^b allora i divisori sono (a + 1)(b + 1)`]
]);
FX3A(M,"Classe 1ª","Classe 1ª — Potenze e proprietà",[
[`Potenza di un prodotto`,`(a × b)ⁿ = aⁿ × bⁿ`],
[`Potenza di un quoziente`,`(a ÷ b)ⁿ = aⁿ ÷ bⁿ`],
[`Segno delle potenze`,`base negativa: (−a)ⁿ è positiva se n è pari, negativa se n è dispari`],
[`Potenze particolari`,`1ⁿ = 1 — 0ⁿ = 0 (n > 0) — a¹ = a — 0⁰ non ha significato`],
[`Quadrati perfetti`,`1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196, 225, 256, 289, 324, 361, 400`],
[`Cubi perfetti`,`1, 8, 27, 64, 125, 216, 343, 512, 729, 1000`],
[`Notazione polinomiale`,`4 205 = 4 × 10³ + 2 × 10² + 0 × 10 + 5`],
[`Potenze di 2`,`2, 4, 8, 16, 32, 64, 128, 256, 512, 1024`]
]);
FX3A(M,"Classe 1ª","Classe 1ª — Insiemi",[
[`Unione e intersezione`,`A ∪ B (elementi di A o di B) — A ∩ B (elementi comuni)`],
[`Differenza`,`A − B = elementi di A che non stanno in B`],
[`Numero di elementi dell'unione`,`|A ∪ B| = |A| + |B| − |A ∩ B|`],
[`Sottoinsieme`,`A ⊆ B se ogni elemento di A sta in B`],
[`Complementare`,`Ā = elementi dell'universo U che non stanno in A; A ∪ Ā = U`],
[`Insiemi numerici`,`ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ (naturali, interi, razionali, reali)`],
[`Prodotto cartesiano`,`A × B = tutte le coppie (a ; b): |A × B| = |A| × |B|`]
]);
FX3A(M,"Classe 1ª","Classe 1ª — Angoli, rette parallele e triangoli",[
[`Misura degli angoli`,`1° = 60′ (primi) — 1′ = 60″ (secondi) — 1° = 3600″`],
[`Rette parallele tagliate da una trasversale`,`angoli corrispondenti uguali — alterni interni uguali — alterni esterni uguali — coniugati supplementari (somma 180°)`],
[`Angolo esterno del triangolo`,`è uguale alla somma dei due angoli interni non adiacenti`],
[`Somma degli angoli interni di un triangolo`,`180°`],
[`Disuguaglianza triangolare`,`ogni lato è minore della somma degli altri due e maggiore della loro differenza`],
[`Triangolo isoscele`,`gli angoli alla base sono uguali; l'altezza sulla base è anche mediana e bisettrice`],
[`Criteri di congruenza`,`LAL (due lati e l'angolo compreso) — ALA (un lato e i due angoli adiacenti) — LLL (tre lati)`],
[`Baricentro`,`incontro delle mediane; divide ogni mediana in due parti nel rapporto 2 : 1 (dalla parte del vertice)`],
[`Incentro`,`incontro delle bisettrici; centro della circonferenza inscritta`],
[`Circocentro`,`incontro degli assi dei lati; centro della circonferenza circoscritta`],
[`Ortocentro`,`incontro delle altezze`],
[`Triangolo rettangolo`,`i due angoli acuti sono complementari (somma 90°)`],
[`Triangoli particolari`,`rettangolo isoscele: angoli 45°-45°-90° — metà di un equilatero: angoli 30°-60°-90°`]
]);
FX3A(M,"Classe 1ª","Classe 1ª — Quadrilateri e poligoni",[
[`Somma degli angoli interni di un poligono`,`(n − 2) × 180°`],
[`Somma degli angoli esterni`,`360° (per qualsiasi poligono convesso)`],
[`Numero di diagonali`,`n × (n − 3) ÷ 2 (esagono: 9 diagonali)`],
[`Parallelogramma`,`lati e angoli opposti congruenti; le diagonali si dividono scambievolmente a metà; angoli consecutivi supplementari`],
[`Rettangolo`,`diagonali congruenti`],
[`Rombo`,`diagonali perpendicolari e bisettrici degli angoli`],
[`Quadrato`,`diagonali congruenti, perpendicolari, bisettrici`],
[`Trapezio`,`base media = (B + b) ÷ 2 — gli angoli adiacenti a uno stesso lato obliquo sono supplementari`],
[`Trapezio isoscele`,`lati obliqui, angoli alla base e diagonali congruenti`],
[`Segmento che unisce i punti medi di due lati di un triangolo`,`è parallelo al terzo lato e ne è la metà`]
]);
FX3A(M,"Classe 1ª","Classe 1ª — Statistica: indici e grafici",[
[`Frequenza assoluta`,`quante volte compare un dato`],
[`Frequenza relativa`,`fr = f ÷ N`],
[`Frequenza percentuale`,`f% = fr × 100`],
[`Media aritmetica`,`x̄ = (x₁ + x₂ + … + xₙ) ÷ n`],
[`Media ponderata`,`x̄ = (x₁f₁ + x₂f₂ + …) ÷ (f₁ + f₂ + …)`],
[`Moda e mediana`,`moda: valore più frequente — mediana: valore centrale dei dati ordinati`],
[`Campo di variazione`,`massimo − minimo`],
[`Areogramma`,`angolo del settore = fr × 360°`],
[`Istogramma e ideogramma`,`istogramma: altezza delle barre ∝ frequenza — ideogramma: un simbolo rappresenta una quantità fissa`]
]);
FX3A(M,"Classe 2ª","Classe 2ª — Frazioni e numeri decimali",[
[`Somma con denominatori diversi`,`a/b + c/d = (a·d + b·c) ÷ (b·d), oppure si usa il mcm dei denominatori`],
[`Frazione di frazione`,`a/b di c/d = a/b × c/d`],
[`Frazione inversa (reciproco)`,`l'inverso di a/b è b/a (a ≠ 0, b ≠ 0)`],
[`Potenza di una frazione`,`(a/b)ⁿ = aⁿ/bⁿ — (a/b)⁻ⁿ = (b/a)ⁿ`],
[`Decimale limitato`,`la frazione ridotta ai minimi termini ha denominatore con soli fattori 2 e 5 (3/8 = 0,375)`],
[`Decimale periodico`,`3 ÷ 11 = 0,272727… = 0,(27)`],
[`Frazione generatrice: periodico semplice`,`0,(a) = a ÷ 9 — 0,(27) = 27/99 = 3/11`],
[`Frazione generatrice: periodico misto`,`(numero formato da antiperiodo e periodo − antiperiodo) ÷ (tanti 9 quante cifre del periodo, seguiti da tanti 0 quante dell'antiperiodo): 0,1(6) = (16 − 1) ÷ 90 = 1/6`],
[`Frazione generatrice con parte intera`,`2,(45) = (245 − 2) ÷ 99 = 243/99 = 27/11`],
[`Confronto di frazioni`,`si riducono allo stesso denominatore o si confrontano a·d con b·c (a/b < c/d se a·d < b·c)`]
]);
FX3A(M,"Classe 2ª","Classe 2ª — Radice quadrata e cubica",[
[`Radice quadrata`,`√a = numero (≥ 0) il cui quadrato è a: √49 = 7 perché 7² = 49 (a ≥ 0)`],
[`Radice cubica`,`∛a = numero il cui cubo è a: ∛27 = 3, ∛(−8) = −2`],
[`Radice del prodotto`,`√(a × b) = √a × √b`],
[`Radice del quoziente`,`√(a ÷ b) = √a ÷ √b`],
[`Radice di un quadrato`,`√(a²) = |a|`],
[`Valori da conoscere`,`√2 ≈ 1,414 — √3 ≈ 1,732 — √5 ≈ 2,236 — √10 ≈ 3,162`],
[`Stima della radice`,`se n² < a < (n+1)², allora n < √a < n + 1`],
[`Radice quadrata come operazione inversa`,`(√a)² = a — la radice quadrata di un numero negativo non esiste nei numeri reali`],
[`Numeri irrazionali`,`√2, √3, π non sono frazioni: hanno infinite cifre decimali non periodiche`]
]);
FX3A(M,"Classe 2ª","Classe 2ª — Rapporti, proporzioni e proporzionalità",[
[`Rapporto`,`a : b = a/b (b ≠ 0)`],
[`Proprietà dell'invertire`,`a : b = c : d → b : a = d : c`],
[`Proprietà del permutare`,`a : b = c : d → a : c = b : d (e d : b = c : a)`],
[`Proprietà del comporre`,`(a + b) : a = (c + d) : c`],
[`Proprietà dello scomporre`,`(a − b) : a = (c − d) : c`],
[`Medio proporzionale`,`a : x = x : b → x = √(a × b)`],
[`Grandezze direttamente proporzionali`,`y ÷ x = k costante (y = kx): se x raddoppia, anche y raddoppia`],
[`Grandezze inversamente proporzionali`,`x × y = k costante: se x raddoppia, y dimezza`],
[`Scala di riduzione`,`scala = distanza sulla carta ÷ distanza reale (1 : 50 000 → 1 cm = 500 m)`],
[`Riparto proporzionale`,`parte di A = totale × a ÷ (a + b + c)`],
[`Percentuale e variazione percentuale`,`variazione % = (valore nuovo − valore vecchio) ÷ valore vecchio × 100`]
]);
FX3A(M,"Classe 2ª","Classe 2ª — Aree e formule inverse",[
[`Triangolo rettangolo`,`A = (cateto₁ × cateto₂) ÷ 2`],
[`Altezza sull'ipotenusa`,`h = (c₁ × c₂) ÷ i`],
[`Triangolo equilatero: altezza`,`h = l × √3 ÷ 2 ≈ 0,866 × l`],
[`Triangolo equilatero: area`,`A = l² × √3 ÷ 4 ≈ 0,433 × l²`],
[`Formula di Erone`,`A = √[p(p − a)(p − b)(p − c)], con p = (a + b + c) ÷ 2`],
[`Quadrato: diagonale`,`d = l × √2 ≈ 1,414 × l`],
[`Rettangolo: diagonale`,`d = √(b² + h²)`],
[`Rettangolo: area con la diagonale`,`A = b × √(d² − b²)`],
[`Rombo`,`A = (d₁ × d₂) ÷ 2 — lato l = √[(d₁/2)² + (d₂/2)²]`],
[`Trapezio rettangolo: lato obliquo`,`l = √[h² + (B − b)²]`],
[`Triangolo isoscele: altezza`,`h = √[l² − (b/2)²]`],
[`Esagono regolare`,`A = (3√3 ÷ 2) × l² ≈ 2,598 × l²`],
[`Area di un poligono su reticolo (Pick)`,`A = I + B ÷ 2 − 1 (I punti interni, B punti sul bordo)`]
]);
FX3A(M,"Classe 2ª","Classe 2ª — Pitagora: applicazioni",[
[`Teorema di Pitagora`,`a² + b² = c² (c ipotenusa)`],
[`Terne pitagoriche`,`(3, 4, 5) — (5, 12, 13) — (8, 15, 17) — (7, 24, 25) — (20, 21, 29) — (9, 40, 41) e i loro multipli (6, 8, 10)…`],
[`Inverso di Pitagora`,`se a² + b² = c², il triangolo è rettangolo; se a² + b² > c² è acutangolo; se < c², ottusangolo`],
[`Diagonale del rettangolo`,`d = √(b² + h²)`],
[`Diagonale del quadrato`,`d = l√2`],
[`Altezza del triangolo isoscele`,`h = √(l² − (b/2)²)`],
[`Altezza del triangolo equilatero`,`h = l√3 ÷ 2`],
[`Distanza tra due punti`,`d = √[(x₂ − x₁)² + (y₂ − y₁)²]`],
[`Diagonale del parallelepipedo`,`D = √(a² + b² + c²)`],
[`Diagonale del cubo`,`D = l√3`],
[`Apotema del cono`,`a = √(r² + h²)`],
[`Primo teorema di Euclide`,`cateto² = ipotenusa × proiezione del cateto sull'ipotenusa (c₁² = i × p₁)`],
[`Secondo teorema di Euclide`,`h² = p₁ × p₂ (l'altezza sull'ipotenusa è media proporzionale tra le due proiezioni)`]
]);
FX3A(M,"Classe 2ª","Classe 2ª — Circonferenza e cerchio",[
[`Lunghezza di un arco`,`l = (α ÷ 360°) × 2π r`],
[`Area di un settore circolare`,`A = (α ÷ 360°) × π r²`],
[`Area di un settore con l'arco`,`A = (l × r) ÷ 2`],
[`Corona circolare`,`A = π (R² − r²)`],
[`Corda`,`la corda perpendicolare al diametro viene divisa a metà; più è vicina al centro, più è lunga`],
[`Tangente`,`la tangente è perpendicolare al raggio nel punto di tangenza`],
[`Tangenti da un punto esterno`,`i due segmenti di tangente sono uguali`],
[`Angolo al centro e alla circonferenza`,`angolo alla circonferenza = metà dell'angolo al centro che insiste sullo stesso arco`],
[`Angolo in una semicirconferenza`,`è retto (90°)`],
[`Raggio del cerchio inscritto in un triangolo`,`r = A ÷ p (p = semiperimetro)`],
[`Raggio del cerchio circoscritto`,`R = (a × b × c) ÷ (4A)`]
]);
FX3A(M,"Classe 3ª","Classe 3ª — Numeri relativi: tutte le operazioni",[
[`Valore assoluto`,`|a| = a se a ≥ 0; |a| = −a se a < 0`],
[`Opposto`,`l'opposto di a è −a; a + (−a) = 0`],
[`Sottrazione`,`a − b = a + (−b) (si somma l'opposto)`],
[`Eliminare le parentesi`,`+(−a) = −a — −(−a) = +a — −(+a) = −a`],
[`Divisione`,`(+)÷(+) = + — (−)÷(−) = + — (+)÷(−) = − — (−)÷(+) = −`],
[`Regola dei segni (potenze)`,`(−a)ⁿ = + se n è pari, − se n è dispari`],
[`Confronto`,`ogni numero negativo è minore di ogni positivo; tra due negativi è maggiore quello con valore assoluto minore (−2 > −5)`],
[`Potenze con esponente negativo`,`a⁻ⁿ = 1 ÷ aⁿ (2⁻³ = 1/8)`],
[`Radice e segno`,`√a indica solo il valore positivo (√9 = 3, mentre l'equazione x² = 9 ha due soluzioni, ±3); ∛(−a) = −∛a`]
]);
FX3A(M,"Classe 3ª","Classe 3ª — Notazione scientifica e prefissi",[
[`Notazione scientifica`,`N = a × 10ⁿ con 1 ≤ a < 10 (53 000 = 5,3 × 10⁴; 0,00042 = 4,2 × 10⁻⁴)`],
[`Prodotto`,`(a × 10ⁿ)(b × 10ᵐ) = (a·b) × 10ⁿ⁺ᵐ`],
[`Quoziente`,`(a × 10ⁿ) ÷ (b × 10ᵐ) = (a ÷ b) × 10ⁿ⁻ᵐ`],
[`Ordine di grandezza`,`la potenza di 10 più vicina al numero (4,3 × 10⁵ → 10⁵; 7,1 × 10⁵ → 10⁶)`],
[`Prefissi grandi`,`kilo (k) 10³ — mega (M) 10⁶ — giga (G) 10⁹ — tera (T) 10¹²`],
[`Prefissi piccoli`,`milli (m) 10⁻³ — micro (µ) 10⁻⁶ — nano (n) 10⁻⁹ — pico (p) 10⁻¹²`],
[`Prefissi intermedi`,`etto (h) 10² — deca (da) 10 — deci (d) 10⁻¹ — centi (c) 10⁻² `],
[`Byte`,`1 kB = 10³ byte — 1 MB = 10⁶ byte — 1 GB = 10⁹ byte (in binario 1 KiB = 1024 byte)`]
]);
FX3A(M,"Classe 3ª","Classe 3ª — Calcolo letterale",[
[`Prodotto di polinomi`,`(a + b)(c + d) = ac + ad + bc + bd`],
[`Cubo di binomio`,`(a ± b)³ = a³ ± 3a²b + 3ab² ± b³`],
[`Differenza di quadrati`,`a² − b² = (a + b)(a − b)`],
[`Raccoglimento a fattor comune`,`ab + ac = a(b + c)`],
[`Quadrato di trinomio`,`(a + b + c)² = a² + b² + c² + 2ab + 2ac + 2bc`],
[`Divisione tra monomi`,`aᵐ ÷ aⁿ = aᵐ⁻ⁿ (6a⁵b ÷ 2a²= 3a³b)`],
[`MCD e mcm tra monomi`,`MCD: fattori comuni con esponente minore — mcm: tutti i fattori con esponente maggiore`],
[`Valore numerico`,`si sostituiscono le lettere con i numeri (a = 2, b = −1: 3a²b = 3·4·(−1) = −12)`],
[`Sviluppo del quadrato`,`(a + b)² = a² + 2ab + b² — (a − b)² = a² − 2ab + b²`]
]);
FX3A(M,"Classe 3ª","Classe 3ª — Equazioni, formule inverse e sistemi",[
[`Regola del trasporto`,`un termine passa all'altro membro cambiando segno`],
[`Equazione con frazioni`,`si moltiplica tutto per il mcm dei denominatori (x/2 + x/3 = 5 → 3x + 2x = 30)`],
[`Legge di annullamento del prodotto`,`a·b = 0 ⟺ a = 0 oppure b = 0`],
[`Verifica`,`si sostituisce il valore trovato nell'equazione: i due membri devono coincidere`],
[`Formule inverse`,`da A = b·h → b = A ÷ h; da v = s/t → s = v·t, t = s/v; da P = 2(b + h) → h = P/2 − b`],
[`Sistema lineare: sostituzione`,`si ricava una incognita da un'equazione e la si sostituisce nell'altra`],
[`Sistema lineare: riduzione (addizione)`,`si sommano le equazioni per eliminare una incognita, dopo averle moltiplicate`],
[`Sistema: tre casi`,`determinato (una soluzione), impossibile (nessuna), indeterminato (infinite)`],
[`Problemi di primo grado`,`incognita x → traduci il testo in equazione → risolvi → verifica con il problema`],
[`Disequazione di primo grado`,`si risolve come un'equazione; se si moltiplica o divide per un numero negativo il verso si inverte (−2x > 6 → x < −3)`]
]);
FX3A(M,"Classe 3ª","Classe 3ª — Piano cartesiano e funzioni",[
[`Retta`,`y = mx + q (m coefficiente angolare, q ordinata all'origine)`],
[`Coefficiente angolare`,`m = Δy ÷ Δx = (y₂ − y₁) ÷ (x₂ − x₁)`],
[`Rette particolari`,`asse x: y = 0 — asse y: x = 0 — orizzontale: y = k — verticale: x = k — bisettrice I-III quadrante: y = x`],
[`Punto medio`,`M = [(x₁ + x₂) ÷ 2 ; (y₁ + y₂) ÷ 2]`],
[`Distanza tra due punti`,`d = √[(x₂ − x₁)² + (y₂ − y₁)²]`],
[`Rette parallele e perpendicolari`,`parallele: m₁ = m₂ — perpendicolari: m₁ × m₂ = −1`],
[`Funzione quadratica`,`y = ax²: parabola con vertice nell'origine; a > 0 verso l'alto, a < 0 verso il basso`],
[`Valore assoluto`,`y = |x|: due semirette con vertice nell'origine`]
]);
FX3A(M,"Classe 3ª","Classe 3ª — Solidi: superfici e volumi",[
[`Formula di Eulero`,`V − S + F = 2 (vertici − spigoli + facce) per i poliedri convessi`],
[`Poliedri regolari (solidi platonici)`,`tetraedro (4 facce), cubo (6), ottaedro (8), dodecaedro (12), icosaedro (20)`],
[`Prisma retto: superficie`,`Sl = 2p·h (2p perimetro di base) — St = Sl + 2Sb`],
[`Piramide retta: superficie`,`Sl = (2p × a) ÷ 2 (a apotema) — St = Sl + Sb`],
[`Cilindro`,`Sl = 2πrh — St = 2πr(h + r) — V = πr²h`],
[`Cono`,`Sl = πra — St = πr(a + r) — V = πr²h ÷ 3 — a = √(r² + h²)`],
[`Sfera`,`S = 4πr² — V = (4/3)πr³`],
[`Solidi di rotazione`,`cilindro: rotazione di un rettangolo — cono: di un triangolo rettangolo — sfera: di un semicerchio`],
[`Rapporto tra cilindro, cono e sfera`,`cono : sfera : cilindro = 1 : 2 : 3 (stesso raggio r e altezza 2r)`],
[`Solidi simili`,`rapporto tra le superfici = (rapporto lineare)² — rapporto tra i volumi = (rapporto lineare)³`]
]);
FX3A(M,"Classe 3ª","Classe 3ª — Probabilità e statistica",[
[`Probabilità`,`P(A) = casi favorevoli ÷ casi possibili (tra 0 e 1)`],
[`Evento contrario`,`P(non A) = 1 − P(A)`],
[`Eventi incompatibili`,`P(A o B) = P(A) + P(B)`],
[`Eventi compatibili`,`P(A o B) = P(A) + P(B) − P(A e B)`],
[`Eventi indipendenti`,`P(A e B) = P(A) × P(B)`],
[`Moneta e dado`,`moneta: P(testa) = 1/2 — dado: P(un numero) = 1/6 — P(pari) = 3/6 = 1/2`],
[`Probabilità frequentista`,`P ≈ frequenza relativa (con molte prove) = successi ÷ prove`],
[`Scarto dalla media`,`scarto = valore − media (la somma degli scarti è 0)`],
[`Deviazione standard`,`σ = √[Σ(x − x̄)² ÷ n] (misura quanto i dati si disperdono attorno alla media)`],
[`Numero di disposizioni`,`n oggetti in fila: n! (3! = 6, 4! = 24, 5! = 120)`]
]);
FX3A(M,"Classe 3ª","Classe 3ª — Percentuali, sconti, interessi",[
[`Variazione percentuale`,`(valore finale − valore iniziale) ÷ valore iniziale × 100`],
[`Aumento e sconto successivi`,`+20% poi −20% non torna al prezzo iniziale: ×1,2 ×0,8 = ×0,96 (−4%)`],
[`Prezzo finale con più variazioni`,`prezzo × (1 + a₁) × (1 + a₂) …`],
[`Scorporo dell'IVA`,`imponibile = prezzo con IVA ÷ 1,22 — IVA = prezzo − imponibile`],
[`Interesse semplice`,`I = C · r · t (r in forma decimale: 3% = 0,03)`],
[`Interesse composto`,`M = C (1 + r)ⁿ`],
[`Sconto e IVA`,`prima si applica lo sconto sul prezzo, poi l'IVA sul prezzo scontato (se il prezzo è senza IVA)`],
[`Percentuale di una percentuale`,`il 20% del 50% = 0,20 × 0,50 = 10%`]
]);
})();
/* ===== Matematica (superiori): biennio ===== */
(function(){ const M="Matematica (superiori)"; const B="Biennio (1ª-2ª)";
FX3A(M,B,"Biennio — Insiemi, logica e valore assoluto",[
[`Insieme delle parti`,`un insieme con n elementi ha 2ⁿ sottoinsiemi`],
[`Leggi di De Morgan (insiemi)`,`complementare di (A ∪ B) = Ā ∩ B̄ — complementare di (A ∩ B) = Ā ∪ B̄`],
[`Leggi di De Morgan (logica)`,`¬(p ∧ q) ≡ ¬p ∨ ¬q — ¬(p ∨ q) ≡ ¬p ∧ ¬q`],
[`Implicazione`,`p → q ≡ ¬p ∨ q — contronominale: ¬q → ¬p (equivalente)`],
[`Quantificatori`,`∀ = per ogni — ∃ = esiste; ¬(∀x P(x)) ≡ ∃x ¬P(x); ¬(∃x P(x)) ≡ ∀x ¬P(x)`],
[`Intervalli`,`[a ; b] chiuso — (a ; b) aperto — [a ; +∞) illimitato — a < x < b ≡ x ∈ (a ; b)`],
[`Valore assoluto`,`|a| = a se a ≥ 0; |a| = −a se a < 0; |a| ≥ 0 sempre`],
[`Proprietà del valore assoluto`,`|a·b| = |a|·|b| — |a ÷ b| = |a| ÷ |b| — |a + b| ≤ |a| + |b| (disuguaglianza triangolare)`],
[`Disequazioni con valore assoluto`,`|x| < k ⟺ −k < x < k — |x| > k ⟺ x < −k oppure x > k (k > 0)`],
[`Distanza sulla retta`,`|x − a| = distanza di x da a`],
[`Equazione |f(x)| = g(x)`,`si risolvono i due casi f = g (con f ≥ 0) e f = −g (con f < 0), oppure f = ±g con g ≥ 0`]
]);
FX3A(M,B,"Biennio — Polinomi e scomposizioni",[
[`Somma di cubi`,`a³ + b³ = (a + b)(a² − ab + b²)`],
[`Differenza di cubi`,`a³ − b³ = (a − b)(a² + ab + b²)`],
[`Differenza di quarte potenze`,`a⁴ − b⁴ = (a² + b²)(a + b)(a − b)`],
[`Potenza n-esima`,`aⁿ − bⁿ = (a − b)(aⁿ⁻¹ + aⁿ⁻²b + … + bⁿ⁻¹)`],
[`Quarta potenza di un binomio`,`(a + b)⁴ = a⁴ + 4a³b + 6a²b² + 4ab³ + b⁴ (riga 1-4-6-4-1 del triangolo di Tartaglia)`],
[`Trinomio speciale`,`x² + sx + p = (x + a)(x + b) con a + b = s e a·b = p`],
[`Quadrato di binomio (scomposizione)`,`a² ± 2ab + b² = (a ± b)²`],
[`Raccoglimento parziale`,`ax + ay + bx + by = a(x + y) + b(x + y) = (a + b)(x + y)`],
[`Teorema del resto`,`il resto della divisione di P(x) per (x − a) è P(a)`],
[`Teorema di Ruffini`,`(x − a) divide P(x) ⟺ P(a) = 0`],
[`Radici razionali`,`le radici razionali p/q di un polinomio a coefficienti interi hanno p divisore del termine noto e q divisore del coefficiente direttore`],
[`Regola di Ruffini`,`divisione di P(x) per (x − a): si riporta il primo coefficiente, si moltiplica per a e si somma al coefficiente successivo`],
[`Frazioni algebriche`,`condizione di esistenza: denominatore ≠ 0; si semplifica scomponendo e dividendo i fattori comuni`],
[`Somma di frazioni algebriche`,`A/B + C/D = (A·D + B·C) ÷ (B·D) (meglio con mcm dei denominatori)`]
]);
FX3A(M,B,"Biennio — Equazioni, disequazioni e sistemi lineari",[
[`Equazione ax = b`,`a ≠ 0: x = b/a — a = 0 e b ≠ 0: impossibile — a = 0 e b = 0: indeterminata`],
[`Disequazione di 1° grado`,`ax > b: se a > 0 x > b/a; se a < 0 x < b/a (il verso si inverte)`],
[`Disequazione fratta`,`N(x)/D(x) > 0: si studia il segno di N e di D e si usa la regola dei segni (D ≠ 0)`],
[`Sistema di disequazioni`,`le soluzioni sono l'intersezione degli insiemi delle singole disequazioni`],
[`Sistema 2×2: determinante`,`D = a₁b₂ − a₂b₁ (sistema a₁x + b₁y = c₁ ; a₂x + b₂y = c₂)`],
[`Regola di Cramer`,`x = Dx/D con Dx = c₁b₂ − c₂b₁ ; y = Dy/D con Dy = a₁c₂ − a₂c₁`],
[`Classificazione del sistema`,`D ≠ 0 determinato — D = 0 e Dx ≠ 0 impossibile — D = Dx = Dy = 0 indeterminato`],
[`Metodo di sostituzione`,`si ricava x o y da un'equazione e si sostituisce nell'altra`],
[`Metodo del confronto`,`si ricava la stessa incognita da entrambe e si uguagliano i secondi membri`],
[`Metodo di riduzione`,`si moltiplicano le equazioni per numeri opportuni e si sommano per eliminare una incognita`],
[`Proporzionalità e sistemi`,`problemi con due incognite → sistema 2×2 (prezzi, miscugli, età, velocità)`]
]);
FX3A(M,B,"Biennio — Radicali",[
[`Definizione`,`ⁿ√a = b ⟺ bⁿ = a; n pari: a ≥ 0 e si prende b ≥ 0; n dispari: a qualunque`],
[`Radice di una potenza`,`ⁿ√(aᵐ) = a^(m/n) — ⁿ√(aⁿ) = |a| (n pari), a (n dispari)`],
[`Prodotto`,`ⁿ√a · ⁿ√b = ⁿ√(ab) (stesso indice, a, b ≥ 0)`],
[`Quoziente`,`ⁿ√a ÷ ⁿ√b = ⁿ√(a/b) (b ≠ 0)`],
[`Potenza di un radicale`,`(ⁿ√a)ᵐ = ⁿ√(aᵐ)`],
[`Radice di radice`,`ᵐ√(ⁿ√a) = ᵐⁿ√a`],
[`Proprietà invariantiva`,`ⁿ√(aᵐ) = ⁿᵏ√(aᵐᵏ) (si può cambiare indice)`],
[`Trasporto fuori dalla radice`,`√(a²b) = a√b (a ≥ 0): √72 = 6√2`],
[`Trasporto sotto radice`,`a√b = √(a²b) (a ≥ 0)`],
[`Somma di radicali simili`,`a√c + b√c = (a + b)√c`],
[`Razionalizzazione (monomio)`,`1/√a = √a/a — 1/ⁿ√aᵐ = ⁿ√(aⁿ⁻ᵐ)/a`],
[`Razionalizzazione (binomio)`,`1/(√a ± √b) = (√a ∓ √b)/(a − b)`],
[`Doppio radicale`,`√(a ± √b) = √[(a + √(a² − b))/2] ± √[(a − √(a² − b))/2] (se a² − b è un quadrato)`],
[`Prodotti notevoli con radicali`,`(√a + √b)(√a − √b) = a − b — (√a + √b)² = a + b + 2√(ab)`],
[`Equazione irrazionale √f = g`,`si risolve con g ≥ 0 e f = g² (si controllano le soluzioni)`],
[`Disequazione √f < g`,`f ≥ 0, g > 0, f < g²`],
[`Disequazione √f > g`,`(g < 0 e f ≥ 0) oppure (g ≥ 0 e f > g²)`],
[`Potenze con esponente razionale`,`a^(m/n) = ⁿ√(aᵐ), con a > 0`]
]);
FX3A(M,B,"Biennio — Equazioni di secondo grado e oltre",[
[`Casi di Δ`,`Δ > 0: due radici reali distinte — Δ = 0: radice doppia x = −b/2a — Δ < 0: nessuna radice reale`],
[`Equazione spuria (c = 0)`,`ax² + bx = 0 → x(ax + b) = 0 → x = 0 oppure x = −b/a`],
[`Equazione pura (b = 0)`,`ax² + c = 0 → x = ±√(−c/a) (se −c/a ≥ 0)`],
[`Scomposizione del trinomio`,`ax² + bx + c = a(x − x₁)(x − x₂)`],
[`Equazione dalla somma e dal prodotto`,`x² − s·x + p = 0 (s = x₁ + x₂, p = x₁·x₂)`],
[`Somma dei quadrati delle radici`,`x₁² + x₂² = s² − 2p`],
[`Somma dei reciproci`,`1/x₁ + 1/x₂ = s/p (p ≠ 0)`],
[`Somma dei cubi`,`x₁³ + x₂³ = s³ − 3sp`],
[`Differenza delle radici`,`|x₁ − x₂| = √Δ ÷ |a|`],
[`Radici concordi o discordi`,`p > 0 e Δ ≥ 0 concordi (positive se s > 0, negative se s < 0) — p < 0 discordi`],
[`Equazione biquadratica`,`ax⁴ + bx² + c = 0 → si pone t = x² (t ≥ 0)`],
[`Equazione binomia`,`xⁿ = k: n dispari una radice reale; n pari due radici (k > 0), nessuna (k < 0)`],
[`Equazione parametrica`,`si studia Δ(k) e i segni di s(k), p(k) per classificare le radici`],
[`Sistema di secondo grado`,`si risolve per sostituzione: si ricava una incognita dall'equazione lineare`],
[`Sistema simmetrico`,`x + y = s ; x·y = p → x, y sono le radici di t² − s·t + p = 0`],
[`Disequazione prodotto o fratta`,`si studia il segno di ogni fattore e si costruisce lo schema dei segni`]
]);
FX3A(M,B,"Biennio — Geometria euclidea: similitudine e circonferenza",[
[`Teorema di Talete`,`rette parallele tagliate da trasversali formano segmenti proporzionali: AB : BC = A′B′ : B′C′`],
[`Teorema della bisettrice`,`la bisettrice dell'angolo in A divide il lato opposto in parti proporzionali ai lati: BD : DC = AB : AC`],
[`Criteri di similitudine dei triangoli`,`AA (due angoli) — LAL (due lati proporzionali e angolo compreso uguale) — LLL (tre lati proporzionali)`],
[`Rapporto tra le aree di figure simili`,`A′ ÷ A = k² (k = rapporto di similitudine)`],
[`Rapporto tra i volumi di solidi simili`,`V′ ÷ V = k³`],
[`Primo teorema di Euclide`,`cateto² = ipotenusa × proiezione del cateto: c₁² = i · p₁`],
[`Secondo teorema di Euclide`,`h² = p₁ · p₂ (altezza sull'ipotenusa)`],
[`Teorema delle corde`,`se due corde si incontrano in P: PA · PB = PC · PD`],
[`Teorema della secante e della tangente`,`PT² = PA · PB (T punto di tangenza, A e B intersezioni della secante)`],
[`Sezione aurea`,`la parte aurea x di un segmento a: a : x = x : (a − x) → x = a(√5 − 1)/2 ≈ 0,618·a`],
[`Rapporto aureo`,`φ = (1 + √5)/2 ≈ 1,618 (φ² = φ + 1)`],
[`Raggio del cerchio inscritto`,`r = A ÷ p (A area, p semiperimetro)`],
[`Raggio del cerchio circoscritto`,`R = abc ÷ (4A) = a ÷ (2 sin A)`],
[`Lunghezza della mediana`,`m_a = ½ √(2b² + 2c² − a²)`],
[`Quadrilatero inscrittibile`,`gli angoli opposti sono supplementari (somma 180°)`],
[`Quadrilatero circoscrittibile`,`la somma di due lati opposti = la somma degli altri due`],
[`Teorema di Tolomeo`,`in un quadrilatero inscritto: AC · BD = AB · CD + BC · AD`],
[`Poligoni regolari inscritti (lato in funzione di r)`,`triangolo r√3 — quadrato r√2 — esagono r — ottagono r√(2 − √2)`],
[`Angoli alla circonferenza`,`angolo alla circonferenza = ½ angolo al centro che insiste sullo stesso arco`]
]);
FX3A(M,B,"Biennio — Funzioni e grafici",[
[`Funzione`,`ogni x del dominio ha un solo y: y = f(x)`],
[`Dominio`,`radice pari: radicando ≥ 0 — frazione: denominatore ≠ 0 — logaritmo: argomento > 0`],
[`Funzione composta`,`(f ∘ g)(x) = f(g(x))`],
[`Funzione inversa`,`f⁻¹(f(x)) = x; il grafico di f⁻¹ è il simmetrico di quello di f rispetto alla bisettrice y = x`],
[`Funzione pari / dispari`,`pari: f(−x) = f(x), simmetria rispetto all'asse y — dispari: f(−x) = −f(x), simmetria rispetto all'origine`],
[`Traslazione`,`y = f(x) + k: su di k — y = f(x − h): a destra di h`],
[`Simmetrie`,`y = −f(x) rispetto all'asse x — y = f(−x) rispetto all'asse y — y = −f(−x) rispetto all'origine`],
[`Valore assoluto del grafico`,`y = |f(x)| ribalta sopra l'asse x le parti negative — y = f(|x|) riflette la parte x ≥ 0 rispetto all'asse y`],
[`Dilatazione`,`y = a·f(x): verticale — y = f(bx): orizzontale (fattore 1/b)`],
[`Funzione omografica`,`y = (ax + b)/(cx + d): iperbole con asintoti x = −d/c e y = a/c`],
[`Proporzionalità inversa`,`y = k/x (iperbole equilatera, asintoti gli assi)`],
[`Funzione lineare a tratti`,`valore assoluto, parte intera: si studia in ogni intervallo`],
[`Parabola y = ax² + bx + c`,`vertice (−b/2a ; −Δ/4a) — asse x = −b/2a — apre in alto se a > 0`],
[`Intersezioni con gli assi`,`asse y: x = 0 → (0 ; c) — asse x: ax² + bx + c = 0`]
]);
FX3A(M,B,"Biennio — Statistica descrittiva e correlazione",[
[`Quartili`,`Q₁ = 25° percentile, Q₂ = mediana, Q₃ = 75° percentile`],
[`Scarto interquartile`,`IQR = Q₃ − Q₁ (scatola del box plot)`],
[`Varianza (popolazione)`,`σ² = Σ(xᵢ − x̄)² ÷ n`],
[`Varianza (campione)`,`s² = Σ(xᵢ − x̄)² ÷ (n − 1)`],
[`Formula rapida della varianza`,`σ² = (Σxᵢ² ÷ n) − x̄²`],
[`Coefficiente di variazione`,`CV = σ ÷ |x̄| (indice relativo di dispersione)`],
[`Media geometrica`,`G = ⁿ√(x₁·x₂·…·xₙ)`],
[`Media armonica`,`H = n ÷ Σ(1/xᵢ)`],
[`Disuguaglianza tra le medie`,`H ≤ G ≤ A (armonica ≤ geometrica ≤ aritmetica)`],
[`Covarianza`,`cov(x, y) = Σ(xᵢ − x̄)(yᵢ − ȳ) ÷ n`],
[`Coefficiente di correlazione`,`r = cov(x, y) ÷ (σₓ σᵧ), con −1 ≤ r ≤ 1`],
[`Retta di regressione (minimi quadrati)`,`y = a·x + b con a = cov(x, y) ÷ σₓ² e b = ȳ − a·x̄`],
[`Proprietà della media`,`la somma degli scarti dalla media è 0; Σ(xᵢ − x̄)² è minima per x̄`]
]);
FX3A(M,B,"Biennio — Probabilità",[
[`Probabilità classica`,`P(A) = casi favorevoli ÷ casi possibili`],
[`Evento contrario`,`P(Ā) = 1 − P(A)`],
[`Unione di eventi`,`P(A ∪ B) = P(A) + P(B) − P(A ∩ B)`],
[`Probabilità condizionata`,`P(A | B) = P(A ∩ B) ÷ P(B)`],
[`Prodotto logico`,`P(A ∩ B) = P(A) · P(B | A)`],
[`Eventi indipendenti`,`P(A | B) = P(A) ⟺ P(A ∩ B) = P(A) · P(B)`],
[`Probabilità totale`,`P(B) = Σ P(Aᵢ) · P(B | Aᵢ) (Aᵢ partizione)`],
[`Teorema di Bayes`,`P(A | B) = P(B | A) · P(A) ÷ P(B)`],
[`Prove ripetute (Bernoulli)`,`P(k successi su n prove) = C(n, k) · pᵏ · (1 − p)ⁿ⁻ᵏ`],
[`Valore atteso`,`E(X) = Σ xᵢ · pᵢ`],
[`Legge dei grandi numeri`,`la frequenza relativa tende alla probabilità al crescere del numero delle prove`]
]);
FX3A(M,B,"Biennio — Successioni e progressioni",[
[`Progressione aritmetica: termine`,`aₙ = a₁ + (n − 1)·d`],
[`Progressione aritmetica: somma`,`Sₙ = n(a₁ + aₙ) ÷ 2`],
[`Progressione geometrica: termine`,`aₙ = a₁ · qⁿ⁻¹`],
[`Progressione geometrica: somma`,`Sₙ = a₁ (qⁿ − 1) ÷ (q − 1) (q ≠ 1)`],
[`Serie geometrica`,`a₁ + a₁q + a₁q² + … = a₁ ÷ (1 − q) se |q| < 1`],
[`Somma dei primi n naturali`,`1 + 2 + … + n = n(n + 1) ÷ 2`],
[`Somma dei primi n quadrati`,`1² + 2² + … + n² = n(n + 1)(2n + 1) ÷ 6`],
[`Somma dei primi n cubi`,`1³ + 2³ + … + n³ = [n(n + 1) ÷ 2]²`],
[`Somma dei primi n dispari`,`1 + 3 + 5 + … + (2n − 1) = n²`],
[`Principio di induzione`,`P(1) vero e P(n) → P(n+1) per ogni n ⟹ P(n) vero per ogni n`]
]);
})();
/* ===== Matematica (superiori): triennio ===== */
(function(){ const M="Matematica (superiori)";
const T3="3ª superiore", T4="4ª superiore", T5="5ª superiore";
FX3A(M,T3,"3ª — Geometria analitica: la retta (completa)",[
[`Forma implicita`,`ax + by + c = 0 → coefficiente angolare m = −a/b (b ≠ 0)`],
[`Forma segmentaria`,`x/p + y/q = 1 (la retta taglia gli assi in (p ; 0) e (0 ; q))`],
[`Retta per un punto con coefficiente angolare`,`y − y₁ = m (x − x₁)`],
[`Retta per due punti`,`(y − y₁) ÷ (y₂ − y₁) = (x − x₁) ÷ (x₂ − x₁)`],
[`Distanza punto-retta`,`d = |a x₀ + b y₀ + c| ÷ √(a² + b²)`],
[`Distanza tra rette parallele`,`d = |c₁ − c₂| ÷ √(a² + b²)`],
[`Asse di un segmento`,`(x − x₁)² + (y − y₁)² = (x − x₂)² + (y − y₂)²`],
[`Baricentro del triangolo`,`G = [(x₁ + x₂ + x₃)/3 ; (y₁ + y₂ + y₃)/3]`],
[`Area del triangolo con le coordinate`,`A = ½ |x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|`],
[`Punto che divide un segmento in rapporto k`,`P = [(x₁ + k x₂)/(1 + k) ; (y₁ + k y₂)/(1 + k)] (k = AP : PB)`],
[`Angolo tra due rette`,`tan θ = |(m₂ − m₁) ÷ (1 + m₁m₂)|`],
[`Fascio proprio di rette`,`(ax + by + c) + k(a′x + b′y + c′) = 0, passa per il punto di intersezione delle due rette`],
[`Fascio improprio`,`y = mx + q con m fisso: rette tutte parallele`],
[`Bisettrici di due rette`,`|ax + by + c| ÷ √(a²+b²) = |a′x + b′y + c′| ÷ √(a′²+b′²)`],
[`Traslazione`,`x′ = x + a ; y′ = y + b`],
[`Simmetrie`,`asse x: (x ; −y) — asse y: (−x ; y) — origine: (−x ; −y) — bisettrice y = x: (y ; x)`],
[`Rotazione di θ attorno all'origine`,`x′ = x cos θ − y sin θ ; y′ = x sin θ + y cos θ`],
[`Omotetia di centro O e rapporto k`,`x′ = k x ; y′ = k y`]
]);
FX3A(M,T3,"3ª — Le coniche: circonferenza, parabola, ellisse, iperbole",[
[`Circonferenza (centro e raggio)`,`(x − α)² + (y − β)² = r²`],
[`Circonferenza: raggio dalla forma generale`,`x² + y² + ax + by + c = 0 → r = √(a²/4 + b²/4 − c) (esiste se il radicando è ≥ 0)`],
[`Tangente alla circonferenza in P₀`,`(x₀ − α)(x − α) + (y₀ − β)(y − β) = r² (formula di sdoppiamento)`],
[`Posizione retta-circonferenza`,`distanza del centro dalla retta: < r secante, = r tangente, > r esterna`],
[`Parabola: vertice, asse`,`y = ax² + bx + c → V(−b/2a ; −Δ/4a), asse x = −b/2a`],
[`Parabola: fuoco e direttrice`,`F(−b/2a ; (1 − Δ)/4a) — direttrice y = (−1 − Δ)/4a`],
[`Parabola con asse orizzontale`,`x = ay² + by + c`],
[`Definizione di parabola`,`luogo dei punti equidistanti da un punto (fuoco) e da una retta (direttrice)`],
[`Tangente alla parabola`,`si impone Δ = 0 nell'equazione risolvente del sistema parabola-retta`],
[`Ellisse`,`x²/a² + y²/b² = 1 — vertici (±a ; 0), (0 ; ±b) — area = π·a·b`],
[`Ellisse: fuochi (a > b)`,`F(±c ; 0) con c² = a² − b² — eccentricità e = c/a (0 < e < 1)`],
[`Definizione di ellisse`,`PF₁ + PF₂ = 2a (costante)`],
[`Tangente all'ellisse in P₀`,`x₀x/a² + y₀y/b² = 1`],
[`Iperbole`,`x²/a² − y²/b² = 1 — vertici (±a ; 0) — asintoti y = ±(b/a)x`],
[`Iperbole: fuochi`,`F(±c ; 0) con c² = a² + b² — eccentricità e = c/a > 1`],
[`Definizione di iperbole`,`|PF₁ − PF₂| = 2a`],
[`Iperbole equilatera`,`x² − y² = a² (asintoti y = ±x, e = √2) — riferita agli asintoti: xy = k`],
[`Iperbole omografica`,`y = (ax + b)/(cx + d): centro (−d/c ; a/c), asintoti x = −d/c e y = a/c`],
[`Eccentricità`,`circonferenza 0 — ellisse < 1 — parabola 1 — iperbole > 1`],
[`Classificazione delle coniche`,`Ax² + Bxy + Cy² + Dx + Ey + F = 0 : B² − 4AC < 0 ellisse, = 0 parabola, > 0 iperbole`],
[`Fascio di circonferenze`,`C₁ + k·C₂ = 0 (k ≠ −1) : circonferenze per le intersezioni di C₁ e C₂ (asse radicale per k = −1)`]
]);
FX3A(M,T3,"3ª — Funzioni, equazioni con valore assoluto e irrazionali",[
[`Funzione iniettiva, suriettiva, biunivoca`,`iniettiva: x₁ ≠ x₂ ⟹ f(x₁) ≠ f(x₂) — suriettiva: ogni y è immagine — biunivoca: entrambe (è invertibile)`],
[`Funzione crescente / decrescente`,`crescente: x₁ < x₂ ⟹ f(x₁) < f(x₂)`],
[`Funzione periodica`,`f(x + T) = f(x): T periodo`],
[`Disequazione di 2° grado`,`ax² + bx + c > 0 (a > 0): Δ > 0 → valori esterni alle radici; Δ = 0 → x ≠ x₀; Δ < 0 → sempre`],
[`Equazione |A| = |B|`,`A = B oppure A = −B`],
[`Equazione |A| = B`,`B ≥ 0 e (A = B oppure A = −B)`],
[`Disequazione |A| < B`,`−B < A < B (B > 0)`],
[`Disequazione |A| > B`,`A < −B oppure A > B`],
[`Disequazione di grado superiore`,`si scompone in fattori e si studia il segno di ciascuno`],
[`Disequazioni irrazionali`,`√f < g : f ≥ 0, g > 0, f < g² — √f > g : (g < 0 e f ≥ 0) oppure (g ≥ 0 e f > g²)`]
]);
FX3A(M,T4,"4ª — Esponenziali e logaritmi (completi)",[
[`Funzione esponenziale`,`y = aˣ (a > 0, a ≠ 1) : cresce se a > 1, decresce se 0 < a < 1; passa per (0 ; 1)`],
[`Proprietà delle potenze (esponente reale)`,`aˣ·aʸ = aˣ⁺ʸ — (aˣ)ʸ = aˣʸ — a⁻ˣ = 1/aˣ`],
[`Equazione esponenziale elementare`,`aᶠ = aᵍ ⟺ f = g`],
[`Disequazione esponenziale`,`a > 1: aᶠ < aᵍ ⟺ f < g — 0 < a < 1: il verso si inverte`],
[`Numero di Nepero`,`e ≈ 2,71828 ; e = lim (1 + 1/n)ⁿ`],
[`Funzione logaritmica`,`y = logₐ x (x > 0) : inversa di aˣ; passa per (1 ; 0)`],
[`Esistenza del logaritmo`,`logₐ f(x) esiste se f(x) > 0`],
[`Identità fondamentali`,`a^(logₐ x) = x — logₐ(aˣ) = x`],
[`Cambio di base`,`logₐ x = ln x ÷ ln a = log_b x ÷ log_b a`],
[`Logaritmo naturale e decimale`,`ln = logₑ — log = log₁₀ : log 1000 = 3, ln e = 1`],
[`Equazione logaritmica`,`logₐ f = logₐ g ⟺ f = g con f > 0 e g > 0`],
[`Disequazione logaritmica`,`a > 1: logₐ f < logₐ g ⟺ 0 < f < g — 0 < a < 1: il verso si inverte`],
[`Crescita esponenziale`,`N(t) = N₀ · e^(kt) : raddoppia in T = ln 2 ÷ k`],
[`Decadimento`,`N(t) = N₀ · e^(−λt) = N₀ · (1/2)^(t / T½), T½ = ln 2 ÷ λ ≈ 0,693/λ`],
[`Interesse composto`,`M = C · (1 + r)ⁿ ; capitalizzazione continua M = C · e^(rt)`],
[`Scale logaritmiche`,`pH = −log[H⁺] — decibel L = 10 log(I/I₀) — magnitudo Richter (logaritmica)`]
]);
FX3A(M,T4,"4ª — Goniometria: angoli, funzioni, grafici",[
[`Radianti`,`α(rad) = α° × π/180 — α° = α(rad) × 180/π — 180° = π rad — 1 rad ≈ 57,3°`],
[`Lunghezza dell'arco`,`l = α · r (α in radianti)`],
[`Area del settore`,`A = ½ α r²`],
[`Altre funzioni goniometriche`,`1/cos = secante — 1/sin = cosecante — cos/sin = cotangente = 1/tan`],
[`Valori notevoli: seno`,`sin 0 = 0 ; sin 30° = 1/2 ; sin 45° = √2/2 ; sin 60° = √3/2 ; sin 90° = 1`],
[`Valori notevoli: coseno`,`cos 0 = 1 ; cos 30° = √3/2 ; cos 45° = √2/2 ; cos 60° = 1/2 ; cos 90° = 0`],
[`Valori notevoli: tangente`,`tan 0 = 0 ; tan 30° = √3/3 ; tan 45° = 1 ; tan 60° = √3 ; tan 90° non esiste`],
[`Angoli di 15° e 75°`,`sin 15° = (√6 − √2)/4 ; cos 15° = (√6 + √2)/4 ; tan 15° = 2 − √3 ; tan 75° = 2 + √3`],
[`Angoli opposti`,`sin(−α) = −sin α ; cos(−α) = cos α ; tan(−α) = −tan α`],
[`Angoli supplementari`,`sin(π − α) = sin α ; cos(π − α) = −cos α`],
[`Angoli che differiscono di π`,`sin(π + α) = −sin α ; cos(π + α) = −cos α ; tan(π + α) = tan α`],
[`Angoli complementari`,`sin(π/2 − α) = cos α ; cos(π/2 − α) = sin α ; sin(π/2 + α) = cos α ; cos(π/2 + α) = −sin α`],
[`Relazioni con la tangente`,`1 + tan² α = 1/cos² α — 1 + cot² α = 1/sin² α`],
[`Periodi`,`sin e cos: 2π — tan e cot: π`],
[`Grafico sinusoidale`,`y = A sin(ωx + φ) + k : ampiezza |A|, periodo T = 2π/ω, sfasamento −φ/ω, traslazione verticale k`],
[`Pulsazione`,`ω = 2π/T = 2πf`],
[`Funzioni inverse`,`arcsin: [−1 ; 1] → [−π/2 ; π/2] — arccos: [−1 ; 1] → [0 ; π] — arctan: ℝ → (−π/2 ; π/2)`]
]);
FX3A(M,T4,"4ª — Formule goniometriche ed equazioni",[
[`Addizione e sottrazione (seno)`,`sin(α ± β) = sin α cos β ± cos α sin β`],
[`Addizione e sottrazione (coseno)`,`cos(α ± β) = cos α cos β ∓ sin α sin β`],
[`Addizione e sottrazione (tangente)`,`tan(α ± β) = (tan α ± tan β) ÷ (1 ∓ tan α tan β)`],
[`Duplicazione`,`sin 2α = 2 sin α cos α — tan 2α = 2 tan α ÷ (1 − tan² α)`],
[`Duplicazione (coseno)`,`cos 2α = cos² α − sin² α = 2cos² α − 1 = 1 − 2sin² α`],
[`Triplicazione`,`sin 3α = 3 sin α − 4 sin³ α — cos 3α = 4 cos³ α − 3 cos α`],
[`Bisezione`,`sin(α/2) = ±√[(1 − cos α)/2] — cos(α/2) = ±√[(1 + cos α)/2]`],
[`Bisezione (tangente)`,`tan(α/2) = sin α ÷ (1 + cos α) = (1 − cos α) ÷ sin α`],
[`Formule parametriche (t = tan α/2)`,`sin α = 2t ÷ (1 + t²) — cos α = (1 − t²) ÷ (1 + t²) — tan α = 2t ÷ (1 − t²)`],
[`Prostaferesi: somma di seni`,`sin p + sin q = 2 sin[(p+q)/2] cos[(p−q)/2]`],
[`Prostaferesi: differenza di seni`,`sin p − sin q = 2 cos[(p+q)/2] sin[(p−q)/2]`],
[`Prostaferesi: somma di coseni`,`cos p + cos q = 2 cos[(p+q)/2] cos[(p−q)/2]`],
[`Prostaferesi: differenza di coseni`,`cos p − cos q = −2 sin[(p+q)/2] sin[(p−q)/2]`],
[`Formule di Werner`,`sin α cos β = ½[sin(α+β) + sin(α−β)] — cos α cos β = ½[cos(α−β) + cos(α+β)] — sin α sin β = ½[cos(α−β) − cos(α+β)]`],
[`Equazione sin x = a`,`x = α + 2kπ oppure x = π − α + 2kπ (α = arcsin a)`],
[`Equazione cos x = a`,`x = ±α + 2kπ (α = arccos a)`],
[`Equazione tan x = a`,`x = α + kπ (α = arctan a)`],
[`Equazione lineare in sin e cos`,`a sin x + b cos x = c → R sin(x + φ) = c con R = √(a² + b²), tan φ = b/a ; esiste soluzione se |c| ≤ R`],
[`Equazione omogenea di 2° grado`,`a sin² x + b sin x cos x + c cos² x = 0 → si divide per cos² x e si pone t = tan x`]
]);
FX3A(M,T4,"4ª — Trigonometria: triangoli e vettori",[
[`Triangolo rettangolo`,`cateto opposto = ipotenusa × sin α = altro cateto × tan α ; cateto adiacente = ipotenusa × cos α`],
[`Teorema dei seni`,`a/sin A = b/sin B = c/sin C = 2R`],
[`Teorema del coseno`,`a² = b² + c² − 2bc cos A`],
[`Teorema delle proiezioni`,`a = b cos C + c cos B`],
[`Area del triangolo`,`A = ½ ab sin C = abc ÷ 4R = r·p = √[p(p−a)(p−b)(p−c)]`],
[`Area del parallelogramma`,`A = ab sin θ`],
[`Area del quadrilatero dalle diagonali`,`A = ½ d₁ d₂ sin θ`],
[`Area del poligono regolare`,`A = (n/2) R² sin(2π/n) = (n/4) l² cot(π/n)`],
[`Risoluzione dei triangoli`,`LAL → coseno; ALA → seni; LLL → coseno; LLA → seni (caso ambiguo)`],
[`Coordinate polari`,`x = ρ cos θ ; y = ρ sin θ ; ρ = √(x² + y²) ; tan θ = y/x`],
[`Vettori: componenti`,`v = (v cos θ ; v sin θ) ; modulo |v| = √(vₓ² + vᵧ²)`],
[`Prodotto scalare`,`a · b = |a||b| cos θ = aₓbₓ + aᵧbᵧ (se 0 → perpendicolari)`],
[`Prodotto vettoriale`,`|a × b| = |a||b| sin θ (area del parallelogramma)`],
[`Teorema del coseno per la somma di vettori`,`|a + b|² = a² + b² + 2ab cos θ`]
]);
FX3A(M,T4,"4ª — Numeri complessi (completi)",[
[`Potenze di i`,`i⁰ = 1, i¹ = i, i² = −1, i³ = −i, i⁴ = 1 : iⁿ dipende da n mod 4`],
[`Quoziente`,`z₁/z₂ = z₁·z̄₂ ÷ |z₂|²`],
[`Proprietà del coniugato`,`z·z̄ = |z|² — Re z = (z + z̄)/2 — Im z = (z − z̄)/(2i)`],
[`Modulo`,`|z₁z₂| = |z₁||z₂| — |z₁ + z₂| ≤ |z₁| + |z₂|`],
[`Prodotto in forma trigonometrica`,`z₁z₂ = ρ₁ρ₂[cos(θ₁+θ₂) + i sin(θ₁+θ₂)]`],
[`Quoziente in forma trigonometrica`,`z₁/z₂ = (ρ₁/ρ₂)[cos(θ₁−θ₂) + i sin(θ₁−θ₂)]`],
[`Formula di Eulero`,`e^(iθ) = cos θ + i sin θ — forma esponenziale z = ρ e^(iθ)`],
[`Identità di Eulero`,`e^(iπ) + 1 = 0`],
[`Radici n-esime di un numero complesso`,`z_k = ⁿ√ρ [cos((θ + 2kπ)/n) + i sin((θ + 2kπ)/n)], k = 0, 1, …, n − 1`],
[`Radici n-esime dell'unità`,`stanno sui vertici di un poligono regolare di n lati inscritto nella circonferenza unitaria`],
[`Equazione di 2° grado con Δ < 0`,`x = [−b ± i√(−Δ)] ÷ 2a (radici complesse coniugate)`],
[`Teorema fondamentale dell'algebra`,`ogni polinomio di grado n ha n radici complesse (contate con la molteplicità)`],
[`Radici complesse coniugate`,`se un polinomio ha coefficienti reali, le radici non reali compaiono a coppie coniugate`]
]);
FX3A(M,T4,"4ª — Spazio: solidi e geometria analitica",[
[`Poliedri regolari: spigoli e vertici`,`tetraedro S6 V4 — cubo S12 V8 — ottaedro S12 V6 — dodecaedro S30 V20 — icosaedro S30 V12`],
[`Formula di Eulero`,`V − S + F = 2`],
[`Prisma retto`,`V = Sb · h ; Sl = 2p · h`],
[`Piramide`,`V = Sb · h ÷ 3`],
[`Tronco di piramide`,`V = h/3 · (S₁ + S₂ + √(S₁S₂))`],
[`Tronco di cono`,`V = πh/3 · (R² + r² + Rr) ; Sl = π a (R + r)`],
[`Sfera`,`S = 4πr² ; V = (4/3)πr³`],
[`Calotta e zona sferica`,`superficie = 2π r h (h altezza della calotta o della zona)`],
[`Segmento sferico a una base`,`V = π h² (3r − h) ÷ 3`],
[`Principio di Cavalieri`,`solidi con uguale altezza e sezioni parallele di uguale area hanno uguale volume`],
[`Tetraedro regolare`,`V = l³ √2 ÷ 12 ; altezza h = l √(2/3)`],
[`Distanza tra due punti nello spazio`,`d = √(Δx² + Δy² + Δz²)`],
[`Piano`,`ax + by + cz + d = 0 ; vettore normale (a ; b ; c)`],
[`Distanza punto-piano`,`d = |a x₀ + b y₀ + c z₀ + d| ÷ √(a² + b² + c²)`],
[`Piani paralleli e perpendicolari`,`paralleli: (a ; b ; c) proporzionali — perpendicolari: aa′ + bb′ + cc′ = 0`],
[`Equazione della sfera`,`(x − a)² + (y − b)² + (z − c)² = r²`],
[`Retta nello spazio (parametrica)`,`x = x₀ + l t ; y = y₀ + m t ; z = z₀ + n t : (l ; m ; n) vettore direzione`],
[`Punto medio nello spazio`,`M = [(x₁+x₂)/2 ; (y₁+y₂)/2 ; (z₁+z₂)/2]`]
]);
FX3A(M,T4,"4ª — Calcolo combinatorio e probabilità (completi)",[
[`Combinazioni con ripetizione`,`C′ₙ,ₖ = (n + k − 1)! ÷ [k!(n − 1)!]`],
[`Proprietà dei coefficienti binomiali`,`C(n, k) = C(n, n − k) — C(n, 0) = 1 — C(n, k) + C(n, k+1) = C(n+1, k+1)`],
[`Somma dei coefficienti binomiali`,`Σ C(n, k) = 2ⁿ`],
[`Triangolo di Tartaglia`,`ogni numero è la somma dei due sovrastanti`],
[`Permutazioni circolari`,`(n − 1)!`],
[`Anagrammi`,`n! ÷ (k₁! k₂! …) (lettere ripetute)`],
[`Probabilità totale`,`P(B) = ΣP(Aᵢ)P(B | Aᵢ)`],
[`Bayes`,`P(Aᵢ | B) = P(B | Aᵢ)P(Aᵢ) ÷ ΣP(B | Aⱼ)P(Aⱼ)`],
[`Prove ripetute`,`P(k) = C(n, k) pᵏ (1 − p)ⁿ⁻ᵏ — media np — varianza np(1 − p)`],
[`Probabilità di almeno un successo`,`1 − (1 − p)ⁿ`],
[`Valore atteso`,`E(X) = Σ xᵢ pᵢ — E(aX + b) = aE(X) + b`],
[`Varianza di una variabile casuale`,`Var(X) = E(X²) − [E(X)]² — Var(aX + b) = a² Var(X)`]
]);
FX3A(M,T5,"5ª — Limiti e continuità",[
[`Definizione di limite (finito)`,`lim(x→c) f(x) = l ⟺ ∀ε > 0 ∃δ > 0 : 0 < |x − c| < δ ⟹ |f(x) − l| < ε`],
[`Algebra dei limiti`,`lim(f ± g) = lim f ± lim g — lim(f·g) = lim f · lim g — lim(f/g) = lim f / lim g (lim g ≠ 0)`],
[`Forme indeterminate`,`+∞ − ∞ ; 0 · ∞ ; ∞/∞ ; 0/0 ; 1^∞ ; 0⁰ ; ∞⁰`],
[`Limiti di polinomi e rapporti`,`per x → ∞ un polinomio si comporta come il termine di grado massimo`],
[`Rapporto di polinomi (x → ∞)`,`grado N > grado D → ±∞ ; N = D → rapporto dei coefficienti direttori ; N < D → 0`],
[`Gerarchia degli infiniti`,`ln x ≪ xᵃ ≪ aˣ ≪ x! ≪ xˣ (per x → +∞)`],
[`Limite notevole del coseno`,`lim(x→0) (1 − cos x)/x² = ½`],
[`Limite notevole della tangente`,`lim(x→0) tan x / x = 1`],
[`Limite esponenziale`,`lim(x→0) (eˣ − 1)/x = 1 — lim(x→0) (aˣ − 1)/x = ln a`],
[`Limite di (1 + x)^(1/x)`,`lim(x→0) (1 + x)^(1/x) = e — lim(x→∞) (1 + a/x)ˣ = eᵃ`],
[`Limite della potenza`,`lim(x→0) [(1 + x)ᵏ − 1]/x = k`],
[`Limiti delle funzioni inverse`,`lim(x→0) arcsin x / x = 1 — lim(x→0) arctan x / x = 1`],
[`Asintoto verticale`,`x = c se lim(x→c) f(x) = ±∞`],
[`Asintoto orizzontale`,`y = l se lim(x→±∞) f(x) = l`],
[`Asintoto obliquo`,`y = mx + q con m = lim f(x)/x e q = lim [f(x) − mx] (x → ±∞)`],
[`Funzione continua`,`lim(x→c) f(x) = f(c)`],
[`Discontinuità`,`1ª specie: salto (limiti finiti diversi) — 2ª specie: limite infinito o inesistente — 3ª specie: eliminabile (il limite esiste ma ≠ f(c))`],
[`Teorema dei carabinieri`,`g ≤ f ≤ h e lim g = lim h = l ⟹ lim f = l`],
[`Teorema di Weierstrass`,`f continua su [a ; b] ammette massimo e minimo assoluti`],
[`Teorema degli zeri (Bolzano)`,`f continua su [a ; b] con f(a)·f(b) < 0 ⟹ ∃ c : f(c) = 0`],
[`Teorema dei valori intermedi`,`f continua assume tutti i valori tra f(a) e f(b)`],
[`Infinitesimi equivalenti (x → 0)`,`sin x ∼ x ; tan x ∼ x ; ln(1+x) ∼ x ; eˣ − 1 ∼ x ; 1 − cos x ∼ x²/2`]
]);
FX3A(M,T5,"5ª — Derivate e teoremi del calcolo differenziale",[
[`Definizione di derivata`,`f′(x) = lim(h→0) [f(x + h) − f(x)] ÷ h`],
[`Retta tangente`,`y − f(x₀) = f′(x₀)(x − x₀)`],
[`Retta normale`,`y − f(x₀) = −1/f′(x₀) · (x − x₀)`],
[`Derivata di una potenza (generale)`,`D(xᵃ) = a·xᵃ⁻¹ — D(√x) = 1/(2√x) — D(1/x) = −1/x²`],
[`Derivata della tangente`,`D(tan x) = 1/cos² x = 1 + tan² x`],
[`Derivata della cotangente`,`D(cot x) = −1/sin² x`],
[`Derivata di aˣ`,`D(aˣ) = aˣ ln a`],
[`Derivata di logₐ x`,`D(logₐ x) = 1 ÷ (x ln a)`],
[`Derivata di arcsin e arccos`,`D(arcsin x) = 1/√(1 − x²) — D(arccos x) = −1/√(1 − x²)`],
[`Derivata di arctan`,`D(arctan x) = 1/(1 + x²)`],
[`Derivata di f(x)^g(x)`,`D(f^g) = f^g · [g′ ln f + g f′ / f]`],
[`Derivata della funzione inversa`,`(f⁻¹)′(y) = 1/f′(x), con y = f(x)`],
[`Derivata del valore assoluto`,`D|x| = x/|x| = segno di x (x ≠ 0)`],
[`Differenziale`,`df = f′(x) dx`],
[`Teorema di Rolle`,`f continua su [a ; b], derivabile su (a ; b), f(a) = f(b) ⟹ ∃ c : f′(c) = 0`],
[`Teorema di Lagrange`,`∃ c ∈ (a ; b) : f′(c) = [f(b) − f(a)] ÷ (b − a)`],
[`Teorema di Cauchy`,`[f(b) − f(a)] · g′(c) = [g(b) − g(a)] · f′(c)`],
[`Teorema di de L'Hôpital`,`se lim f/g è 0/0 o ∞/∞ allora lim f/g = lim f′/g′ (se quest'ultimo esiste)`],
[`Teorema di Fermat`,`in un massimo o minimo interno (con f derivabile) si ha f′(x₀) = 0`],
[`Monotonia`,`f′ > 0 → crescente ; f′ < 0 → decrescente`],
[`Concavità`,`f″ > 0 → convessa (verso l'alto) ; f″ < 0 → concava`],
[`Punti stazionari`,`f′(x₀) = 0 : massimo se f″(x₀) < 0 ; minimo se f″(x₀) > 0`],
[`Flesso`,`f″(x₀) = 0 con cambio di segno di f″`],
[`Studio di una funzione`,`dominio → simmetrie → intersezioni → segno → limiti e asintoti → derivata prima (monotonia, estremi) → derivata seconda (concavità, flessi) → grafico`],
[`Sviluppo di Maclaurin`,`f(x) ≈ f(0) + f′(0)x + f″(0)x²/2! + f‴(0)x³/3! + …`],
[`Sviluppi notevoli`,`eˣ = 1 + x + x²/2 + x³/6 + … — sin x = x − x³/6 + x⁵/120 — cos x = 1 − x²/2 + x⁴/24 — ln(1+x) = x − x²/2 + x³/3 — (1+x)ᵅ ≈ 1 + αx`]
]);
FX3A(M,T5,"5ª — Integrali e applicazioni",[
[`Integrale di 1/(1 + x²)`,`∫ dx/(1 + x²) = arctan x + c`],
[`Integrale di 1/√(1 − x²)`,`∫ dx/√(1 − x²) = arcsin x + c`],
[`Integrale della tangente`,`∫ tan x dx = −ln|cos x| + c`],
[`Integrale di 1/cos² x`,`∫ dx/cos² x = tan x + c`],
[`Integrale di 1/sin² x`,`∫ dx/sin² x = −cot x + c`],
[`Integrale di aˣ`,`∫ aˣ dx = aˣ/ln a + c`],
[`Integrale del logaritmo`,`∫ ln x dx = x ln x − x + c`],
[`Integrale di una potenza di f`,`∫ [f(x)]ᵅ f′(x) dx = [f(x)]ᵅ⁺¹/(α + 1) + c`],
[`Integrale logaritmico`,`∫ f′(x)/f(x) dx = ln|f(x)| + c`],
[`Integrale di sin² e cos²`,`∫ sin² x dx = x/2 − sin 2x/4 + c — ∫ cos² x dx = x/2 + sin 2x/4 + c`],
[`Integrale di 1/(x² + a²)`,`(1/a) arctan(x/a) + c`],
[`Integrale di 1/(x² − a²)`,`(1/2a) ln|(x − a)/(x + a)| + c`],
[`Integrale di 1/√(x² + a²)`,`ln|x + √(x² + a²)| + c`],
[`Fratti semplici`,`1/[(x − a)(x − b)] = [1/(a − b)] · [1/(x − a) − 1/(x − b)]`],
[`Integrazione per sostituzione`,`x = g(t) → ∫ f(x) dx = ∫ f(g(t)) g′(t) dt`],
[`Integrale definito`,`∫ₐᵇ f(x) dx = F(b) − F(a) (teorema fondamentale del calcolo)`],
[`Proprietà dell'integrale definito`,`∫ₐᵇ = −∫ᵦᵃ ; ∫ₐᵇ = ∫ₐᶜ + ∫ᶜᵇ ; linearità`],
[`Teorema della media`,`∃ c ∈ [a ; b] : f(c) = [1/(b − a)] ∫ₐᵇ f(x) dx`],
[`Funzione integrale (Torricelli-Barrow)`,`F(x) = ∫ₐˣ f(t) dt ⟹ F′(x) = f(x)`],
[`Area tra due curve`,`A = ∫ₐᵇ [f(x) − g(x)] dx (f ≥ g)`],
[`Volume di rotazione attorno all'asse x`,`V = π ∫ₐᵇ [f(x)]² dx`],
[`Volume per gusci cilindrici (rotazione attorno all'asse y)`,`V = 2π ∫ₐᵇ x f(x) dx`],
[`Lunghezza di una curva`,`L = ∫ₐᵇ √(1 + [f′(x)]²) dx`],
[`Superficie di rotazione`,`S = 2π ∫ₐᵇ f(x) √(1 + [f′(x)]²) dx`],
[`Integrali impropri`,`∫₁^∞ dx/xᵖ converge se p > 1 ; ∫₀¹ dx/xᵖ converge se p < 1`],
[`Valore medio di una funzione`,`f̄ = [1/(b − a)] ∫ₐᵇ f(x) dx`],
[`Applicazioni in fisica`,`spazio = ∫ v dt ; lavoro = ∫ F dx ; carica = ∫ I dt ; velocità = ∫ a dt`]
]);
FX3A(M,T5,"5ª — Equazioni differenziali",[
[`Equazione y′ = f(x)`,`y = ∫ f(x) dx + c`],
[`A variabili separabili`,`y′ = g(x)·h(y) → ∫ dy/h(y) = ∫ g(x) dx`],
[`Lineare del 1° ordine`,`y′ + a(x)y = b(x) → y = e^(−A) [∫ b e^A dx + c], con A = ∫ a(x) dx`],
[`Crescita e decadimento`,`y′ = ky → y = C e^(kx)`],
[`Raffreddamento di Newton`,`dT/dt = −k (T − T_amb) → T = T_amb + (T₀ − T_amb) e^(−kt)`],
[`Modello logistico`,`dP/dt = rP(1 − P/K)`],
[`2° ordine omogenea a coefficienti costanti`,`y″ + p y′ + q y = 0 : equazione caratteristica λ² + pλ + q = 0`],
[`Δ > 0`,`y = c₁ e^(λ₁x) + c₂ e^(λ₂x)`],
[`Δ = 0`,`y = (c₁ + c₂ x) e^(λx)`],
[`Δ < 0 (λ = α ± iβ)`,`y = e^(αx) (c₁ cos βx + c₂ sin βx)`],
[`Oscillatore armonico`,`y″ + ω²y = 0 → y = A cos ωx + B sin ωx`],
[`Problema di Cauchy`,`equazione + condizioni iniziali y(x₀) = y₀ (e y′(x₀) = y₁) : fissano le costanti`],
[`Soluzione particolare`,`se y″ + p y′ + q y = r(x) : y = y_omogenea + y_particolare`]
]);
FX3A(M,T5,"5ª — Distribuzioni di probabilità",[
[`Valore atteso e varianza`,`E(X) = Σ xᵢpᵢ — Var(X) = E(X²) − E(X)²`],
[`Distribuzione uniforme discreta (1…n)`,`P(k) = 1/n — media (n + 1)/2 — varianza (n² − 1)/12`],
[`Distribuzione uniforme continua [a ; b]`,`f = 1/(b − a) — media (a + b)/2 — varianza (b − a)²/12`],
[`Distribuzione binomiale`,`P(X = k) = C(n, k) pᵏ qⁿ⁻ᵏ — media np — varianza npq`],
[`Distribuzione di Poisson`,`P(X = k) = e^(−λ) λᵏ / k! — media = varianza = λ`],
[`Distribuzione normale`,`f(x) = 1/(σ√(2π)) · e^(−(x − μ)²/(2σ²))`],
[`Standardizzazione`,`z = (x − μ) ÷ σ ; Z ∼ N(0 ; 1)`],
[`Regola 68-95-99,7`,`entro ±1σ: 68,27% — ±2σ: 95,45% — ±3σ: 99,73%`],
[`Approssimazione normale della binomiale`,`vale se np ≥ 5 e nq ≥ 5 : B(n, p) ≈ N(np ; √(npq))`],
[`Teorema centrale del limite`,`la media campionaria è approssimativamente N(μ ; σ/√n)`],
[`Errore standard`,`σ ÷ √n`],
[`Intervallo di confidenza al 95%`,`x̄ ± 1,96 · σ/√n`],
[`Distribuzione geometrica`,`P(X = k) = (1 − p)ᵏ⁻¹ p — media 1/p`]
]);
FX3A(M,T5,"5ª — Geometrie non euclidee",[
[`Somma degli angoli di un triangolo`,`euclidea: 180° — ellittica (sfera): > 180° — iperbolica: < 180°`],
[`Postulato delle parallele`,`per un punto fuori da una retta passa una sola parallela (euclidea), nessuna (ellittica), infinite (iperbolica)`],
[`Eccesso sferico`,`E = α + β + γ − π ; area del triangolo sferico = E · r² (teorema di Girard)`],
[`Geodetica sulla sfera`,`la distanza minima è l'arco di circonferenza massima`],
[`Curvatura`,`piano: 0 — sfera di raggio r: +1/r² — pseudosfera/iperbolico: negativa`],
[`Teorema di Pitagora`,`vale solo nel piano euclideo: sulla sfera cos(c/r) = cos(a/r) cos(b/r)`]
]);
})();
/* ===== Fisica (superiori) ===== */
(function(){ const M="Fisica (superiori)"; const B="Biennio (1ª-2ª)", T3="3ª superiore", T4="4ª superiore", T5="5ª superiore";
FX3A(M,B,"Biennio — Grandezze, misure e incertezze",[
[`Unità fondamentali del SI`,`metro (m), chilogrammo (kg), secondo (s), ampere (A), kelvin (K), mole (mol), candela (cd)`],
[`Prefissi`,`k 10³ — M 10⁶ — G 10⁹ — T 10¹² — m 10⁻³ — µ 10⁻⁶ — n 10⁻⁹ — p 10⁻¹²`],
[`Incertezza assoluta e relativa`,`e_r = e_a ÷ x ; percentuale = e_r × 100`],
[`Media e semidispersione`,`x̄ = Σxᵢ ÷ n ; e_a = (x_max − x_min) ÷ 2`],
[`Errore standard della media`,`σ ÷ √n (σ deviazione standard delle misure)`],
[`Propagazione: somma e differenza`,`e_a(x ± y) = e_a(x) + e_a(y)`],
[`Propagazione: prodotto e quoziente`,`e_r(x·y) = e_r(x) + e_r(y) ; e_r(x/y) = e_r(x) + e_r(y)`],
[`Propagazione: potenza`,`e_r(xⁿ) = n · e_r(x)`],
[`Cifre significative`,`si contano dalla prima cifra diversa da 0; nel prodotto si tiene il minor numero di cifre significative`],
[`Equazioni dimensionali`,`[v] = L·T⁻¹ — [a] = L·T⁻² — [F] = M·L·T⁻² — [E] = M·L²·T⁻² — [P] = M·L²·T⁻³ — [p] = M·L⁻¹·T⁻²`],
[`Proporzionalità`,`diretta y = kx — quadratica y = kx² — inversa y = k/x`],
[`Densità`,`d = m ÷ V (acqua 1000 kg/m³)`]
]);
FX3A(M,B,"Biennio — Vettori e forze",[
[`Componenti`,`vₓ = v cos θ ; vᵧ = v sin θ ; modulo v = √(vₓ² + vᵧ²) ; tan θ = vᵧ/vₓ`],
[`Somma di vettori`,`si sommano le componenti: (aₓ + bₓ ; aᵧ + bᵧ)`],
[`Somma di due vettori perpendicolari`,`R = √(a² + b²)`],
[`Somma con angolo θ`,`R² = a² + b² + 2ab cos θ`],
[`Differenza`,`a − b = a + (−b)`],
[`Prodotto scalare`,`a · b = ab cos θ = aₓbₓ + aᵧbᵧ (lavoro W = F · s)`],
[`Prodotto vettoriale`,`|a × b| = ab sin θ ; direzione data dalla regola della mano destra (momento M = r × F)`],
[`Equilibrio di un punto materiale`,`ΣF = 0 ⟹ ΣFₓ = 0 e ΣFᵧ = 0`],
[`Forza peso`,`P = m g (g ≈ 9,81 m/s² ≈ 9,8)`],
[`Forza elastica`,`F = −k x (legge di Hooke)`],
[`Attrito`,`statico: F ≤ μₛ N — dinamico: F = μ_d N (con μ_d < μₛ)`]
]);
FX3A(M,B,"Biennio — Equilibrio dei solidi e macchine semplici",[
[`Momento di una forza`,`M = F · b = F r sin θ (b braccio)`],
[`Equilibrio del corpo rigido`,`ΣF = 0 e ΣM = 0`],
[`Coppia di forze`,`M = F · d (d distanza tra le rette d'azione)`],
[`Leva`,`F_p · b_p = F_r · b_r (potenza × braccio = resistenza × braccio) — vantaggiosa, svantaggiosa o indifferente secondo i bracci`],
[`Baricentro di più masse`,`x_G = Σmᵢxᵢ ÷ Σmᵢ`],
[`Piano inclinato`,`F∥ = P sin θ = P h/l — F⊥ = P cos θ`],
[`Carrucola mobile`,`F = P/2`],
[`Paranco`,`F = P/n (n tratti di fune che sostengono il carico)`],
[`Equilibrio`,`stabile (baricentro si alza se spostato), instabile (si abbassa), indifferente (resta alla stessa quota)`]
]);
FX3A(M,B,"Biennio — Fluidi",[
[`Pressione`,`p = F ÷ S (pascal: 1 Pa = 1 N/m²)`],
[`Unità di pressione`,`1 atm = 101 325 Pa ≈ 1013 hPa = 760 mmHg ≈ 1,013 bar`],
[`Legge di Stevino`,`p = p₀ + ρ g h`],
[`Principio di Pascal`,`la pressione applicata a un fluido si trasmette uguale in ogni punto`],
[`Torchio idraulico`,`F₁ ÷ S₁ = F₂ ÷ S₂`],
[`Vasi comunicanti`,`ρ₁ h₁ = ρ₂ h₂ (liquidi non miscibili)`],
[`Spinta di Archimede`,`F_A = ρ_fluido · V_immerso · g`],
[`Galleggiamento`,`il corpo galleggia se ρ_corpo < ρ_fluido ; frazione immersa = ρ_corpo ÷ ρ_fluido`],
[`Esperimento di Torricelli`,`la colonna di mercurio è alta 760 mm a livello del mare`],
[`Equazione di continuità`,`S₁ v₁ = S₂ v₂ (portata Q = S · v, in m³/s)`],
[`Teorema di Bernoulli`,`p + ½ ρ v² + ρ g h = costante`],
[`Legge di Torricelli (efflusso)`,`v = √(2 g h)`],
[`Legge di Poiseuille`,`Q = π r⁴ Δp ÷ (8 η L)`],
[`Resistenza viscosa (Stokes)`,`F = 6 π η r v`],
[`Numero di Reynolds`,`Re = ρ v d ÷ η (piccolo: moto laminare; grande: turbolento)`]
]);
FX3A(M,B,"Biennio — Cinematica (completa)",[
[`Velocità istantanea`,`v = lim Δs/Δt = ds/dt (pendenza del grafico s-t)`],
[`Spazio dal grafico v-t`,`Δs = area sotto la curva v(t)`],
[`Spazio nel moto accelerato (media)`,`Δs = ½ (v₀ + v) · t`],
[`Velocità media nel moto uniformemente accelerato`,`v̄ = (v₀ + v)/2`],
[`Caduta libera`,`v = g t ; h = ½ g t² ; t = √(2h/g) ; v = √(2 g h)`],
[`Lancio verticale verso l'alto`,`h_max = v₀² ÷ (2g) ; t_salita = v₀ ÷ g ; t_totale = 2v₀ ÷ g`],
[`Moto parabolico: posizione`,`x = v₀ cos θ · t ; y = v₀ sin θ · t − ½ g t²`],
[`Moto parabolico: gittata`,`G = v₀² sin 2θ ÷ g (massima a 45°)`],
[`Moto parabolico: quota massima`,`h_max = v₀² sin² θ ÷ (2g)`],
[`Moto parabolico: tempo di volo`,`t = 2 v₀ sin θ ÷ g`],
[`Moto circolare uniforme`,`T = 2πr ÷ v ; f = 1/T ; ω = 2π/T = 2πf ; v = ω r`],
[`Accelerazione centripeta`,`a_c = v²/r = ω² r (verso il centro)`],
[`Velocità relative (Galileo)`,`v_assoluta = v_relativa + v_trascinamento ; x′ = x − V t`],
[`Moto armonico`,`x = A cos(ωt + φ) ; v = −Aω sin(ωt + φ) ; a = −ω² x ; T = 2π/ω`],
[`Pendolo semplice`,`T = 2π √(L/g)`],
[`Massa-molla`,`T = 2π √(m/k)`]
]);
FX3A(M,B,"Biennio — Dinamica (completa)",[
[`Quantità di moto`,`p = m v`],
[`Secondo principio (forma generale)`,`F = Δp/Δt`],
[`Impulso`,`J = F · Δt = Δp`],
[`Conservazione della quantità di moto`,`in un sistema isolato Σp = costante`],
[`Piano inclinato con attrito`,`a = g (sin θ − μ cos θ)`],
[`Macchina di Atwood`,`a = (m₂ − m₁) g ÷ (m₁ + m₂) ; T = 2 m₁ m₂ g ÷ (m₁ + m₂)`],
[`Forza centripeta`,`F_c = m v²/r = m ω² r`],
[`Curva piana con attrito`,`v_max = √(μ g r)`],
[`Curva sopraelevata`,`tan θ = v² ÷ (g r)`],
[`Resistenza del mezzo`,`F = ½ C ρ S v² (aria, velocità elevate)`],
[`Velocità limite`,`quando peso = resistenza: v_lim = √(2 m g ÷ (C ρ S))`],
[`Forze apparenti`,`in un sistema accelerato con a: F_app = −m a ; forza centrifuga = m ω² r`],
[`Sistemi inerziali`,`le leggi della dinamica sono uguali in tutti i sistemi inerziali (relatività galileiana)`]
]);
FX3A(M,B,"Biennio — Lavoro, energia e potenza (completi)",[
[`Teorema lavoro-energia`,`L_totale = ΔE_c = ½ m v² − ½ m v₀²`],
[`Lavoro della forza peso`,`L = m g (h₁ − h₂)`],
[`Potenza istantanea`,`P = F · v = F v cos θ`],
[`Unità di energia e potenza`,`1 kWh = 3,6 × 10⁶ J — 1 CV ≈ 735,5 W — 1 hp ≈ 745,7 W — 1 cal = 4,186 J`],
[`Forze conservative`,`il lavoro non dipende dal percorso ; ΔEp = −L`],
[`Energia meccanica con attrito`,`ΔE_mecc = L_attrito (negativo)`],
[`Rendimento`,`η = L_utile ÷ L_totale ≤ 1`],
[`Energia potenziale gravitazionale generale`,`U = −G M m / r`],
[`Velocità di fuga`,`v_f = √(2 G M / R) (Terra ≈ 11,2 km/s)`],
[`Prima velocità cosmica`,`v₁ = √(G M / R) (Terra ≈ 7,9 km/s)`],
[`Energia totale di un'orbita circolare`,`E = −G M m / (2 r)`]
]);
FX3A(M,B,"Biennio — Calore e temperatura (completi)",[
[`Scale di temperatura`,`T(K) = t(°C) + 273,15 — t(°F) = 9/5 · t(°C) + 32 — t(°C) = 5/9 (t(°F) − 32)`],
[`Dilatazione volumica`,`ΔV = β V₀ ΔT, con β ≈ 3λ`],
[`Capacità termica`,`C = m c = Q ÷ ΔT`],
[`Calore specifico dell'acqua`,`c = 4186 J/(kg·K) = 1 cal/(g·°C) — ghiaccio ≈ 2090 J/(kg·K)`],
[`Equilibrio termico (calorimetro)`,`T_eq = (m₁c₁T₁ + m₂c₂T₂) ÷ (m₁c₁ + m₂c₂)`],
[`Calore latente`,`Q = m · L (fusione acqua 334 kJ/kg; vaporizzazione 2256 kJ/kg)`],
[`Conduzione (Fourier)`,`Φ = Q/t = λ S ΔT ÷ d`],
[`Irraggiamento (Stefan-Boltzmann)`,`P = ε σ S T⁴ — σ = 5,67 × 10⁻⁸ W/(m²·K⁴)`],
[`Legge di Wien`,`λ_max · T = 2,898 × 10⁻³ m·K`],
[`Convezione`,`trasporto di calore dovuto al movimento del fluido (aria calda sale)`]
]);
FX3A(M,B,"Biennio — Ottica geometrica",[
[`Specchio sferico`,`1/p + 1/q = 1/f = 2/R`],
[`Ingrandimento`,`G = −q/p = h′/h`],
[`Specchio piano`,`l'immagine è virtuale, diritta, della stessa dimensione, simmetrica rispetto allo specchio`],
[`Indice di rifrazione`,`n = c ÷ v (acqua 1,33 — vetro ≈ 1,5 — diamante 2,42)`],
[`Legge di Snell`,`n₁ sin θ₁ = n₂ sin θ₂`],
[`Angolo limite`,`sin θ_L = n₂/n₁ (con n₁ > n₂) : oltre θ_L riflessione totale`],
[`Lente sottile`,`1/p + 1/q = 1/f`],
[`Potere diottrico`,`P = 1/f (in diottrie, f in metri)`],
[`Formula del costruttore di lenti`,`1/f = (n − 1)(1/R₁ − 1/R₂)`],
[`Lenti a contatto`,`P_totale = P₁ + P₂`],
[`Ingrandimento angolare di una lente`,`G = 25 cm ÷ f`],
[`Telescopio e microscopio`,`telescopio: G = f_obiettivo ÷ f_oculare — microscopio: G ≈ G_ob · G_oc`],
[`Velocità della luce`,`c = 299 792 458 m/s ≈ 3 × 10⁸ m/s`]
]);
FX3A(M,T3,"3ª — Corpo rigido e momento angolare",[
[`Momento angolare`,`L = r × p = m v r sin θ`],
[`Momento angolare di un corpo rigido`,`L = I ω`],
[`Seconda equazione cardinale`,`M = I α = dL/dt`],
[`Energia cinetica di rotazione`,`E_c = ½ I ω²`],
[`Conservazione del momento angolare`,`se M_ext = 0 → L = costante (pattinatrice che chiude le braccia: ω aumenta)`],
[`Momento d'inerzia: anello o punto`,`I = m r²`],
[`Momento d'inerzia: disco o cilindro pieno`,`I = ½ m r²`],
[`Momento d'inerzia: sfera piena`,`I = (2/5) m r²`],
[`Momento d'inerzia: sfera cava`,`I = (2/3) m r²`],
[`Momento d'inerzia: asta (centro / estremo)`,`I = (1/12) m L² / I = (1/3) m L²`],
[`Teorema di Huygens-Steiner`,`I = I_cm + M d²`],
[`Rotolamento senza strisciamento`,`v = ω R ; E_c = ½ M v² + ½ I ω²`],
[`Rotolamento su un piano inclinato`,`a = g sin θ ÷ (1 + I/(M R²))`],
[`Analogie traslazione-rotazione`,`s ↔ θ ; v ↔ ω ; a ↔ α ; m ↔ I ; F ↔ M ; p ↔ L ; ½mv² ↔ ½Iω²`],
[`Relazioni angolari`,`s = θ r ; v = ω r ; a_t = α r`]
]);
FX3A(M,T3,"3ª — Urti e centro di massa",[
[`Urto elastico: conserva p ed E_c`,`m₁v₁ + m₂v₂ = m₁v₁′ + m₂v₂′ ; ½m₁v₁² + ½m₂v₂² = ½m₁v₁′² + ½m₂v₂′²`],
[`Urto elastico in una dimensione`,`v₁′ = [(m₁ − m₂)v₁ + 2m₂v₂] ÷ (m₁ + m₂) ; v₂′ = [(m₂ − m₁)v₂ + 2m₁v₁] ÷ (m₁ + m₂)`],
[`Urto elastico tra masse uguali`,`le due masse si scambiano le velocità`],
[`Urto completamente anelastico`,`v′ = (m₁v₁ + m₂v₂) ÷ (m₁ + m₂)`],
[`Energia dissipata`,`ΔE = E_c,iniziale − E_c,finale (nell'urto anelastico)`],
[`Coefficiente di restituzione`,`e = −(v₂′ − v₁′) ÷ (v₂ − v₁) : 1 elastico, 0 completamente anelastico`],
[`Centro di massa`,`r_cm = Σ mᵢ rᵢ ÷ Σ mᵢ`],
[`Moto del centro di massa`,`M a_cm = F_ext ; v_cm = Σp ÷ M`],
[`Pendolo balistico`,`v = [(m + M) ÷ m] · √(2 g h)`],
[`Propulsione a razzo (Ciolkovskij)`,`Δv = v_e · ln(m₀ / m_f)`],
[`Urto bidimensionale`,`si conserva la quantità di moto lungo ogni asse separatamente`]
]);
FX3A(M,T3,"3ª — Gravitazione e leggi di Keplero",[
[`Costante di gravitazione`,`G = 6,674 × 10⁻¹¹ N·m²/kg²`],
[`Legge di gravitazione`,`F = G m₁ m₂ / r²`],
[`Accelerazione di gravità`,`g = G M / R² ; a quota h: g(h) = G M / (R + h)²`],
[`I legge di Keplero`,`orbite ellittiche con il Sole in un fuoco`],
[`II legge di Keplero (aree)`,`dA/dt = costante ⟹ v_perielio · r_p = v_afelio · r_a`],
[`III legge di Keplero`,`T² / a³ = 4π² / (G M) = costante`],
[`Velocità orbitale`,`v = √(G M / r) ; T = 2π √(r³ / G M)`],
[`Satellite geostazionario`,`T = 23 h 56 min ; r ≈ 42 164 km dal centro della Terra (≈ 35 786 km di quota)`],
[`Energia di un'orbita ellittica`,`E = −G M m / (2a)`],
[`Dati utili`,`M_Terra ≈ 5,97 × 10²⁴ kg — R_Terra ≈ 6371 km — M_Sole ≈ 1,989 × 10³⁰ kg — M_Luna ≈ 7,35 × 10²² kg — distanza Terra-Luna ≈ 384 400 km`],
[`Campo gravitazionale`,`g(r) = G M / r² (all'esterno); all'interno di una sfera omogenea cresce linearmente con r`]
]);
FX3A(M,T3,"3ª — Gas, termodinamica e macchine termiche (completa)",[
[`Costanti`,`R = 8,314 J/(mol·K) — k_B = 1,381 × 10⁻²³ J/K — N_A = 6,022 × 10²³ mol⁻¹ — R = N_A · k_B`],
[`Gas perfetto (due forme)`,`pV = nRT = N k_B T`],
[`Legge di Charles (isobara)`,`V/T = costante (p costante)`],
[`Volume molare`,`22,414 L/mol a 0 °C e 1 atm (STP) — ≈ 24,5 L/mol a 25 °C`],
[`Pressione (teoria cinetica)`,`p = (1/3) ρ ⟨v²⟩ = (2/3)(N/V) ⟨E_c⟩`],
[`Energia cinetica media`,`⟨E_c⟩ = (3/2) k_B T`],
[`Velocità quadratica media`,`v_rms = √(3RT / M) = √(3 k_B T / m)`],
[`Energia interna (gas monoatomico)`,`U = (3/2) n R T`],
[`Calori specifici molari`,`c_V = (3/2)R (monoatomico), (5/2)R (biatomico) — c_P = c_V + R (Mayer) — γ = c_P/c_V = 5/3 (mono), 7/5 (biat)`],
[`Isoterma`,`pV = cost ; ΔU = 0 ; L = Q = nRT ln(V₂/V₁)`],
[`Isobara`,`L = pΔV ; Q = n c_P ΔT`],
[`Isocora`,`L = 0 ; Q = ΔU = n c_V ΔT`],
[`Adiabatica`,`Q = 0 ; pV^γ = cost ; T V^(γ−1) = cost ; L = −ΔU = (p₁V₁ − p₂V₂)/(γ − 1)`],
[`Ciclo termodinamico`,`ΔU = 0 ⟹ L = Q_netto = area racchiusa nel piano p-V`],
[`Rendimento di una macchina termica`,`η = L / Q_ass = 1 − Q_ced / Q_ass`],
[`Rendimento di Carnot`,`η = 1 − T_f / T_c (temperature in kelvin)`],
[`Frigorifero (COP)`,`COP = Q_f / L ; di Carnot: T_f / (T_c − T_f)`],
[`Pompa di calore (COP)`,`COP = Q_c / L`],
[`Ciclo Otto`,`η = 1 − 1/r^(γ−1) (r rapporto di compressione)`],
[`Secondo principio`,`Kelvin: non esiste macchina che trasformi tutto il calore in lavoro — Clausius: il calore non passa spontaneamente dal freddo al caldo`],
[`Entropia`,`ΔS = Q_rev / T ; in un sistema isolato ΔS ≥ 0`],
[`Entropia di Boltzmann`,`S = k_B ln W`],
[`Entropia in un passaggio di stato`,`ΔS = m L / T`]
]);
FX3A(M,T4,"4ª — Onde e suono (completi)",[
[`Onda armonica`,`y(x, t) = A sin(kx − ωt + φ) ; k = 2π/λ ; ω = 2π f ; v = ω/k = λ f`],
[`Velocità su una corda`,`v = √(T / µ) (T tensione, µ massa per unità di lunghezza)`],
[`Velocità del suono`,`nell'aria v ≈ 331 + 0,6 · t(°C) m/s ≈ 343 m/s a 20 °C ; nei gas v = √(γ R T / M)`],
[`Intensità`,`I = P / S (W/m²) ; una sorgente puntiforme: I = P / (4π r²) ∝ 1/r²`],
[`Livello sonoro`,`β = 10 log₁₀(I / I₀) dB, con I₀ = 10⁻¹² W/m²`],
[`Soglie`,`udibilità ≈ 0 dB ; dolore ≈ 120-130 dB ; udibile da circa 20 Hz a 20 kHz`],
[`Effetto Doppler (sorgente e osservatore in moto)`,`f′ = f · (v + v_o) ÷ (v − v_s) (si avvicinano: + al numeratore, − al denominatore)`],
[`Interferenza costruttiva e distruttiva`,`Δ = k λ (costruttiva) ; Δ = (k + ½) λ (distruttiva)`],
[`Onde stazionarie: corda fissa`,`fₙ = n v / (2L)`],
[`Canna aperta`,`fₙ = n v / (2L)`],
[`Canna chiusa`,`fₙ = (2n − 1) v / (4L) (solo armoniche dispari)`],
[`Battimenti`,`f_b = |f₁ − f₂|`],
[`Doppia fenditura (Young)`,`massimi: d sin θ = m λ ; posizioni y_m = m λ L / d ; interfranga Δy = λ L / d`],
[`Fenditura singola`,`minimi: a sin θ = m λ (m = ±1, ±2 …)`],
[`Reticolo di diffrazione`,`d sin θ = m λ`],
[`Criterio di Rayleigh`,`sin θ ≈ 1,22 λ / D (potere risolutivo di un'apertura circolare)`],
[`Polarizzazione: legge di Malus`,`I = I₀ cos² θ`],
[`Angolo di Brewster`,`tan θ_B = n₂ / n₁`],
[`Numero di Mach`,`M = v_sorgente / v_suono ; cono di Mach: sin α = 1/M`]
]);
FX3A(M,T4,"4ª — Elettrostatica",[
[`Carica elementare`,`e = 1,602 × 10⁻¹⁹ C ; la carica è quantizzata e si conserva`],
[`Legge di Coulomb`,`F = k q₁ q₂ / r² ; k = 1/(4π ε₀) ≈ 8,99 × 10⁹ N·m²/C²`],
[`Costante dielettrica del vuoto`,`ε₀ = 8,854 × 10⁻¹² C²/(N·m²)`],
[`Campo elettrico`,`E = F / q ; carica puntiforme: E = k q / r²`],
[`Flusso del campo elettrico`,`Φ(E) = E S cos θ`],
[`Teorema di Gauss`,`Φ(E) = Q_int / ε₀`],
[`Campo di un piano infinito`,`E = σ / (2 ε₀) ; tra due piani opposti: E = σ / ε₀`],
[`Campo di un filo infinito`,`E = λ / (2π ε₀ r)`],
[`Campo di una sfera conduttrice`,`all'interno E = 0 ; all'esterno E = kQ/r²`],
[`Energia potenziale elettrica`,`U = k q₁ q₂ / r`],
[`Potenziale`,`V = k q / r ; ΔV = L / q ; E = −dV/dx`],
[`Campo uniforme`,`ΔV = E d`],
[`Moto di una carica in E uniforme`,`a = q E / m`],
[`Capacità`,`C = Q / V ; condensatore piano: C = ε₀ ε_r S / d`],
[`Energia del condensatore`,`U = ½ C V² = ½ Q V = Q² / (2C)`],
[`Densità di energia del campo elettrico`,`u = ½ ε₀ E²`],
[`Condensatori in serie e in parallelo`,`serie: 1/C = Σ 1/Cᵢ ; parallelo: C = Σ Cᵢ`],
[`Dipolo elettrico`,`momento p = q d`]
]);
FX3A(M,T4,"4ª — Correnti e circuiti in corrente continua",[
[`Intensità di corrente`,`I = ΔQ / Δt (1 A = 1 C/s)`],
[`Seconda legge di Ohm`,`R = ρ L / S (ρ resistività)`],
[`Dipendenza dalla temperatura`,`ρ = ρ₀ [1 + α (T − T₀)]`],
[`Effetto Joule`,`P = V I = R I² = V² / R ; E = P · t`],
[`Forza elettromotrice e resistenza interna`,`V = ε − r I`],
[`Leggi di Kirchhoff`,`nodi: ΣI = 0 — maglie: ΣV = 0`],
[`Partitore di tensione`,`V₁ = V · R₁ ÷ (R₁ + R₂)`],
[`Partitore di corrente`,`I₁ = I · R₂ ÷ (R₁ + R₂)`],
[`Due resistenze in parallelo`,`R = R₁ R₂ ÷ (R₁ + R₂)`],
[`Velocità di deriva`,`I = n e S v_d`],
[`Ponte di Wheatstone`,`equilibrio: R₁ / R₂ = R₃ / R₄`],
[`Carica del condensatore (RC)`,`q(t) = Q (1 − e^(−t/RC))`],
[`Scarica del condensatore (RC)`,`q(t) = Q e^(−t/RC) ; costante di tempo τ = R C`],
[`Strumenti`,`amperometro in serie (resistenza piccola); voltmetro in parallelo (resistenza grande)`],
[`Kilowattora`,`1 kWh = 3,6 MJ (energia di un apparecchio da 1 kW acceso per 1 ora)`]
]);
FX3A(M,T5,"5ª — Magnetismo",[
[`Forza di Lorentz`,`F = q v B sin θ (perpendicolare a v e a B)`],
[`Forza su un filo`,`F = I L B sin θ`],
[`Moto di una carica in B uniforme`,`r = m v / (q B) ; T = 2π m / (q B) ; ω = q B / m`],
[`Selettore di velocità`,`v = E / B`],
[`Campo di un filo rettilineo`,`B = µ₀ I / (2π r)`],
[`Campo al centro di una spira`,`B = µ₀ I / (2 R)`],
[`Solenoide`,`B = µ₀ n I (n spire per metro)`],
[`Costante di permeabilità`,`µ₀ = 4π × 10⁻⁷ T·m/A ≈ 1,257 × 10⁻⁶ T·m/A`],
[`Forza tra due fili paralleli`,`F / L = µ₀ I₁ I₂ / (2π d) (definisce l'ampere)`],
[`Momento su una spira`,`M = N I S B sin θ`],
[`Teorema di Ampère`,`∮ B · dl = µ₀ I_conc`],
[`Flusso del campo magnetico`,`Φ(B) = B S cos θ (weber, 1 Wb = 1 T·m²) ; ∮ B · dS = 0`],
[`Effetto Hall`,`V_H = I B ÷ (n q t)`],
[`Materiali magnetici`,`B = µ_r µ₀ H : ferromagnetici (µ_r ≫ 1), paramagnetici (µ_r ≳ 1), diamagnetici (µ_r ≲ 1)`],
[`Ordine di grandezza`,`campo magnetico terrestre ≈ 25-65 µT ; magnete da frigo ≈ 5 mT`]
]);
FX3A(M,T5,"5ª — Induzione elettromagnetica",[
[`Legge di Faraday-Neumann-Lenz`,`ε = −ΔΦ(B) / Δt (il segno meno è la legge di Lenz)`],
[`Legge di Lenz`,`la corrente indotta si oppone alla variazione di flusso che la genera`],
[`Barra in moto in un campo B`,`ε = B L v`],
[`Autoinduzione`,`ε = −L ΔI/Δt ; flusso autoconcatenato Φ = L I`],
[`Induttanza di un solenoide`,`L = µ₀ n² S ℓ`],
[`Energia di un induttore`,`U = ½ L I²`],
[`Densità di energia del campo magnetico`,`u = B² / (2 µ₀)`],
[`Mutua induzione`,`ε₂ = −M ΔI₁/Δt`],
[`Trasformatore ideale`,`V₁ / V₂ = N₁ / N₂ = I₂ / I₁`],
[`Alternatore`,`ε = N B S ω sin(ωt)`],
[`Circuito RL`,`I(t) = (ε/R)(1 − e^(−tR/L)) ; τ = L / R`]
]);
FX3A(M,T5,"5ª — Corrente alternata",[
[`Tensione alternata`,`V(t) = V₀ sin(ωt) ; ω = 2π f (in Italia f = 50 Hz)`],
[`Valori efficaci`,`V_eff = V₀ / √2 ≈ 0,707 V₀ ; I_eff = I₀ / √2 (230 V efficaci → picco ≈ 325 V)`],
[`Reattanza capacitiva`,`X_C = 1 / (ω C)`],
[`Reattanza induttiva`,`X_L = ω L`],
[`Impedenza di un circuito RLC serie`,`Z = √[R² + (X_L − X_C)²]`],
[`Sfasamento`,`tan φ = (X_L − X_C) / R`],
[`Risonanza`,`ω₀ = 1 / √(L C) ; f₀ = 1 / (2π √(L C)) : Z = R minima`],
[`Potenza media`,`P = V_eff I_eff cos φ`],
[`Fattore di potenza`,`cos φ = R / Z`],
[`Circuito LC`,`oscilla con T = 2π √(L C)`],
[`Legge di Ohm per la c.a.`,`V_eff = Z · I_eff`]
]);
FX3A(M,T5,"5ª — Equazioni di Maxwell e onde elettromagnetiche",[
[`Gauss per E`,`∮ E · dS = Q / ε₀`],
[`Gauss per B`,`∮ B · dS = 0 (non esistono monopoli magnetici)`],
[`Faraday`,`∮ E · dl = −dΦ(B)/dt`],
[`Ampère-Maxwell`,`∮ B · dl = µ₀ [I + ε₀ dΦ(E)/dt]`],
[`Corrente di spostamento`,`I_s = ε₀ dΦ(E)/dt`],
[`Velocità delle onde elettromagnetiche`,`c = 1 / √(ε₀ µ₀) ≈ 3 × 10⁸ m/s`],
[`Relazione tra i campi`,`E = c B`],
[`Intensità di un'onda e.m.`,`I = ½ ε₀ c E₀² (valore medio)`],
[`Vettore di Poynting`,`S = (1/µ₀) E × B`],
[`Pressione di radiazione`,`p = I / c (assorbimento) ; p = 2I / c (riflessione)`],
[`Relazione tra frequenza e lunghezza d'onda`,`c = λ f`],
[`Spettro elettromagnetico`,`onde radio, microonde, infrarosso, visibile (≈ 380-750 nm), ultravioletto, raggi X, raggi γ — dalla frequenza più bassa alla più alta`],
[`Energia del fotone`,`E = h f = h c / λ`]
]);
FX3A(M,T5,"5ª — Relatività (completa)",[
[`Velocità limite`,`nessun corpo con massa raggiunge c = 299 792 458 m/s`],
[`Trasformazioni di Lorentz`,`x′ = γ (x − v t) ; t′ = γ (t − v x / c²)`],
[`Composizione delle velocità`,`u′ = (u − v) ÷ (1 − u v / c²)`],
[`Intervallo spazio-temporale`,`(Δs)² = c²Δt² − Δx² (invariante)`],
[`Quantità di moto relativistica`,`p = γ m v`],
[`Energia cinetica relativistica`,`E_c = (γ − 1) m c²`],
[`Relazione energia-quantità di moto`,`E² = (p c)² + (m c²)² ; per un fotone E = p c`],
[`Effetto Doppler relativistico`,`f′ = f √[(1 − β) / (1 + β)], β = v/c (sorgente che si allontana)`],
[`Tempo proprio`,`Δt = γ Δt₀ (Δt₀ misurato nel sistema in cui l'orologio è fermo)`],
[`Lunghezza propria`,`L = L₀ / γ`],
[`Raggio di Schwarzschild`,`r_s = 2 G M / c² (Sole ≈ 3 km)`],
[`Principio di equivalenza`,`gravità e accelerazione sono localmente indistinguibili`]
]);
FX3A(M,T5,"5ª — Fisica quantistica (completa)",[
[`Costanti`,`h = 6,626 × 10⁻³⁴ J·s — ħ = h/2π ≈ 1,055 × 10⁻³⁴ J·s — 1 eV = 1,602 × 10⁻¹⁹ J — h c ≈ 1240 eV·nm`],
[`Effetto fotoelettrico: soglia`,`f₀ = W / h ; potenziale d'arresto e V₀ = h f − W`],
[`Effetto Compton`,`Δλ = (h / m_e c)(1 − cos θ) ; λ_C = h / (m_e c) ≈ 2,43 pm`],
[`Atomo di Bohr: quantizzazione`,`L = n ħ`],
[`Atomo di Bohr: raggi ed energie`,`rₙ = n² a₀ (a₀ = 0,529 Å) ; Eₙ = −13,6 eV / n²`],
[`Transizioni`,`hf = Eᵢ − E_f = 13,6 eV (1/n_f² − 1/n_i²)`],
[`Formula di Rydberg`,`1/λ = R_H (1/n₁² − 1/n₂²), R_H = 1,097 × 10⁷ m⁻¹`],
[`Serie spettrali dell'idrogeno`,`Lyman (n₁ = 1, ultravioletto) — Balmer (n₁ = 2, visibile) — Paschen (n₁ = 3, infrarosso)`],
[`Principio di indeterminazione`,`Δx · Δp ≥ ħ/2 ; ΔE · Δt ≥ ħ/2`],
[`Equazione di Schrödinger`,`i ħ ∂ψ/∂t = Ĥ ψ ; stazionaria: −(ħ²/2m) ψ″ + V ψ = E ψ`],
[`Interpretazione di Born`,`|ψ|² è la densità di probabilità di trovare la particella`],
[`Buca di potenziale infinita`,`Eₙ = n² h² / (8 m L²)`],
[`Oscillatore armonico quantistico`,`Eₙ = (n + ½) ħ ω`],
[`Numeri quantici`,`n (principale), l (0 … n−1), m_l (−l … +l), m_s (±½) ; principio di Pauli: due elettroni non hanno gli stessi 4 numeri quantici`],
[`Spettro del corpo nero`,`legge di Planck: energia scambiata in quanti E = n h f`]
]);
FX3A(M,T5,"5ª — Fisica nucleare e particelle",[
[`Legge del decadimento`,`N(t) = N₀ e^(−λ t) = N₀ (1/2)^(t / T½)`],
[`Tempo di dimezzamento`,`T½ = ln 2 / λ ≈ 0,693 / λ ; vita media τ = 1/λ`],
[`Attività`,`A = λ N (becquerel: 1 Bq = 1 decadimento/s)`],
[`Raggio nucleare`,`R = R₀ A^(1/3), R₀ ≈ 1,2 fm`],
[`Unità di massa atomica`,`1 u = 1,6605 × 10⁻²⁷ kg = 931,5 MeV/c²`],
[`Difetto di massa`,`Δm = Z m_p + N m_n − M_nucleo`],
[`Energia di legame`,`E_b = Δm c² ; per nucleone ≈ 8 MeV (massimo vicino al ferro)`],
[`Fissione e fusione`,`fissione di ²³⁵U ≈ 200 MeV per nucleo — fusione D-T ≈ 17,6 MeV`],
[`Dose assorbita`,`gray: 1 Gy = 1 J/kg ; dose equivalente in sievert (Sv) = Gy × fattore di qualità della radiazione`],
[`Forze fondamentali`,`forte, elettromagnetica, debole, gravitazionale (intensità relative, ordini di grandezza indicativi: 1 : 10⁻² : 10⁻⁶ : 10⁻³⁸)`],
[`Costante di struttura fine`,`α = e² / (4π ε₀ ħ c) ≈ 1/137`],
[`Particelle elementari`,`6 quark (u, d, c, s, t, b), 6 leptoni (e, µ, τ e i neutrini), bosoni mediatori (fotone, W, Z, gluoni) e bosone di Higgs`]
]);
})();
/* ===== Chimica, Biologia, Scienze della Terra, Informatica ===== */
(function(){
const C="Chimica (superiori)";
FX3A(C,"Biennio (1ª-2ª)","Biennio — Leggi ponderali, mole e stechiometria",[
[`Legge di Lavoisier`,`in una reazione chimica la massa si conserva: massa dei reagenti = massa dei prodotti`],
[`Legge di Proust`,`in un composto gli elementi si combinano sempre secondo rapporti di massa costanti`],
[`Legge di Dalton (proporzioni multiple)`,`se due elementi formano più composti, le masse di uno che si combinano con una massa fissa dell'altro stanno in rapporti di numeri interi piccoli`],
[`Legge di Gay-Lussac (volumi)`,`i volumi dei gas che reagiscono (a parità di T e p) stanno tra loro in rapporti di numeri interi piccoli`],
[`Ipotesi di Avogadro`,`volumi uguali di gas diversi, alla stessa T e p, contengono lo stesso numero di molecole`],
[`Unità di massa atomica`,`1 u = 1/12 della massa del ¹²C = 1,6605 × 10⁻²⁷ kg`],
[`Massa atomica media`,`Σ (massa isotopo × abbondanza relativa)`],
[`Massa molare`,`M (g/mol) = massa molecolare in u (H₂O: 18,0 g/mol)`],
[`Moli`,`n = m ÷ M — N = n × Nₐ — massa di una molecola = M ÷ Nₐ`],
[`Composizione percentuale`,`% elemento = (n·Ar ÷ M composto) × 100`],
[`Formula minima`,`si dividono le % (o le masse) per le masse atomiche e si normalizzano i rapporti dividendo per il più piccolo`],
[`Rapporti stechiometrici`,`i coefficienti di una reazione bilanciata sono rapporti tra moli (2 H₂ + O₂ → 2 H₂O: 2 mol : 1 mol : 2 mol)`],
[`Reagente limitante`,`è quello con il minore rapporto n ÷ coefficiente stechiometrico: determina la quantità di prodotto`],
[`Resa percentuale`,`resa % = (resa reale ÷ resa teorica) × 100`],
[`Moli e volume dei gas (STP)`,`V = n × 22,414 L (a 0 °C e 1 atm)`],
[`Bilanciamento`,`il numero di atomi di ogni elemento deve essere uguale a sinistra e a destra`]
]);
FX3A(C,"Biennio (1ª-2ª)","Biennio — Gas e soluzioni (completi)",[
[`Legge di Boyle`,`p₁V₁ = p₂V₂ (T costante)`],
[`Legge di Charles`,`V₁/T₁ = V₂/T₂ (p costante)`],
[`Legge di Gay-Lussac (pressione)`,`p₁/T₁ = p₂/T₂ (V costante)`],
[`Legge combinata`,`p₁V₁/T₁ = p₂V₂/T₂`],
[`Legge di Avogadro`,`V/n = costante (T e p costanti)`],
[`Legge di Dalton (pressioni parziali)`,`p_tot = Σ pᵢ ; pᵢ = xᵢ · p_tot (xᵢ frazione molare)`],
[`Legge di Graham (effusione)`,`v₁ ÷ v₂ = √(M₂ ÷ M₁)`],
[`Densità di un gas`,`d = p M ÷ (R T)`],
[`Gas reali (van der Waals)`,`(p + a n²/V²)(V − n b) = n R T`],
[`Costante dei gas`,`R = 0,0821 L·atm/(mol·K) = 8,314 J/(mol·K)`],
[`Molarità`,`M = n soluto ÷ V soluzione (L) — mol/L`],
[`Molalità`,`m = n soluto ÷ massa solvente (kg)`],
[`Frazione molare`,`xᵢ = nᵢ ÷ n_tot (Σ xᵢ = 1)`],
[`Concentrazioni percentuali`,`% m/m = (g soluto ÷ g soluzione) × 100 — % m/V = (g ÷ 100 mL) — % V/V`],
[`Parti per milione`,`ppm = mg di soluto ÷ kg di soluzione (≈ mg/L in acqua)`],
[`Diluizione e mescolanza`,`M₁V₁ = M₂V₂ — M_mix = (M₁V₁ + M₂V₂) ÷ (V₁ + V₂)`],
[`Legge di Henry`,`c = k_H · p (solubilità del gas ∝ pressione parziale)`],
[`Legge di Raoult`,`p_solvente = x_solvente · p°`],
[`Innalzamento ebullioscopico`,`ΔT_eb = K_eb · m · i (acqua: K_eb = 0,512 °C·kg/mol)`],
[`Abbassamento crioscopico`,`ΔT_cr = K_cr · m · i (acqua: K_cr = 1,86 °C·kg/mol)`],
[`Pressione osmotica`,`π = M R T i`],
[`Fattore di van't Hoff`,`i = numero di particelle in cui si dissocia: glucosio 1, NaCl 2, CaCl₂ 3`]
]);
FX3A(C,"Biennio (1ª-2ª)","Biennio — Struttura atomica e periodicità",[
[`Numero di neutroni`,`N = A − Z`],
[`Capacità dei livelli`,`livello n contiene al massimo 2n² elettroni (2, 8, 18, 32)`],
[`Capacità dei sottolivelli`,`s: 2 — p: 6 — d: 10 — f: 14`],
[`Ordine di riempimento (Aufbau)`,`1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p 6s 4f 5d 6p 7s 5f 6d 7p`],
[`Principio di Pauli`,`in un orbitale al massimo 2 elettroni con spin opposto`],
[`Regola di Hund`,`gli orbitali di uguale energia si riempiono prima con un elettrone ciascuno, a spin parallelo`],
[`Numeri quantici`,`n = 1, 2, 3… — l = 0 … n−1 — mₗ = −l … +l — mₛ = ±½`],
[`Elettroni di valenza`,`per i gruppi principali = numero del gruppo (1, 2, 13 → 3, …, 18 → 8)`],
[`Energia di un fotone`,`E = h ν = h c ÷ λ`],
[`Periodicità: raggio atomico`,`diminuisce lungo un periodo (da sinistra a destra), aumenta lungo un gruppo (dall'alto in basso)`],
[`Periodicità: energia di ionizzazione`,`aumenta lungo il periodo, diminuisce lungo il gruppo`],
[`Periodicità: elettronegatività`,`aumenta lungo il periodo, diminuisce lungo il gruppo (F è il più elettronegativo)`],
[`Tipo di legame dalla ΔEN (Pauling)`,`< 0,4 covalente apolare — 0,4-1,7 covalente polare — > 1,7 ionico (indicativo)`],
[`Carica formale`,`CF = e⁻ di valenza − e⁻ non condivisi − ½ e⁻ condivisi`],
[`Geometrie VSEPR`,`2 domini: lineare 180° — 3: trigonale planare 120° — 4: tetraedrica 109,5° — 5: bipiramide trigonale — 6: ottaedrica 90°`],
[`Geometria con coppie solitarie`,`NH₃ piramidale (≈ 107°) — H₂O angolare (≈ 104,5°)`],
[`Ibridazione`,`sp: 180° — sp²: 120° — sp³: 109,5°`],
[`Forze intermolecolari (crescenti)`,`dispersione di London < dipolo-dipolo < legame a idrogeno < ione-dipolo`]
]);
FX3A(C,"3ª superiore","3ª — Acidi, basi e pH (completi)",[
[`Costante di acidità`,`Kₐ = [H⁺][A⁻] ÷ [HA] — pKₐ = −log Kₐ`],
[`Costante di basicità`,`K_b = [BH⁺][OH⁻] ÷ [B] — pK_b = −log K_b`],
[`Coppie coniugate`,`Kₐ · K_b = K_w = 1,0 × 10⁻¹⁴ — pKₐ + pK_b = 14`],
[`Acido forte`,`[H⁺] = C_a → pH = −log C_a`],
[`Base forte`,`[OH⁻] = C_b → pOH = −log C_b → pH = 14 − pOH`],
[`Acido debole`,`[H⁺] ≈ √(Kₐ · C_a) → pH = ½ (pKₐ − log C_a)`],
[`Base debole`,`[OH⁻] ≈ √(K_b · C_b)`],
[`Grado di dissociazione`,`α ≈ √(Kₐ ÷ C) (legge di Ostwald, per α piccolo)`],
[`Equazione di Henderson-Hasselbalch`,`pH = pKₐ + log([A⁻] ÷ [HA])`],
[`Soluzione tampone`,`miscela di acido debole e sua base coniugata: resiste alle variazioni di pH (massima efficacia a pH ≈ pKₐ)`],
[`Idrolisi dei sali`,`sale di acido forte + base forte: neutro — acido debole + base forte: basico — acido forte + base debole: acido`],
[`Titolazione`,`al punto equivalente: n_a · M_a · V_a = n_b · M_b · V_b`],
[`Prodotto di solubilità (AB)`,`K_ps = [A⁺][B⁻] = s² → s = √K_ps`],
[`Prodotto di solubilità (AB₂)`,`K_ps = [A][B]² = 4s³ → s = ∛(K_ps ÷ 4)`],
[`Precipitazione`,`precipita se Q > K_ps ; non precipita se Q < K_ps`],
[`Effetto dello ione a comune`,`diminuisce la solubilità di un sale poco solubile`],
[`Brønsted-Lowry`,`acido: cede H⁺ — base: accetta H⁺`],
[`Lewis`,`acido: accetta una coppia di elettroni — base: la cede`]
]);
FX3A(C,"3ª superiore","3ª — Termochimica ed entropia (complete)",[
[`Primo principio`,`ΔU = q + w (q calore assorbito, w lavoro sul sistema)`],
[`Entalpia`,`H = U + pV — ΔH = ΔU + Δn_gas · R T`],
[`Entalpia di reazione`,`ΔH° = Σ ΔH°f(prodotti) − Σ ΔH°f(reagenti)`],
[`Calorimetria`,`q = m c ΔT — calore di reazione q_r = −C_cal ΔT`],
[`Entropia di reazione`,`ΔS° = Σ S°(prodotti) − Σ S°(reagenti)`],
[`Energia libera di Gibbs`,`ΔG = ΔH − T ΔS (spontanea se ΔG < 0)`],
[`Energia libera e costante di equilibrio`,`ΔG° = −R T ln K`],
[`Energia libera fuori dall'equilibrio`,`ΔG = ΔG° + R T ln Q`],
[`Casi di spontaneità`,`ΔH < 0 e ΔS > 0: sempre — ΔH > 0 e ΔS < 0: mai — gli altri casi dipendono dalla temperatura`],
[`Temperatura di inversione`,`T = ΔH ÷ ΔS (dove ΔG = 0)`],
[`Legge di Hess`,`ΔH_totale = Σ ΔH degli stadi (invertendo una reazione cambia il segno)`],
[`Energia di legame`,`ΔH ≈ Σ E(legami rotti) − Σ E(legami formati)`]
]);
FX3A(C,"3ª superiore","3ª — Cinetica chimica (completa)",[
[`Velocità di reazione`,`v = −Δ[A]/Δt = +Δ[P]/Δt`],
[`Legge cinetica`,`v = k [A]ᵐ [B]ⁿ (ordine totale m + n)`],
[`Ordine 0`,`[A] = [A]₀ − k t ; t½ = [A]₀ ÷ (2k)`],
[`Ordine 1`,`ln[A] = ln[A]₀ − k t ; [A] = [A]₀ e^(−kt) ; t½ = ln 2 ÷ k`],
[`Ordine 2`,`1/[A] = 1/[A]₀ + k t ; t½ = 1 ÷ (k [A]₀)`],
[`Equazione di Arrhenius`,`k = A e^(−Eₐ/RT) ; ln k = ln A − Eₐ/(R T)`],
[`Arrhenius tra due temperature`,`ln(k₂/k₁) = (Eₐ/R)(1/T₁ − 1/T₂)`],
[`Regola empirica`,`un aumento di 10 K raddoppia o triplica circa la velocità`],
[`Catalizzatore`,`abbassa l'energia di attivazione senza spostare l'equilibrio`],
[`Meccanismo di reazione`,`lo stadio lento determina la velocità complessiva`],
[`Molecolarità`,`numero di particelle che collidono in uno stadio elementare: unimolecolare, bimolecolare, trimolecolare`]
]);
FX3A(C,"4ª superiore","4ª — Equilibrio chimico (completo)",[
[`Kp e Kc`,`K_p = K_c (R T)^Δn (Δn = moli gassose prodotti − reagenti)`],
[`Quoziente di reazione`,`Q < K: la reazione procede verso i prodotti — Q = K: equilibrio — Q > K: verso i reagenti`],
[`Equilibri eterogenei`,`solidi e liquidi puri non compaiono nell'espressione di K`],
[`Reazione inversa`,`K′ = 1/K`],
[`Somma di reazioni`,`K_tot = K₁ · K₂`],
[`Coefficienti moltiplicati per n`,`K′ = Kⁿ`],
[`Equazione di van't Hoff`,`ln(K₂/K₁) = −(ΔH°/R)(1/T₂ − 1/T₁)`],
[`Sintesi dell'ammoniaca`,`N₂ + 3 H₂ ⇌ 2 NH₃ — ΔH = −92 kJ/mol — K = [NH₃]² ÷ ([N₂][H₂]³)`],
[`Grado di dissociazione`,`α = moli dissociate ÷ moli iniziali`],
[`Tabella ICE`,`Iniziale, Cambiamento (−x, +2x…), Equilibrio: si sostituisce nella K e si risolve per x`]
]);
FX3A(C,"5ª superiore","5ª — Elettrochimica (completa)",[
[`Regole dei numeri di ossidazione`,`elementi = 0 — ione monoatomico = sua carica — O = −2 (perossidi −1) — H = +1 (idruri −1) — alcalini +1, alcalino-terrosi +2, F −1 — somma = carica totale`],
[`Equazione di Nernst`,`E = E° − (R T / n F) ln Q ; a 25 °C: E = E° − (0,0592 / n) log Q`],
[`Energia libera ed E°`,`ΔG° = −n F E°`],
[`E° e costante di equilibrio`,`E° = (R T / n F) ln K = (0,0592 / n) log K (25 °C)`],
[`Costante di Faraday`,`F = 96 485 C/mol di elettroni`],
[`Elettrolisi: carica`,`Q = I · t ; moli di e⁻ = Q ÷ F`],
[`Elettrolisi: massa depositata`,`m = M · I · t ÷ (n · F)`],
[`Pila a concentrazione`,`E° = 0 ; E = −(0,0592 / n) log (C_diluita ÷ C_concentrata)`],
[`Potenziali standard di riduzione (V)`,`Li⁺ −3,04 — K⁺ −2,93 — Ca²⁺ −2,87 — Na⁺ −2,71 — Mg²⁺ −2,37 — Al³⁺ −1,66 — Zn²⁺ −0,76 — Fe²⁺ −0,44 — Pb²⁺ −0,13 — H⁺ 0,00 — Cu²⁺ +0,34 — Ag⁺ +0,80 — Au³⁺ +1,50`],
[`Potenziali dei non metalli (V)`,`Br₂ +1,07 — O₂/H₂O +1,23 — Cl₂ +1,36 — F₂ +2,87`],
[`Serie elettrochimica`,`un metallo riduce gli ioni dei metalli che hanno potenziale più alto`],
[`Bilanciamento redox`,`metodo ione-elettrone: semireazioni, bilanciare O con H₂O e H con H⁺ (ambiente acido), uguagliare gli elettroni`]
]);
FX3A(C,"5ª superiore","5ª — Chimica organica: calcoli e reazioni",[
[`Grado di insaturazione`,`DBE = (2C + 2 + N − H − X) ÷ 2 (anelli + doppi legami + 2 × tripli)`],
[`Combustione di un alcano`,`CₙH₂ₙ₊₂ + (3n+1)/2 O₂ → n CO₂ + (n+1) H₂O`],
[`Combustione di un idrocarburo (generale)`,`CₓH_y + (x + y/4) O₂ → x CO₂ + (y/2) H₂O`],
[`Regola di Markovnikov`,`nell'addizione di HX a un alchene, H va sul carbonio che ha già più idrogeni`],
[`Ossidazione degli alcoli`,`primario → aldeide → acido carbossilico ; secondario → chetone ; terziario: non si ossida`],
[`Esterificazione`,`R–COOH + R′–OH ⇌ R–COO–R′ + H₂O`],
[`Saponificazione`,`estere + NaOH → sale dell'acido carbossilico (sapone) + alcol`],
[`Centro chirale`,`carbonio con 4 sostituenti diversi; con n centri: fino a 2ⁿ stereoisomeri`],
[`Polimerizzazione per addizione`,`n CH₂=CH₂ → (–CH₂–CH₂–)ₙ`],
[`Legame peptidico`,`amminoacido + amminoacido → –CO–NH– + H₂O`],
[`Trigliceride`,`1 glicerolo + 3 acidi grassi → 3 H₂O`],
[`Prefissi della nomenclatura`,`met 1 — et 2 — prop 3 — but 4 — pent 5 — es 6 — ept 7 — ott 8 — non 9 — dec 10`]
]);
/* Biologia */
const B="Scienze naturali / Biologia (superiori)";
FX3A(B,"Biennio (1ª-2ª)","Biologia — Genetica quantitativa e popolazioni",[
[`Incrocio monoibrido`,`Aa × Aa → 1 AA : 2 Aa : 1 aa (fenotipi 3 : 1)`],
[`Reincrocio (test cross)`,`Aa × aa → 1 : 1 ; AA × aa → tutti Aa`],
[`Incrocio diibrido`,`AaBb × AaBb → fenotipi 9 : 3 : 3 : 1`],
[`Numero di gameti`,`2ⁿ (n = numero di geni in eterozigosi)`],
[`Probabilità combinata`,`si moltiplicano le probabilità degli eventi indipendenti (¼ × ¼ = 1/16)`],
[`Chi quadro`,`χ² = Σ (osservato − atteso)² ÷ atteso`],
[`Hardy-Weinberg: frequenze alleliche`,`p + q = 1`],
[`Hardy-Weinberg: frequenze genotipiche`,`p² + 2pq + q² = 1 (AA, Aa, aa)`],
[`Regole di Chargaff`,`A = T ; C = G ; A + G = C + T`],
[`Legami tra le basi`,`A–T: 2 legami a idrogeno ; C–G: 3 legami a idrogeno`],
[`Contenuto GC`,`%GC = (G + C) ÷ (A + T + G + C) × 100`],
[`Cromosomi umani`,`46 (23 coppie): gameti 23 ; cellula madre in meiosi: 4 gameti aploidi`],
[`PCR`,`dopo n cicli le copie sono 2ⁿ`],
[`Crescita batterica`,`N = N₀ · 2ⁿ (n = numero di generazioni)`],
[`Tempo di generazione`,`g = t ÷ n`]
]);
FX3A(B,"4ª superiore","Biologia — Metabolismo, fisiologia ed ecologia",[
[`Respirazione cellulare: resa`,`1 glucosio → circa 30-32 ATP (glicolisi netto 2 ATP)`],
[`Fotosintesi (equazione)`,`6 CO₂ + 6 H₂O + luce → C₆H₁₂O₆ + 6 O₂`],
[`Equazione di Michaelis-Menten`,`v = V_max [S] ÷ (K_m + [S])`],
[`Q₁₀`,`aumento di velocità per ogni +10 °C: Q₁₀ = (R₂/R₁)^(10/ΔT)`],
[`Rapporto superficie/volume (sfera)`,`S/V = 3/r : cala all'aumentare delle dimensioni`],
[`Gittata cardiaca`,`GC = frequenza cardiaca × gittata sistolica (≈ 70 bpm × 70 mL ≈ 5 L/min)`],
[`Indice di massa corporea`,`BMI = peso (kg) ÷ altezza² (m²)`],
[`Potenziale di membrana (Nernst, 37 °C)`,`E ≈ (61 mV ÷ z) · log([ione]_esterno ÷ [ione]_interno) ; potenziale di riposo ≈ −70 mV`],
[`Crescita esponenziale di una popolazione`,`dN/dt = r N ; N(t) = N₀ e^(rt)`],
[`Crescita logistica`,`dN/dt = r N (K − N) ÷ K (K capacità portante)`],
[`Densità di popolazione`,`D = N ÷ area (o volume)`],
[`Indice di Shannon`,`H = −Σ pᵢ ln pᵢ (biodiversità)`],
[`Indice di Simpson`,`D = Σ pᵢ² (diversità = 1 − D)`],
[`Produttività primaria`,`PPN = PPL − respirazione`],
[`Regola del 10%`,`ogni livello trofico trasferisce circa il 10% dell'energia del precedente`]
]);
/* Scienze della Terra */
const S="Scienze della Terra (superiori)";
FX3A(S,"Biennio (1ª-2ª)","Terra — Coordinate, tempo e dimensioni",[
[`Dimensioni della Terra`,`raggio medio 6371 km (equatoriale 6378 km, polare 6357 km) — circonferenza equatoriale 40 075 km`],
[`Latitudine`,`1° di latitudine ≈ 111 km`],
[`Lunghezza di un parallelo`,`L = 40 075 × cos φ km (φ latitudine)`],
[`Longitudine e tempo`,`15° = 1 ora — 1° = 4 minuti — 360° = 24 ore`],
[`Velocità angolare della Terra`,`15°/ora (360° in 24 h, giorno sidereo 23 h 56 min)`],
[`Velocità lineare di rotazione`,`v = 464 × cos φ m/s (equatore ≈ 1670 km/h)`],
[`Densità media`,`≈ 5,51 g/cm³ (crosta ≈ 2,7-3,0)`],
[`Età della Terra`,`≈ 4,54 miliardi di anni`],
[`Datazione radiometrica`,`t = (1/λ) · ln(1 + D/P) = (T½ / ln 2) · ln(1 + D/P)`],
[`Gradiente geotermico`,`≈ 3 °C ogni 100 m di profondità (≈ 30 °C/km, nella crosta)`],
[`Velocità delle placche`,`alcuni cm/anno (≈ la crescita delle unghie)`],
[`Strati della Terra`,`crosta 5-70 km — mantello fino a ≈ 2900 km — nucleo esterno (liquido) fino a ≈ 5150 km — nucleo interno (solido)`]
]);
FX3A(S,"4ª superiore","Terra — Sismologia, atmosfera e astronomia (completa)",[
[`Magnitudo`,`M = log₁₀(A ÷ A₀) : +1 di magnitudo = ampiezza ×10`],
[`Energia sismica`,`log₁₀ E = 1,5 M + 4,8 (E in joule) : +1 di magnitudo = energia ×31,6 circa`],
[`Distanza dell'epicentro`,`d ≈ Δt(S − P) × 8 km/s (con v_P ≈ 6 km/s e v_S ≈ 3,5 km/s)`],
[`Gradiente termico verticale`,`≈ −6,5 °C ogni 1000 m (0,65 °C ogni 100 m) in troposfera`],
[`Adiabatica secca`,`≈ −9,8 °C/km (≈ 1 °C ogni 100 m) — satura circa −5 °C/km`],
[`Pressione e quota`,`≈ −1 hPa ogni 8 m vicino al livello del mare`],
[`Umidità relativa`,`UR = (vapore presente ÷ vapore massimo a quella temperatura) × 100`],
[`Costante solare`,`≈ 1361 W/m²`],
[`Temperatura di equilibrio di un pianeta`,`T = [(1 − A) S ÷ (4σ)]^(1/4) ≈ 255 K per la Terra (A = 0,3 albedo)`],
[`Unità astronomiche`,`1 UA = 149,6 milioni di km — 1 anno luce = 9,46 × 10¹² km — 1 parsec = 3,26 al = 3,086 × 10¹³ km = 206 265 UA`],
[`Parallasse`,`d(parsec) = 1 ÷ p(secondi d'arco)`],
[`Distanza Terra-Sole`,`perielio ≈ 147,1 milioni di km (gennaio) — afelio ≈ 152,1 milioni di km (luglio) — eccentricità 0,0167`],
[`Magnitudine assoluta`,`m − M = 5 log₁₀(d / 10 pc)`],
[`Luminosità di una stella`,`L = 4π R² σ T⁴`],
[`Legge di Hubble`,`v = H₀ · d (H₀ ≈ 70 km/s per megaparsec)`],
[`Terza legge di Keplero (Sistema Solare)`,`T² (anni) = a³ (UA)`]
]);
/* Informatica */
const I="Informatica (superiori)";
FX3A(I,"Biennio (1ª-2ª)","Informatica — Numerazione, rappresentazione e capacità",[
[`Valori con n bit`,`2ⁿ combinazioni (8 bit: 256 — 16 bit: 65 536 — 32 bit: ≈ 4,29 miliardi)`],
[`Potenze di 2 utili`,`2¹⁰ = 1024 — 2²⁰ ≈ 10⁶ — 2³⁰ ≈ 10⁹ — 2⁴⁰ ≈ 10¹²`],
[`Complemento a due (n bit)`,`intervallo da −2ⁿ⁻¹ a +2ⁿ⁻¹ − 1 (8 bit: da −128 a +127); si inverte e si somma 1`],
[`Esadecimale`,`0-9 e A-F (A = 10 … F = 15) ; 1 cifra esadecimale = 4 bit ; 0xFF = 255`],
[`Unità di memoria`,`1 byte = 8 bit — 1 kB = 10³ B — 1 MB = 10⁶ B — 1 GB = 10⁹ B (binario: KiB = 1024 B, MiB = 1024 KiB)`],
[`Dimensione di un'immagine`,`byte = larghezza × altezza × bit per pixel ÷ 8 (non compressa)`],
[`Colore RGB`,`24 bit: 8 bit per canale → 16 777 216 colori`],
[`Audio digitale`,`byte/s = frequenza di campionamento × bit × canali ÷ 8 (CD: 44 100 Hz, 16 bit, 2 canali)`],
[`Teorema del campionamento (Nyquist)`,`f_campionamento ≥ 2 × f_massima del segnale`],
[`Tempo di trasferimento`,`t = dimensione (bit) ÷ velocità (bit/s) = dimensione (byte) × 8 ÷ velocità`],
[`Bit di parità e codici`,`un bit di parità rileva un errore su un bit ; ASCII 7 bit (128 caratteri) ; Unicode UTF-8 a lunghezza variabile`],
[`Leggi di De Morgan`,`NOT(A AND B) = (NOT A) OR (NOT B) — NOT(A OR B) = (NOT A) AND (NOT B)`],
[`Leggi dell'algebra booleana`,`A + AB = A — A(A + B) = A — A + A′B = A + B — A·A′ = 0 — A + A′ = 1`]
]);
FX3A(I,"3ª superiore","Informatica — Algoritmi, complessità e reti (calcoli)",[
[`Ricerca binaria`,`passi massimi ≈ ⌈log₂ n⌉ (1 milione di elementi → 20 confronti)`],
[`Ricerca lineare`,`fino a n confronti (O(n))`],
[`Ordinamenti elementari`,`bubble, selection, insertion: O(n²) — merge sort, heap sort: O(n log n) — quicksort: O(n log n) in media`],
[`Gerarchia delle complessità`,`O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ) < O(n!)`],
[`Cardinalità di sottoinsiemi`,`un insieme di n elementi ha 2ⁿ sottoinsiemi (algoritmi esponenziali)`],
[`Numero di host in una sottorete`,`2^(32 − prefisso) − 2 (/24 → 254 host ; /16 → 65 534 host ; /30 → 2 host)`],
[`Maschera di sottorete`,`/24 = 255.255.255.0 — /16 = 255.255.0.0 — /8 = 255.0.0.0`],
[`Indirizzi IP privati`,`10.0.0.0/8 — 172.16.0.0/12 — 192.168.0.0/16`],
[`IPv4 e IPv6`,`IPv4: 2³² ≈ 4,3 miliardi di indirizzi — IPv6: 2¹²⁸`],
[`Latenza e banda`,`tempo totale ≈ latenza + (dimensione ÷ banda)`],
[`Lunghezza di una chiave`,`una chiave di n bit ha 2ⁿ valori possibili (forza bruta: in media 2ⁿ⁻¹ tentativi)`],
[`Entropia di una password`,`bit = L × log₂(N) (L caratteri scelti tra N simboli)`]
]);
})();
/* ===== Materie tecniche e professionali: integrazioni ===== */
(function(){
const E="Elettrotecnica ed elettronica (tecnici)";
FX3A(E,"Approfondimenti","Reti elettriche e trifase — approfondimenti",[
[`Teorema di Thevenin`,`un bipolo lineare equivale a un generatore V_th in serie con una resistenza R_th (V_th = tensione a vuoto, R_th = resistenza vista a generatori spenti)`],
[`Teorema di Norton`,`equivale a un generatore di corrente I_N in parallelo a R_N (R_N = R_th, I_N = V_th ÷ R_th)`],
[`Sovrapposizione degli effetti`,`in una rete lineare l'effetto di più generatori è la somma degli effetti di ciascuno (gli altri spenti)`],
[`Massimo trasferimento di potenza`,`il carico riceve la massima potenza se R_carico = R_interna ; P_max = V² ÷ (4R)`],
[`Trifase: stella`,`V_linea = √3 · V_fase ; I_linea = I_fase`],
[`Trifase: triangolo`,`V_linea = V_fase ; I_linea = √3 · I_fase`],
[`Potenze nel trifase`,`P = √3 V I cos φ ; Q = √3 V I sin φ ; S = √3 V I`],
[`Rifasamento`,`C = P (tan φ₁ − tan φ₂) ÷ (ω V²) (monofase)`],
[`Motore asincrono: velocità di sincronismo`,`n_s = 60 f ÷ p (giri/min ; p = paia di poli)`],
[`Scorrimento`,`s = (n_s − n) ÷ n_s`],
[`Coppia`,`C = P ÷ ω = P · 60 ÷ (2π n)`],
[`Perdite per effetto Joule`,`ΔP = R I²`],
[`Rendimento di un trasformatore`,`η = P_uscita ÷ (P_uscita + P_Fe + P_Cu)`],
[`Cavo: caduta di tensione`,`ΔV = R · I (monofase: 2 R I per andata e ritorno)`]
]);
FX3A(E,"Approfondimenti","Elettronica — filtri, operazionali, convertitori",[
[`Frequenza di taglio (filtro RC)`,`f_t = 1 ÷ (2π R C)`],
[`Guadagno in decibel`,`G_dB = 20 log₁₀(V_out ÷ V_in) = 10 log₁₀(P_out ÷ P_in)`],
[`Sommatore con operazionale`,`V_out = −R_f (V₁/R₁ + V₂/R₂ + …)`],
[`Inseguitore di tensione`,`V_out = V_in (guadagno 1, alta impedenza d'ingresso)`],
[`Amplificatore differenziale`,`V_out = (R₂/R₁)(V₂ − V₁)`],
[`Raddrizzatore a una semionda`,`V_medio = V_picco ÷ π`],
[`Raddrizzatore a onda intera`,`V_medio = 2 V_picco ÷ π`],
[`Tensione di ripple`,`ΔV ≈ I ÷ (f C) (f frequenza di ripple)`],
[`Transistor come interruttore`,`I_B ≥ I_C ÷ β per la saturazione`],
[`Convertitore ADC a n bit`,`risoluzione = V_rif ÷ 2ⁿ`],
[`Timer 555 astabile`,`f ≈ 1,44 ÷ [(R₁ + 2R₂) C]`],
[`Costante di tempo RL`,`τ = L ÷ R`],
[`Frequenza di risonanza (LC)`,`f₀ = 1 ÷ (2π √(L C))`]
]);
const M="Meccanica e macchine (tecnici)";
FX3A(M,"Approfondimenti","Meccanica — dimensionamento e macchine",[
[`Deformazione unitaria`,`ε = Δl ÷ l₀`],
[`Momento d'inerzia: sezione circolare`,`I = π d⁴ ÷ 64 ; W = π d³ ÷ 32`],
[`Momento d'inerzia: sezione rettangolare`,`I = b h³ ÷ 12 ; W = b h² ÷ 6`],
[`Carico critico di Eulero`,`P_cr = π² E I ÷ L₀²`],
[`Freccia di una trave appoggiata (carico uniforme)`,`f = 5 q L⁴ ÷ (384 E I)`],
[`Freccia di una mensola (carico all'estremo)`,`f = P L³ ÷ (3 E I)`],
[`Tensione ideale (Von Mises)`,`σ_id = √(σ² + 3τ²)`],
[`Ingranaggi: interasse`,`a = m (z₁ + z₂) ÷ 2`],
[`Ingranaggi: passo`,`p = π m`],
[`Cilindrata di un motore`,`V = (π D² ÷ 4) · corsa · numero di cilindri`],
[`Potenza di un motore a quattro tempi`,`P = p_m · V · n ÷ 120 (p_m pressione media effettiva, n giri/min)`],
[`Perdite di carico distribuite (Darcy-Weisbach)`,`Δp = λ · (L/D) · (ρ v² / 2)`],
[`Coppia e potenza`,`C [N·m] = P [W] ÷ ω [rad/s]`],
[`Momento d'inerzia e volano`,`E = ½ I ω²`]
]);
const K="Costruzioni e topografia (tecnici)";
FX3A(K,"Approfondimenti","Costruzioni e topografia — approfondimenti",[
[`Resistenza di calcolo del calcestruzzo`,`f_cd = α_cc · f_ck ÷ γ_c`],
[`Resistenza di calcolo dell'acciaio`,`f_yd = f_yk ÷ γ_s (γ_s = 1,15)`],
[`Armatura minima (ordine di grandezza)`,`A_s,min ≈ 0,26 · (f_ctm ÷ f_yk) · b · d`],
[`Sollecitazioni sulla trave appoggiata (carico uniforme)`,`T_max = q L ÷ 2 ; M_max = q L² ÷ 8`],
[`Trave continua e iperstaticità`,`gradi di iperstaticità = vincoli − 3 (nel piano, per un sistema di corpi rigidi)`],
[`Carico agente`,`carico di progetto = Σ γ_G · G + γ_Q · Q (permanenti + variabili, con coefficienti parziali)`],
[`Superficie utile e volume`,`V = S · h ; indice di edificabilità = V ÷ S_fondiaria`],
[`Pendenza di un tetto`,`p % = (h ÷ L) · 100 ; angolo α = arctan(h ÷ L)`],
[`Dislivello da angolo zenitale`,`Δh = D · cot z = D · tan α (α angolo di elevazione) + altezza strumento − altezza prisma`],
[`Misura di una distanza inclinata`,`D_orizzontale = D_inclinata · cos α`],
[`Errore di chiusura angolare di un poligono`,`ε = Σ angoli misurati − (n − 2) · 180°`],
[`Errore di chiusura lineare`,`e = √(Σ ΔE² + Σ ΔN²) per un poligono chiuso`],
[`Tolleranza angolare (ordine di grandezza)`,`T ≈ 2,5 · e_ang · √n`]
]);
const Z="Economia aziendale (tecnici)";
FX3A(Z,"Approfondimenti","Economia aziendale — investimenti e finanziamenti",[
[`Valore attuale netto (VAN)`,`VAN = Σ Fₜ ÷ (1 + i)ᵗ − I₀ (se VAN > 0 l'investimento conviene)`],
[`Tasso interno di rendimento (TIR)`,`è il tasso i che rende VAN = 0`],
[`Periodo di recupero (pay-back)`,`tempo necessario perché i flussi cumulati uguaglino l'investimento iniziale`],
[`Ammortamento francese: rata costante`,`R = D · i ÷ [1 − (1 + i)⁻ⁿ]`],
[`Ammortamento italiano`,`quota capitale costante = D ÷ n ; interesse sul debito residuo`],
[`Tasso effettivo annuo`,`i_a = (1 + i_k)ᵏ − 1 (i_k tasso periodale, k periodi in un anno)`],
[`Tassi equivalenti`,`(1 + i_a) = (1 + i_m)¹² = (1 + i_t)⁴`],
[`Costo del venduto`,`rimanenze iniziali + acquisti − rimanenze finali`],
[`Margine di sicurezza`,`(ricavi − ricavi di pareggio) ÷ ricavi`],
[`Leva operativa`,`margine di contribuzione ÷ reddito operativo`],
[`Rotazione del magazzino`,`costo del venduto ÷ scorte medie`],
[`Giorni medi di incasso`,`crediti verso clienti ÷ ricavi × 365`],
[`Indice di indebitamento`,`mezzi di terzi ÷ capitale proprio`],
[`Costo medio ponderato del capitale (WACC)`,`WACC = E/(E+D) · k_e + D/(E+D) · k_d · (1 − t)`]
]);
})();

/* ---- FORMULARI: ampliamenti 4 — tecnici, professionali e licei ---- */
/* ===== Settore economico (tecnici) ===== */
(function(){
const T="Turismo e discipline turistiche (tecnici)";
FX3A(T,"Strutture ricettive","Turismo — strutture ricettive e indici",[
[`Tasso di occupazione camere`,`camere occupate ÷ camere disponibili × 100`],
[`Tasso di occupazione dei posti letto`,`presenze ÷ (posti letto × giorni di apertura) × 100`],
[`ADR (Average Daily Rate)`,`ricavi delle camere ÷ camere vendute`],
[`RevPAR`,`ricavi delle camere ÷ camere disponibili = ADR × tasso di occupazione`],
[`Permanenza media`,`presenze (notti) ÷ arrivi`],
[`Arrivi e presenze`,`arrivo = cliente che registra l'ingresso; presenza = ogni notte trascorsa (un cliente per 3 notti = 1 arrivo, 3 presenze)`],
[`Capacità ricettiva`,`posti letto = camere × letti per camera`],
[`Indice di stagionalità`,`valore del mese ÷ media mensile × 100 (> 100: alta stagione)`],
[`Punto di pareggio (camere)`,`camere da vendere = costi fissi ÷ (ADR − costo variabile per camera)`],
[`Tassa di soggiorno`,`importo = persone soggette × notti × tariffa (tariffa ed esenzioni stabilite dal Comune)`],
[`Ricavo totale`,`prezzo medio × quantità venduta (camere, coperti)`],
[`Pensione completa / mezza pensione`,`PC: camera + 3 pasti — MP: camera + colazione e un pasto — BB: camera e colazione`]
]);
FX3A(T,"Agenzie di viaggio","Turismo — pacchetti, margine e cambio",[
[`Costo di un pacchetto`,`trasporto + alloggio + servizi + quota fissa, divisi per partecipanti se a costo di gruppo`],
[`Prezzo con ricarico`,`prezzo = costo × (1 + ricarico %)`],
[`Prezzo con margine desiderato`,`prezzo = costo ÷ (1 − margine %)`],
[`Commissione di agenzia`,`commissione = prezzo × percentuale`],
[`Regime speciale IVA (art. 74-ter)`,`le agenzie di viaggio versano l'IVA sul margine (corrispettivo − costi verso terzi): IVA = margine × 22/122`],
[`Cambio (certo per incerto)`,`importo in valuta estera = euro × cambio (1 € = 1,10 $ → 100 € = 110 $)`],
[`Cambio inverso`,`1 $ = 1 ÷ 1,10 € ≈ 0,909 €`],
[`Cambio incrociato`,`A/C = A/B × B/C`],
[`Quota per partecipante`,`costo totale ÷ numero dei partecipanti`],
[`Early booking e sconti`,`prezzo finale = prezzo × (1 − sconto %)`],
[`Durata di un viaggio`,`t = distanza ÷ velocità ; arrivo = partenza + t (attenzione ai fusi: 15° di longitudine = 1 ora)`],
[`Fusi orari`,`ora locale = ora UTC ± (longitudine ÷ 15) ; a est si aggiunge, a ovest si sottrae`],
[`Franchigia bagaglio e pesi`,`si confronta il peso dichiarato con la franchigia; eccedenza = peso − franchigia`]
]);
FX3A(T,"Geografia e territorio","Geografia turistica e territorio — dati utili",[
[`Flussi turistici`,`domanda = arrivi e presenze ; offerta = posti letto e strutture`],
[`Indice di utilizzazione`,`presenze ÷ capacità ricettiva potenziale`],
[`Densità turistica`,`presenze ÷ superficie (km²) oppure ÷ abitanti`],
[`Contributo del turismo al PIL`,`valore aggiunto del turismo ÷ PIL × 100`],
[`Scala di una carta`,`distanza reale = distanza sulla carta × denominatore della scala`],
[`Coordinate`,`latitudine 0°-90° N/S ; longitudine 0°-180° E/O ; 1° di latitudine ≈ 111 km`],
[`Altitudine e temperatura`,`la temperatura cala di circa 0,65 °C ogni 100 m di quota`],
[`Tipi di turismo`,`balneare, montano, culturale, religioso, enogastronomico, congressuale (MICE), sostenibile, esperienziale`]
]);
const P="Economia politica e scienza delle finanze (tecnici)";
FX3A(P,"Microeconomia","Economia politica — mercato, costi, elasticità",[
[`Funzioni lineari di domanda e offerta`,`Q_d = a − b·p ; Q_s = c + d·p`],
[`Prezzo e quantità di equilibrio`,`Q_d = Q_s → p* = (a − c) ÷ (b + d) ; Q* = a − b·p*`],
[`Ricavo totale`,`RT = p × Q`],
[`Elasticità della domanda al prezzo`,`E = (ΔQ/Q) ÷ (Δp/p) ; si considera il valore assoluto`],
[`Elasticità: casi`,`|E| > 1 elastica (il ricavo cala se il prezzo sale) — |E| < 1 rigida — |E| = 1 unitaria`],
[`Elasticità incrociata`,`E_xy = (ΔQ_x/Q_x) ÷ (Δp_y/p_y) : > 0 beni sostituti, < 0 beni complementari`],
[`Elasticità rispetto al reddito`,`E_R = (ΔQ/Q) ÷ (ΔR/R) : > 0 bene normale, < 0 bene inferiore`],
[`Costo medio`,`CMe = CT ÷ Q`],
[`Costo marginale`,`CM = ΔCT ÷ ΔQ`],
[`Condizione di massimo profitto`,`ricavo marginale = costo marginale`],
[`Concorrenza perfetta`,`prezzo = costo marginale (l'impresa è price taker)`],
[`Monopolio e indice di Lerner`,`L = (p − CM) ÷ p = 1 / |E|`],
[`Indice di Herfindahl-Hirschman`,`HHI = Σ (quota di mercato %)²`],
[`Surplus del consumatore`,`area tra la curva di domanda e il prezzo di mercato`],
[`Profitto`,`Π = ricavi − costi (profitto contabile; economico = anche costo opportunità)`]
]);
FX3A(P,"Macroeconomia","Economia politica — PIL, inflazione, occupazione",[
[`PIL (ottica della spesa)`,`PIL = C + I + G + (X − M)`],
[`PIL pro capite`,`PIL ÷ numero di abitanti`],
[`Tasso di crescita`,`(PIL_t − PIL_{t−1}) ÷ PIL_{t−1} × 100`],
[`Deflatore del PIL`,`(PIL nominale ÷ PIL reale) × 100`],
[`PIL reale`,`PIL nominale ÷ deflatore × 100`],
[`Tasso di inflazione`,`π = (IPC_t − IPC_{t−1}) ÷ IPC_{t−1} × 100`],
[`Tasso di interesse reale`,`r ≈ i − π ; esattamente (1 + i) = (1 + r)(1 + π)`],
[`Tasso di disoccupazione`,`persone in cerca di lavoro ÷ forze di lavoro × 100 (forze di lavoro = occupati + in cerca)`],
[`Tasso di occupazione`,`occupati (15-64 anni) ÷ popolazione (15-64 anni) × 100`],
[`Tasso di attività`,`forze di lavoro ÷ popolazione in età lavorativa × 100`],
[`Funzione del consumo`,`C = C₀ + c·Y (c = propensione marginale al consumo) ; S = Y − C`],
[`Moltiplicatore keynesiano`,`k = 1 ÷ (1 − c) : ΔY = k · ΔG`],
[`Moltiplicatore delle imposte`,`ΔY = −c ÷ (1 − c) · ΔT`],
[`Moltiplicatore dei depositi`,`m = 1 ÷ r (r coefficiente di riserva)`],
[`Equazione degli scambi`,`M · V = P · Q`],
[`Regola del 70`,`anni per raddoppiare = 70 ÷ tasso di crescita %`],
[`Saldo commerciale`,`X − M (esportazioni − importazioni)`],
[`Indice di Gini`,`0 = uguaglianza perfetta, 1 = massima disuguaglianza (area tra curva di Lorenz e retta di equidistribuzione)`]
]);
FX3A(P,"Finanza pubblica","Scienza delle finanze — bilancio e imposte",[
[`Saldo del bilancio`,`avanzo/disavanzo = entrate − spese`],
[`Saldo primario`,`entrate − spese al netto degli interessi sul debito`],
[`Rapporto deficit/PIL e debito/PIL`,`disavanzo ÷ PIL e debito ÷ PIL (parametri UE di Maastricht: 3% e 60%)`],
[`Pressione fiscale`,`(entrate tributarie + contributive) ÷ PIL × 100`],
[`Aliquota media e marginale`,`media = imposta ÷ reddito ; marginale = Δ imposta ÷ Δ reddito`],
[`IRPEF a scaglioni (2026)`,`23% fino a 28 000 € — 33% da 28 000 a 50 000 € — 43% oltre 50 000 € (si applica a ogni fetta di reddito; per il 2025 il secondo scaglione era al 35%)`],
[`Calcolo per scaglioni`,`imposta = Σ (parte di reddito nello scaglione × aliquota) : es. 35 000 € nel 2026 = 28 000 × 0,23 + 7 000 × 0,33 = 8 750 €`],
[`Imposta progressiva, proporzionale, regressiva`,`progressiva: l'aliquota cresce con il reddito — proporzionale: aliquota costante — regressiva: decresce`],
[`Valore aggiunto`,`ricavi − acquisti di beni e servizi (base dell'IVA)`],
[`IVA`,`IVA dovuta = IVA sulle vendite − IVA sugli acquisti ; aliquote 22%, 10%, 5%, 4%`],
[`Debito pubblico e interessi`,`spesa per interessi = debito × tasso medio`],
[`Spread`,`differenza tra il rendimento di due titoli (BTP − Bund tedesco), in punti base: 100 pb = 1%`]
]);
const M="Marketing e commercio internazionale (tecnici)";
FX3A(M,"Commercio estero","Commercio internazionale — cambi, dazi, Incoterms",[
[`Valore doganale (CIF)`,`valore della merce + trasporto + assicurazione fino al confine UE`],
[`Dazio`,`dazio = valore doganale × aliquota`],
[`IVA all'importazione`,`IVA = (valore doganale + dazio + spese accessorie) × aliquota IVA`],
[`Cambio a termine`,`F = S × (1 + i_d · t) ÷ (1 + i_e · t) (parità dei tassi di interesse; i_d interesse nazionale, i_e estero)`],
[`Rendimento di un cambio`,`variazione % = (cambio finale − cambio iniziale) ÷ cambio iniziale × 100`],
[`Incoterms 2020: partenza`,`EXW (franco fabbrica), FCA (franco vettore)`],
[`Incoterms 2020: trasporto principale a carico del venditore`,`CPT, CIP, DAP, DPU, DDP (tutto a carico fino a destinazione)`],
[`Incoterms 2020: solo mare e vie d'acqua`,`FAS, FOB, CFR, CIF`],
[`Pagamenti internazionali`,`rimessa diretta, assegno, bonifico, incasso documentato, credito documentario (lettera di credito)`],
[`Bilancia commerciale`,`esportazioni − importazioni ; tasso di copertura = esportazioni ÷ importazioni × 100`],
[`Esportazione e IVA`,`le esportazioni extra-UE sono non imponibili IVA (con diritto alla detrazione)`]
]);
FX3A(M,"Marketing","Marketing — indicatori e calcoli",[
[`Quota di mercato`,`vendite dell'impresa ÷ vendite totali del mercato × 100`],
[`Marketing mix`,`4P: prodotto, prezzo, punto vendita (distribuzione), promozione — 7P: + persone, processi, evidenza fisica`],
[`Prezzo cost-plus`,`prezzo = costo unitario × (1 + markup)`],
[`CTR (click-through rate)`,`click ÷ impressioni × 100`],
[`CPC e CPM`,`CPC = spesa ÷ click — CPM = spesa ÷ impressioni × 1000`],
[`Tasso di conversione`,`acquisti (o azioni) ÷ visitatori × 100`],
[`ROAS`,`ricavi generati dalla pubblicità ÷ spesa pubblicitaria`],
[`ROI di una campagna`,`(ricavo incrementale − costo della campagna) ÷ costo della campagna × 100`],
[`Costo di acquisizione cliente (CAC)`,`spesa di marketing e vendita ÷ nuovi clienti`],
[`Valore del cliente (LTV)`,`margine medio annuo per cliente × durata media della relazione`],
[`Net Promoter Score`,`NPS = % promotori (9-10) − % detrattori (0-6)`],
[`Customer retention`,`(clienti a fine periodo − nuovi clienti) ÷ clienti a inizio periodo × 100`],
[`Matrice BCG`,`stelle (alta quota/alta crescita), vacche da mungere, punti interrogativi, cani`],
[`Previsione a media mobile`,`previsione = media delle ultime n osservazioni`]
]);
const Q="Matematica applicata all'economia (tecnici)";
FX3A(Q,"Funzioni economiche","Matematica applicata — funzioni, ottimizzazione, scorte",[
[`Funzione di costo lineare`,`C(q) = CF + cv · q`],
[`Funzione del ricavo`,`R(q) = p · q (con domanda p = a − b·q: R = a·q − b·q²)`],
[`Funzione del profitto`,`Π(q) = R(q) − C(q)`],
[`Quantità di pareggio`,`q* = CF ÷ (p − cv)`],
[`Massimo del profitto`,`Π′(q) = 0 → R′(q) = C′(q) (con Π″ < 0)`],
[`Ricavo massimo (domanda lineare)`,`q = a ÷ (2b)`],
[`Costo medio minimo`,`si ha quando costo medio = costo marginale`],
[`Elasticità puntuale`,`E = −(dq/dp) · (p/q)`],
[`Valore atteso di una scelta`,`E = Σ xᵢ · pᵢ (si sceglie l'alternativa con valore atteso maggiore)`],
[`Lotto economico (EOQ)`,`Q* = √(2·D·S ÷ H) (D domanda annua, S costo di ordine, H costo unitario di giacenza)`],
[`Costo totale di gestione scorte`,`CT = (D/Q)·S + (Q/2)·H`],
[`Programmazione lineare`,`massimizzare o minimizzare z = ax + by con vincoli lineari: la soluzione è in un vertice della regione ammissibile`],
[`Interesse e montante`,`M = C(1 + i)ⁿ — sconto: V = M·(1 + i)⁻ⁿ`],
[`Rendite`,`valore finale = R·[(1 + i)ⁿ − 1] ÷ i ; valore attuale = R·[1 − (1 + i)⁻ⁿ] ÷ i`],
[`Regressione lineare`,`y = a·x + b (minimi quadrati) per prevedere le vendite`]
]);
})();

/* ===== Settore tecnologico (1/2) ===== */
(function(){
const T="Telecomunicazioni, sistemi e reti (tecnici)";
FX3A(T,"Segnali e telecomunicazioni","Telecomunicazioni — segnali, decibel e canali",[
[`Frequenza e periodo`,`f = 1/T ; lunghezza d'onda λ = c / f (c = 3 × 10⁸ m/s nel vuoto)`],
[`Decibel (potenza)`,`dB = 10 log₁₀(P₂ / P₁)`],
[`Decibel (tensione o corrente)`,`dB = 20 log₁₀(V₂ / V₁)`],
[`dBm`,`P(dBm) = 10 log₁₀(P / 1 mW) : 0 dBm = 1 mW — 30 dBm = 1 W`],
[`Guadagni e attenuazioni in cascata`,`si sommano i dB dei singoli stadi`],
[`Rapporti in dB da ricordare`,`+3 dB = potenza ×2 — +10 dB = ×10 — −3 dB = potenza ÷2 — +6 dB = tensione ×2`],
[`Rapporto segnale/rumore`,`SNR(dB) = 10 log₁₀(P_segnale / P_rumore)`],
[`Teorema di Nyquist (campionamento)`,`f_c ≥ 2 · f_max`],
[`Bit rate con campionamento`,`bit rate = f_c × n° bit per campione × canali`],
[`Capacità di Shannon`,`C = B · log₂(1 + SNR) (B in Hz, SNR in rapporto lineare)`],
[`Capacità di Nyquist (canale senza rumore)`,`C = 2 · B · log₂ M (M livelli)`],
[`Banda e durata del bit`,`T_bit = 1 / bit rate`],
[`Efficienza spettrale`,`bit/s per Hz = bit rate ÷ banda`],
[`Modulazione AM`,`indice m = V_m ÷ V_p (m ≤ 1) ; banda occupata = 2 · f_m`],
[`Modulazione FM`,`banda di Carson ≈ 2 (Δf + f_m)`],
[`Antenna dipolo λ/2`,`lunghezza ≈ λ / 2 = c / (2f)`],
[`Attenuazione nello spazio libero`,`A = 20 log₁₀(4π d / λ) (dB)`],
[`Bilancio di collegamento`,`P_ric(dBm) = P_tx + G_tx − A + G_rx − perdite`],
[`Fibra ottica: attenuazione`,`P_out = P_in · 10^(−α L / 10) (α in dB/km)`],
[`Rapporto di onda stazionaria`,`ROS = (1 + |Γ|) ÷ (1 − |Γ|)`],
[`Velocità di propagazione`,`nel cavo v = c · k (k fattore di velocità, ≈ 0,66 nel coassiale)`]
]);
FX3A(T,"Reti e protocolli","Sistemi e reti — indirizzamento, prestazioni, codici",[
[`Tempo di trasmissione`,`T = L ÷ R (L dimensione in bit, R velocità in bit/s)`],
[`Ritardo di propagazione`,`d ÷ v (v ≈ 2 × 10⁸ m/s nel rame o nella fibra)`],
[`Ritardo totale`,`T_totale = T_tx + T_prop + T_coda + T_elaborazione`],
[`Round-Trip Time`,`RTT = 2 · ritardo di propagazione + ritardi di coda e di elaborazione`],
[`Throughput effettivo`,`dati utili ÷ tempo totale`],
[`Prodotto banda × ritardo`,`BDP = R · RTT (quanti bit possono essere "in volo")`],
[`Efficienza del protocollo`,`dati utili ÷ (dati utili + intestazioni)`],
[`Host in una sottorete`,`2^(32 − prefisso) − 2 (esclusi indirizzo di rete e di broadcast)`],
[`Indirizzo di rete`,`IP AND maschera di sottorete`],
[`Indirizzo di broadcast`,`indirizzo di rete con tutti i bit dell'host posti a 1`],
[`Numero di sottoreti con n bit in prestito`,`2ⁿ`],
[`Classi e reti private`,`10.0.0.0/8 — 172.16.0.0/12 — 192.168.0.0/16`],
[`IPv6`,`128 bit, 8 gruppi da 16 bit in esadecimale ; ≈ 3,4 × 10³⁸ indirizzi`],
[`Porte note`,`HTTP 80 — HTTPS 443 — FTP 21 — SSH 22 — SMTP 25 — DNS 53 — POP3 110 — IMAP 143`],
[`Codice di parità`,`1 bit rileva un numero dispari di errori (non li corregge)`],
[`Distanza di Hamming`,`rileva d − 1 errori e ne corregge ⌊(d − 1)/2⌋`],
[`Codice di Hamming (7,4)`,`4 bit di dati + 3 di controllo: corregge un errore singolo`],
[`CRC`,`il mittente aggiunge il resto della divisione polinomiale ; il ricevitore ricalcola e confronta`],
[`Complessità algoritmica`,`O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ)`],
[`Disponibilità di un sistema`,`A = MTBF ÷ (MTBF + MTTR)`]
]);
const S="Sistemi automatici e automazione (tecnici)";
FX3A(S,"Teoria dei sistemi","Sistemi automatici — funzioni di trasferimento e controllo",[
[`Funzione di trasferimento`,`G(s) = Y(s) ÷ X(s) (trasformata di Laplace di uscita su ingresso, con condizioni iniziali nulle)`],
[`Sistemi in cascata`,`G = G₁ · G₂`],
[`Sistemi in parallelo`,`G = G₁ + G₂`],
[`Retroazione negativa`,`G_c = G ÷ (1 + G·H)`],
[`Guadagno statico`,`K = G(0)`],
[`Sistema del 1° ordine`,`G(s) = K ÷ (1 + τ s) ; risposta al gradino y(t) = K (1 − e^(−t/τ)) ; assestamento (2%) ≈ 4τ`],
[`Sistema del 2° ordine`,`G(s) = K ω_n² ÷ (s² + 2ζ ω_n s + ω_n²) (ζ smorzamento, ω_n pulsazione naturale)`],
[`Sovraelongazione`,`S% = 100 · e^(−π ζ / √(1 − ζ²))`],
[`Tempo di assestamento (2%)`,`t_a ≈ 4 ÷ (ζ ω_n)`],
[`Stabilità`,`un sistema è asintoticamente stabile se tutti i poli hanno parte reale negativa`],
[`Margine di fase e di guadagno`,`indicano quanto il sistema è lontano dall'instabilità (margine di fase > 45° è un buon valore)`],
[`Errore a regime`,`e = ingresso − uscita a regime ; per il gradino e = 1 ÷ (1 + K_p)`],
[`Regolatore PID`,`u(t) = K_p·e + K_i ∫ e dt + K_d · de/dt`],
[`Regolatore ON/OFF`,`attiva l'uscita sopra o sotto una soglia (con isteresi per evitare commutazioni continue)`],
[`Trasformata di Laplace utile`,`1 → 1/s ; t → 1/s² ; e^(−at) → 1/(s + a) ; sin ωt → ω/(s² + ω²)`],
[`Diagramma di Bode`,`modulo in dB = 20 log₁₀|G(jω)| ; pendenza −20 dB/decade per ogni polo`]
]);
FX3A(S,"Sensori e attuatori","Automazione — sensori, PLC, pneumatica",[
[`Resistenza di un termistore NTC`,`R = R₀ · e^[β (1/T − 1/T₀)] (T in kelvin)`],
[`Termoresistenza Pt100`,`R = R₀ (1 + α ΔT), R₀ = 100 Ω a 0 °C, α ≈ 0,00385 /°C`],
[`Estensimetro (strain gauge)`,`ΔR / R = K · ε (K fattore di gauge ≈ 2)`],
[`Trasduttore di pressione`,`segnale 4-20 mA ↔ 0-100% del campo di misura : I = 4 + 16 · (misura ÷ fondo scala)`],
[`Sensibilità di un sensore`,`S = Δ uscita ÷ Δ ingresso`],
[`Quantizzazione ADC`,`risoluzione = V_fs ÷ 2ⁿ`],
[`Livelli logici`,`24 V = 1 e 0 V = 0 (PLC industriale) ; 5 V e 3,3 V per l'elettronica digitale`],
[`Ladder: contatti`,`contatti in serie = AND ; in parallelo = OR ; contatto NC = NOT`],
[`Forza di un cilindro pneumatico`,`F = p · A (spinta in avanzamento) ; A = π D²/4`],
[`Forza di ritorno`,`F = p · (A − A_stelo)`],
[`Portata d'aria`,`Q = A · corsa · cicli/min`],
[`Pressione di esercizio tipica`,`6 bar in pneumatica ; 100-300 bar in oleodinamica`],
[`Motore passo-passo`,`passo = 360° ÷ n° di passi per giro (200 passi → 1,8°)`],
[`Velocità di un motore`,`n [giri/min] = 60 · f ÷ p (asincrono, sincronismo)`],
[`Rapporto di riduzione`,`i = n_ingresso ÷ n_uscita ; coppia in uscita = C_ingresso · i · η`]
]);
const L="Trasporti, logistica e navigazione (tecnici)";
FX3A(L,"Navigazione marittima e aerea","Navigazione — velocità, rotte, stabilità, volo",[
[`Miglio nautico`,`1 NM = 1852 m (1 minuto d'arco di meridiano)`],
[`Nodo`,`1 nodo = 1 NM/h = 1,852 km/h ≈ 0,514 m/s`],
[`Spazio, velocità e tempo`,`d = v · t (NM, nodi, ore)`],
[`Rotta e prua`,`rotta vera = prua vera + deriva ; correzione: R_v = R_m + declinazione magnetica + deviazione`],
[`Triangolo della velocità del vento`,`velocità al suolo = vettore somma di velocità propria e velocità del vento`],
[`Latitudine e miglia`,`1° di latitudine = 60 NM`],
[`Dislocamento (Archimede)`,`Δ = ρ_acqua · ∇ (∇ volume di carena ; acqua di mare ≈ 1,025 t/m³)`],
[`Coefficiente di finezza`,`C_B = ∇ ÷ (L · B · T)`],
[`Altezza metacentrica`,`GM = KB + BM − KG ; BM = I ÷ ∇ (la nave è stabile se GM > 0)`],
[`Pescaggio e portata`,`portata lorda = dislocamento a pieno carico − dislocamento a vuoto`],
[`Resistenza e potenza della nave`,`P = R · v ; consumo ≈ ∝ v³`],
[`Portanza (aeromobile)`,`L = ½ ρ v² S C_L`],
[`Resistenza aerodinamica`,`D = ½ ρ v² S C_D`],
[`Efficienza aerodinamica`,`E = L ÷ D = C_L ÷ C_D`],
[`Velocità di stallo`,`v_s = √[2 W ÷ (ρ S C_L,max)]`],
[`Numero di Mach`,`M = v ÷ a (a velocità del suono ≈ 340 m/s al livello del mare, ≈ 295 m/s a 11 000 m)`],
[`Atmosfera standard (ISA)`,`15 °C e 1013,25 hPa al livello del mare ; −6,5 °C per ogni 1000 m fino a 11 km`],
[`Quota di pressione`,`ogni 1 hPa di differenza ≈ 28 ft (≈ 8,5 m) vicino al livello del mare`],
[`Carico alare`,`peso ÷ superficie alare`],
[`Rapporto di planata`,`distanza percorsa ÷ quota persa = E`]
]);
FX3A(L,"Logistica","Logistica — scorte, costi e trasporti",[
[`Lotto economico d'ordine (EOQ)`,`Q* = √(2 D S ÷ H)`],
[`Numero di ordini all'anno`,`N = D ÷ Q*`],
[`Punto di riordino`,`ROP = domanda giornaliera × lead time + scorta di sicurezza`],
[`Scorta di sicurezza`,`SS = z · σ_d · √(lead time) (z = 1,65 per il 95% di servizio)`],
[`Indice di rotazione delle scorte`,`costo del venduto ÷ scorta media`],
[`Giorni di copertura`,`scorta media ÷ consumo giornaliero`],
[`Costo di trasporto`,`costo = tariffa per km × distanza (o tariffa per kg × peso, o per pallet)`],
[`Peso tassabile`,`il maggiore tra peso reale e peso volumetrico`],
[`Peso volumetrico`,`aereo: l × p × h (cm) ÷ 6000 (standard IATA; molti corrieri usano 5000) — mare: 1 m³ = 1 tonnellata di nolo (si paga il maggiore tra peso e volume)`],
[`Saturazione del mezzo`,`carico trasportato ÷ capacità × 100`],
[`Coefficiente di riempimento`,`volume merce ÷ volume utile del contenitore`],
[`Container`,`TEU = contenitore da 20 piedi (≈ 6,1 m) ; FEU = 40 piedi (≈ 12,2 m) = 2 TEU`],
[`Pallet EUR`,`80 × 120 cm`],
[`Livello di servizio`,`ordini evasi in tempo ÷ ordini totali × 100`],
[`Consumo di carburante`,`l/100 km = litri consumati ÷ km × 100`],
[`Costo chilometrico`,`(costi fissi + costi variabili) ÷ km percorsi`],
[`Tempo di guida (regolamento UE)`,`massimo 9 ore al giorno (10 due volte a settimana) ; pausa di 45 min ogni 4 h 30 min`]
]);
const G="Grafica e comunicazione (tecnici)";
FX3A(G,"Immagine digitale","Grafica — risoluzione, colore, formati",[
[`Pollice e millimetri`,`1 pollice = 25,4 mm`],
[`Pixel di un'immagine`,`pixel = dimensione in pollici × risoluzione (dpi/ppi) — 10 cm a 300 dpi ≈ 1181 px`],
[`Dimensione di stampa`,`pollici = pixel ÷ dpi`],
[`Risoluzione consigliata`,`stampa: 300 dpi — schermo: 72-96 ppi — grande formato: 100-150 dpi`],
[`Peso di un'immagine non compressa`,`byte = larghezza × altezza × bit per pixel ÷ 8`],
[`Profondità di colore`,`8 bit = 256 colori — 24 bit (RGB) = 16,7 milioni — 32 bit (RGBA o CMYK)`],
[`Modelli di colore`,`RGB (additivo, schermo) — CMYK (sottrattivo, stampa) — HSB/HSL — Lab`],
[`Esadecimale RGB`,`#RRGGBB : #FF0000 rosso — #00FF00 verde — #0000FF blu — #FFFFFF bianco — #000000 nero`],
[`Rapporto di aspetto`,`16:9 — 4:3 — 3:2 — 1:1 — 21:9`],
[`Lunghezza ↔ proporzione`,`altezza = larghezza ÷ rapporto (1920 px a 16:9 → 1080 px)`],
[`Formati vettoriali e raster`,`vettoriale: SVG, AI, EPS, PDF (scalabile) — raster: JPG, PNG, GIF, TIFF, WebP`],
[`Compressione`,`JPG con perdita (lossy) ; PNG e TIFF senza perdita (lossless)`],
[`Temperatura colore`,`candela 1900 K — lampadina 2700 K — luce diurna 5500-6500 K`],
[`Contrasto`,`rapporto di contrasto WCAG ≥ 4,5:1 per il testo normale (≥ 3:1 per il testo grande)`]
]);
FX3A(G,"Stampa e impaginazione","Grafica — carta, tipografia, stampa",[
[`Formati ISO serie A`,`A0 = 841 × 1189 mm (1 m²) ; ogni formato si ottiene dimezzando il precedente: A4 = 210 × 297 mm, A3 = 297 × 420 mm`],
[`Rapporto dei formati A`,`lato lungo ÷ lato corto = √2 ≈ 1,414`],
[`Altre serie ISO`,`B (B4 250 × 353 mm) — C (buste: C5 162 × 229 mm)`],
[`Punto tipografico`,`1 pt = 1/72 di pollice = 0,3528 mm — 1 pica = 12 pt = 4,233 mm`],
[`Interlinea`,`di solito 120-145% del corpo del carattere`],
[`Grammatura`,`g/m² (carta uso fotocopie 80 g/m²) ; peso del foglio A4 = 0,0624 m² × grammatura`],
[`Segnatura`,`pagine del libro = multiplo di 4 (16 o 32 per foglio di stampa)`],
[`Spessore del dorso`,`dorso ≈ (n° pagine ÷ 2) × spessore del foglio`],
[`Abbondanza (bleed)`,`3 mm oltre il taglio per le stampe a fondo pieno`],
[`Lineatura di retino`,`dpi minima = lineatura (lpi) × 2 (es. 150 lpi → 300 dpi)`],
[`Quadricromia`,`C ciano, M magenta, Y giallo, K nero (key) ; copertura totale ≤ 300% circa`],
[`Costo di stampa`,`costo = costi fissi (avviamento, lastre) + costo variabile per copia × tirature`],
[`Resa di stampa`,`copie utili ÷ copie stampate (si aggiunge la carta di avviamento)`],
[`Sezione aurea nell'impaginazione`,`rapporto 1 : 1,618 ; regola dei terzi: linee a 1/3 e 2/3`],
[`Video: frame rate`,`24, 25 (PAL/Europa), 30 fps ; durata = fotogrammi ÷ fps`],
[`Bitrate video`,`peso del file (bit) ÷ durata (s)`],
[`Risoluzioni video`,`HD 1280 × 720 — Full HD 1920 × 1080 — 4K UHD 3840 × 2160`]
]);
})();

/* ===== Settore tecnologico (2/2): chimica, biotecnologie, moda, agraria ===== */
(function(){
const C="Chimica analitica e industriale (tecnici)";
FX3A(C,"Chimica analitica","Chimica analitica — spettrofotometria, titolazioni, cromatografia",[
[`Trasmittanza`,`T = I ÷ I₀ (T% = T × 100)`],
[`Assorbanza`,`A = −log₁₀ T = log₁₀(I₀ ÷ I) = 2 − log₁₀(T%)`],
[`Legge di Lambert-Beer`,`A = ε · b · c (ε coefficiente di assorbimento molare, b cammino ottico in cm, c in mol/L)`],
[`Retta di taratura`,`A = k · c + q ; la concentrazione incognita si ricava per interpolazione`],
[`Limite di rivelabilità e di quantificazione`,`LOD = 3,3 σ ÷ S — LOQ = 10 σ ÷ S (σ deviazione standard del bianco, S pendenza della retta)`],
[`Titolazione (stechiometria 1:1)`,`C_A · V_A = C_B · V_B`],
[`Titolazione generale`,`n_A · C_A · V_A = n_B · C_B · V_B (con n numero di equivalenti)`],
[`Normalità`,`N = equivalenti ÷ litri = M × n (n = valenza)`],
[`Peso equivalente`,`PE = massa molare ÷ n`],
[`Soluzione da un reagente commerciale`,`M = (d · % · 10) ÷ massa molare (HCl 37% e d = 1,19 g/mL → ≈ 12,1 mol/L)`],
[`Preparazione di una soluzione`,`massa = M · V · massa molare`],
[`Gravimetria`,`fattore gravimetrico F = (massa molare del costituente ÷ massa molare del precipitato) × (a/b) ; massa = massa del precipitato × F`],
[`Durezza dell'acqua`,`1 °f = 10 mg/L di CaCO₃ ; 1 °d = 10 mg/L di CaO = 1,79 °f`],
[`Errore assoluto e relativo`,`e_a = |valore misurato − valore vero| ; e_r = e_a ÷ valore vero × 100`],
[`Deviazione standard del campione`,`s = √[Σ(xᵢ − x̄)² ÷ (n − 1)]`],
[`Deviazione standard relativa`,`RSD% = s ÷ x̄ × 100`],
[`Intervallo di confidenza`,`x̄ ± t · s ÷ √n`],
[`Potenziometria`,`E = E° − 0,0592 · pH a 25 °C (≈ 59 mV per unità di pH)`],
[`Tempo di ritenzione e fattore di capacità`,`k′ = (t_R − t₀) ÷ t₀`],
[`Selettività`,`α = k′₂ ÷ k′₁`],
[`Risoluzione`,`R_s = 2 (t_R2 − t_R1) ÷ (w₁ + w₂) : ≥ 1,5 picchi separati a linea di base`],
[`Piatti teorici e altezza equivalente`,`N = 16 (t_R ÷ w)² ; H = L ÷ N`],
[`Standard interno`,`rapporto area analita/area standard costante rispetto alla concentrazione`]
]);
FX3A(C,"Chimica industriale","Chimica industriale — bilanci, scambio termico, distillazione",[
[`Bilancio di materia`,`ingressi − uscite + generazione = accumulo (a regime: accumulo = 0)`],
[`Conversione`,`X = moli di reagente consumate ÷ moli alimentate`],
[`Resa`,`η = moli di prodotto ottenute ÷ moli massime teoriche`],
[`Selettività`,`moli di prodotto desiderato ÷ moli di reagente consumate`],
[`Rapporto di ricircolo`,`R = portata ricircolata ÷ portata fresca`],
[`Calore sensibile`,`Q = m · c_p · ΔT`],
[`Calore latente`,`Q = m · λ`],
[`Scambiatore di calore`,`Q = U · A · ΔT_ml`],
[`Differenza di temperatura media logaritmica`,`ΔT_ml = (ΔT₁ − ΔT₂) ÷ ln(ΔT₁ ÷ ΔT₂)`],
[`Bilancio termico di uno scambiatore`,`m_c · c_c · ΔT_c = m_f · c_f · ΔT_f (senza perdite)`],
[`Tempo di residenza`,`τ = V ÷ Q (volume del reattore ÷ portata volumetrica)`],
[`Reattore CSTR`,`V = F_A0 · X ÷ (−r_A)`],
[`Legge di Raoult`,`p_i = x_i · p_i°`],
[`Legge di Dalton (fase vapore)`,`y_i = p_i ÷ P`],
[`Volatilità relativa`,`α = (y_A ÷ x_A) ÷ (y_B ÷ x_B)`],
[`Equazione di equilibrio liquido-vapore`,`y = α x ÷ [1 + (α − 1) x]`],
[`Rapporto di riflusso`,`R = L ÷ D (liquido rinviato ÷ distillato)`],
[`Equazione di Antoine`,`log₁₀ P° = A − B ÷ (C + T)`],
[`Potenza di una pompa`,`P = ρ g Q H ÷ η`],
[`Densità e peso specifico`,`d = m ÷ V ; densità relativa = d ÷ d_acqua`],
[`Viscosità dinamica e cinematica`,`ν = η ÷ ρ (St o m²/s)`]
]);
const B="Microbiologia e biotecnologie (tecnici)";
FX3A(B,"Microbiologia","Microbiologia — conta, crescita e sterilizzazione",[
[`Diluizioni seriali`,`ogni passaggio 1:10 → fattore 10⁻¹, 10⁻², 10⁻³ …`],
[`Conta in piastra (UFC/mL)`,`UFC/mL = n° colonie ÷ (volume seminato in mL × diluizione) ; si contano le piastre con 30-300 colonie`],
[`Crescita batterica`,`N = N₀ · 2ⁿ (n numero di generazioni)`],
[`Numero di generazioni`,`n = (log N − log N₀) ÷ log 2 = 3,32 (log N − log N₀)`],
[`Tempo di generazione`,`g = t ÷ n`],
[`Velocità specifica di crescita`,`µ = ln 2 ÷ g`],
[`Fasi della curva di crescita`,`latenza (lag), crescita esponenziale (log), stazionaria, declino`],
[`Densità ottica`,`OD₆₀₀ ∝ concentrazione cellulare (nell'intervallo di linearità, circa 0,1-0,8)`],
[`Resa di crescita`,`Y = Δ biomassa ÷ Δ substrato consumato`],
[`Tempo di riduzione decimale (D)`,`tempo necessario per ridurre del 90% (1 log) la carica microbica a una data temperatura`],
[`Riduzione logaritmica`,`log(N₀ ÷ N) = t ÷ D`],
[`Valore z`,`variazione di temperatura che riduce D di 10 volte`],
[`Autoclave`,`121 °C per 15-20 minuti (circa 1 bar di sovrapressione)`],
[`Pasteurizzazione`,`bassa: 63 °C per 30 min — alta (HTST): 72 °C per 15 s — UHT: 135-150 °C per pochi secondi`],
[`Concentrazione minima inibente (MIC)`,`la più bassa concentrazione di antibiotico che blocca la crescita visibile`],
[`Coloranti e classificazione`,`Gram positivi (viola), Gram negativi (rosa) ; forme: cocchi, bacilli, spirilli`]
]);
FX3A(B,"Biotecnologie","Biotecnologie — enzimi, DNA, laboratorio",[
[`Michaelis-Menten`,`v = V_max · [S] ÷ (K_m + [S])`],
[`Lineweaver-Burk`,`1/v = (K_m/V_max)(1/[S]) + 1/V_max`],
[`Unità enzimatica`,`1 U = 1 µmol di substrato trasformato al minuto`],
[`Concentrazione del DNA`,`A₂₆₀ = 1 corrisponde a ≈ 50 µg/mL di DNA a doppia elica (≈ 40 µg/mL di RNA)`],
[`Purezza del DNA`,`A₂₆₀ ÷ A₂₈₀ ≈ 1,8 (DNA) o ≈ 2,0 (RNA)`],
[`Diluizione`,`C₁ · V₁ = C₂ · V₂`],
[`PCR`,`copie = copie iniziali × 2ⁿ (n cicli) ; ciclo: denaturazione ≈ 95 °C, appaiamento 50-65 °C, estensione ≈ 72 °C`],
[`Temperatura di fusione dei primer (regola di Wallace)`,`T_m ≈ 4 (G + C) + 2 (A + T) °C`],
[`Contenuto GC`,`%GC = (G + C) ÷ totale basi × 100`],
[`Peso molecolare del DNA`,`≈ 650 Da per coppia di basi`],
[`Elettroforesi su gel`,`i frammenti più piccoli migrano più velocemente ; log(lunghezza) è lineare rispetto alla distanza percorsa`],
[`Efficienza di trasformazione`,`colonie ottenute ÷ µg di DNA plasmidico`],
[`Forza centrifuga relativa`,`RCF = 1,118 × 10⁻⁵ · r(cm) · (giri/min)² (in unità g)`],
[`Sensibilità di un test`,`Se = VP ÷ (VP + FN)`],
[`Specificità di un test`,`Sp = VN ÷ (VN + FP)`],
[`Valore predittivo positivo e negativo`,`VPP = VP ÷ (VP + FP) — VPN = VN ÷ (VN + FN)`],
[`Prevalenza e incidenza`,`prevalenza = casi esistenti ÷ popolazione — incidenza = nuovi casi ÷ popolazione a rischio nel periodo`],
[`Rischio relativo e odds ratio`,`RR = rischio negli esposti ÷ rischio nei non esposti — OR = (a·d) ÷ (b·c)`]
]);
FX3A(B,"Fisica e chimica ambientale","Fisica ambientale — rumore, inquinanti, radiazioni",[
[`Livello sonoro`,`L = 10 log₁₀(I ÷ I₀), I₀ = 10⁻¹² W/m²`],
[`Somma di livelli sonori`,`L_tot = 10 log₁₀ Σ 10^(Lᵢ/10) (due sorgenti uguali: +3 dB)`],
[`Variazione con la distanza`,`sorgente puntiforme: −6 dB per ogni raddoppio della distanza`],
[`Livello equivalente`,`L_eq = 10 log₁₀[(1/T) Σ 10^(Lᵢ/10) · tᵢ]`],
[`ppm e mg/m³ (gas)`,`mg/m³ = ppm × massa molare ÷ 24,45 (a 25 °C e 1 atm)`],
[`ppm nell'acqua`,`1 ppm ≈ 1 mg/L`],
[`Indice di qualità dell'aria`,`si basa sulla concentrazione massima tra i vari inquinanti (PM10, PM2,5, NO₂, O₃)`],
[`BOD e COD`,`BOD₅: ossigeno consumato in 5 giorni per degradare la sostanza organica ; COD: ossigeno richiesto per ossidarla chimicamente (COD ≥ BOD)`],
[`Radioattività`,`attività A = λ N (becquerel) ; dose assorbita in gray (J/kg) ; dose efficace in sievert`],
[`Legge dell'inverso del quadrato`,`I = P ÷ (4π r²)`],
[`Effetto serra e CO₂`,`1 kg di carbonio → 3,67 kg di CO₂ (44 ÷ 12)`],
[`Emissioni di un combustibile`,`emissioni = consumo × fattore di emissione`]
]);
const M="Sistema moda (tecnici)";
FX3A(M,"Fibre, filati e tessuti","Moda — titolo dei filati, tessuti e fibre",[
[`Titolo Tex`,`Tex = massa in g di 1000 m di filato`],
[`Decitex`,`dtex = massa in g di 10 000 m`],
[`Denier`,`den = massa in g di 9000 m`],
[`Titolo metrico Nm`,`Nm = lunghezza in m ÷ massa in g (sistema inverso: più è alto, più è sottile)`],
[`Conversioni di titolo`,`Tex = 1000 ÷ Nm — den = 9 × Tex — Ne (cotone) = 590,5 ÷ Tex`],
[`Filato ritorto`,`titolo ottenuto sommando i Tex dei capi (2 capi da 20 Tex → 40 Tex) ; Nm del ritorto = Nm del filato ÷ n° capi`],
[`Torsione`,`numero di giri per metro (T/m)`],
[`Massa areica del tessuto`,`g/m² = massa ÷ superficie (es. camicia 120 g/m², denim 340 g/m²)`],
[`Altezza e lunghezza della pezza`,`superficie = altezza × lunghezza ; metri necessari = superficie del capo ÷ altezza`],
[`Densità del tessuto`,`fili per cm in ordito e in trama`],
[`Ripresa di umidità`,`% = (massa umida − massa secca) ÷ massa secca × 100 (cotone ≈ 8,5%, lana ≈ 17%, poliestere ≈ 0,4%)`],
[`Restringimento al lavaggio`,`% = (L₀ − L) ÷ L₀ × 100`],
[`Rapporto di bagno`,`1 : n = kg di tessuto : litri di bagno`],
[`Colorante o prodotto in % o.w.f.`,`g = massa del tessuto in g × % ÷ 100 (on weight of fibre)`],
[`Solidità del colore`,`scala dei grigi da 1 (pessima) a 5 (ottima)`],
[`pH dei bagni`,`lana: acido (4-5) — cotone con reattivi: alcalino (10-11)`]
]);
FX3A(M,"Taglio, costi e calzature","Moda — taglio, costi, taglie e calzature",[
[`Rendimento di taglio`,`area dei pezzi del modello ÷ area del tessuto steso × 100`],
[`Consumo per capo`,`consumo = lunghezza del piazzamento ÷ numero di capi del piazzamento`],
[`Scala del cartamodello`,`1 : n (cartamodello 1 : 5 → 1 cm = 5 cm)`],
[`Costo di un capo`,`materie prime + accessori + lavorazione + spese generali`],
[`Costo del minuto`,`costo orario ÷ 60`],
[`Costo di lavorazione`,`tempo in minuti × costo del minuto`],
[`Prezzo al dettaglio`,`prezzo di vendita = costo × coefficiente moltiplicatore ; IVA 22% inclusa nel prezzo finale`],
[`Capacità produttiva`,`(minuti disponibili × n° operatori × efficienza) ÷ tempo per capo`],
[`Scarto e fuori tolleranza`,`% di scarto = pezzi scartati ÷ pezzi prodotti × 100`],
[`Punto francese (calzature)`,`1 punto = 2/3 cm = 6,67 mm`],
[`Punto inglese (calzature)`,`1 punto = 1/3 di pollice ≈ 8,47 mm`],
[`Numerazione europea`,`la misura corrisponde alla lunghezza della forma espressa in punti parigini (le tabelle dei produttori possono variare)`],
[`Conversione di taglie`,`si consultano le tabelle del produttore: S/M/L corrispondono a misure di petto, vita e fianchi`],
[`Margine di un prodotto moda`,`margine % = (prezzo netto IVA − costo) ÷ prezzo netto IVA × 100`]
]);
const G="Agraria, agroalimentare e agroindustria (tecnici)";
FX3A(G,"Produzioni vegetali","Agraria — concimazione, irrigazione, impianto e raccolto",[
[`Unità fertilizzanti`,`UF = kg di concime × titolo % ÷ 100`],
[`Quantità di concime`,`kg di concime = UF ÷ titolo % × 100`],
[`Titolo NPK`,`15-9-15 = 15% N, 9% P₂O₅, 15% K₂O`],
[`Conversioni elementari`,`P = P₂O₅ × 0,436 ; K = K₂O × 0,830 ; P₂O₅ = P × 2,29 ; K₂O = K × 1,205`],
[`Concimi comuni (titolo)`,`urea 46% N — nitrato ammonico ≈ 26-27% N — solfato ammonico 21% N — perfosfato triplo 46% P₂O₅ — cloruro potassico 60% K₂O`],
[`Dose di concimazione`,`dose = asportazioni delle colture − apporti del terreno e della sostanza organica`],
[`Conversione dell'irrigazione`,`1 mm di pioggia = 1 L/m² = 10 m³/ha`],
[`Volume irriguo`,`V (m³) = altezza (mm) × 10 × superficie (ha)`],
[`Evapotraspirazione colturale`,`ETc = Kc · ET₀`],
[`Acqua disponibile`,`AD = (CC − PA) × profondità radicale × massa volumica apparente (CC capacità di campo, PA punto di appassimento)`],
[`Efficienza irrigua`,`volume utile ÷ volume erogato (goccia ≈ 90%, aspersione ≈ 75%)`],
[`Numero di piante per ettaro`,`n = 10 000 ÷ (distanza sulla fila × distanza tra le file, in m)`],
[`Produzione unitaria`,`resa = produzione ÷ superficie (q/ha ; 1 q = 100 kg ; 1 t = 10 q)`],
[`Correzione per l'umidità`,`massa commerciale = massa × (100 − U) ÷ (100 − U_commerciale)`],
[`Taratura di un irroratore`,`L/ha = 600 × portata totale (L/min) ÷ [velocità (km/h) × larghezza di lavoro (m)]`],
[`Dose di un fitofarmaco`,`dose per serbatoio = dose per ha × (capacità serbatoio ÷ volume per ha)`],
[`Concentrazione dei trattamenti`,`g (o mL) per 100 L = dose per ettaro ÷ volume di acqua per ettaro × 100`]
]);
FX3A(G,"Zootecnia ed enologia","Zootecnia, caseificazione ed enologia — indici",[
[`Unità di bestiame adulto (UBA)`,`1 vacca da latte adulta ≈ 1 UBA (≈ 500 kg di peso vivo)`],
[`Indice di conversione alimentare`,`IC = kg di alimento consumato ÷ kg di incremento di peso`],
[`Incremento medio giornaliero`,`IMG = incremento di peso ÷ giorni`],
[`Resa alla macellazione`,`peso della carcassa ÷ peso vivo × 100`],
[`Durata della gestazione`,`bovini ≈ 283 giorni — suini ≈ 114 — ovini e caprini ≈ 150 — equini ≈ 340`],
[`Incubazione`,`uova di gallina ≈ 21 giorni`],
[`Resa casearia`,`kg di formaggio = kg di latte × resa % ÷ 100 (grana ≈ 8%, formaggi freschi ≈ 12-16%)`],
[`Gradazione alcolica potenziale`,`% vol ≈ zuccheri (g/L) ÷ 16,83 (circa 17 g/L di zucchero per 1% vol)`],
[`Grado Babo e Brix`,`°Babo = kg di zucchero per 100 kg di mosto ; °Brix = g di saccarosio per 100 g di soluzione`],
[`Resa uva-vino`,`vino = uva × 65-75% (resa in vino)`],
[`Acidità totale`,`espressa in g/L di acido tartarico`],
[`Anidride solforosa`,`SO₂ totale e libera in mg/L : limiti di legge 150 mg/L (rossi) e 200 mg/L (bianchi) secchi`],
[`Velocità di un canale (Manning)`,`v = (1/n) · R^(2/3) · i^(1/2) (R = A ÷ P raggio idraulico, i pendenza)`],
[`Portata di un canale`,`Q = A · v`],
[`Pendenza`,`i = dislivello ÷ lunghezza (× 100 per avere il %)`]
]);
})();

/* ===== Estimo, geotecnica, meccanica avanzata, energia ===== */
(function(){
const E="Estimo, geotecnica e topografia (tecnici)";
FX3A(E,"Estimo","Estimo — capitalizzazione, valori e stime",[
[`Valore di capitalizzazione`,`V = R_n ÷ r (reddito netto annuo ÷ saggio di capitalizzazione)`],
[`Reddito netto`,`R_n = ricavi − spese (manutenzione, assicurazione, imposte, sfitto, amministrazione)`],
[`Saggio di capitalizzazione`,`r = R_n ÷ V (dedotto da compravendite di immobili comparabili)`],
[`Stima sintetica per confronto`,`V = prezzo unitario medio (€/m²) × superficie commerciale`],
[`Superficie commerciale`,`somma della superficie principale e delle pertinenze ponderate con coefficienti di ragguaglio`],
[`Stima per valore di costo`,`V = costo di costruzione − deprezzamento + valore dell'area`],
[`Valore di trasformazione`,`V_t = V_m(prodotto finito) − costi di trasformazione (inclusi interessi e profitto)`],
[`Valore del terreno edificabile`,`V_a = V_m − K (costo di costruzione + oneri + profitto)`],
[`Montante e sconto`,`M = C (1 + r)ⁿ — C = M ÷ (1 + r)ⁿ`],
[`Annualità costante posticipata`,`valore attuale = a · [(1 + r)ⁿ − 1] ÷ [r (1 + r)ⁿ]`],
[`Annualità costante posticipata (montante)`,`M = a · [(1 + r)ⁿ − 1] ÷ r`],
[`Quota di ammortamento`,`q = C · r ÷ [(1 + r)ⁿ − 1]`],
[`Valore di un usufrutto`,`V_usufrutto = V_piena proprietà × r × coefficiente (in base all'età dell'usufruttuario)`],
[`Indennità di esproprio`,`si determina sul valore di mercato dell'area edificabile ; per aree agricole in base al valore agricolo`],
[`Tabelle millesimali`,`millesimi = valore dell'unità ÷ valore dell'edificio × 1000`],
[`Divisione ereditaria`,`quota = valore totale × quota di diritto`],
[`Valore agrario di un fondo`,`V = reddito fondiario ÷ saggio di capitalizzazione`],
[`Coefficiente di comparazione`,`punteggi o coefficienti che adeguano il valore del bene da stimare a quello del bene noto`]
]);
FX3A(E,"Topografia","Topografia — misure, aree e dislivelli",[
[`Scala di rappresentazione`,`scala = 1 : n = distanza sulla carta ÷ distanza reale`],
[`Distanza reale`,`D = d × n (d sulla carta in cm)`],
[`Area in scala`,`A_reale = A_carta × n²`],
[`Pendenza`,`p = Δh ÷ D × 100`],
[`Dislivello da angolo zenitale`,`Δh = D · cot z + i − s (i altezza strumento, s altezza segnale)`],
[`Distanza ridotta all'orizzonte`,`D₀ = D · sin z`],
[`Coordinate polari → cartesiane`,`x = D · sin θ ; y = D · cos θ (θ azimut)`],
[`Distanza tra due punti`,`D = √[(x₂ − x₁)² + (y₂ − y₁)²]`],
[`Azimut`,`θ = arctan[(x₂ − x₁) ÷ (y₂ − y₁)] (con il quadrante corretto)`],
[`Area di un triangolo (Erone)`,`A = √[p (p − a)(p − b)(p − c)], p = semiperimetro`],
[`Area per coordinate (Gauss)`,`A = ½ |Σ (xᵢ yᵢ₊₁ − xᵢ₊₁ yᵢ)|`],
[`Formula del camminamento`,`area = ½ Σ xᵢ (yᵢ₊₁ − yᵢ₋₁)`],
[`Tolleranza di chiusura angolare`,`T = ± c √n (n numero di vertici, c precisione dello strumento)`],
[`Somma degli angoli interni di un poligono`,`(n − 2) · 180°`],
[`Livellazione geometrica`,`Δh = lettura indietro − lettura avanti`],
[`Quota di un punto`,`Q_B = Q_A + Δh`],
[`Frazionamento di un terreno`,`si traccia la dividente con area assegnata imponendo A₁ ÷ A = k`]
]);
FX3A(E,"Geotecnica","Geotecnica — parametri fisici e resistenza del terreno",[
[`Indice dei vuoti`,`e = V_v ÷ V_s`],
[`Porosità`,`n = V_v ÷ V (n = e ÷ (1 + e))`],
[`Grado di saturazione`,`S_r = V_w ÷ V_v`],
[`Contenuto d'acqua`,`w = M_w ÷ M_s`],
[`Peso dell'unità di volume`,`γ = P ÷ V ; γ_d = P_s ÷ V (secco)`],
[`Peso specifico dei grani`,`G_s = γ_s ÷ γ_w (circa 2,65 per le sabbie)`],
[`Relazione fondamentale`,`S_r · e = w · G_s`],
[`Limiti di Atterberg`,`indice di plasticità I_p = w_L − w_P`],
[`Indice di consistenza`,`I_c = (w_L − w) ÷ I_p`],
[`Tensione totale`,`σ = γ · z`],
[`Tensione efficace (Terzaghi)`,`σ′ = σ − u`],
[`Pressione interstiziale`,`u = γ_w · h_w`],
[`Resistenza al taglio (Mohr-Coulomb)`,`τ = c′ + σ′ · tan φ′`],
[`Legge di Darcy`,`v = k · i ; Q = k · i · A (i = Δh ÷ L gradiente idraulico)`],
[`Cedimento edometrico`,`s = H · Δσ′ ÷ E_ed (cedimento di consolidazione primaria con modulo edometrico)`],
[`Spinta attiva (Rankine)`,`K_a = tan²(45° − φ ÷ 2) = (1 − sin φ) ÷ (1 + sin φ)`],
[`Spinta passiva`,`K_p = tan²(45° + φ ÷ 2) = 1 ÷ K_a`],
[`Spinta su un muro`,`S = ½ K_a γ H²`],
[`Capacità portante (Terzaghi)`,`q_lim = c N_c + q N_q + ½ γ B N_γ`],
[`Pressione sul terreno di una fondazione`,`σ = N ÷ A ± M ÷ W`],
[`Coefficiente di sicurezza`,`F_s = resistenza ÷ azione agente`]
]);
const T="Meccanica, macchine e organizzazione industriale (tecnici)";
FX3A(T,"Tecnologie e lavorazioni","Tecnologie meccaniche — lavorazioni e materiali",[
[`Velocità di taglio`,`v_c = π · D · n ÷ 1000 (m/min, D in mm, n in giri/min)`],
[`Numero di giri`,`n = 1000 · v_c ÷ (π · D)`],
[`Velocità di avanzamento (tornitura)`,`v_f = f · n (mm/min, f avanzamento al giro)`],
[`Tempo di tornitura`,`t = L ÷ (f · n)`],
[`Velocità di avanzamento (fresatura)`,`v_f = f_z · z · n`],
[`Portata di truciolo`,`Q = a_p · f · v_c (mm³/min o cm³/min)`],
[`Forza di taglio`,`F_c = k_c · a_p · f (k_c pressione specifica di taglio)`],
[`Potenza di taglio`,`P = F_c · v_c ÷ 60 000 (kW, con v_c in m/min)`],
[`Durata dell'utensile (Taylor)`,`v · Tⁿ = C`],
[`Prova di trazione — tensione`,`σ = F ÷ A₀`],
[`Prova di trazione — deformazione`,`ε = ΔL ÷ L₀`],
[`Allungamento percentuale`,`A% = (L_u − L₀) ÷ L₀ × 100`],
[`Strizione`,`Z% = (A₀ − A_u) ÷ A₀ × 100`],
[`Modulo di Young`,`E = σ ÷ ε (acciaio ≈ 210 GPa, alluminio ≈ 70 GPa)`],
[`Durezza Brinell`,`HB = 2F ÷ [π D (D − √(D² − d²))]`],
[`Resilienza (Charpy)`,`K = energia assorbita ÷ sezione (J o J/cm²)`],
[`Diagramma ferro-carbonio`,`acciai < 2,06% C ; ghise > 2,06% C ; eutettoide 0,77% C a 727 °C ; eutettico 4,3% C a 1148 °C`],
[`Peso di un pezzo`,`P = V · ρ (acciaio 7,85 kg/dm³ ; alluminio 2,70 ; rame 8,96 ; ottone ≈ 8,5)`],
[`Dilatazione termica lineare`,`ΔL = α · L₀ · ΔT`],
[`Tolleranza e gioco`,`gioco max = alesaggio max − albero min ; gioco min = alesaggio min − albero max`],
[`Sviluppo della lamiera piegata`,`L = somma dei tratti rettilinei + Σ [π · (R + k·s) · α ÷ 180] (k fattore di neutralità ≈ 0,33-0,5)`]
]);
FX3A(T,"Organizzazione","Organizzazione industriale — tempi, qualità e affidabilità",[
[`Tempo ciclo e produttività`,`produttività = pezzi ÷ tempo ; tempo ciclo = tempo disponibile ÷ pezzi richiesti (takt time)`],
[`Lotto economico (Wilson)`,`Q* = √(2 D C_o ÷ C_m)`],
[`Costo totale di gestione`,`C = D·p + (D ÷ Q)·C_o + (Q ÷ 2)·C_m`],
[`Punto di pareggio (break-even)`,`Q_pp = costi fissi ÷ (prezzo − costo variabile unitario)`],
[`Ricavo e utile`,`utile = ricavi − costi totali = Q (p − c_v) − C_f`],
[`MTBF`,`tempo totale di funzionamento ÷ numero di guasti`],
[`MTTR`,`tempo totale di riparazione ÷ numero di guasti`],
[`Disponibilità`,`D = MTBF ÷ (MTBF + MTTR)`],
[`Affidabilità`,`R(t) = e^(−λt), λ = 1 ÷ MTBF`],
[`Sistema in serie`,`R_s = R₁ · R₂ · … · Rₙ`],
[`Sistema in parallelo`,`R_p = 1 − (1 − R₁)(1 − R₂)…(1 − Rₙ)`],
[`OEE`,`OEE = disponibilità × prestazione × qualità`],
[`Carta di controllo`,`limiti: x̄ ± 3σ ÷ √n`],
[`Indice di capacità del processo`,`C_p = (USL − LSL) ÷ (6σ) ; C_pk = min[(USL − μ) ; (μ − LSL)] ÷ (3σ)`],
[`PERT — durata attesa`,`t_e = (a + 4m + b) ÷ 6`],
[`Varianza PERT`,`σ² = [(b − a) ÷ 6]²`],
[`Cammino critico (CPM)`,`il percorso più lungo : margine = LS − ES = 0`],
[`Tempo di inattività (setup)`,`SMED : ridurre i tempi di attrezzaggio`],
[`Scorta di sicurezza e punto di riordino`,`ROP = consumo giornaliero × lead time + scorta di sicurezza`],
[`Indice di rotazione delle scorte`,`rotazione = costo del venduto ÷ scorta media`]
]);
FX3A(T,"Macchine e disegno","Meccanica applicata — trasmissioni, motori e disegno",[
[`Rapporto di trasmissione`,`i = n₁ ÷ n₂ = z₂ ÷ z₁ = d₂ ÷ d₁`],
[`Modulo di una ruota dentata`,`m = d ÷ z ; passo p = π · m`],
[`Interasse di due ruote`,`a = m (z₁ + z₂) ÷ 2`],
[`Coppia e potenza`,`P = C · ω ; C(N·m) = 9549 · P(kW) ÷ n(giri/min)`],
[`Velocità angolare`,`ω = 2π n ÷ 60`],
[`Lavoro e potenza`,`L = F · s ; P = L ÷ t = F · v`],
[`Rendimento`,`η = potenza utile ÷ potenza assorbita (η totale = η₁ · η₂ · …)`],
[`Cilindrata di un motore`,`V = (π D² ÷ 4) · c · z (alesaggio D, corsa c, cilindri z)`],
[`Rapporto di compressione`,`ρ = (V_u + V_c) ÷ V_c (V_u cilindrata unitaria, V_c volume della camera di combustione)`],
[`Potenza all'albero`,`P = C · ω = 2π n C ÷ 60 (n in giri/min, C coppia motrice)`],
[`Rendimento di Carnot`,`η = 1 − T_f ÷ T_c`],
[`Rendimento termico`,`η = lavoro ÷ calore fornito = (Q₁ − Q₂) ÷ Q₁`],
[`Sollecitazione di flessione`,`σ = M_f ÷ W (W modulo di resistenza)`],
[`Sollecitazione di taglio`,`τ = T ÷ A`],
[`Torsione di un albero`,`τ = M_t ÷ W_p ; W_p = π d³ ÷ 16`],
[`Dimensionamento di un albero`,`d = ∛[16 M_t ÷ (π τ_amm)]`],
[`Carico di punta (Eulero)`,`P_cr = π² E J ÷ L₀²`],
[`Vite (coppia di serraggio)`,`M = K · F · d (K ≈ 0,2 per filettature lubrificate)`],
[`Attrito`,`F_a = μ · N`],
[`Pressione idraulica`,`p = F ÷ A ; Pascal: F₁ ÷ A₁ = F₂ ÷ A₂`],
[`Portata di un fluido`,`Q = A · v`],
[`Proiezioni ortogonali`,`vista frontale, dall'alto, laterale : metodo europeo (E)`],
[`Quotatura`,`quote funzionali, di lavorazione e di riferimento ; tolleranze ISO H7/g6 (sistema foro base)`]
]);
const N="Energia, impianti ed efficienza (tecnici)";
FX3A(N,"Energia e impianti","Energia — fonti rinnovabili, tep e impianti",[
[`Energia, potenza e unità`,`1 kWh = 3,6 MJ ; 1 kW = 1000 J/s ; 1 CV ≈ 735,5 W`],
[`Tonnellata equivalente di petrolio`,`1 tep = 11,63 MWh = 41,868 GJ`],
[`Potere calorifico`,`gas naturale ≈ 9,6 kWh/Sm³ ; gasolio ≈ 10 kWh/L ; legna ≈ 4 kWh/kg ; pellet ≈ 4,8 kWh/kg`],
[`Rendimento di una caldaia`,`η = energia utile ÷ energia del combustibile`],
[`Coefficiente di prestazione`,`COP = Q_resa ÷ L_assorbito (pompa di calore) ; EER per il raffrescamento`],
[`COP ideale`,`COP_max = T_c ÷ (T_c − T_f) (temperature in kelvin)`],
[`Energia solare`,`E = irradianza × superficie × rendimento × ore equivalenti`],
[`Potenza di un impianto fotovoltaico`,`P = n° moduli × potenza di picco (kWp)`],
[`Produzione annua FV`,`E = P_picco × ore di sole equivalenti (≈ 1200-1500 kWh/kWp in Italia) × PR (≈ 0,75-0,85)`],
[`Rendimento di un modulo`,`η = P_max ÷ (G × A) con G = 1000 W/m² (STC)`],
[`Potenza del vento`,`P = ½ ρ A v³ (ρ ≈ 1,225 kg/m³)`],
[`Limite di Betz`,`P_max = (16 ÷ 27) · ½ ρ A v³ ≈ 59% della potenza del vento`],
[`Idroelettrico`,`P = η ρ g Q H`],
[`Biomassa e biogas`,`biogas ≈ 60% CH₄ ; potere calorifico del metano ≈ 9,97 kWh/Nm³`],
[`Dimensionamento di un accumulo`,`C (kWh) = energia giornaliera ÷ profondità di scarica`],
[`Fabbisogno termico`,`Q = V · G · (T_i − T_e) (V volume, G coefficiente di dispersione volumica)`],
[`Gradi giorno`,`GG = Σ (T_i − T_e) per i giorni di riscaldamento (T_i = 20 °C)`],
[`Trasmittanza termica`,`U = 1 ÷ (R_si + Σ s ÷ λ + R_se) (W/m²K)`],
[`Resistenza termica di uno strato`,`R = s ÷ λ`],
[`Flusso termico`,`Φ = U · A · ΔT`],
[`Emissioni di CO₂`,`kg CO₂ = consumo × fattore di emissione (gas naturale ≈ 2,0 kg/Sm³)`],
[`Tempo di ritorno dell'investimento`,`PBT = investimento ÷ risparmio annuo`],
[`Classe energetica e indici`,`EP gl = fabbisogno di energia primaria globale (kWh/m²anno)`]
]);
FX3A(N,"Elettronica applicata","Impianti elettrici ed elettronica — verifiche",[
[`Legge di Ohm`,`V = R · I`],
[`Potenza in corrente alternata monofase`,`P = V · I · cos φ`],
[`Potenza in trifase`,`P = √3 · V_L · I_L · cos φ`],
[`Sezione di un conduttore`,`S = 2 ρ L I ÷ ΔV (monofase) con ρ_rame ≈ 0,0178 Ω·mm²/m`],
[`Caduta di tensione`,`ΔV = 2 R I (monofase) ; √3 R I cos φ (trifase)`],
[`Protezione dal sovraccarico`,`I_B ≤ I_n ≤ I_z ; I_f ≤ 1,45 I_z`],
[`Tensione di contatto`,`U_t = R_t · I_d : < 50 V (ca) o 120 V (cc)`],
[`Resistenza di terra`,`R_t ≤ 50 ÷ I_dn (sistema TT)`],
[`Rifasamento`,`Q_c = P (tan φ₁ − tan φ₂) ; C = Q_c ÷ (ω V²)`],
[`Resistenza di una linea`,`R = ρ L ÷ S`],
[`Corrente di cortocircuito`,`I_cc = V ÷ Z_cc`],
[`Energia consumata`,`E = P · t (kWh) ; costo = E × tariffa`],
[`Amplificatore operazionale invertente`,`V_out = −(R₂ ÷ R₁) V_in`],
[`Amplificatore non invertente`,`V_out = (1 + R₂ ÷ R₁) V_in`],
[`Partitore di tensione`,`V_out = V_in · R₂ ÷ (R₁ + R₂)`],
[`Filtro RC`,`f_c = 1 ÷ (2π R C)`],
[`Convertitore A/D`,`risoluzione = V_fs ÷ 2ⁿ (n bit)`]
]);
})();

/* ===== Professionali (1/2) ===== */
(function(){
const AG="Agricoltura e sviluppo rurale (professionali)";
FX3A(AG,"Produzioni e gestione","Agricoltura e sviluppo rurale — calcoli di campo",[
[`Superficie`,`1 ha = 10 000 m² ; 1 are = 100 m² ; in Italia: 1 ettaro = 100 are`],
[`Densità d'impianto`,`piante/ha = 10 000 ÷ (sesto sulla fila × sesto tra le file, in m)`],
[`Sesti d'impianto tipici`,`vite ≈ 2,5 × 1 m ; olivo ≈ 6 × 6 m (tradizionale) ; melo ≈ 3,5 × 1 m (intensivo)`],
[`Quantità di seme`,`kg/ha = piante/m² × peso di 1000 semi (g) ÷ 100 ÷ [(germinabilità % × purezza %) ÷ 10 000]`],
[`Unità fertilizzanti`,`UF = kg di concime × titolo % ÷ 100`],
[`Quantità di concime`,`kg = UF ÷ titolo % × 100`],
[`Dose di un fitofarmaco`,`dose per ha (kg/ha o L/ha) ; quantità per serbatoio = dose × (capacità del serbatoio ÷ volume per ha)`],
[`Volume di irrorazione`,`L/ha = 600 × portata (L/min) ÷ [velocità (km/h) × larghezza (m)]`],
[`Irrigazione`,`1 mm = 1 L/m² = 10 m³/ha`],
[`Volume di adacquamento`,`V = altezza (mm) × 10 × superficie (ha)`],
[`Resa`,`resa = produzione ÷ superficie (q/ha)`],
[`Umidità e peso commerciale`,`P₂ = P₁ · (100 − U₁) ÷ (100 − U₂)`],
[`Peso ettolitrico`,`massa di 100 litri di granella (kg/hl)`],
[`Produzione lorda vendibile`,`PLV = quantità prodotta × prezzo unitario`],
[`Margine lordo`,`ML = PLV − costi variabili`],
[`Reddito`,`reddito = PLV − costi totali (variabili + fissi)`],
[`Rotazione colturale`,`avvicendamento di colture per mantenere la fertilità e limitare parassiti (es. frumento → mais → soia)`],
[`Semina a file`,`n° file = larghezza ÷ interfila`],
[`Fabbisogno di acqua`,`ETc = Kc · ET₀ ; irrigazione = ETc − pioggia efficace`]
]);
FX3A(AG,"Foreste e ambiente","Selvicoltura, dendrometria e ambiente",[
[`Area basimetrica di un albero`,`g = π d² ÷ 4 (d diametro a petto d'uomo, 1,30 m)`],
[`Volume di un tronco (cilindro)`,`V = g · h · f (f coefficiente di forma ≈ 0,4-0,5)`],
[`Volume del tronco (formula di Huber)`,`V = g_m · L (g_m area della sezione a metà lunghezza)`],
[`Volume del tronco (formula di Smalian)`,`V = (g₁ + g₂) ÷ 2 · L`],
[`Densità di un popolamento`,`n° piante ÷ ha ; area basimetrica per ha = Σ g`],
[`Incremento medio annuo`,`I = volume ÷ età`],
[`Rapporto di snellezza`,`h ÷ d (stabilità dell'albero)`],
[`Pendenza di un versante`,`p% = dislivello ÷ distanza orizzontale × 100`],
[`Biomassa legnosa e carbonio`,`C ≈ 50% della biomassa secca ; CO₂ = C × 44 ÷ 12`],
[`Umidità del legno`,`U% = (massa umida − massa secca) ÷ massa secca × 100`],
[`Potere calorifico del legno`,`≈ 4,0-4,4 kWh/kg a 15-20% di umidità ; ≈ 5 kWh/kg se anidro`],
[`Metro stero e metro cubo`,`1 m³ pieno ≈ 1,4-1,6 steri di tronchetti accatastati ; 1 stero = 1 m³ di legna accatastata`],
[`Capacità di una motosega o di un trattore`,`potenza in kW = coppia × velocità angolare ; lavoro = forza × spazio`],
[`Superficie boscata e indice di boscosità`,`indice = superficie boscata ÷ superficie totale × 100`],
[`Compostaggio`,`rapporto C/N ideale ≈ 25-30 : 1 ; temperatura fase termofila 55-65 °C`]
]);
const P="Pesca commerciale e produzioni ittiche (professionali)";
FX3A(P,"Acquacoltura","Acquacoltura — alimentazione e crescita",[
[`Indice di conversione alimentare (FCR)`,`FCR = mangime somministrato ÷ incremento di peso vivo`],
[`Tasso di crescita specifico (SGR)`,`SGR % al giorno = (ln W_f − ln W_i) ÷ giorni × 100`],
[`Incremento di peso`,`ΔW = W_f − W_i ; incremento giornaliero = ΔW ÷ giorni`],
[`Sopravvivenza`,`S% = individui finali ÷ individui iniziali × 100`],
[`Biomassa`,`B = numero di individui × peso medio`],
[`Densità di allevamento`,`kg/m³ = biomassa ÷ volume della vasca`],
[`Razione giornaliera`,`razione = biomassa × tasso di alimentazione % ÷ 100`],
[`Fattore di condizione di Fulton`,`K = 100 · W ÷ L³ (peso in g, lunghezza in cm)`],
[`Ossigeno disciolto`,`la solubilità diminuisce con la temperatura (≈ 9 mg/L a 20 °C, ≈ 7,5 mg/L a 30 °C)`],
[`Ricambio d'acqua`,`tasso di ricambio = portata ÷ volume della vasca`],
[`Ammoniaca`,`NH₃ tossica aumenta con pH e temperatura ; ciclo: ammoniaca → nitriti → nitrati`],
[`Salinità`,`‰ = g di sale per kg d'acqua ; acqua di mare ≈ 35‰`],
[`Calcolo della miscela di acqua salata`,`C₁ V₁ + C₂ V₂ = C_f (V₁ + V₂)`],
[`Costo di produzione per kg`,`costo = (mangime + avannotti + manodopera + altri costi) ÷ kg prodotti`]
]);
FX3A(P,"Pesca e navigazione","Pesca e gestione degli stock — navigazione e stabilità",[
[`Cattura per unità di sforzo (CPUE)`,`CPUE = catture ÷ sforzo di pesca (kg per ora di pesca, o per giorno)`],
[`Rendimento massimo sostenibile`,`MSY = r K ÷ 4 (modello logistico)`],
[`Biomassa al MSY`,`B_MSY = K ÷ 2`],
[`Mortalità totale`,`Z = F + M (mortalità da pesca + mortalità naturale)`],
[`Relazione lunghezza-peso`,`W = a · Lᵇ (b ≈ 3 per crescita isometrica)`],
[`Selettività della rete`,`maglia ≥ taglia minima di riferimento ; L50 = lunghezza alla quale il 50% degli individui è trattenuto`],
[`Velocità e distanza in mare`,`d = v · t ; 1 nodo = 1 miglio nautico/ora = 1,852 km/h`],
[`Miglio nautico`,`1 NM = 1852 m = 1 primo di latitudine`],
[`Tempo di percorrenza`,`t = distanza (NM) ÷ velocità (nodi)`],
[`Consumo di carburante`,`consumo = potenza × consumo specifico (≈ 200-250 g/kWh) × tempo`],
[`Galleggiamento (Archimede)`,`S = ρ_acqua · g · V_immerso ; dislocamento Δ = massa della nave`],
[`Densità dell'acqua`,`mare ≈ 1,025 t/m³ ; dolce ≈ 1,000 t/m³`],
[`Coefficiente di finezza`,`C_b = V ÷ (L · B · T)`],
[`Altezza metacentrica`,`GM = KB + BM − KG ; BM = I ÷ V ; stabilità positiva se GM > 0`],
[`Momento raddrizzante`,`M_r = Δ · GM · sin θ (piccoli angoli)`],
[`Fusi e coordinate`,`15° di longitudine = 1 ora ; 1 grado di latitudine = 60 miglia`],
[`Conservazione del pescato`,`il ghiaccio fonde assorbendo ≈ 334 kJ/kg ; temperatura di conservazione 0-2 °C (fresco), ≤ −18 °C (congelato)`]
]);
const M="Industria e artigianato per il Made in Italy (professionali)";
FX3A(M,"Calcoli di produzione","Made in Italy — materiali, costi e produzione artigianale",[
[`Area, perimetro e volume`,`rettangolo A = b·h ; cerchio A = π r² ; cilindro V = π r² h`],
[`Peso di un pezzo`,`P = V · ρ (acciaio 7,85 ; alluminio 2,70 ; rame 8,96 ; legno di abete ≈ 0,45 ; vetro ≈ 2,5 kg/dm³)`],
[`Sviluppo di una lamiera`,`sviluppo = somma delle lunghezze delle parti piane + lunghezza dell'arco neutro delle pieghe`],
[`Metro quadro di materiale`,`superficie = lunghezza × larghezza ; materiale necessario = superficie ÷ (1 − % di scarto)`],
[`Percentuale di scarto`,`scarto % = (materiale acquistato − materiale utile) ÷ materiale acquistato × 100`],
[`Costo del materiale`,`costo = quantità × prezzo unitario`],
[`Costo del lavoro`,`costo = ore × costo orario`],
[`Costo di produzione`,`costo industriale = materiali + manodopera + spese generali`],
[`Ricarico e margine`,`prezzo = costo × (1 + ricarico %) ; margine % = (prezzo − costo) ÷ prezzo × 100`],
[`Prezzo di vendita con IVA`,`prezzo finito = prezzo netto × 1,22`],
[`Break-even`,`Q = costi fissi ÷ (prezzo − costo variabile)`],
[`Titolo di una lega preziosa`,`titolo = massa del metallo fino ÷ massa totale ; oro 750‰ = 18 carati (carati = titolo × 24)`],
[`Oro`,`24 carati = 1000‰ ; 18 K = 750‰ ; 14 K = 585‰ ; 9 K = 375‰`],
[`Densità dei metalli preziosi`,`oro ≈ 19,3 g/cm³ ; argento ≈ 10,5 ; platino ≈ 21,45`],
[`Umidità del legno`,`U% = (massa umida − massa secca) ÷ massa secca × 100 ; legname da falegnameria ≈ 8-12%`],
[`Dilatazione e ritiro`,`ΔL = α · L · ΔT ; il legno si ritira trasversalmente ≈ 5-10% tra verde e secco`],
[`Scala di un disegno`,`1 : n = dimensione sul disegno ÷ dimensione reale`],
[`Tolleranza dimensionale`,`valore nominale ± scostamento ; accoppiamento con gioco o interferenza`],
[`Cottura della ceramica`,`temperature di cottura: terracotta ≈ 900-1000 °C ; maiolica ≈ 950-1050 °C ; porcellana ≈ 1250-1400 °C`],
[`Tessuti e abbigliamento`,`metri = superficie del capo ÷ altezza del tessuto ; costo = consumo × prezzo al metro`]
]);
const MA="Manutenzione e assistenza tecnica (professionali)";
FX3A(MA,"Elettrico e meccanico","Manutenzione — elettrotecnica, meccanica e idraulica",[
[`Legge di Ohm`,`V = R · I`],
[`Potenza elettrica`,`P = V · I ; E = P · t`],
[`Resistenze in serie e in parallelo`,`R_s = R₁ + R₂ + … ; 1 ÷ R_p = 1 ÷ R₁ + 1 ÷ R₂ + …`],
[`Potenza monofase e trifase`,`P = V I cos φ — P = √3 V I cos φ`],
[`Sezione dei cavi`,`S = 2 ρ L I ÷ ΔV (monofase) ; ρ_rame ≈ 0,0178 Ω·mm²/m`],
[`Portata e protezione di un cavo`,`I_B ≤ I_n ≤ I_z (corrente d'impiego ≤ nominale ≤ portata)`],
[`Tensione limite di contatto`,`50 V in corrente alternata (25 V in ambienti particolari)`],
[`Interruttore differenziale`,`I_dn = 30 mA (protezione alta sensibilità) ; condizione R_t · I_dn ≤ 50 V`],
[`Rifasamento`,`Q_c = P (tan φ₁ − tan φ₂)`],
[`Rapporto di trasmissione`,`i = n_in ÷ n_out = z_out ÷ z_in`],
[`Coppia e potenza`,`C (N·m) = 9549 · P (kW) ÷ n (giri/min)`],
[`Pressione e forza`,`p = F ÷ A (1 bar = 10⁵ Pa)`],
[`Impianto idraulico/oleodinamico`,`F₂ = F₁ · (A₂ ÷ A₁) ; portata Q = A · v`],
[`Pneumatica`,`pressione relativa = assoluta − atmosferica ; Q ∝ pressione`],
[`Pressione degli pneumatici`,`si segue il libretto del veicolo ; la pressione aumenta con la temperatura (≈ +0,1 bar ogni 10 °C)`],
[`Cilindrata e rapporto di compressione`,`V = (π D² ÷ 4) · c · z ; ρ = (V_u + V_c) ÷ V_c`],
[`Rendimento`,`η = potenza utile ÷ potenza assorbita`],
[`Guasti e affidabilità`,`MTBF = ore di funzionamento ÷ numero di guasti ; MTTR = tempo di riparazione ÷ n° guasti ; disponibilità = MTBF ÷ (MTBF + MTTR)`],
[`Manutenzione programmata`,`intervallo = ore di funzionamento tra due interventi ; costo di manutenzione ÷ valore del bene`],
[`Coppie di serraggio`,`si seguono i valori del costruttore ; M ≈ K · F · d`],
[`Calcolo del costo di un intervento`,`costo = ore × tariffa + ricambi + diritto di chiamata ; IVA 22%`]
]);
FX3A(MA,"Climatizzazione e termoidraulica","Termoidraulica e climatizzazione — dimensionamento",[
[`Calore specifico dell'acqua`,`c = 4186 J/(kg·K) = 1,163 Wh/(kg·K)`],
[`Potenza termica`,`P = m · c · ΔT = portata (kg/s) × 4186 × ΔT`],
[`Portata di un circuito`,`Q (L/h) = P (W) ÷ [1,163 · ΔT (K)]`],
[`Dispersione termica`,`Φ = U · A · ΔT`],
[`Trasmittanza`,`U = 1 ÷ R_tot ; R = s ÷ λ`],
[`Pompa di calore`,`COP = potenza resa ÷ potenza elettrica assorbita`],
[`Caldaia`,`potenza al focolare = potenza utile ÷ rendimento`],
[`Consumo di gas`,`Sm³ = energia (kWh) ÷ (η · 9,6 kWh/Sm³)`],
[`Volume del vaso di espansione`,`V = V_impianto · e ÷ (1 − p_i ÷ p_f) (e coefficiente di dilatazione)`],
[`Dilatazione dell'acqua`,`riscaldando da 10 a 80 °C il volume aumenta di circa il 3-4%`],
[`Perdite di carico`,`Δp = λ · (L ÷ D) · ρ v² ÷ 2`],
[`Velocità nei tubi`,`v = Q ÷ A ; valori tipici 0,5-1,5 m/s`],
[`Carico di una pompa`,`P_idr = ρ g Q H`],
[`Ricambio d'aria`,`Q = n · V (n ricambi/ora)`],
[`Potenza frigorifera`,`1 frigoria/h = 1,163 W ; 1 kW = 860 kcal/h`],
[`Gas frigorigeno e surriscaldamento`,`surriscaldamento = T aspirazione − T evaporazione ; sottoraffreddamento = T condensazione − T liquido`],
[`Umidità relativa`,`UR = p_vapore ÷ p_saturazione × 100`],
[`Temperatura di rugiada`,`temperatura alla quale UR = 100%`]
]);
})();

/* ===== Professionali (2/2) ===== */
(function(){
const GA="Gestione delle acque e risanamento ambientale (professionali)";
FX3A(GA,"Idraulica e depurazione","Gestione acque — idraulica, depurazione e qualità",[
[`Portata`,`Q = A · v (m³/s)`],
[`Equazione di continuità`,`A₁ v₁ = A₂ v₂`],
[`Bernoulli`,`p ÷ γ + z + v² ÷ 2g = costante`],
[`Moto uniforme (Chézy)`,`v = χ √(R · i)`],
[`Formula di Manning-Strickler`,`v = (1 ÷ n) · R^(2/3) · i^(1/2) (n coefficiente di scabrezza)`],
[`Raggio idraulico`,`R = A ÷ P_bagnato`],
[`Sezione circolare a sezione piena`,`A = π D² ÷ 4 ; R = D ÷ 4`],
[`Perdite di carico distribuite`,`J = λ · (1 ÷ D) · v² ÷ 2g`],
[`Potenza di una pompa`,`P = ρ g Q H ÷ η`],
[`Metodo razionale`,`Q = 0,278 · C · i · A (Q in m³/s, i in mm/h, A in km², C coefficiente di deflusso)`],
[`Tempo di corrivazione`,`t_c = tempo per il percorso della goccia più lontana`],
[`Abitanti equivalenti`,`AE = carico organico giornaliero ÷ 60 g di BOD₅ per abitante`],
[`Dotazione idrica`,`consumo medio ≈ 200-250 L per abitante al giorno (dato indicativo)`],
[`Tempo di ritenzione idraulico`,`HRT = V ÷ Q`],
[`Carico organico`,`kg BOD/d = Q (m³/d) × C (mg/L) ÷ 1000`],
[`Carico idraulico superficiale`,`CIS = Q ÷ A_superficie (m/h) — sedimentazione`],
[`Rendimento di depurazione`,`η% = (C_in − C_out) ÷ C_in × 100`],
[`BOD, COD e solidi sospesi`,`BOD₅ = ossigeno consumato in 5 giorni ; COD ≥ BOD ; SS in mg/L`],
[`Durezza`,`1 °f = 10 mg/L di CaCO₃ ; acqua dolce < 15 °f`],
[`Dosaggio di cloro`,`dose = cloro attivo (mg/L) × volume d'acqua (m³) = grammi`],
[`pH e alcalinità`,`pH = −log₁₀[H⁺] ; acqua potabile 6,5-9,5`],
[`Concentrazione in diluizione`,`C₁ V₁ = C₂ V₂`],
[`Miscelazione di due portate`,`C = (C₁ Q₁ + C₂ Q₂) ÷ (Q₁ + Q₂)`],
[`Volume di un serbatoio`,`V = Q · t (portata × tempo di accumulo)`],
[`Ossigeno disciolto`,`saturazione ≈ 9,1 mg/L a 20 °C`]
]);
const SC="Servizi commerciali (professionali)";
FX3A(SC,"Calcolo commerciale","Servizi commerciali — ricarico, sconti, provvigioni e scorte",[
[`Percentuale`,`P = valore × % ÷ 100`],
[`Prezzo di vendita`,`prezzo di vendita = costo + ricarico`],
[`Ricarico percentuale`,`ricarico % = (prezzo di vendita − costo) ÷ costo × 100`],
[`Margine percentuale`,`margine % = (prezzo di vendita − costo) ÷ prezzo di vendita × 100`],
[`Prezzo con IVA`,`prezzo lordo = prezzo netto × (1 + aliquota) ; aliquota ordinaria 22%`],
[`Scorporo dell'IVA`,`prezzo netto = prezzo lordo ÷ 1,22 ; IVA = prezzo lordo − prezzo netto`],
[`Sconto commerciale`,`prezzo scontato = prezzo × (1 − s)`],
[`Sconti successivi`,`prezzo = prezzo × (1 − s₁) × (1 − s₂) (non si sommano)`],
[`Provvigione`,`provvigione = fatturato × aliquota`],
[`Interesse semplice`,`I = C · r · t`],
[`Montante e sconto`,`M = C (1 + r t) ; sconto commerciale S = N · d · t`],
[`Interesse composto`,`M = C (1 + r)ⁿ`],
[`Cambio di valuta`,`importo in valuta = importo in euro × cambio`],
[`Ripartizione proporzionale`,`quota = totale × parte ÷ somma delle parti`],
[`Media ponderata`,`M = Σ(xᵢ pᵢ) ÷ Σ pᵢ`],
[`Valorizzazione delle scorte`,`FIFO: escono prime le merci più vecchie ; LIFO: le più recenti ; costo medio ponderato`],
[`Punto di riordino`,`ROP = consumo medio giornaliero × tempo di approvvigionamento + scorta di sicurezza`],
[`Indice di rotazione delle scorte`,`rotazione = costo del venduto ÷ scorta media`],
[`Giacenza media`,`giorni = 365 ÷ indice di rotazione`],
[`Fattura`,`imponibile + IVA = totale ; ritenuta d'acconto 20% sul compenso di lavoro autonomo`],
[`Ritenuta d'acconto`,`ritenuta = imponibile × 20% ; netto da pagare = totale fattura − ritenuta`],
[`Bollo`,`€ 2 su fatture esenti IVA di importo > € 77,47`],
[`Punto di pareggio`,`Q = costi fissi ÷ (prezzo − costo variabile unitario)`],
[`Spese di trasporto e peso volumetrico`,`peso volumetrico = L × l × h (cm) ÷ 5000 (corriere) ; si fattura il maggiore tra reale e volumetrico`],
[`Rapporto tra pubblicità e ricavi`,`ROI = (utile − investimento) ÷ investimento × 100`]
]);
FX3A(SC,"Contabilità e marketing","Contabilità, bilancio e marketing di base",[
[`Equazione contabile`,`attività = passività + patrimonio netto`],
[`Reddito d'esercizio`,`utile = ricavi − costi`],
[`Margine di contribuzione`,`MdC = ricavi − costi variabili`],
[`ROI`,`ROI = reddito operativo ÷ capitale investito`],
[`ROE`,`ROE = utile netto ÷ patrimonio netto`],
[`Indice di liquidità`,`current ratio = attivo corrente ÷ passività correnti`],
[`Ammortamento a quote costanti`,`quota = (costo − valore residuo) ÷ anni di vita utile`],
[`Liquidazione IVA`,`IVA da versare = IVA a debito (vendite) − IVA a credito (acquisti)`],
[`Prezzo di equilibrio`,`domanda = offerta`],
[`Quota di mercato`,`quota = vendite dell'impresa ÷ vendite totali del mercato × 100`],
[`Tasso di conversione`,`acquisti ÷ visitatori × 100`],
[`Costo di acquisizione cliente`,`CAC = costi di marketing ÷ nuovi clienti`],
[`Elasticità della domanda`,`E = (ΔQ ÷ Q) ÷ (ΔP ÷ P)`]
]);
const EN="Enogastronomia e ospitalità alberghiera (professionali)";
FX3A(EN,"Cucina e sala","Cucina e sala — food cost, panificazione e conservazione",[
[`Food cost`,`food cost = costo delle materie prime ÷ prezzo di vendita netto × 100 (obiettivo tipico 25-35%)`],
[`Prezzo di vendita di un piatto`,`prezzo = costo materie prime ÷ food cost % (poi + IVA)`],
[`Resa di una materia prima`,`resa % = peso netto utile ÷ peso lordo × 100`],
[`Costo del netto`,`costo netto = prezzo lordo ÷ resa %`],
[`Scarto`,`scarto % = (peso lordo − peso netto) ÷ peso lordo × 100`],
[`Grammature di base`,`pasta 80 g a porzione ; riso 70-80 g ; carne 150-200 g ; pesce 200 g (valori indicativi)`],
[`Proporzione di una ricetta`,`coefficiente = porzioni richieste ÷ porzioni della ricetta ; ingredienti × coefficiente`],
[`Percentuali del panettiere`,`ogni ingrediente in % sul peso della farina (farina = 100%)`],
[`Idratazione di un impasto`,`idratazione % = acqua ÷ farina × 100 (pane ≈ 60-70% ; pizza ≈ 60-75%)`],
[`Temperatura dell'acqua per l'impasto`,`T_acqua = 3 × T_obiettivo − (T_farina + T_ambiente + T_frizione)`],
[`Sale nel pane`,`≈ 2% sul peso della farina ; lievito di birra fresco ≈ 1-3% per pani a lievitazione diretta`],
[`Conversione di lievito`,`1 g di lievito secco ≈ 3 g di lievito fresco`],
[`Cottura sottovuoto e pastorizzazione`,`T e tempo dipendono dallo spessore ; tabelle di pastorizzazione dei produttori`],
[`Catena del freddo`,`frigorifero 0-4 °C ; congelatore ≤ −18 °C ; abbattitore: da +90 a +3 °C in ≤ 90 min`],
[`Zona di pericolo`,`proliferazione batterica tra +5 °C e +65 °C ; mantenimento caldo > 65 °C`],
[`Cottura sicura`,`temperatura al cuore ≥ 75 °C per pollame, carni macinate e uova`],
[`HACCP`,`7 principi: analisi dei pericoli, punti critici (CCP), limiti critici, monitoraggio, azioni correttive, verifica, documentazione`],
[`Calcolo dei coperti`,`coperti = posti × turni ; incasso = coperti × scontrino medio`],
[`Scontrino medio`,`scontrino medio = incasso ÷ n° di coperti`],
[`Costo del personale`,`incidenza % = costo del personale ÷ ricavi × 100 (tipico 25-35%)`],
[`Ricarico del vino`,`prezzo in carta = prezzo di acquisto × ricarico (spesso 2-3×)`],
[`Pesi alla mescita`,`bottiglia 0,75 L = 5 bicchieri da 150 mL ; calice 125-150 mL`],
[`Gradazione alcolica di un cocktail`,`ABV = (Σ volume_i · ABV_i) ÷ volume totale (dopo la diluizione)`],
[`Unità alcolica`,`1 unità = 12 g di alcol = circa 125 mL di vino a 12% = 330 mL di birra a 4,5% = 40 mL di superalcolico a 40%`],
[`Massa di alcol`,`g = mL × ABV% ÷ 100 × 0,79`],
[`Caffè espresso`,`7 g di caffè, 88 ± 2 °C, circa 25 mL in 25 secondi (9 bar) — riferimento INEI`],
[`Resa del caffè`,`rapporto dose : bevanda ≈ 1 : 2 (es. 18 g → 36 g)`]
]);
FX3A(EN,"Ospitalità e ricevimento","Front office e gestione alberghiera",[
[`Tasso di occupazione camere`,`TOC % = camere occupate ÷ camere disponibili × 100`],
[`ADR (tariffa media)`,`ADR = ricavi camere ÷ camere vendute`],
[`RevPAR`,`RevPAR = ricavi camere ÷ camere disponibili = TOC × ADR`],
[`Occupazione letto`,`posti letto occupati ÷ posti letto disponibili × 100`],
[`Durata media del soggiorno`,`pernottamenti ÷ arrivi`],
[`Pernottamenti`,`n° ospiti × notti`],
[`Prezzo di una camera`,`tariffa × notti + servizi + tassa di soggiorno`],
[`Tassa di soggiorno`,`tassa = importo per persona e per notte × persone × notti (stabilita dal Comune)`],
[`Prenotazione con caparra`,`caparra % × importo ; saldo = totale − caparra`],
[`Cambio valuta`,`importo in euro = importo in valuta ÷ cambio`],
[`Break-even di un evento`,`partecipanti = costi fissi ÷ (prezzo − costo variabile per partecipante)`],
[`Overbooking`,`prenotazioni accettate ÷ camere disponibili × 100`],
[`GOP`,`utile operativo lordo = ricavi − costi operativi`],
[`Calcolo della brigata e dei turni`,`ore di lavoro = personale × ore per turno ; copertura del servizio`]
]);
const SS="Servizi culturali e dello spettacolo (professionali)";
FX3A(SS,"Audio, luci e video","Spettacolo — audio, luci, video e palcoscenico",[
[`Livello sonoro`,`L = 10 log₁₀(I ÷ I₀), I₀ = 10⁻¹² W/m²`],
[`Somma di due sorgenti uguali`,`+3 dB (livelli: L_tot = 10 log₁₀ Σ 10^(Lᵢ/10))`],
[`Distanza e livello`,`ogni raddoppio della distanza: −6 dB (campo libero)`],
[`Pressione sonora`,`L_p = 20 log₁₀(p ÷ p₀), p₀ = 20 µPa`],
[`Lunghezza d'onda`,`λ = v ÷ f (v ≈ 343 m/s a 20 °C)`],
[`Velocità del suono`,`v ≈ 331 + 0,6 · T(°C) m/s`],
[`Formula di Sabine`,`T₆₀ = 0,161 · V ÷ A (V in m³, A = area di assorbimento equivalente in m²)`],
[`Ritardo di un altoparlante`,`t = d ÷ v ≈ 2,9 ms per metro`],
[`Impedenza e potenza`,`P = V² ÷ Z ; collegamenti in serie e in parallelo`],
[`Potenza di un amplificatore`,`P = V_rms² ÷ R`],
[`Decibel di tensione e di potenza`,`dB = 20 log₁₀(V₁ ÷ V₂) = 10 log₁₀(P₁ ÷ P₂)`],
[`Frequenze udibili`,`≈ 20 Hz – 20 kHz`],
[`Campionamento`,`f_s ≥ 2 · f_max (Nyquist) ; CD: 44,1 kHz, 16 bit`],
[`Dimensione di un file audio`,`byte/s = f_s × (bit ÷ 8) × canali`],
[`Intensità luminosa e illuminamento`,`E = Φ ÷ A (lux = lm/m²) ; E = I ÷ d²`],
[`Legge del coseno`,`E = I · cos θ ÷ d²`],
[`Temperatura di colore`,`luce tungsteno ≈ 3200 K ; luce diurna ≈ 5600 K`],
[`Consumo di un impianto luci`,`P_tot = Σ P_i ; I = P ÷ V`],
[`Corrente trifase per i carichi`,`I = P ÷ (√3 · V · cos φ)`],
[`DMX512`,`512 canali per universo ; ogni canale 8 bit (0-255)`],
[`Esposizione fotografica`,`EV = log₂(N² ÷ t) ; un'unità di EV = un diaframma (stop)`],
[`Rapporto d'aspetto video`,`16 : 9 ; 4 : 3 ; larghezza ÷ altezza`],
[`Frame rate e durata`,`fotogrammi = fps × secondi (cinema 24 fps)`],
[`Carico sulle strutture`,`F = m · g ; verificare il carico massimo ammissibile con coefficiente di sicurezza`],
[`Inclinazione e visibilità`,`pendenza = alzata ÷ pedata (gradinate)`]
]);
FX3A(SS,"Produzione e gestione culturale","Produzione culturale — biglietti, budget e pubblico",[
[`Incasso`,`incasso = biglietti venduti × prezzo`],
[`Tasso di riempimento`,`riempimento % = biglietti venduti ÷ posti disponibili × 100`],
[`Break-even di una produzione`,`n° spettatori = costi fissi ÷ (prezzo medio − costo variabile)`],
[`Budget`,`budget = costi artistici + tecnici + organizzativi + imprevisti (≈ 5-10%)`],
[`Diritti d'autore`,`importo = % × incasso lordo (secondo le tariffe SIAE)`],
[`Prezzo ridotto e abbonamenti`,`prezzo medio = Σ (prezzo × n° biglietti) ÷ n° biglietti totali`],
[`Scala di un modello scenografico`,`1 : n (es. 1 : 25)`],
[`Cronoprogramma`,`durata totale = somma dei tempi sul percorso critico`]
]);
})();

/* ===== Sanità, odontotecnico, ottico, licei artistici ===== */
(function(){
const SA="Servizi per la sanità e l'assistenza sociale (professionali)";
FX3A(SA,"Calcoli di base (uso didattico)","Sanità e assistenza — calcoli didattici (non sostituiscono la prescrizione)",[
[`Avvertenza`,`I calcoli di dose e di terapia si eseguono solo su prescrizione medica e secondo le procedure dell'ente ; queste formule hanno scopo didattico`],
[`Percentuale e concentrazione`,`% p/v = g di soluto ÷ 100 mL ; 1% = 10 mg/mL`],
[`Proporzione per le dosi`,`dose da somministrare = (dose prescritta ÷ concentrazione disponibile) × volume`],
[`Dose per peso corporeo`,`dose totale = dose (mg/kg) × peso (kg)`],
[`Velocità di infusione`,`mL/h = volume (mL) ÷ tempo (h)`],
[`Gocce al minuto`,`gtt/min = volume (mL) × gocce per mL ÷ tempo (min) (set standard 20 gtt = 1 mL ; microgoccia 60 gtt = 1 mL)`],
[`Diluizione`,`C₁ V₁ = C₂ V₂`],
[`Indice di massa corporea (BMI)`,`BMI = peso (kg) ÷ altezza² (m²) ; 18,5-24,9 normopeso`],
[`Superficie corporea (Mosteller)`,`BSA = √(altezza (cm) × peso (kg) ÷ 3600)`],
[`Frequenza cardiaca`,`battiti al minuto ; adulto a riposo ≈ 60-100`],
[`Frequenza respiratoria`,`adulto ≈ 12-20 atti/min`],
[`Pressione arteriosa`,`pressione media ≈ diastolica + (sistolica − diastolica) ÷ 3 ; normale < 120/80 mmHg`],
[`Temperatura`,`°F = °C × 9 ÷ 5 + 32 ; febbre ≥ 37,5 °C (ascellare, indicativo)`],
[`Saturazione di ossigeno`,`SpO₂ normale ≥ 95%`],
[`Bilancio idrico`,`bilancio = liquidi introdotti − liquidi eliminati`],
[`Diuresi`,`diuresi oraria = volume urinario ÷ ore (adulto ≈ 0,5-1 mL/kg/ora)`],
[`Regola del 9 (ustioni)`,`testa 9% ; arto superiore 9% ciascuno ; torace anteriore 18% ; dorso 18% ; arto inferiore 18% ciascuno ; perineo 1%`],
[`Punteggio di Glasgow`,`GCS = apertura occhi (1-4) + risposta verbale (1-5) + risposta motoria (1-6) ; da 3 a 15`],
[`Rapporto compressioni/ventilazioni (BLS adulto)`,`30 : 2 ; frequenza delle compressioni 100-120/min ; profondità 5-6 cm`],
[`Indice di Barthel e scale funzionali`,`punteggio totale somma delle attività quotidiane autonome`],
[`Incidenza`,`nuovi casi ÷ popolazione a rischio × 1000`],
[`Prevalenza`,`casi totali ÷ popolazione × 100`],
[`Tasso di mortalità`,`decessi ÷ popolazione × 1000`],
[`Sensibilità e specificità`,`Se = VP ÷ (VP + FN) ; Sp = VN ÷ (VN + FP)`],
[`Rischio relativo`,`RR = incidenza negli esposti ÷ incidenza nei non esposti`],
[`Indice di dipendenza degli anziani`,`(pop. ≥ 65 anni ÷ pop. 15-64 anni) × 100`],
[`Tasso di natalità`,`nati vivi ÷ popolazione × 1000`]
]);
const OD="Arti ausiliarie delle professioni sanitarie — Odontotecnico (professionali)";
FX3A(OD,"Anatomia e materiali","Odontotecnico — dentatura, gessi e leghe (valori indicativi)",[
[`Formula dentaria dell'adulto`,`32 denti = 2 × (2 incisivi + 1 canino + 2 premolari + 3 molari)`],
[`Formula dentaria da latte`,`20 denti = 2 × (2 incisivi + 1 canino + 2 molari)`],
[`Notazione FDI`,`due cifre: quadrante (1-4) + dente (1-8) ; per il latte quadranti 5-8 ; esempio 16 = primo molare superiore destro`],
[`Rapporto acqua/polvere`,`W/P = ml di acqua ÷ g di polvere`],
[`Gessi odontotecnici (W/P per 100 g, indicativi)`,`tipo II ≈ 45-60 mL ; tipo III ≈ 27-36 mL ; tipo IV ≈ 20-25 mL — seguire sempre la scheda del produttore`],
[`Tempo di presa`,`il tempo di lavorabilità e di presa dipendono da W/P, temperatura e miscelazione`],
[`Conversione di massa`,`1 g d'acqua = 1 mL a 4 °C`],
[`Volume di una fusione`,`massa di lega = volume del modello × densità della lega`],
[`Peso della lega per fusione`,`peso = volume della cera × (densità lega ÷ densità cera)`],
[`Densità di leghe dentali (indicative)`,`cromo-cobalto ≈ 8,2-8,6 g/cm³ ; leghe nobili a base oro ≈ 15-18 g/cm³ ; titanio ≈ 4,5 g/cm³`],
[`Dilatazione termica lineare`,`ΔL = α · L · ΔT`],
[`Ritiro di polimerizzazione`,`ritiro % = (V₀ − V) ÷ V₀ × 100`],
[`Dimensioni`,`scala 1 : 1 per modelli ; tolleranze in centesimi di millimetro nei margini protesici`],
[`Rapporto in volume dei componenti`,`volume totale = Σ volumi dei componenti ; percentuale = volume ÷ totale × 100`],
[`Resistenza meccanica`,`σ = F ÷ A ; momenti di flessione di un ponte: M = F L ÷ 4 (carico centrale su trave appoggiata)`]
]);
const OT="Arti ausiliarie delle professioni sanitarie — Ottico (professionali)";
FX3A(OT,"Ottica oftalmica","Ottico — lenti, prismi, ametropie e misura",[
[`Potere di una lente`,`P = 1 ÷ f (diottrie, f in metri)`],
[`Equazione delle lenti sottili`,`1 ÷ p + 1 ÷ q = 1 ÷ f`],
[`Ingrandimento`,`m = −q ÷ p`],
[`Lenti a contatto`,`P_occhiali ≈ P_lac ÷ (1 − d · P_lac) ; correzione per distanza d (m) dal vertice`],
[`Formula del costruttore di lenti`,`P = (n − 1)(1 ÷ R₁ − 1 ÷ R₂)`],
[`Lenti vicine`,`P_tot = P₁ + P₂`],
[`Miopia e ipermetropia`,`miopia: lente negativa ; ipermetropia: lente positiva ; punto remoto del miope: f = −distanza del punto remoto`],
[`Presbiopia e addizione`,`addizione tipica ≈ 1,00 D a 40-45 anni, ≈ 2,50 D oltre 60 anni (valori indicativi)`],
[`Astigmatismo e prescrizione`,`sfera (S) / cilindro (C) × asse (°)`],
[`Equivalente sferico`,`ES = S + C ÷ 2`],
[`Trasposizione del cilindro`,`S′ = S + C ; C′ = −C ; asse′ = asse ± 90°`],
[`Potere in un meridiano`,`P(θ) = S + C · sin²(θ − asse)`],
[`Effetto prismatico (formula di Prentice)`,`Δ = c · P (diottrie prismatiche = centimetri di decentramento × potere in diottrie)`],
[`Definizione di diottria prismatica`,`1 Δ = deviazione di 1 cm a 1 m di distanza`],
[`Spessore al bordo e sagitta`,`s = r − √(r² − (D/2)²) ≈ D² ÷ (8r) (sagitta di una superficie sferica)`],
[`Raggio di curvatura della superficie`,`R = (n − 1) ÷ P_superficie`],
[`Acuità visiva decimale`,`AV = 1 ÷ angolo minimo di risoluzione in minuti d'arco (AV 1,0 → 1′)`],
[`LogMAR`,`logMAR = −log₁₀(AV decimale)`],
[`Dimensione dell'ottotipo`,`h = 2 d · tan(5′ ÷ 2) ≈ 1,45 mm per metro di distanza (ottotipo 10/10)`],
[`Distanza interpupillare e decentramento`,`decentramento = (DIP − diametro del calibro) ÷ 2 per ciascun occhio`],
[`Diametro minimo della lente grezza`,`D_min = diametro del calibro + 2 × decentramento + margine`],
[`Indice di rifrazione`,`n = c ÷ v ; legge di Snell: n₁ sin θ₁ = n₂ sin θ₂`],
[`Numero di Abbe`,`V = (n_d − 1) ÷ (n_F − n_C) : più è alto, minore è l'aberrazione cromatica`],
[`Riflessione e trasmissione`,`R = ((n − 1) ÷ (n + 1))² (≈ 4% per n = 1,5)`],
[`Formula di Hofstetter (ampiezza accomodativa)`,`media = 18,5 − 0,3 · età ; minima = 15,0 − 0,25 · età ; massima = 25,0 − 0,40 · età`],
[`Punto prossimo`,`distanza del punto prossimo = 1 ÷ ampiezza accomodativa (m)`],
[`Distanza di lettura e addizione`,`addizione = 1 ÷ distanza di lavoro − (ampiezza ÷ 2)`],
[`Filtri solari`,`categoria 0-4 secondo la trasmissione ; cat. 3 ≈ 8-18% di luce trasmessa`]
]);
const AR="Arti figurative e architettura — Liceo artistico (licei)";
FX3A(AR,"Geometria e proporzioni","Liceo artistico — proporzioni, prospettiva e architettura",[
[`Sezione aurea`,`φ = (1 + √5) ÷ 2 ≈ 1,618 ; a ÷ b = (a + b) ÷ a`],
[`Rettangolo aureo`,`lato maggiore = lato minore × φ`],
[`Successione di Fibonacci`,`F(n) = F(n − 1) + F(n − 2) ; il rapporto tra termini successivi tende a φ`],
[`Canone di proporzione del corpo`,`altezza ≈ 7,5-8 volte la testa ; modulo vitruviano: 1 testa = 1 ÷ 8 dell'altezza (indicativo)`],
[`Scala di riduzione e ingrandimento`,`dimensione sul disegno = dimensione reale ÷ n (scala 1 : n)`],
[`Area in scala`,`A_disegno = A_reale ÷ n²`],
[`Prospettiva centrale`,`le linee parallele convergono nel punto di fuga sulla linea d'orizzonte`],
[`Prospettiva accidentale`,`due punti di fuga ; ciascun fascio di rette parallele ha il proprio punto di fuga`],
[`Proiezioni ortogonali`,`vista frontale, laterale e dall'alto (metodo europeo)`],
[`Assonometria isometrica`,`assi a 120° ; angoli di 30° con l'orizzontale ; coefficienti di riduzione uguali`],
[`Assonometria cavaliera`,`asse y a 45° ; coefficiente di riduzione sull'asse y = ½`],
[`Volume di solidi e statue`,`cubo V = l³ ; sfera V = 4/3 π r³ ; cono V = 1/3 π r² h ; peso = V · ρ (bronzo ≈ 8,8 ; marmo ≈ 2,7 g/cm³)`],
[`Dilatazione e fusione del bronzo`,`fusione del bronzo ≈ 900-1000 °C`],
[`Altezza minima di un locale (DM 5/7/1975)`,`2,70 m per abitazioni ; 2,40 m per corridoi, bagni, ripostigli`],
[`Rapporto aeroilluminante`,`superficie finestrata ≥ 1/8 della superficie del pavimento`],
[`Scala di un'abitazione (formula di Blondel)`,`2 a + p = 62-64 cm (a alzata, p pedata)`],
[`Pendenza di una rampa`,`i = h ÷ L × 100 ; rampe accessibili ≤ 8%`],
[`Colori e mescolanza`,`sintesi additiva RGB (luce) ; sottrattiva CMY (pigmenti)`],
[`Contrasto cromatico`,`rapporto di contrasto = (L₁ + 0,05) ÷ (L₂ + 0,05) (luminanza relativa)`],
[`Stampa e risoluzione`,`pixel = dimensione in pollici × dpi ; 1 pollice = 2,54 cm`],
[`Dimensione di un'immagine`,`byte = larghezza × altezza × profondità di colore ÷ 8`]
]);
const MU="Acustica musicale — Liceo musicale e coreutico (licei)";
FX3A(MU,"Acustica e teoria","Musica — intervalli, acustica e ritmo",[
[`Frequenza e periodo`,`f = 1 ÷ T`],
[`Intonazione di riferimento`,`La₄ = 440 Hz`],
[`Ottava`,`rapporto di frequenza 2 : 1`],
[`Semitono temperato`,`rapporto = 2^(1/12) ≈ 1,0595`],
[`Frequenza della n-esima nota`,`f_n = 440 · 2^(n/12) (n semitoni dal La₄)`],
[`Cent`,`1 ottava = 1200 cent ; 1 semitono = 100 cent ; cent = 1200 · log₂(f₂ ÷ f₁)`],
[`Intervalli giusti (rapporti)`,`ottava 2:1 ; quinta 3:2 ; quarta 4:3 ; terza maggiore 5:4 ; terza minore 6:5`],
[`Armonici`,`f_n = n · f₁ (n = 1, 2, 3, …)`],
[`Corda vibrante`,`f = (1 ÷ 2L) · √(T ÷ µ) (µ massa lineare, T tensione)`],
[`Tubo aperto`,`f₁ = v ÷ 2L (tutti gli armonici)`],
[`Tubo chiuso a un'estremità`,`f₁ = v ÷ 4L (solo armonici dispari)`],
[`Velocità del suono`,`≈ 343 m/s a 20 °C`],
[`Lunghezza d'onda`,`λ = v ÷ f`],
[`Livello sonoro`,`L = 10 log₁₀(I ÷ I₀)`],
[`Battimenti`,`f_batt = |f₁ − f₂|`],
[`Tempo di riverberazione`,`T₆₀ = 0,161 V ÷ A`],
[`Metronomo e durata`,`durata di una pulsazione = 60 ÷ BPM (secondi)`],
[`Valori di durata`,`semibreve 4/4 ; minima 2/4 ; semiminima 1/4 ; croma 1/8 ; semicroma 1/16`],
[`Misure composte`,`6/8 = 2 gruppi di 3 crome ; 9/8 = 3 gruppi ; 12/8 = 4 gruppi`],
[`Punto di valore`,`il punto aggiunge la metà del valore della nota`],
[`Pulsazioni in un brano`,`durata (s) = numero di battute × pulsazioni per battuta × 60 ÷ BPM`],
[`Campionamento digitale`,`f_s ≥ 2 · f_max ; CD 44,1 kHz / 16 bit ; dinamica ≈ 6 dB per bit`],
[`Dimensione di un file audio non compresso`,`byte = f_s × (bit ÷ 8) × canali × secondi`],
[`Anatomia e danza (coreutico)`,`momento = forza × braccio ; centro di massa; angolo di rotazione e velocità angolare ω = Δθ ÷ Δt`],
[`Rotazione e momento angolare`,`L = I · ω ; a L costante, avvicinando le braccia (I diminuisce) ω aumenta (piroetta)`],
[`Salto e tempo di volo`,`h = g t² ÷ 8 (t tempo totale di volo) ; t = 2 √(2h ÷ g)`]
]);
})();



  [FORMULARI_EXTRA_1, FORMULARI_EXTRA_2, FORMULARI_EXTRA_3].forEach(extra=>{
    Object.keys(extra).forEach(materia=>{
      if(!FORMULARI[materia]) FORMULARI[materia] = [];
      const esistenti = new Set(FORMULARI[materia].map(a=>a.argomento));
      extra[materia].forEach(a=>{ if(!esistenti.has(a.argomento)) FORMULARI[materia].push(a); });
    });
  });

  /* ---- FORMULARI: materie nuove (1/3) — superiori ---- */
  const FORMULARI_NUOVI_1 = {
    "Letteratura italiana (superiori)": [
      { argomento:"Le origini e il Duecento", formule:[
        {nome:"Cantico delle creature — Francesco d'Assisi", formula:"1224-1226 circa, in volgare umbro: primo testo poetico importante della letteratura italiana"},
        {nome:"Scuola siciliana", formula:"alla corte di Federico II (1220-1250 circa); Giacomo da Lentini, inventore del sonetto; tema: amore cortese"},
        {nome:"Dolce stil novo", formula:"Guinizelli, Cavalcanti, Dante, Cino da Pistoia; donna-angelo e 'cor gentil'"},
        {nome:"Poesia comico-realistica", formula:"Cecco Angiolieri, Rustico Filippi: toni popolari, ironici e dissacranti"},
        {nome:"Poesia religiosa", formula:"Jacopone da Todi, laudi"}
      ]},
      { argomento:"Dante Alighieri (1265-1321)", formule:[
        {nome:"Vita nova", formula:"1292-93 circa, prosimetro: storia dell'amore per Beatrice"},
        {nome:"Convivio e De vulgari eloquentia", formula:"opere dottrinali in volgare e in latino sulla lingua e sul sapere"},
        {nome:"De monarchia", formula:"trattato politico in latino: necessità di un impero universale distinto dal papato"},
        {nome:"Divina Commedia", formula:"composta circa 1304/07-1321; Inferno, Purgatorio, Paradiso; 100 canti (1 + 33 + 33 + 33)"},
        {nome:"Metro della Commedia", formula:"terzine di endecasillabi a rima incatenata (ABA BCB CDC…)"},
        {nome:"Struttura dell'Inferno", formula:"9 cerchi: ignavi (antinferno), limbo, lussuriosi, golosi, avari e prodighi, iracondi, eretici, violenti, fraudolenti, traditori"}
      ]},
      { argomento:"Petrarca e Boccaccio", formule:[
        {nome:"Petrarca (1304-1374) — Canzoniere", formula:"Rerum vulgarium fragmenta: 366 componimenti; amore per Laura; conflitto tra amore terreno e fede"},
        {nome:"Petrarca — altre opere", formula:"Secretum, Trionfi, De viris illustribus, Epistole"},
        {nome:"Boccaccio (1313-1375) — Decameron", formula:"1349-1353: 100 novelle raccontate in 10 giorni da 10 giovani fuggiti dalla peste del 1348"},
        {nome:"Boccaccio — altre opere", formula:"Filostrato, Teseida, Elegia di Madonna Fiammetta, Corbaccio"},
        {nome:"Le 'tre corone'", formula:"Dante, Petrarca e Boccaccio: fondatori della tradizione letteraria italiana"}
      ]},
      { argomento:"Umanesimo e Rinascimento", formule:[
        {nome:"Umanesimo (sec. XV)", formula:"centralità dell'uomo, studio dei classici, filologia: Lorenzo Valla (dimostrò falsa la Donazione di Costantino, 1440), Pico della Mirandola (Oratio de hominis dignitate), Poliziano, Lorenzo de' Medici"},
        {nome:"Machiavelli — Il Principe", formula:"scritto 1513, pubblicato 1532: autonomia della politica dalla morale, virtù e fortuna"},
        {nome:"Ariosto — Orlando furioso", formula:"1516, edizione definitiva 1532: poema cavalleresco in ottave"},
        {nome:"Castiglione — Il Cortegiano", formula:"1528: modello del perfetto uomo di corte"},
        {nome:"Guicciardini", formula:"Storia d'Italia, Ricordi: realismo politico e 'particulare'"},
        {nome:"Tasso — Gerusalemme liberata", formula:"1581: poema della Controriforma, tema della prima crociata"}
      ]},
      { argomento:"Seicento e Settecento", formule:[
        {nome:"Galileo Galilei", formula:"Il Saggiatore (1623), Dialogo sopra i due massimi sistemi (1632): prosa scientifica chiara"},
        {nome:"Barocco — Marino", formula:"Adone (1623): poetica della meraviglia, metafore ardite"},
        {nome:"Illuminismo italiano", formula:"Cesare Beccaria, Dei delitti e delle pene (1764); Pietro Verri e la rivista 'Il Caffè' (1764-66)"},
        {nome:"Goldoni", formula:"riforma della commedia: dalla Commedia dell'arte ai caratteri; La locandiera (1753)"},
        {nome:"Parini — Il Giorno", formula:"1763-65: satira della nobiltà (Mattino, Mezzogiorno)"},
        {nome:"Alfieri", formula:"tragedie (Saul, Mirra): libertà contro tirannide"}
      ]},
      { argomento:"Neoclassicismo e Romanticismo", formule:[
        {nome:"Foscolo", formula:"Ultime lettere di Jacopo Ortis (1802); Dei Sepolcri (1807); sonetti (A Zacinto, In morte del fratello Giovanni)"},
        {nome:"Manzoni", formula:"Il cinque maggio (1821); Adelchi; I promessi sposi (prima edizione 1827, definitiva 1840-42); Storia della colonna infame"},
        {nome:"Leopardi", formula:"Canti; Operette morali (1827); Zibaldone; 'L'infinito' (1819), 'A Silvia' (1828), 'La ginestra' (1836)"},
        {nome:"Pessimismo leopardiano", formula:"storico → cosmico; 'social catena' nella Ginestra: solidarietà tra gli uomini contro la natura"},
        {nome:"Romanticismo italiano", formula:"il 'Conciliatore' (1818-19), polemica con i classicisti, poetica del 'vero' storico"}
      ]},
      { argomento:"Ottocento — Verismo e Decadentismo", formule:[
        {nome:"Verga", formula:"Vita dei campi (1880), I Malavoglia (1881), Novelle rusticane (1883), Mastro-don Gesualdo (1889); ciclo dei 'Vinti'; impersonalità"},
        {nome:"Carducci", formula:"Rime nuove, Odi barbare; Premio Nobel 1906"},
        {nome:"Pascoli", formula:"Myricae (1891), Canti di Castelvecchio (1903), 'Il fanciullino'; simbolismo, 'nido' familiare"},
        {nome:"D'Annunzio", formula:"Il piacere (1889), Alcyone (1903); estetismo, superuomo, vitalismo"},
        {nome:"Scapigliatura", formula:"Milano, anni Sessanta-Settanta: bohème ribelle (Emilio Praga, Arrigo Boito)"}
      ]},
      { argomento:"Il Novecento", formule:[
        {nome:"Svevo", formula:"Una vita (1892), Senilità (1898), La coscienza di Zeno (1923): psicoanalisi e inettitudine"},
        {nome:"Pirandello", formula:"Il fu Mattia Pascal (1904), Sei personaggi in cerca d'autore (1921), Uno, nessuno e centomila (1926); Nobel 1934; 'maschera' e relativismo"},
        {nome:"Ermetismo", formula:"Ungaretti (Il porto sepolto 1916, Allegria di naufragi 1919, poi L'allegria 1931), Quasimodo (Nobel 1959), Montale (Ossi di seppia 1925; Nobel 1975)"},
        {nome:"Saba", formula:"Il Canzoniere: poesia 'onesta', chiara, di vita quotidiana"},
        {nome:"Neorealismo", formula:"dopoguerra: Primo Levi (Se questo è un uomo, 1947), Pavese, Fenoglio, Vittorini"},
        {nome:"Calvino", formula:"Il sentiero dei nidi di ragno (1947), Il barone rampante (1957), Le città invisibili (1972)"},
        {nome:"Altri autori del secondo Novecento", formula:"Gadda, Morante (La storia, 1974), Natalia Ginzburg (Lessico famigliare, 1963), Sciascia, Eco (Il nome della rosa, 1980), Pasolini"}
      ]}
    ],
    "Storia dell'arte (superiori)": [
      { argomento:"Arte greca e romana", formule:[
        {nome:"Ordini architettonici greci", formula:"dorico (capitello semplice), ionico (volute), corinzio (foglie d'acanto)"},
        {nome:"Partenone (Atene)", formula:"447-432 a.C., tempio dorico di Atena; Fidia"},
        {nome:"Scultura classica", formula:"Policleto (Doriforo, canone), Fidia, Prassitele; dal rigore al realismo ellenistico"},
        {nome:"Architettura romana", formula:"arco, volta, cupola, calcestruzzo; Colosseo (72-80 d.C.), Pantheon (II sec. d.C.)"},
        {nome:"Pittura romana", formula:"i quattro stili pompeiani (incrostazione, architettonico, ornamentale, illusionistico)"}
      ]},
      { argomento:"Dal Paleocristiano al Gotico", formule:[
        {nome:"Arte paleocristiana", formula:"catacombe, basilica a tre/cinque navate, mosaici (Ravenna)"},
        {nome:"Arte bizantina", formula:"Santa Sofia a Costantinopoli (532-537); San Vitale a Ravenna; mosaici a fondo oro, immagini frontali"},
        {nome:"Romanico (XI-XII sec.)", formula:"archi a tutto sesto, muri spessi, volte a crociera; cattedrali di Modena, Pisa"},
        {nome:"Gotico (XII-XV sec.)", formula:"arco a sesto acuto, volta a crociera costolonata, archi rampanti, vetrate; Notre-Dame, Chartres"},
        {nome:"Giotto (1267-1337)", formula:"Cappella degli Scrovegni a Padova (1303-05): spazio e volume, emozione umana"},
        {nome:"Duecento e Trecento pittori", formula:"Cimabue, Duccio di Buoninsegna, Simone Martini"}
      ]},
      { argomento:"Il Rinascimento", formule:[
        {nome:"Brunelleschi", formula:"cupola di Santa Maria del Fiore (1420-36), prospettiva lineare, Ospedale degli Innocenti"},
        {nome:"Masaccio", formula:"Trinità (1427): prima applicazione della prospettiva in pittura"},
        {nome:"Donatello", formula:"David in bronzo, Gattamelata"},
        {nome:"Botticelli", formula:"La primavera, La nascita di Venere (Firenze, 1480 circa)"},
        {nome:"Leonardo da Vinci (1452-1519)", formula:"Ultima cena (1494-98), Gioconda, Dama con l'ermellino; sfumato"},
        {nome:"Michelangelo (1475-1564)", formula:"David (1501-04), volta della Cappella Sistina (1508-12), Giudizio universale (1536-41), cupola di San Pietro"},
        {nome:"Raffaello (1483-1520)", formula:"Sposalizio della Vergine, Scuola di Atene (1509-11), Stanze Vaticane"},
        {nome:"Pittura veneta", formula:"Giorgione, Tiziano, Tintoretto, Veronese: colore e luce; Giovanni Bellini"}
      ]},
      { argomento:"Manierismo, Barocco e Settecento", formule:[
        {nome:"Barocco (XVII sec.)", formula:"movimento, teatralità, contrasti di luce; Caravaggio (Vocazione di san Matteo, 1599-1600)"},
        {nome:"Bernini", formula:"Apollo e Dafne, Estasi di santa Teresa, colonnato di San Pietro"},
        {nome:"Borromini", formula:"San Carlo alle Quattro Fontane: spazio ondulato"},
        {nome:"Rococò", formula:"stile leggero e decorativo del Settecento (Tiepolo, Boucher)"},
        {nome:"Neoclassicismo", formula:"ritorno ai modelli antichi: Canova (Amore e Psiche), Jacques-Louis David (Morte di Marat, 1793), Winckelmann"}
      ]},
      { argomento:"Ottocento", formule:[
        {nome:"Romanticismo", formula:"emozione e sublime: Géricault (La zattera della Medusa, 1818-19), Delacroix (La libertà che guida il popolo, 1830), Friedrich, Turner; Hayez (Il bacio, 1859)"},
        {nome:"Realismo", formula:"Courbet, Millet, Daumier: vita quotidiana e lavoro"},
        {nome:"Macchiaioli", formula:"Fattori, Lega, Signorini: pittura 'a macchia' dal vero"},
        {nome:"Impressionismo", formula:"prima mostra 1874; Monet (Impressione, levar del sole, 1872), Renoir, Degas, Pissarro; luce e attimo, pittura en plein air"},
        {nome:"Post-impressionismo", formula:"Cézanne (forme geometriche), Seurat (puntinismo), Van Gogh (colore espressivo), Gauguin (sintetismo)"}
      ]},
      { argomento:"Le avanguardie del Novecento", formule:[
        {nome:"Fauves ed Espressionismo", formula:"Matisse, colori puri; Munch (L'urlo, 1893), Die Brücke"},
        {nome:"Cubismo", formula:"Picasso e Braque; Les Demoiselles d'Avignon (1907), Guernica (1937)"},
        {nome:"Futurismo", formula:"manifesto di Marinetti (1909); Boccioni, Balla: dinamismo e velocità"},
        {nome:"Astrattismo", formula:"Kandinsky, Mondrian, Malevič: arte non figurativa"},
        {nome:"Dadaismo", formula:"Duchamp (ready-made, Fontana 1917): rifiuto delle convenzioni"},
        {nome:"Surrealismo", formula:"Dalí, Magritte, Max Ernst: inconscio e sogno (manifesto di Breton, 1924)"},
        {nome:"Metafisica", formula:"De Chirico: piazze vuote, atmosfere sospese"},
        {nome:"Architettura moderna", formula:"Bauhaus (Gropius, 1919), Le Corbusier, Wright (Casa sulla cascata), Gaudí (Sagrada Família)"},
        {nome:"Secondo Novecento", formula:"espressionismo astratto (Pollock), Pop art (Warhol), arte povera, land art"}
      ]}
    ],
    "Scienze umane (superiori)": [
      { argomento:"Psicologia — le principali scuole", formule:[
        {nome:"Psicoanalisi (Freud)", formula:"inconscio, Es-Io-Super-io, pulsioni, sogni, complesso di Edipo"},
        {nome:"Comportamentismo", formula:"Watson e Skinner: studio del comportamento osservabile; condizionamento classico (Pavlov) e operante (Skinner)"},
        {nome:"Psicologia della Gestalt", formula:"Wertheimer, Köhler: il tutto è più della somma delle parti; percezione come organizzazione"},
        {nome:"Psicologia cognitiva", formula:"mente come elaboratore di informazioni: memoria, attenzione, problem solving"},
        {nome:"Psicologia umanistica", formula:"Maslow (piramide dei bisogni), Rogers (terapia centrata sul cliente)"},
        {nome:"Piramide di Maslow", formula:"bisogni fisiologici → sicurezza → appartenenza → stima → autorealizzazione"}
      ]},
      { argomento:"Psicologia dello sviluppo", formule:[
        {nome:"Piaget — stadi dello sviluppo cognitivo", formula:"sensomotorio (0-2 anni), preoperatorio (2-7), operatorio concreto (7-11), operatorio formale (da 11-12)"},
        {nome:"Piaget — processi", formula:"assimilazione, accomodamento, equilibrazione"},
        {nome:"Vygotskij", formula:"zona di sviluppo prossimale: distanza tra ciò che si fa da soli e ciò che si fa con aiuto"},
        {nome:"Bowlby — attaccamento", formula:"il legame con la figura di accudimento è un bisogno primario; modelli di attaccamento (Ainsworth: sicuro, evitante, ansioso-ambivalente)"},
        {nome:"Erikson", formula:"otto stadi psicosociali lungo tutta la vita, ciascuno con una crisi (es. fiducia vs sfiducia, identità vs confusione)"},
        {nome:"Bruner", formula:"apprendimento per scoperta, scaffolding (sostegno graduale)"}
      ]},
      { argomento:"Pedagogia", formule:[
        {nome:"Rousseau — Emilio (1762)", formula:"educazione naturale, rispetto dei tempi del bambino"},
        {nome:"Pestalozzi", formula:"educazione di testa, cuore e mano; metodo intuitivo"},
        {nome:"Dewey", formula:"'imparare facendo', scuola attiva e democratica"},
        {nome:"Maria Montessori", formula:"Casa dei bambini (1907); materiale autocorrettivo; 'aiutami a fare da solo'"},
        {nome:"Don Milani", formula:"Scuola di Barbiana; Lettera a una professoressa (1967): scuola come uguaglianza reale"},
        {nome:"Gardner", formula:"teoria delle intelligenze multiple (1983)"},
        {nome:"Pedagogia speciale e inclusione", formula:"scuola inclusiva: PEI per la disabilità, PDP per DSA e BES"}
      ]},
      { argomento:"Sociologia", formule:[
        {nome:"Comte", formula:"coniò il termine 'sociologia'; legge dei tre stadi"},
        {nome:"Durkheim", formula:"i fatti sociali come cose; solidarietà meccanica e organica; anomia; Il suicidio (1897)"},
        {nome:"Weber", formula:"azione sociale; tipi ideali; L'etica protestante e lo spirito del capitalismo (1904-05)"},
        {nome:"Marx", formula:"lotta di classe, struttura economica e sovrastruttura"},
        {nome:"Goffman", formula:"interazionismo simbolico: la vita sociale come rappresentazione teatrale"},
        {nome:"Bauman", formula:"modernità liquida"},
        {nome:"Socializzazione", formula:"primaria (famiglia), secondaria (scuola, gruppo dei pari, media)"},
        {nome:"Stratificazione sociale", formula:"classi, ceto, mobilità sociale"}
      ]},
      { argomento:"Antropologia e metodologia della ricerca", formule:[
        {nome:"Malinowski", formula:"osservazione partecipante tra i Trobriandesi; funzionalismo"},
        {nome:"Boas", formula:"relativismo culturale: ogni cultura va compresa nei propri termini"},
        {nome:"Lévi-Strauss", formula:"strutturalismo antropologico; strutture della parentela"},
        {nome:"Geertz", formula:"antropologia interpretativa: la 'descrizione densa'"},
        {nome:"Ricerca quantitativa", formula:"numeri e statistica; questionari su campioni rappresentativi"},
        {nome:"Ricerca qualitativa", formula:"interviste, osservazione, storie di vita; comprensione dei significati"},
        {nome:"Campione", formula:"gruppo ristretto che rappresenta la popolazione; deve essere casuale o rappresentativo"}
      ]}
    ],
    "Diritto ed economia (superiori)": [
      { argomento:"Le basi del diritto", formule:[
        {nome:"Norma giuridica", formula:"regola generale, astratta e obbligatoria, con sanzione"},
        {nome:"Gerarchia delle fonti", formula:"Costituzione e leggi costituzionali → leggi ordinarie e atti con forza di legge (decreti-legge, decreti legislativi) → regolamenti → usi"},
        {nome:"Capacità giuridica", formula:"si acquista alla nascita"},
        {nome:"Capacità di agire", formula:"si acquista a 18 anni (maggiore età)"},
        {nome:"Persona giuridica", formula:"ente (società, associazione, fondazione) con soggettività propria"},
        {nome:"Diritto reale e di credito", formula:"diritto reale = poteri diretti su una cosa (proprietà); diritto di credito = pretesa verso una persona"},
        {nome:"Contratto (art. 1321 c.c.)", formula:"accordo di due o più parti per costituire, regolare o estinguere un rapporto patrimoniale; elementi essenziali: accordo, causa, oggetto, forma (quando richiesta)"}
      ]},
      { argomento:"Lo Stato e la Costituzione", formule:[
        {nome:"Elementi dello Stato", formula:"popolo, territorio, sovranità"},
        {nome:"Costituzione italiana", formula:"entrata in vigore il 1° gennaio 1948; 139 articoli + disposizioni transitorie; rigida"},
        {nome:"Principi fondamentali", formula:"artt. 1-12: democrazia, lavoro, uguaglianza (art. 3), autonomie, pace (art. 11)"},
        {nome:"Forma di governo", formula:"Repubblica parlamentare"},
        {nome:"Separazione dei poteri", formula:"legislativo (Parlamento), esecutivo (Governo), giudiziario (Magistratura)"},
        {nome:"Diritti di libertà", formula:"libertà personale, domicilio, corrispondenza, circolazione, riunione, associazione, religione, manifestazione del pensiero"}
      ]},
      { argomento:"Gli organi costituzionali", formule:[
        {nome:"Parlamento", formula:"bicamerale: Camera (400 deputati) e Senato (200 senatori elettivi, più i senatori a vita); funzione legislativa e di controllo"},
        {nome:"Governo", formula:"Presidente del Consiglio + ministri; ottiene la fiducia delle due Camere"},
        {nome:"Presidente della Repubblica", formula:"eletto dal Parlamento in seduta comune con 58 delegati regionali; mandato di 7 anni; età minima 50 anni; garante della Costituzione"},
        {nome:"Corte costituzionale", formula:"15 giudici (5 nominati dal Presidente, 5 dal Parlamento, 5 dalle magistrature); giudica la legittimità delle leggi"},
        {nome:"Magistratura", formula:"indipendente; autogoverno tramite il CSM; tre gradi di giudizio (primo grado, appello, Cassazione)"},
        {nome:"Referendum abrogativo", formula:"proposto da 500.000 elettori o 5 consigli regionali; valido se vota la maggioranza degli aventi diritto"}
      ]},
      { argomento:"Economia — il mercato", formule:[
        {nome:"Legge della domanda", formula:"all'aumentare del prezzo la quantità domandata diminuisce (a parità di altre condizioni)"},
        {nome:"Legge dell'offerta", formula:"all'aumentare del prezzo la quantità offerta aumenta"},
        {nome:"Prezzo di equilibrio", formula:"punto in cui domanda e offerta si incontrano"},
        {nome:"Elasticità della domanda", formula:"E = variazione % della quantità / variazione % del prezzo"},
        {nome:"Concorrenza perfetta", formula:"molti venditori e compratori, prodotto uguale, nessuno influenza il prezzo"},
        {nome:"Monopolio", formula:"un solo venditore, che fissa il prezzo"},
        {nome:"Oligopolio", formula:"pochi venditori che si influenzano a vicenda"}
      ]},
      { argomento:"Macroeconomia e Stato", formule:[
        {nome:"PIL", formula:"valore di beni e servizi finali prodotti in un paese in un anno"},
        {nome:"PIL pro capite", formula:"PIL / popolazione"},
        {nome:"Inflazione", formula:"aumento generalizzato e continuo dei prezzi → perdita di potere d'acquisto"},
        {nome:"Politica monetaria", formula:"la Banca centrale europea (BCE) controlla i tassi di interesse e la quantità di moneta nell'area euro"},
        {nome:"Imposte dirette e indirette", formula:"dirette sul reddito o patrimonio (IRPEF); indirette sui consumi (IVA)"},
        {nome:"Progressività (art. 53 Cost.)", formula:"il sistema tributario è informato a criteri di progressività: aliquota crescente con il reddito"},
        {nome:"Bilancia dei pagamenti", formula:"registra tutte le transazioni economiche con l'estero in un anno"}
      ]},
      { argomento:"Diritto del lavoro", formule:[
        {nome:"Lavoro subordinato", formula:"lavoratore alle dipendenze e sotto la direzione del datore di lavoro, retribuito"},
        {nome:"Lavoro autonomo", formula:"lavoratore che si organizza da sé (professionisti, partite IVA)"},
        {nome:"Contratto a tempo indeterminato", formula:"è la forma comune di rapporto di lavoro"},
        {nome:"Statuto dei lavoratori", formula:"legge 300 del 1970: libertà sindacale, tutela della dignità del lavoratore"},
        {nome:"Diritti del lavoratore (Cost.)", formula:"retribuzione proporzionata e sufficiente (art. 36), riposo settimanale e ferie, sciopero (art. 40), libertà sindacale (art. 39)"},
        {nome:"CCNL", formula:"contratto collettivo nazionale di lavoro, firmato da sindacati e associazioni dei datori di lavoro"}
      ]}
    ],
    "Chimica organica (superiori)": [
      { argomento:"Il carbonio e l'ibridazione", formule:[
        {nome:"Tetravalenza", formula:"il carbonio forma 4 legami"},
        {nome:"Ibridazione sp³", formula:"4 legami σ, geometria tetraedrica, angoli ≈ 109,5° (alcani)"},
        {nome:"Ibridazione sp²", formula:"3 legami σ + 1 π, geometria planare, angoli 120° (alcheni, benzene)"},
        {nome:"Ibridazione sp", formula:"2 legami σ + 2 π, geometria lineare, 180° (alchini)"},
        {nome:"Formule", formula:"molecolare (C₄H₁₀), di struttura (legami), razionale (CH₃–CH₂–CH₂–CH₃), a linee (scheletro)"}
      ]},
      { argomento:"Nomenclatura IUPAC", formule:[
        {nome:"Prefissi per il numero di C", formula:"1 met-, 2 et-, 3 prop-, 4 but-, 5 pent-, 6 ess-, 7 ept-, 8 ott-, 9 non-, 10 dec-"},
        {nome:"Suffissi", formula:"-ano (alcani), -ene (alcheni), -ino (alchini), -olo (alcoli), -ale (aldeidi), -one (chetoni), acido -oico (acidi carbossilici)"},
        {nome:"Regole", formula:"1) catena principale più lunga; 2) numerare dalla parte che dà il numero più basso al gruppo principale/doppio legame; 3) sostituenti in ordine alfabetico"},
        {nome:"Esempio", formula:"CH₃–CH(CH₃)–CH₃ = 2-metilpropano"}
      ]},
      { argomento:"Isomeria", formule:[
        {nome:"Isomeri strutturali", formula:"di catena, di posizione, di gruppo funzionale (stessa formula molecolare, diversa connessione)"},
        {nome:"Stereoisomeri geometrici", formula:"cis/trans (E/Z) intorno a un doppio legame"},
        {nome:"Stereoisomeri ottici", formula:"enantiomeri: immagini speculari non sovrapponibili, presenti in molecole con un carbonio chirale (4 sostituenti diversi)"},
        {nome:"Attività ottica", formula:"gli enantiomeri ruotano il piano della luce polarizzata in versi opposti (destrogiro/levogiro)"}
      ]},
      { argomento:"Idrocarburi e reazioni", formule:[
        {nome:"Alcani", formula:"CₙH₂ₙ₊₂ — poco reattivi: combustione e sostituzione radicalica con alogeni"},
        {nome:"Combustione", formula:"CₓHᵧ + O₂ → CO₂ + H₂O + energia"},
        {nome:"Alcheni", formula:"CₙH₂ₙ — addizione al doppio legame (idrogenazione, alogenazione, idratazione)"},
        {nome:"Regola di Markovnikov", formula:"nell'addizione HX a un alchene asimmetrico, H va sul carbonio con più idrogeni"},
        {nome:"Benzene", formula:"C₆H₆: anello aromatico; reazioni di sostituzione elettrofila (non di addizione)"},
        {nome:"Sostituzione nucleofila", formula:"SN2: un solo passaggio, inversione di configurazione; SN1: due passaggi con carbocatione"}
      ]},
      { argomento:"Gruppi funzionali e derivati", formule:[
        {nome:"Alcoli (–OH)", formula:"primari, secondari, terziari; l'ossidazione di un primario dà aldeide poi acido carbossilico; di un secondario dà chetone"},
        {nome:"Aldeidi e chetoni (>C=O)", formula:"gruppo carbonilico; aldeide: carbonile in fondo alla catena (–CHO)"},
        {nome:"Acidi carbossilici (–COOH)", formula:"acidi deboli; es. acido acetico CH₃COOH"},
        {nome:"Esteri", formula:"acido carbossilico + alcol ⇌ estere + acqua (esterificazione di Fischer)"},
        {nome:"Ammine e ammidi", formula:"ammine –NH₂ (basi deboli); ammidi –CONH₂ (legame peptidico)"},
        {nome:"Eteri", formula:"R–O–R′"}
      ]},
      { argomento:"Polimeri e biomolecole", formule:[
        {nome:"Polimeri di addizione", formula:"polietilene (PE), polipropilene (PP), PVC, polistirene"},
        {nome:"Polimeri di condensazione", formula:"nylon (poliammide), PET (poliestere)"},
        {nome:"Carboidrati", formula:"glucosio C₆H₁₂O₆ (monosaccaride); saccarosio (disaccaride); amido e cellulosa (polisaccaridi)"},
        {nome:"Lipidi", formula:"trigliceridi = glicerolo + 3 acidi grassi; fosfolipidi (membrane)"},
        {nome:"Proteine", formula:"catene di amminoacidi legati da legami peptidici; 20 amminoacidi"},
        {nome:"Acidi nucleici", formula:"DNA e RNA: nucleotidi = zucchero + gruppo fosfato + base azotata"}
      ]}
    ]
  };

  /* ---- FORMULARI: materie nuove (2/3) — scuola secondaria di primo grado ---- */
  const FORMULARI_NUOVI_2 = {
    "Musica (medie)": [
      { argomento:"Notazione e teoria", formule:[
        {nome:"Pentagramma e chiavi", formula:"5 righe e 4 spazi; chiave di violino (Sol), chiave di basso (Fa)"},
        {nome:"Le sette note", formula:"do, re, mi, fa, sol, la, si (nomi dall'Inno a san Giovanni, Guido d'Arezzo)"},
        {nome:"Alterazioni", formula:"diesis (♯) alza di un semitono; bemolle (♭) abbassa di un semitono; bequadro (♮) annulla"},
        {nome:"Tono e semitono", formula:"1 tono = 2 semitoni; tra mi-fa e si-do c'è un semitono"},
        {nome:"Scala maggiore", formula:"toni e semitoni: T T S T T T S (es. do re mi fa sol la si do)"},
        {nome:"Scala minore naturale", formula:"T S T T S T T (es. la si do re mi fa sol la)"},
        {nome:"Intervalli", formula:"seconda, terza, quarta, quinta, sesta, settima, ottava: si contano le note (compresa la prima)"}
      ]},
      { argomento:"Ritmo e tempo", formule:[
        {nome:"Figure e durate", formula:"semibreve = 4 movimenti; minima = 2; semiminima = 1; croma = ½; semicroma = ¼"},
        {nome:"Punto di valore", formula:"il punto accanto a una nota ne aumenta la durata della metà"},
        {nome:"Legatura di valore", formula:"unisce due note uguali sommandone le durate"},
        {nome:"Tempi semplici e composti", formula:"semplici: 2/4, 3/4, 4/4; composti: 6/8, 9/8, 12/8"},
        {nome:"Sincope", formula:"nota che inizia su un tempo debole e prosegue su un tempo forte"},
        {nome:"Terzina", formula:"tre note nel tempo di due"},
        {nome:"Agogica", formula:"adagio (lento), andante, moderato, allegro (veloce), presto (molto veloce)"},
        {nome:"Dinamica", formula:"pp, p, mp, mf, f, ff; crescendo, diminuendo"}
      ]},
      { argomento:"Strumenti, voci e forme", formule:[
        {nome:"Famiglie degli strumenti", formula:"archi, legni, ottoni, percussioni, tastiere; strumenti elettronici"},
        {nome:"Orchestra", formula:"sezioni: archi (violini, viole, violoncelli, contrabbassi), legni, ottoni, percussioni; guidata dal direttore"},
        {nome:"Voci", formula:"soprano, mezzosoprano, contralto, tenore, baritono, basso"},
        {nome:"Epoche", formula:"Medioevo (canto gregoriano), Rinascimento (polifonia), Barocco (Bach, Vivaldi), Classicismo (Haydn, Mozart, Beethoven), Romanticismo (Chopin, Verdi, Wagner)"},
        {nome:"Generi", formula:"sinfonia, concerto, sonata, opera lirica, oratorio, jazz, rock, pop"},
        {nome:"Forme", formula:"canone, fuga, tema con variazioni, rondò, forma sonata"}
      ]}
    ],
    "Arte e immagine (medie)": [
      { argomento:"Il linguaggio visivo", formule:[
        {nome:"Punto, linea, superficie", formula:"elementi base del linguaggio visivo"},
        {nome:"Colori primari e secondari", formula:"primari (pigmenti): giallo, rosso (magenta), blu (ciano); secondari: arancione, verde, viola"},
        {nome:"Colori complementari", formula:"opposti sul cerchio cromatico: rosso-verde, blu-arancione, giallo-viola"},
        {nome:"Colori caldi e freddi", formula:"caldi: rossi, gialli, arancio; freddi: blu, verdi, viola"},
        {nome:"Chiaroscuro", formula:"contrasto tra luce e ombra per dare volume"},
        {nome:"Composizione", formula:"equilibrio, simmetria, ritmo, contrasto, centro di interesse"}
      ]},
      { argomento:"Prospettiva e rappresentazione", formule:[
        {nome:"Prospettiva centrale", formula:"un solo punto di fuga sulla linea dell'orizzonte"},
        {nome:"Prospettiva accidentale", formula:"due punti di fuga sulla linea dell'orizzonte"},
        {nome:"Prospettiva aerea", formula:"gli oggetti lontani appaiono più sfumati e azzurrini"},
        {nome:"Piani dell'immagine", formula:"primo piano, secondo piano, sfondo"},
        {nome:"Inquadrature", formula:"campo lungo, piano americano, primo piano, dettaglio"},
        {nome:"Tecniche", formula:"matita, pastelli, tempera, acquerello, olio, collage, incisione"}
      ]},
      { argomento:"Storia dell'arte in sintesi", formule:[
        {nome:"Preistoria", formula:"pitture rupestri (Lascaux, Altamira), statuette (Veneri)"},
        {nome:"Egizi", formula:"piramidi, rappresentazione per piani e per gerarchia"},
        {nome:"Grecia", formula:"templi e statue ideali (Partenone); Fidia"},
        {nome:"Roma", formula:"arco, volta e cupola; Colosseo, Pantheon"},
        {nome:"Medioevo", formula:"arte romanica e gotica; Giotto"},
        {nome:"Rinascimento", formula:"prospettiva e studio della natura: Leonardo, Michelangelo, Raffaello"},
        {nome:"Impressionismo", formula:"Monet: luce e colore colti all'aria aperta"},
        {nome:"Novecento", formula:"Picasso e il cubismo, Kandinsky e l'astrattismo, Dalí e il surrealismo"}
      ]}
    ],
    "Tecnologia (medie)": [
      { argomento:"Materiali e proprietà", formule:[
        {nome:"Proprietà meccaniche", formula:"durezza, elasticità, plasticità, resistenza, tenacità, fragilità"},
        {nome:"Proprietà fisiche", formula:"densità, conducibilità termica ed elettrica, punto di fusione"},
        {nome:"Densità", formula:"ρ = m / V"},
        {nome:"Legno", formula:"materiale naturale rinnovabile; si lavora con sega, pialla, carta abrasiva"},
        {nome:"Metalli", formula:"ferro, acciaio (lega di ferro e carbonio), alluminio, rame, bronzo, ottone"},
        {nome:"Plastica", formula:"derivata dal petrolio; termoplastiche (si rifondono), termoindurenti; riciclo e impatto ambientale"},
        {nome:"Vetro, ceramica, carta", formula:"vetro dalla sabbia silicea; ceramica dall'argilla cotta; carta dalla cellulosa"}
      ]},
      { argomento:"Disegno tecnico", formule:[
        {nome:"Strumenti", formula:"squadre, righello, compasso, goniometro, matite di diversa durezza"},
        {nome:"Scala di rappresentazione", formula:"scala = misura sul disegno / misura reale (es. 1:100 = 1 cm rappresenta 100 cm)"},
        {nome:"Proiezioni ortogonali", formula:"rappresentano un oggetto con tre viste: frontale (prospetto), dall'alto (pianta), laterale"},
        {nome:"Assonometria", formula:"rappresenta l'oggetto in 3D: isometrica (angoli 120°), cavaliera, monometrica"},
        {nome:"Quotatura", formula:"misure indicate con linee di misura e frecce, in mm"}
      ]},
      { argomento:"Energia e ambiente", formule:[
        {nome:"Fonti non rinnovabili", formula:"carbone, petrolio, gas naturale, uranio (si esauriscono)"},
        {nome:"Fonti rinnovabili", formula:"sole, vento, acqua (idroelettrico), biomasse, geotermia"},
        {nome:"Centrale elettrica", formula:"un'energia (chimica, nucleare, cinetica, solare) viene trasformata in energia elettrica da un alternatore"},
        {nome:"Efficienza energetica", formula:"rendimento = energia utile / energia fornita"},
        {nome:"Raccolta differenziata", formula:"carta, plastica, vetro, metalli, organico, indifferenziato"},
        {nome:"Sviluppo sostenibile", formula:"soddisfare i bisogni di oggi senza compromettere quelli delle generazioni future"}
      ]},
      { argomento:"Informatica e digitale", formule:[
        {nome:"Hardware e software", formula:"hardware = parti fisiche; software = programmi"},
        {nome:"Unità di misura", formula:"1 byte = 8 bit; 1 KB ≈ 1000 byte; 1 MB ≈ 1000 KB; 1 GB ≈ 1000 MB"},
        {nome:"Algoritmo", formula:"sequenza finita di istruzioni per risolvere un problema; si rappresenta con un diagramma di flusso"},
        {nome:"Foglio di calcolo", formula:"celle (es. B3), formule che iniziano con '=' (es. =SOMMA(A1:A5))"},
        {nome:"Sicurezza in rete", formula:"password robuste, attenzione al phishing, privacy, cyberbullismo"}
      ]}
    ],
    "Educazione civica (medie)": [
      { argomento:"La Costituzione e le istituzioni", formule:[
        {nome:"Costituzione", formula:"in vigore dal 1° gennaio 1948; contiene principi, diritti e doveri"},
        {nome:"Articolo 3", formula:"uguaglianza formale e sostanziale"},
        {nome:"Articolo 11", formula:"l'Italia ripudia la guerra come strumento di offesa"},
        {nome:"Parlamento", formula:"Camera dei deputati e Senato: fanno le leggi"},
        {nome:"Governo", formula:"Presidente del Consiglio e ministri: applicano le leggi"},
        {nome:"Presidente della Repubblica", formula:"capo dello Stato, garante della Costituzione"},
        {nome:"Magistratura", formula:"applica le leggi nei processi"}
      ]},
      { argomento:"Diritti, doveri, legalità", formule:[
        {nome:"Dichiarazione universale dei diritti umani", formula:"ONU, 10 dicembre 1948"},
        {nome:"Convenzione ONU sui diritti dell'infanzia", formula:"1989: diritto alla vita, alla salute, all'istruzione, al gioco, all'ascolto"},
        {nome:"Doveri di cittadinanza", formula:"rispettare le leggi, pagare le imposte, difendere la Patria (artt. 52, 53, 54)"},
        {nome:"Mafia e legalità", formula:"Falcone e Borsellino (uccisi nel 1992); la legalità si costruisce ogni giorno"},
        {nome:"Bullismo e cyberbullismo", formula:"comportamenti ripetuti di prevaricazione, anche online; legge 71/2017"}
      ]},
      { argomento:"Ambiente, salute, cittadinanza digitale", formule:[
        {nome:"Agenda 2030", formula:"17 obiettivi di sviluppo sostenibile dell'ONU (2015)"},
        {nome:"Riscaldamento globale", formula:"aumento delle temperature dovuto ai gas serra (CO₂, metano)"},
        {nome:"Raccolta differenziata e riciclo", formula:"ridurre, riusare, riciclare"},
        {nome:"Identità digitale", formula:"tutto ciò che si pubblica online lascia tracce (impronta digitale)"},
        {nome:"Fake news", formula:"verificare la fonte, la data, e confrontare più siti"},
        {nome:"Privacy", formula:"dati personali tutelati; il GDPR è il regolamento europeo (2016/679)"}
      ]}
    ],
    "Francese (medie)": [
      { argomento:"Le basi", formule:[
        {nome:"Saluti", formula:"bonjour, bonsoir, salut, au revoir, à bientôt, merci, s'il vous plaît, de rien"},
        {nome:"Presentarsi", formula:"Je m'appelle… — J'ai … ans — J'habite à… — Je suis italien(ne)"},
        {nome:"Numeri 1-10", formula:"un, deux, trois, quatre, cinq, six, sept, huit, neuf, dix"},
        {nome:"Giorni della settimana", formula:"lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche"},
        {nome:"Colori", formula:"rouge, bleu, vert, jaune, noir, blanc, orange, rose, gris, marron"}
      ]},
      { argomento:"Articoli e nomi", formule:[
        {nome:"Articoli determinativi", formula:"le (m.), la (f.), l' (davanti a vocale), les (plurale)"},
        {nome:"Articoli indeterminativi", formula:"un (m.), une (f.), des (plurale)"},
        {nome:"Articoli partitivi", formula:"du, de la, de l', des (una quantità indefinita: je mange du pain)"},
        {nome:"Plurale", formula:"si aggiunge -s (le livre → les livres); -x per nomi in -eau, -eu"},
        {nome:"Femminile", formula:"di solito si aggiunge -e (ami → amie)"}
      ]},
      { argomento:"I verbi principali (presente)", formule:[
        {nome:"être (essere)", formula:"je suis, tu es, il/elle est, nous sommes, vous êtes, ils/elles sont"},
        {nome:"avoir (avere)", formula:"j'ai, tu as, il/elle a, nous avons, vous avez, ils/elles ont"},
        {nome:"Verbi in -er (parler)", formula:"je parle, tu parles, il parle, nous parlons, vous parlez, ils parlent"},
        {nome:"aller (andare)", formula:"je vais, tu vas, il va, nous allons, vous allez, ils vont"},
        {nome:"faire (fare)", formula:"je fais, tu fais, il fait, nous faisons, vous faites, ils font"},
        {nome:"Forma negativa", formula:"ne + verbo + pas: je ne parle pas"}
      ]},
      { argomento:"Aggettivi possessivi e interrogativi", formule:[
        {nome:"Possessivi", formula:"mon/ma/mes, ton/ta/tes, son/sa/ses, notre/nos, votre/vos, leur/leurs"},
        {nome:"Dimostrativi", formula:"ce / cet / cette / ces"},
        {nome:"Interrogativi", formula:"qui (chi), que (che cosa), où (dove), quand (quando), comment (come), pourquoi (perché), combien (quanto)"},
        {nome:"Est-ce que", formula:"Est-ce que tu parles français ? (domanda con 'est-ce que' + frase)"}
      ]}
    ],
    "Spagnolo (medie)": [
      { argomento:"Le basi", formule:[
        {nome:"Saluti", formula:"hola, buenos días, buenas tardes, buenas noches, adiós, hasta luego, gracias, por favor, de nada"},
        {nome:"Presentarsi", formula:"Me llamo… — Tengo … años — Vivo en… — Soy italiano/a"},
        {nome:"Numeri 1-10", formula:"uno, dos, tres, cuatro, cinco, seis, siete, ocho, nueve, diez"},
        {nome:"Giorni", formula:"lunes, martes, miércoles, jueves, viernes, sábado, domingo"},
        {nome:"Alfabeto e pronuncia", formula:"la h è muta; la ñ si legge 'gn'; ll si legge come 'gli'/'i'; j e g(e,i) hanno suono gutturale"}
      ]},
      { argomento:"Articoli e nomi", formule:[
        {nome:"Determinativi", formula:"el (m. sing.), la (f. sing.), los (m. pl.), las (f. pl.)"},
        {nome:"Indeterminativi", formula:"un, una, unos, unas"},
        {nome:"Plurale", formula:"-s dopo vocale (casa → casas); -es dopo consonante (ciudad → ciudades)"},
        {nome:"Accordo", formula:"nome e aggettivo concordano in genere e numero: la casa blanca, los coches rojos"}
      ]},
      { argomento:"I verbi principali (presente)", formule:[
        {nome:"ser (essere)", formula:"soy, eres, es, somos, sois, son"},
        {nome:"estar (stare)", formula:"estoy, estás, está, estamos, estáis, están"},
        {nome:"tener (avere)", formula:"tengo, tienes, tiene, tenemos, tenéis, tienen"},
        {nome:"Verbi in -ar (hablar)", formula:"hablo, hablas, habla, hablamos, habláis, hablan"},
        {nome:"Verbi in -er (comer)", formula:"como, comes, come, comemos, coméis, comen"},
        {nome:"Verbi in -ir (vivir)", formula:"vivo, vives, vive, vivimos, vivís, viven"},
        {nome:"Negazione", formula:"no + verbo: no hablo inglés"}
      ]},
      { argomento:"Possessivi, interrogativi, gustar", formule:[
        {nome:"Possessivi", formula:"mi/mis, tu/tus, su/sus, nuestro/a, vuestro/a, su/sus"},
        {nome:"Interrogativi", formula:"¿qué?, ¿quién?, ¿dónde?, ¿cuándo?, ¿cómo?, ¿por qué?, ¿cuánto?"},
        {nome:"Gustar (piacere)", formula:"me gusta (+ singolare), me gustan (+ plurale), te gusta, le gusta…"},
        {nome:"Punto interrogativo", formula:"in spagnolo si scrive anche capovolto all'inizio: ¿Cómo te llamas?"}
      ]}
    ],
    "Tedesco (medie)": [
      { argomento:"Le basi", formule:[
        {nome:"Saluti", formula:"Hallo, Guten Morgen, Guten Tag, Guten Abend, Auf Wiedersehen, Tschüss, Danke, Bitte"},
        {nome:"Presentarsi", formula:"Ich heiße… — Ich bin … Jahre alt — Ich wohne in… — Ich komme aus Italien"},
        {nome:"Numeri 1-10", formula:"eins, zwei, drei, vier, fünf, sechs, sieben, acht, neun, zehn"},
        {nome:"Giorni", formula:"Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag, Sonntag"},
        {nome:"Pronuncia", formula:"ei = 'ai'; ie = 'i' lunga; eu/äu = 'oi'; sch = 'sc'; ch dopo e/i = suono dolce; z = 'ts'; v = 'f'; w = 'v'"}
      ]},
      { argomento:"Articoli e nomi", formule:[
        {nome:"Genere", formula:"maschile (der), femminile (die), neutro (das); plurale (die)"},
        {nome:"Articoli indeterminativi", formula:"ein (m., n.), eine (f.)"},
        {nome:"Maiuscole", formula:"in tedesco tutti i nomi comuni si scrivono con la maiuscola"},
        {nome:"Nominativo e accusativo", formula:"maschile: der → den (accusativo); gli altri generi non cambiano"},
        {nome:"Plurali", formula:"-e, -er, -n, -en, -s, o cambio di vocale (Umlaut): das Buch → die Bücher"}
      ]},
      { argomento:"I verbi principali (presente)", formule:[
        {nome:"sein (essere)", formula:"ich bin, du bist, er/sie/es ist, wir sind, ihr seid, sie/Sie sind"},
        {nome:"haben (avere)", formula:"ich habe, du hast, er hat, wir haben, ihr habt, sie haben"},
        {nome:"Verbi regolari (machen)", formula:"ich mache, du machst, er macht, wir machen, ihr macht, sie machen"},
        {nome:"Posizione del verbo", formula:"nella frase affermativa il verbo è in seconda posizione: Ich lerne heute Deutsch. / Heute lerne ich Deutsch."},
        {nome:"Domanda", formula:"il verbo va al primo posto (Lernst du Deutsch?) oppure dopo la parola interrogativa (Wo wohnst du?)"},
        {nome:"Negazione", formula:"nicht (verbo/aggettivo); kein (nome): Ich habe kein Auto."}
      ]},
      { argomento:"Possessivi, interrogativi", formule:[
        {nome:"Possessivi", formula:"mein, dein, sein/ihr, unser, euer, ihr/Ihr"},
        {nome:"Interrogativi", formula:"wer (chi), was (che cosa), wo (dove), woher (da dove), wohin (verso dove), wann (quando), wie (come), warum (perché)"},
        {nome:"Forma di cortesia", formula:"Sie (maiuscolo) + verbo alla 3ª persona plurale"}
      ]}
    ]
  };

  /* ---- FORMULARI: materie nuove (3/3) — tecnici, professionali, licei ad indirizzo ---- */
  const FORMULARI_NUOVI_3 = {
    "Economia aziendale (tecnici)": [
      { argomento:"Patrimonio e reddito", formule:[
        {nome:"Equazione patrimoniale", formula:"Attività = Passività + Patrimonio netto (Capitale netto)"},
        {nome:"Reddito d'esercizio", formula:"Reddito = Ricavi − Costi (utile se positivo, perdita se negativo)"},
        {nome:"Capitale di funzionamento", formula:"Patrimonio netto + Reddito d'esercizio"},
        {nome:"Partita doppia", formula:"ogni operazione registra un importo in DARE e uno in AVERE di uguale valore: totale dare = totale avere"},
        {nome:"Conti finanziari", formula:"aumentano in dare (cassa, banca, crediti) e diminuiscono in avere"},
        {nome:"Conti economici", formula:"costi in dare; ricavi in avere"}
      ]},
      { argomento:"IVA e calcoli commerciali", formule:[
        {nome:"Aliquote IVA", formula:"ordinaria 22%; ridotte 10%, 5% e 4% (per specifici beni e servizi)"},
        {nome:"IVA da imponibile", formula:"IVA = imponibile × aliquota; prezzo lordo = imponibile × (1 + aliquota)"},
        {nome:"Scorporo dell'IVA", formula:"imponibile = prezzo lordo / (1 + aliquota) (con 22%: ÷ 1,22)"},
        {nome:"IVA a debito e a credito", formula:"IVA sulle vendite (a debito) − IVA sugli acquisti (a credito) = IVA da versare (o credito)"},
        {nome:"Ricarico percentuale", formula:"prezzo di vendita = costo × (1 + ricarico %)"},
        {nome:"TFR annuo", formula:"quota annua = retribuzione annua lorda / 13,5"}
      ]},
      { argomento:"Matematica finanziaria", formule:[
        {nome:"Interesse semplice", formula:"I = C · r · t"},
        {nome:"Montante a interesse semplice", formula:"M = C · (1 + r·t)"},
        {nome:"Montante a interesse composto", formula:"M = C · (1 + i)ⁿ"},
        {nome:"Sconto commerciale", formula:"S = V · d · t (V = valore nominale)"},
        {nome:"Valore attuale", formula:"V₀ = M / (1 + i)ⁿ"},
        {nome:"Rendita (rata costante)", formula:"valore finale di n rate R: M = R · ((1 + i)ⁿ − 1) / i"}
      ]},
      { argomento:"Ammortamento e bilancio", formule:[
        {nome:"Ammortamento a quote costanti", formula:"quota annua = (costo − valore residuo) / vita utile"},
        {nome:"Ammortamento con aliquota", formula:"quota = costo × aliquota di ammortamento"},
        {nome:"Stato patrimoniale", formula:"elenca attività (impieghi) e passività + patrimonio netto (fonti) alla data di chiusura (art. 2424 c.c.)"},
        {nome:"Conto economico", formula:"elenca ricavi e costi del periodo (art. 2425 c.c.)"},
        {nome:"Capitale sociale minimo", formula:"S.p.A. 50.000 €; S.r.l. 10.000 € (S.r.l. semplificata da 1 €)"},
        {nome:"Società di persone e di capitali", formula:"persone: S.n.c., S.a.s. (soci rispondono con il patrimonio personale); capitali: S.r.l., S.p.a., S.a.p.a. (responsabilità limitata)"}
      ]},
      { argomento:"Analisi di bilancio e gestione", formule:[
        {nome:"ROE", formula:"Reddito netto / Patrimonio netto — redditività del capitale proprio"},
        {nome:"ROI", formula:"Reddito operativo / Capitale investito — redditività della gestione caratteristica"},
        {nome:"ROS", formula:"Reddito operativo / Ricavi di vendita"},
        {nome:"Indice di disponibilità (current ratio)", formula:"Attivo corrente / Passività correnti (valore ≥ 1,5-2 è giudicato buono)"},
        {nome:"Indice di liquidità (quick ratio)", formula:"(Liquidità immediate + differite) / Passività correnti"},
        {nome:"Autonomia finanziaria", formula:"Patrimonio netto / Totale fonti"},
        {nome:"Margine di contribuzione", formula:"MdC = Ricavi − Costi variabili"},
        {nome:"Break-even point (punto di pareggio)", formula:"Q* = Costi fissi / (prezzo unitario − costo variabile unitario)"}
      ]}
    ],
    "Elettrotecnica ed elettronica (tecnici)": [
      { argomento:"Corrente continua", formule:[
        {nome:"Legge di Ohm", formula:"V = R · I"},
        {nome:"Potenza elettrica", formula:"P = V · I = R · I² = V² / R"},
        {nome:"Energia elettrica", formula:"E = P · t (in kWh se P in kW e t in ore)"},
        {nome:"Seconda legge di Ohm", formula:"R = ρ · L / S (ρ = resistività, L = lunghezza, S = sezione)"},
        {nome:"Resistenze in serie", formula:"R = R₁ + R₂ + …"},
        {nome:"Resistenze in parallelo", formula:"1/R = 1/R₁ + 1/R₂ + … (due resistenze: R = R₁R₂/(R₁ + R₂))"},
        {nome:"Primo principio di Kirchhoff", formula:"in un nodo la somma delle correnti entranti = somma delle uscenti"},
        {nome:"Secondo principio di Kirchhoff", formula:"in una maglia la somma algebrica delle tensioni è nulla"},
        {nome:"Partitore di tensione", formula:"V₂ = V · R₂ / (R₁ + R₂)"}
      ]},
      { argomento:"Condensatori e induttori", formule:[
        {nome:"Capacità", formula:"C = Q / V (farad, F)"},
        {nome:"Condensatori in parallelo", formula:"C = C₁ + C₂ + …"},
        {nome:"Condensatori in serie", formula:"1/C = 1/C₁ + 1/C₂ + …"},
        {nome:"Energia del condensatore", formula:"E = ½ · C · V²"},
        {nome:"Induttanza", formula:"tensione ai capi di un induttore: V = L · ΔI/Δt (henry, H)"},
        {nome:"Costante di tempo RC", formula:"τ = R · C"}
      ]},
      { argomento:"Corrente alternata", formule:[
        {nome:"Frequenza e periodo", formula:"f = 1 / T (rete italiana: 50 Hz, 230 V efficaci)"},
        {nome:"Valore efficace", formula:"V_eff = V_max / √2 ≈ 0,707 · V_max"},
        {nome:"Reattanza capacitiva", formula:"X_C = 1 / (2π f C)"},
        {nome:"Reattanza induttiva", formula:"X_L = 2π f L"},
        {nome:"Impedenza (RL o RC in serie)", formula:"Z = √(R² + X²)"},
        {nome:"Potenza attiva", formula:"P = V · I · cos φ"},
        {nome:"Potenza apparente e reattiva", formula:"S = V·I (VA); Q = V·I·sen φ (var); S² = P² + Q²"},
        {nome:"Trasformatore ideale", formula:"V₁/V₂ = N₁/N₂ = I₂/I₁"},
        {nome:"Sistema trifase", formula:"V_linea = √3 · V_fase; P = √3 · V_linea · I_linea · cos φ"}
      ]},
      { argomento:"Elettronica", formule:[
        {nome:"Diodo", formula:"conduce in un solo verso; soglia ≈ 0,6-0,7 V per il silicio"},
        {nome:"Transistor BJT", formula:"I_C = β · I_B (guadagno di corrente); I_E = I_B + I_C"},
        {nome:"Amplificatore operazionale invertente", formula:"guadagno G = −R₂ / R₁"},
        {nome:"Amplificatore operazionale non invertente", formula:"guadagno G = 1 + R₂ / R₁"},
        {nome:"Porte logiche", formula:"AND (1 solo se tutti gli ingressi sono 1), OR (1 se almeno uno è 1), NOT (inverte), NAND, NOR, XOR"},
        {nome:"Raddrizzatore a ponte", formula:"4 diodi trasformano la tensione alternata in pulsante unidirezionale; un condensatore la 'livella'"}
      ]}
    ],
    "Meccanica e macchine (tecnici)": [
      { argomento:"Statica e dinamica", formule:[
        {nome:"Seconda legge di Newton", formula:"F = m · a"},
        {nome:"Momento di una forza", formula:"M = F · d (d = braccio)"},
        {nome:"Condizioni di equilibrio", formula:"ΣF = 0 e ΣM = 0"},
        {nome:"Forza d'attrito", formula:"F_a = μ · N"},
        {nome:"Lavoro e potenza", formula:"L = F · s; P = L / t"},
        {nome:"Rendimento", formula:"η = P_utile / P_assorbita (sempre < 1)"},
        {nome:"Potenza di rotazione", formula:"P = M · ω = M · 2π n / 60 (n in giri/min, M in N·m, P in W)"}
      ]},
      { argomento:"Resistenza dei materiali", formule:[
        {nome:"Sforzo normale", formula:"σ = F / A"},
        {nome:"Legge di Hooke", formula:"σ = E · ε (E = modulo di Young; acciaio ≈ 210 000 MPa)"},
        {nome:"Allungamento", formula:"Δl = F · l / (E · A)"},
        {nome:"Taglio", formula:"τ = T / A"},
        {nome:"Flessione", formula:"σ = M / W (W = modulo di resistenza a flessione)"},
        {nome:"Sezione rettangolare", formula:"I = b·h³/12; W = b·h²/6"},
        {nome:"Coefficiente di sicurezza", formula:"ν = σ_limite / σ_ammissibile"},
        {nome:"Torsione", formula:"τ = M_t / W_t; per sezione circolare piena W_t = π d³ / 16"}
      ]},
      { argomento:"Trasmissione del moto", formule:[
        {nome:"Rapporto di trasmissione", formula:"i = n₁ / n₂ = d₂ / d₁ = z₂ / z₁ (ruota 1 motrice, ruota 2 condotta)"},
        {nome:"Ingranaggi", formula:"due ruote ingranano se hanno lo stesso modulo m; d = m · z"},
        {nome:"Pulegge e cinghie", formula:"la velocità periferica della cinghia è uguale su entrambe: ω₁·r₁ = ω₂·r₂"},
        {nome:"Coppia in trasmissione", formula:"a parità di potenza, se i giri diminuiscono la coppia aumenta: M₂ = M₁ · i · η"}
      ]},
      { argomento:"Termodinamica e macchine termiche", formule:[
        {nome:"Rendimento di Carnot", formula:"η = 1 − T₂/T₁ (temperature in kelvin)"},
        {nome:"Ciclo Otto (benzina)", formula:"η = 1 − 1/ρ^(γ−1) (ρ = rapporto di compressione, γ ≈ 1,4 per l'aria)"},
        {nome:"Ciclo Diesel", formula:"accensione per compressione, rapporto di compressione più alto, rendimento maggiore del ciclo Otto"},
        {nome:"Quattro tempi", formula:"aspirazione → compressione → combustione/espansione → scarico"},
        {nome:"Primo principio", formula:"ΔU = Q − L"},
        {nome:"Potenza all'albero", formula:"P = M · ω"}
      ]},
      { argomento:"Idraulica", formule:[
        {nome:"Pressione", formula:"p = F / A (pascal)"},
        {nome:"Legge di Stevino", formula:"p = p₀ + ρ · g · h"},
        {nome:"Portata", formula:"Q = A · v (m³/s)"},
        {nome:"Equazione di continuità", formula:"A₁·v₁ = A₂·v₂"},
        {nome:"Equazione di Bernoulli", formula:"p + ½ρv² + ρgh = costante"},
        {nome:"Potenza di una pompa", formula:"P = ρ · g · Q · H / η"}
      ]}
    ],
    "Costruzioni e topografia (tecnici)": [
      { argomento:"Statica delle travi", formule:[
        {nome:"Trave appoggiata con carico uniforme q", formula:"reazioni R_A = R_B = q·L/2; momento massimo (in mezzeria) M_max = q·L²/8"},
        {nome:"Trave appoggiata con carico concentrato P a metà", formula:"reazioni = P/2; M_max = P·L/4"},
        {nome:"Mensola con carico uniforme", formula:"M_max (all'incastro) = q·L²/2; taglio massimo = q·L"},
        {nome:"Tensione di flessione", formula:"σ = M / W"},
        {nome:"Pilastro: snellezza", formula:"λ = L₀ / i (i = raggio d'inerzia, L₀ = lunghezza libera di inflessione)"},
        {nome:"Unità di misura", formula:"forze in kN; carichi lineari in kN/m; momenti in kN·m"}
      ]},
      { argomento:"Materiali da costruzione", formule:[
        {nome:"Calcestruzzo", formula:"cemento + acqua + inerti; classe di resistenza C25/30 (resistenza cilindrica/cubica a compressione a 28 giorni, in MPa)"},
        {nome:"Acciaio per cemento armato", formula:"B450C: tensione di snervamento caratteristica ≥ 450 MPa"},
        {nome:"Cemento armato", formula:"il calcestruzzo resiste alla compressione, l'acciaio alla trazione"},
        {nome:"Rapporto acqua/cemento", formula:"≈ 0,45-0,60: più acqua → minore resistenza"},
        {nome:"Laterizi", formula:"mattoni e blocchi in argilla cotta, buon isolamento e durata"},
        {nome:"Legno lamellare", formula:"travi ottenute incollando lamelle di legno"}
      ]},
      { argomento:"Topografia — misure e calcoli", formule:[
        {nome:"Unità angolari", formula:"sessagesimale (360°), centesimale (400 gon = 360°; 1° = 1,111 gon)"},
        {nome:"Teorema dei seni", formula:"a/sen α = b/sen β = c/sen γ = 2R"},
        {nome:"Teorema di Carnot (coseni)", formula:"c² = a² + b² − 2ab·cos γ"},
        {nome:"Area del triangolo", formula:"A = ½ · a · b · sen γ; formula di Erone: A = √(p(p−a)(p−b)(p−c)), p = semiperimetro"},
        {nome:"Coordinate polari → cartesiane", formula:"ΔE = d · sen θ; ΔN = d · cos θ (θ = azimut misurato dal Nord in senso orario)"},
        {nome:"Distanza tra due punti", formula:"d = √(ΔE² + ΔN²)"},
        {nome:"Livellazione geometrica", formula:"dislivello = lettura indietro − lettura avanti"},
        {nome:"Pendenza", formula:"p % = (dislivello / distanza orizzontale) · 100"}
      ]},
      { argomento:"Scala, aree e volumi", formule:[
        {nome:"Scala di rappresentazione", formula:"1:n — 1 cm sul disegno = n cm in realtà"},
        {nome:"Errore di graficismo", formula:"≈ 0,2 mm sul disegno × n = errore reale"},
        {nome:"Area di un poligono con le coordinate", formula:"2A = Σ (Eᵢ·(Nᵢ₊₁ − Nᵢ₋₁)) (formula di Gauss)"},
        {nome:"Volume dello sbancamento (sezioni)", formula:"V = (A₁ + A₂)/2 · d (media delle sezioni)"},
        {nome:"Sicurezza nei cantieri", formula:"D.Lgs. 81/2008: obbligo di formazione, DPI, piani di sicurezza (PSC, POS)"}
      ]}
    ],
    "Scienze degli alimenti (professionali)": [
      { argomento:"Nutrienti e fabbisogno", formule:[
        {nome:"Valore energetico", formula:"carboidrati 4 kcal/g; proteine 4 kcal/g; lipidi 9 kcal/g; alcol 7 kcal/g"},
        {nome:"Ripartizione consigliata (LARN)", formula:"carboidrati 45-60% dell'energia, lipidi 20-35%, proteine circa 0,9 g per kg di peso (adulto)"},
        {nome:"Macronutrienti e micronutrienti", formula:"macro: carboidrati, proteine, lipidi; micro: vitamine e minerali; inoltre acqua e fibra"},
        {nome:"Vitamine", formula:"idrosolubili: C e gruppo B; liposolubili: A, D, E, K"},
        {nome:"Minerali", formula:"calcio (ossa), ferro (emoglobina), iodio (tiroide), sodio e potassio (equilibrio idrico)"},
        {nome:"BMI (indice di massa corporea)", formula:"BMI = peso (kg) / altezza² (m²): <18,5 sottopeso; 18,5-24,9 normopeso; 25-29,9 sovrappeso; ≥30 obesità"}
      ]},
      { argomento:"Gruppi alimentari e dieta", formule:[
        {nome:"Cereali e derivati", formula:"fonte di carboidrati complessi (amido), fibre se integrali"},
        {nome:"Legumi", formula:"proteine vegetali, ferro, fibre"},
        {nome:"Latte e derivati", formula:"calcio, proteine di alto valore biologico"},
        {nome:"Carne, pesce, uova", formula:"proteine nobili; il pesce fornisce omega-3"},
        {nome:"Frutta e verdura", formula:"vitamine, minerali, fibre, antiossidanti: consigliate ogni giorno"},
        {nome:"Dieta mediterranea", formula:"molti vegetali, cereali integrali, legumi, pesce, olio extravergine; poca carne rossa e dolci"}
      ]},
      { argomento:"Igiene e sicurezza alimentare (HACCP)", formule:[
        {nome:"HACCP", formula:"Hazard Analysis and Critical Control Points: sistema di controllo dei rischi nella filiera alimentare"},
        {nome:"I 7 principi", formula:"analisi dei pericoli; individuazione dei punti critici (CCP); limiti critici; monitoraggio; azioni correttive; verifica; documentazione"},
        {nome:"Catena del freddo", formula:"frigorifero 0-4 °C; congelatore −18 °C"},
        {nome:"Temperature di cottura", formula:"portare il cuore dell'alimento ad almeno 70-75 °C"},
        {nome:"Contaminazione crociata", formula:"passaggio di microrganismi tra alimenti crudi e cotti, tramite mani o utensili"},
        {nome:"Pericoli", formula:"biologici (batteri, virus, parassiti), chimici (pesticidi, detergenti), fisici (frammenti di vetro, metallo)"},
        {nome:"Allergeni (Reg. UE 1169/2011)", formula:"14 allergeni da indicare: cereali con glutine, crostacei, uova, pesce, arachidi, soia, latte, frutta a guscio, sedano, senape, sesamo, solfiti, lupini, molluschi"}
      ]},
      { argomento:"Conservazione e trasformazione", formule:[
        {nome:"Pastorizzazione", formula:"riscaldamento a temperature moderate per ridurre i microrganismi (latte: es. 72 °C per 15 s)"},
        {nome:"Sterilizzazione", formula:"temperature ≥ 120 °C: elimina quasi tutti i microrganismi"},
        {nome:"Refrigerazione e congelamento", formula:"rallentano o bloccano la crescita microbica"},
        {nome:"Essiccazione, salagione, affumicatura", formula:"sottraggono acqua disponibile ai microrganismi"},
        {nome:"Conservazione sottovuoto e in atmosfera modificata", formula:"riducono l'ossigeno disponibile"},
        {nome:"Data di scadenza e TMC", formula:"'da consumare entro' (alimenti deperibili) / 'da consumarsi preferibilmente entro' (termine minimo di conservazione)"}
      ]}
    ],
    "Igiene e cultura medico-sanitaria (professionali)": [
      { argomento:"Salute, prevenzione, epidemiologia", formule:[
        {nome:"Definizione di salute (OMS, 1948)", formula:"stato di completo benessere fisico, mentale e sociale, non semplice assenza di malattia"},
        {nome:"Prevenzione primaria", formula:"evita che la malattia insorga (vaccini, stili di vita sani)"},
        {nome:"Prevenzione secondaria", formula:"diagnosi precoce (screening)"},
        {nome:"Prevenzione terziaria", formula:"limita le conseguenze e riabilita"},
        {nome:"Incidenza", formula:"nuovi casi in un periodo / popolazione a rischio"},
        {nome:"Prevalenza", formula:"casi totali presenti in un momento / popolazione"},
        {nome:"Sistema Sanitario Nazionale", formula:"istituito dalla legge 833 del 1978; universale, finanziato dalla fiscalità generale; LEA = livelli essenziali di assistenza"}
      ]},
      { argomento:"Malattie infettive", formule:[
        {nome:"Agenti patogeni", formula:"batteri, virus, funghi, protozoi, parassiti"},
        {nome:"Catena epidemiologica", formula:"serbatoio → via di uscita → modalità di trasmissione → via di ingresso → ospite suscettibile"},
        {nome:"Modalità di trasmissione", formula:"diretta (contatto, goccioline, sessuale, materno-fetale) e indiretta (acqua, cibo, oggetti, vettori)"},
        {nome:"Periodo di incubazione", formula:"tempo tra il contagio e la comparsa dei sintomi"},
        {nome:"Antibiotici e virus", formula:"gli antibiotici agiscono sui batteri, non sui virus"},
        {nome:"Vaccini", formula:"preparati che stimolano l'immunità senza provocare la malattia; l'immunità di gregge protegge anche chi non può vaccinarsi"},
        {nome:"Disinfezione e sterilizzazione", formula:"disinfezione = riduce i microrganismi; sterilizzazione = li elimina tutti (autoclave, calore secco)"},
        {nome:"Lavaggio delle mani", formula:"con acqua e sapone per almeno 40-60 secondi, oppure gel alcolico (≥ 60%) per 20-30 secondi"}
      ]},
      { argomento:"Parametri vitali e assistenza", formule:[
        {nome:"Frequenza cardiaca (adulto a riposo)", formula:"60-100 battiti al minuto"},
        {nome:"Frequenza respiratoria (adulto)", formula:"12-20 atti al minuto"},
        {nome:"Pressione arteriosa", formula:"valori normali < 120/80 mmHg; ipertensione ≥ 140/90 mmHg"},
        {nome:"Temperatura corporea", formula:"36-37,5 °C; febbre da 37,5-38 °C in su"},
        {nome:"Saturazione di ossigeno", formula:"SpO₂ normale ≥ 95%"},
        {nome:"Diabete", formula:"glicemia a digiuno normale 70-100 mg/dL; ≥ 126 mg/dL in due misurazioni indica diabete"},
        {nome:"Mobilizzazione e prevenzione delle lesioni da pressione", formula:"cambio di posizione ogni 2 ore nei pazienti allettati"}
      ]},
      { argomento:"Età evolutiva, anziani e disabilità", formule:[
        {nome:"Età evolutiva", formula:"neonato (0-28 giorni), lattante (fino a 1 anno), prima infanzia (1-3), infanzia (3-6), età scolare (6-11), adolescenza (11-18)"},
        {nome:"Calendario vaccinale", formula:"vaccini in programma nei primi anni (esavalente, MPRV, pneumococco, meningococco, HPV in adolescenza)"},
        {nome:"Invecchiamento", formula:"riduzione graduale delle funzioni; demenza = declino cognitivo che interferisce con la vita quotidiana; Alzheimer = forma più frequente"},
        {nome:"Disabilità (OMS - ICF)", formula:"classificazione internazionale del funzionamento: considera corpo, attività e partecipazione, fattori ambientali"},
        {nome:"Assistenza centrata sulla persona", formula:"rispetto della dignità, autonomia, comunicazione chiara, consenso informato"},
        {nome:"Segreto professionale e privacy", formula:"i dati sanitari sono dati sensibili, tutelati dal GDPR"}
      ]}
    ],
    "Teoria, analisi e composizione (liceo musicale)": [
      { argomento:"Intervalli e scale", formule:[
        {nome:"Intervalli giusti", formula:"unisono (0 semitoni), quarta (5), quinta (7), ottava (12)"},
        {nome:"Seconde e terze", formula:"2ª minore = 1 semitono; 2ª maggiore = 2; 3ª minore = 3; 3ª maggiore = 4"},
        {nome:"Seste e seste", formula:"6ª minore = 8 semitoni; 6ª maggiore = 9; 7ª minore = 10; 7ª maggiore = 11"},
        {nome:"Intervalli eccedenti e diminuiti", formula:"4ª aumentata e 5ª diminuita = 6 semitoni (tritono)"},
        {nome:"Scala maggiore", formula:"T T S T T T S"},
        {nome:"Scale minori", formula:"naturale T S T T S T T; armonica (7° grado alzato); melodica (6° e 7° alzati in salita)"},
        {nome:"Gradi della scala", formula:"I tonica, II sopratonica, III modale, IV sottodominante, V dominante, VI sopradominante, VII sensibile"},
        {nome:"Circolo delle quinte", formula:"diesis: fa, do, sol, re, la, mi, si; bemolli in ordine inverso: si, mi, la, re, sol, do, fa"},
        {nome:"Tonalità relative", formula:"la relativa minore è sul VI grado della maggiore (do maggiore ↔ la minore); stesse alterazioni in chiave"}
      ]},
      { argomento:"Accordi e armonia", formule:[
        {nome:"Triade maggiore", formula:"3ª maggiore + 3ª minore (do-mi-sol)"},
        {nome:"Triade minore", formula:"3ª minore + 3ª maggiore (la-do-mi)"},
        {nome:"Triade diminuita", formula:"3ª minore + 3ª minore (si-re-fa)"},
        {nome:"Triade aumentata", formula:"3ª maggiore + 3ª maggiore (do-mi-sol♯)"},
        {nome:"Settima di dominante", formula:"triade maggiore + 7ª minore sul V grado (sol-si-re-fa in do maggiore)"},
        {nome:"Funzioni armoniche", formula:"Tonica (I), Sottodominante (IV), Dominante (V)"},
        {nome:"Cadenza perfetta", formula:"V → I (conclusiva)"},
        {nome:"Cadenza plagale", formula:"IV → I (amen)"},
        {nome:"Cadenza d'inganno", formula:"V → VI"},
        {nome:"Semicadenza", formula:"arriva sulla dominante (sospensiva)"},
        {nome:"Rivolti", formula:"stato fondamentale (basso = fondamentale), 1° rivolto (basso = terza), 2° rivolto (basso = quinta)"}
      ]},
      { argomento:"Ritmo, forma e analisi", formule:[
        {nome:"Tempi semplici e composti", formula:"semplici: suddivisione binaria (2/4, 3/4, 4/4); composti: ternaria (6/8, 9/8, 12/8)"},
        {nome:"Gruppi irregolari", formula:"terzina (3 al posto di 2), quartina (4 al posto di 3), quintina, sestina, duina"},
        {nome:"Ornamenti", formula:"appoggiatura, acciaccatura, mordente, trillo, gruppetto"},
        {nome:"Frase, semifrase, periodo", formula:"unità dell'articolazione melodica; periodo = antecedente (semicadenza) + conseguente (cadenza conclusiva)"},
        {nome:"Forme musicali", formula:"bipartita (AB), tripartita (ABA/lied), rondò (ABACA), tema con variazioni, forma sonata (esposizione-sviluppo-ripresa), fuga"},
        {nome:"Chiavi", formula:"violino (Sol 2ª riga), basso (Fa 4ª riga), contralto, tenore (Do)"},
        {nome:"Trasposizione", formula:"spostare tutte le note dello stesso intervallo; si cambia la chiave d'armatura"}
      ]}
    ],
    "Geometria descrittiva (liceo artistico)": [
      { argomento:"Proiezioni ortogonali (metodo di Monge)", formule:[
        {nome:"Piani di proiezione", formula:"piano orizzontale (PO) e piano verticale (PV), incontrano la linea di terra (LT); ribaltando PO su PV si ottiene il disegno su un solo foglio"},
        {nome:"Proiezione di un punto", formula:"due proiezioni, una su PO (pianta) e una su PV (alzato), sulla stessa perpendicolare alla LT"},
        {nome:"Retta", formula:"proiezioni di due punti; casi particolari: parallela a un piano, perpendicolare, verticale, orizzontale"},
        {nome:"Piano", formula:"rappresentato dalle tracce (intersezioni con PO e PV)"},
        {nome:"Solidi in posizione particolare", formula:"base su un piano di proiezione; asse perpendicolare a PO o PV"},
        {nome:"Sezioni di solidi", formula:"si ottengono intersecando il solido con un piano; la sezione vera si ricava con un ribaltamento"}
      ]},
      { argomento:"Assonometria", formule:[
        {nome:"Assonometria isometrica", formula:"tre assi a 120° tra loro; stessa riduzione su tutte le misure"},
        {nome:"Assonometria cavaliera", formula:"il piano frontale è in vera forma; l'asse di profondità è inclinato (30°, 45°) e le misure sono ridotte (spesso ½)"},
        {nome:"Assonometria planometrica (militare)", formula:"il piano orizzontale è in vera forma, ruotato (30°/60° o 45°); le altezze sono verticali"},
        {nome:"Assonometria ortogonale", formula:"proiezione ortogonale dell'oggetto su un piano non parallelo a nessuna sua faccia"}
      ]},
      { argomento:"Prospettiva", formule:[
        {nome:"Elementi", formula:"piano geometrale, quadro, punto di vista, linea d'orizzonte, punto principale, punti di distanza, punti di fuga"},
        {nome:"Prospettiva centrale (frontale)", formula:"un punto di fuga (il punto principale) sulla linea d'orizzonte"},
        {nome:"Prospettiva accidentale", formula:"due punti di fuga sulla linea d'orizzonte"},
        {nome:"Prospettiva aerea", formula:"gli oggetti lontani appaiono più sfumati e chiari"},
        {nome:"Teoria delle ombre", formula:"ombra propria e portata, con raggi luminosi paralleli (sole) o convergenti (luce artificiale)"}
      ]}
    ]
  };

  [FORMULARI_NUOVI_1, FORMULARI_NUOVI_2, FORMULARI_NUOVI_3].forEach(extra=>{
    Object.keys(extra).forEach(materia=>{ FORMULARI[materia] = extra[materia]; });
  });

  const FORMULARI_LIVELLI = {
    "Aritmetica (primaria)": ["Primaria"],
    "Matematica (medie)": ["Secondaria I grado"],
    "Matematica (superiori)": ["Secondaria II grado"],
    "Fisica (superiori)": ["Secondaria II grado"],
    "Chimica (superiori)": ["Secondaria II grado"],
    "Scienze naturali / Biologia (superiori)": ["Secondaria II grado"],
    "Scienze della Terra (superiori)": ["Secondaria II grado"],
    "Informatica (superiori)": ["Secondaria II grado"],
    "Geografia (medie)": ["Secondaria I grado"],
    "Scienze (medie)": ["Secondaria I grado"],
    "Storia (primaria)": ["Primaria"],
    "Storia (medie)": ["Secondaria I grado"],
    "Geografia (primaria)": ["Primaria"],
    "Grammatica italiana (primaria)": ["Primaria"],
    "Scienze (primaria)": ["Primaria"],
    "Inglese (primaria)": ["Primaria"],
    "Musica (primaria)": ["Primaria"],
    "Arte e immagine (primaria)": ["Primaria"],
    "Educazione civica (primaria)": ["Primaria"],
    "Grammatica italiana (medie e superiori)": ["Secondaria I grado","Secondaria II grado"],
    "Latino (superiori)": ["Secondaria II grado"],
    "Greco (superiori)": ["Secondaria II grado"],
    "Grammatica inglese (medie e superiori)": ["Secondaria I grado","Secondaria II grado"],
    "Tedesco (superiori)": ["Secondaria II grado"],
    "Francese (superiori)": ["Secondaria II grado"],
    "Spagnolo (superiori)": ["Secondaria II grado"],
    "Filosofia (superiori)": ["Secondaria II grado"],
    "Storia (superiori)": ["Secondaria II grado"]
  ,
    "Letteratura italiana (superiori)": ["Secondaria II grado"],
    "Storia dell'arte (superiori)": ["Secondaria II grado"],
    "Scienze umane (superiori)": ["Secondaria II grado"],
    "Diritto ed economia (superiori)": ["Secondaria II grado"],
    "Chimica organica (superiori)": ["Secondaria II grado"],
    "Musica (medie)": ["Secondaria I grado"],
    "Arte e immagine (medie)": ["Secondaria I grado"],
    "Tecnologia (medie)": ["Secondaria I grado"],
    "Educazione civica (medie)": ["Secondaria I grado"],
    "Francese (medie)": ["Secondaria I grado"],
    "Spagnolo (medie)": ["Secondaria I grado"],
    "Tedesco (medie)": ["Secondaria I grado"],
    "Economia aziendale (tecnici)": ["Secondaria II grado"],
    "Elettrotecnica ed elettronica (tecnici)": ["Secondaria II grado"],
    "Meccanica e macchine (tecnici)": ["Secondaria II grado"],
    "Costruzioni e topografia (tecnici)": ["Secondaria II grado"],
    "Scienze degli alimenti (professionali)": ["Secondaria II grado"],
    "Igiene e cultura medico-sanitaria (professionali)": ["Secondaria II grado"],
    "Teoria, analisi e composizione (liceo musicale)": ["Secondaria II grado"],
    "Geometria descrittiva (liceo artistico)": ["Secondaria II grado"]
  };

  const LIVELLI_FORMULARI = ["Primaria","Secondaria I grado","Secondaria II grado"];

  function populateFormulariLivelli(){
    const container = document.getElementById('formulari-livello-filtri');
    container.innerHTML = LIVELLI_FORMULARI.map((l,i)=>`<button class="scuola-filtro-btn formulari-livello-btn${i===0?' active':''}" data-livello="${l}">${l}</button>`).join('');
    container.querySelectorAll('.formulari-livello-btn').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        container.querySelectorAll('.formulari-livello-btn').forEach(b=>b.classList.remove('active'));
        btn.classList.add('active');
        populateFormulariMaterie();
      });
    });
  }

  function populateFormulariMaterie(){
    const container = document.getElementById('formulari-materia-filtri');
    const livelloBtn = document.querySelector('.formulari-livello-btn.active');
    const livello = livelloBtn ? livelloBtn.dataset.livello : LIVELLI_FORMULARI[0];
    const materie = Object.keys(FORMULARI).filter(m => (FORMULARI_LIVELLI[m]||[]).includes(livello));
    if(materie.length === 0){
      container.innerHTML = '';
      document.getElementById('formulari-container').innerHTML = `<p style="color:var(--ink-soft); font-size:0.9rem;">Non abbiamo ancora formulari per questo livello scolastico.</p>`;
      return;
    }
    container.innerHTML = materie.map((m,i)=>`<button class="scuola-filtro-btn formulari-materia-btn${i===0?' active':''}" data-materia="${m}">${m}</button>`).join('');
    container.querySelectorAll('.formulari-materia-btn').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        container.querySelectorAll('.formulari-materia-btn').forEach(b=>b.classList.remove('active'));
        btn.classList.add('active');
        renderFormulari();
      });
    });
    renderFormulari();
  }

  /* ---- FORMULARI: mappe mentali di riepilogo per materia (SVG generato) ---- */
  const FORMULARI_MAPPE = {
 "Aritmetica (primaria)": {
  "c": "Aritmetica",
  "r": [
   {
    "t": "Calcolo",
    "i": [
     0,
     1,
     7,
     10
    ]
   },
   {
    "t": "Geometria",
    "i": [
     2,
     3,
     4
    ]
   },
   {
    "t": "Misure",
    "i": [
     5,
     6
    ]
   },
   {
    "t": "Problemi",
    "i": [
     8,
     9
    ]
   }
  ]
 },
 "Storia (primaria)": {
  "c": "Storia",
  "r": [
   {
    "t": "Capire la storia",
    "i": [
     0,
     5,
     4
    ]
   },
   {
    "t": "Dalla preistoria alle civiltà",
    "i": [
     1,
     2
    ]
   },
   {
    "t": "Roma e la fine del mondo antico",
    "i": [
     3
    ]
   }
  ]
 },
 "Geografia (primaria)": {
  "c": "Geografia",
  "r": [
   {
    "t": "Orientarsi",
    "i": [
     0,
     1,
     6
    ]
   },
   {
    "t": "Paesaggi e lavoro",
    "i": [
     2,
     3
    ]
   },
   {
    "t": "L'Italia e il mondo",
    "i": [
     4,
     5
    ]
   }
  ]
 },
 "Grammatica italiana (primaria)": {
  "c": "Grammatica",
  "r": [
   {
    "t": "Le parole",
    "i": [
     0,
     1
    ]
   },
   {
    "t": "La frase",
    "i": [
     2
    ]
   },
   {
    "t": "I verbi",
    "i": [
     3,
     4,
     5,
     6,
     7
    ]
   }
  ]
 },
 "Scienze (primaria)": {
  "c": "Scienze",
  "r": [
   {
    "t": "Esseri viventi",
    "i": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Il nostro corpo",
    "i": [
     4
    ]
   },
   {
    "t": "Materia e ambiente",
    "i": [
     5,
     6,
     7
    ]
   },
   {
    "t": "Energia",
    "i": [
     8
    ]
   }
  ]
 },
 "Inglese (primaria)": {
  "c": "Inglese",
  "r": [
   {
    "t": "Parlare di sé",
    "i": [
     0,
     4
    ]
   },
   {
    "t": "Parole utili",
    "i": [
     1,
     2,
     3,
     13
    ]
   },
   {
    "t": "La grammatica",
    "i": [
     5,
     6,
     7,
     8,
     9,
     10,
     11,
     12
    ]
   }
  ]
 },
 "Musica (primaria)": {
  "c": "Musica",
  "r": [
   {
    "t": "Il suono",
    "i": [
     0,
     4
    ]
   },
   {
    "t": "Il ritmo",
    "i": [
     1,
     3,
     6
    ]
   },
   {
    "t": "Leggere la musica",
    "i": [
     2
    ]
   },
   {
    "t": "Fare musica insieme",
    "i": [
     5
    ]
   }
  ]
 },
 "Arte e immagine (primaria)": {
  "c": "Arte e immagine",
  "r": [
   {
    "t": "Gli elementi",
    "i": [
     0,
     1
    ]
   },
   {
    "t": "Le tecniche",
    "i": [
     2,
     4
    ]
   },
   {
    "t": "Guardare l'arte",
    "i": [
     3,
     5,
     6
    ]
   }
  ]
 },
 "Educazione civica (primaria)": {
  "c": "Educazione civica",
  "r": [
   {
    "t": "Lo Stato",
    "i": [
     0,
     5
    ]
   },
   {
    "t": "Diritti e regole",
    "i": [
     1,
     2
    ]
   },
   {
    "t": "Ambiente e strada",
    "i": [
     3,
     4
    ]
   }
  ]
 },
 "Matematica (medie)": {
  "c": "Matematica (medie)",
  "r": [
   {
    "t": "Numeri",
    "i": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Misure e geometria",
    "i": [
     4,
     5,
     8
    ]
   },
   {
    "t": "Algebra",
    "i": [
     6,
     7
    ]
   },
   {
    "t": "Dati e funzioni",
    "i": [
     9,
     10
    ]
   }
  ]
 },
 "Matematica (superiori)": {
  "c": "Matematica (superiori)",
  "r": [
   {
    "t": "Algebra",
    "i": [
     0,
     1,
     2,
     3,
     4,
     16
    ]
   },
   {
    "t": "Geometria",
    "i": [
     5,
     6,
     7
    ]
   },
   {
    "t": "Geometria analitica",
    "i": [
     8,
     9
    ]
   },
   {
    "t": "Trigonometria",
    "i": [
     10,
     11
    ]
   },
   {
    "t": "Analisi",
    "i": [
     12,
     13,
     14
    ]
   },
   {
    "t": "Dati e calcolo",
    "i": [
     15,
     17
    ]
   }
  ]
 },
 "Fisica (superiori)": {
  "c": "Fisica",
  "r": [
   {
    "t": "Meccanica",
    "i": [
     0,
     1,
     2,
     8
    ]
   },
   {
    "t": "Termodinamica, onde, ottica",
    "i": [
     3,
     4,
     5
    ]
   },
   {
    "t": "Elettromagnetismo",
    "i": [
     6,
     7
    ]
   },
   {
    "t": "Fisica moderna",
    "i": [
     9,
     10
    ]
   }
  ]
 },
 "Chimica (superiori)": {
  "c": "Chimica",
  "r": [
   {
    "t": "La materia",
    "i": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Legami e composti",
    "i": [
     5,
     6
    ]
   },
   {
    "t": "Reazioni",
    "i": [
     4,
     7,
     8,
     9
    ]
   },
   {
    "t": "Chimica organica e nucleare",
    "i": [
     10,
     11
    ]
   }
  ]
 },
 "Scienze naturali / Biologia (superiori)": {
  "c": "Biologia",
  "r": [
   {
    "t": "La cellula",
    "i": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Genetica",
    "i": [
     4,
     5,
     8
    ]
   },
   {
    "t": "Ecologia",
    "i": [
     6
    ]
   },
   {
    "t": "Il corpo umano",
    "i": [
     7
    ]
   }
  ]
 },
 "Scienze della Terra (superiori)": {
  "c": "Scienze della Terra",
  "r": [
   {
    "t": "Terra solida",
    "i": [
     0,
     1,
     2,
     6
    ]
   },
   {
    "t": "Atmosfera",
    "i": [
     5
    ]
   },
   {
    "t": "Astronomia",
    "i": [
     3,
     4
    ]
   }
  ]
 },
 "Informatica (superiori)": {
  "c": "Informatica",
  "r": [
   {
    "t": "Fondamenti",
    "i": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Reti e dati",
    "i": [
     3,
     4,
     5
    ]
   },
   {
    "t": "Programmare",
    "i": [
     6
    ]
   },
   {
    "t": "Sicurezza",
    "i": [
     7
    ]
   }
  ]
 },
 "Geografia (medie)": {
  "c": "Geografia (medie)",
  "r": [
   {
    "t": "Leggere le carte",
    "i": [
     0,
     1
    ]
   },
   {
    "t": "Ambiente",
    "i": [
     2
    ]
   },
   {
    "t": "Persone ed economia",
    "i": [
     3,
     4
    ]
   },
   {
    "t": "Europa e mondo",
    "i": [
     5,
     6
    ]
   }
  ]
 },
 "Scienze (medie)": {
  "c": "Scienze (medie)",
  "r": [
   {
    "t": "Metodo e materia",
    "i": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Moto, forze, energia",
    "i": [
     4,
     5,
     7
    ]
   },
   {
    "t": "Corpo e genetica",
    "i": [
     6,
     9
    ]
   },
   {
    "t": "Universo",
    "i": [
     8
    ]
   }
  ]
 },
 "Storia (medie)": {
  "c": "Storia (medie)",
  "r": [
   {
    "t": "Medioevo",
    "i": [
     0,
     1
    ]
   },
   {
    "t": "Età moderna",
    "i": [
     2,
     3
    ]
   },
   {
    "t": "Ottocento",
    "i": [
     4
    ]
   },
   {
    "t": "Novecento e oggi",
    "i": [
     5,
     6
    ]
   }
  ]
 },
 "Grammatica italiana (medie e superiori)": {
  "c": "Grammatica italiana",
  "r": [
   {
    "t": "Verbi",
    "i": [
     0,
     1,
     2,
     3,
     4,
     5
    ]
   },
   {
    "t": "Analisi grammaticale",
    "i": [
     6,
     7,
     8,
     9,
     10,
     11,
     12
    ]
   },
   {
    "t": "Analisi logica",
    "i": [
     13,
     14,
     15,
     16,
     17,
     18,
     19
    ]
   },
   {
    "t": "Analisi del periodo",
    "i": [
     20,
     21,
     22,
     23
    ]
   },
   {
    "t": "Retorica",
    "i": [
     24
    ]
   }
  ]
 },
 "Latino (superiori)": {
  "c": "Latino",
  "r": [
   {
    "t": "Morfologia",
    "i": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Verbi particolari",
    "i": [
     3,
     4,
     5
    ]
   },
   {
    "t": "Sintassi",
    "i": [
     11
    ]
   },
   {
    "t": "Letteratura",
    "i": [
     6,
     7,
     8,
     9,
     10
    ]
   }
  ]
 },
 "Greco (superiori)": {
  "c": "Greco",
  "r": [
   {
    "t": "Nomi",
    "i": [
     6,
     7,
     8
    ]
   },
   {
    "t": "Verbi",
    "i": [
     9,
     10,
     11,
     12,
     13
    ]
   },
   {
    "t": "Sintassi",
    "i": [
     14
    ]
   },
   {
    "t": "Letteratura",
    "i": [
     0,
     1,
     2,
     3,
     4,
     5
    ]
   }
  ]
 },
 "Grammatica inglese (medie e superiori)": {
  "c": "Grammatica inglese",
  "r": [
   {
    "t": "Verbi",
    "i": [
     0,
     1,
     6,
     7
    ]
   },
   {
    "t": "Frasi complesse",
    "i": [
     4
    ]
   },
   {
    "t": "Parole e confronti",
    "i": [
     2,
     3,
     5
    ]
   }
  ]
 },
 "Tedesco (superiori)": {
  "c": "Tedesco",
  "r": [
   {
    "t": "Nomi e articoli",
    "i": [
     0,
     4,
     6
    ]
   },
   {
    "t": "Verbi",
    "i": [
     1,
     2,
     3
    ]
   },
   {
    "t": "Frasi",
    "i": [
     5
    ]
   }
  ]
 },
 "Francese (superiori)": {
  "c": "Francese",
  "r": [
   {
    "t": "Verbi",
    "i": [
     0,
     1,
     2,
     4
    ]
   },
   {
    "t": "Pronomi e confronti",
    "i": [
     3,
     5
    ]
   }
  ]
 },
 "Spagnolo (superiori)": {
  "c": "Spagnolo",
  "r": [
   {
    "t": "Verbi",
    "i": [
     0,
     1,
     2,
     4
    ]
   },
   {
    "t": "Pronomi e confronti",
    "i": [
     3,
     5
    ]
   }
  ]
 },
 "Filosofia (superiori)": {
  "c": "Filosofia",
  "r": [
   {
    "t": "Antichità",
    "i": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Medioevo",
    "i": [
     3
    ]
   },
   {
    "t": "Età moderna",
    "i": [
     4,
     5,
     6,
     7
    ]
   },
   {
    "t": "Ottocento e Novecento",
    "i": [
     8,
     9
    ]
   }
  ]
 },
 "Storia (superiori)": {
  "c": "Storia (superiori)",
  "r": [
   {
    "t": "Antichità",
    "i": [
     0,
     1
    ]
   },
   {
    "t": "Medioevo",
    "i": [
     2,
     3
    ]
   },
   {
    "t": "Età moderna",
    "i": [
     4,
     5
    ]
   },
   {
    "t": "Ottocento e Novecento",
    "i": [
     6,
     7,
     8
    ]
   }
  ]
 },
 "Letteratura italiana (superiori)": {
  "c": "Letteratura italiana",
  "r": [
   {
    "t": "Origini e Trecento",
    "i": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Rinascimento e Barocco",
    "i": [
     3,
     4
    ]
   },
   {
    "t": "Ottocento",
    "i": [
     5,
     6
    ]
   },
   {
    "t": "Novecento",
    "i": [
     7
    ]
   }
  ]
 },
 "Storia dell'arte (superiori)": {
  "c": "Storia dell'arte",
  "r": [
   {
    "t": "Antichità e Medioevo",
    "i": [
     0,
     1
    ]
   },
   {
    "t": "Rinascimento e Barocco",
    "i": [
     2,
     3
    ]
   },
   {
    "t": "Ottocento e Novecento",
    "i": [
     4,
     5
    ]
   }
  ]
 },
 "Scienze umane (superiori)": {
  "c": "Scienze umane",
  "r": [
   {
    "t": "Psicologia",
    "i": [
     0,
     1
    ]
   },
   {
    "t": "Pedagogia",
    "i": [
     2
    ]
   },
   {
    "t": "Sociologia",
    "i": [
     3
    ]
   },
   {
    "t": "Antropologia e metodi",
    "i": [
     4
    ]
   }
  ]
 },
 "Diritto ed economia (superiori)": {
  "c": "Diritto ed economia",
  "r": [
   {
    "t": "Diritto",
    "i": [
     0,
     5
    ]
   },
   {
    "t": "Stato e Costituzione",
    "i": [
     1,
     2
    ]
   },
   {
    "t": "Economia",
    "i": [
     3,
     4
    ]
   }
  ]
 },
 "Chimica organica (superiori)": {
  "c": "Chimica organica",
  "r": [
   {
    "t": "Struttura",
    "i": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Composti e reazioni",
    "i": [
     3,
     4
    ]
   },
   {
    "t": "Molecole della vita",
    "i": [
     5
    ]
   }
  ]
 },
 "Musica (medie)": {
  "c": "Musica (medie)",
  "r": [
   {
    "t": "Teoria",
    "i": [
     0
    ]
   },
   {
    "t": "Ritmo",
    "i": [
     1
    ]
   },
   {
    "t": "Strumenti e forme",
    "i": [
     2
    ]
   }
  ]
 },
 "Arte e immagine (medie)": {
  "c": "Arte (medie)",
  "r": [
   {
    "t": "Il linguaggio visivo",
    "i": [
     0
    ]
   },
   {
    "t": "Prospettiva",
    "i": [
     1
    ]
   },
   {
    "t": "Storia dell'arte",
    "i": [
     2
    ]
   }
  ]
 },
 "Tecnologia (medie)": {
  "c": "Tecnologia",
  "r": [
   {
    "t": "Materiali",
    "i": [
     0
    ]
   },
   {
    "t": "Disegno",
    "i": [
     1
    ]
   },
   {
    "t": "Energia",
    "i": [
     2
    ]
   },
   {
    "t": "Digitale",
    "i": [
     3
    ]
   }
  ]
 },
 "Educazione civica (medie)": {
  "c": "Educazione civica (medie)",
  "r": [
   {
    "t": "Istituzioni",
    "i": [
     0
    ]
   },
   {
    "t": "Diritti e doveri",
    "i": [
     1
    ]
   },
   {
    "t": "Ambiente e digitale",
    "i": [
     2
    ]
   }
  ]
 },
 "Francese (medie)": {
  "c": "Francese (medie)",
  "r": [
   {
    "t": "Per cominciare",
    "i": [
     0,
     1
    ]
   },
   {
    "t": "Verbi",
    "i": [
     2
    ]
   },
   {
    "t": "Parole",
    "i": [
     3
    ]
   }
  ]
 },
 "Spagnolo (medie)": {
  "c": "Spagnolo (medie)",
  "r": [
   {
    "t": "Per cominciare",
    "i": [
     0,
     1
    ]
   },
   {
    "t": "Verbi",
    "i": [
     2
    ]
   },
   {
    "t": "Parole",
    "i": [
     3
    ]
   }
  ]
 },
 "Tedesco (medie)": {
  "c": "Tedesco (medie)",
  "r": [
   {
    "t": "Per cominciare",
    "i": [
     0,
     1
    ]
   },
   {
    "t": "Verbi",
    "i": [
     2
    ]
   },
   {
    "t": "Parole",
    "i": [
     3
    ]
   }
  ]
 },
 "Economia aziendale (tecnici)": {
  "c": "Economia aziendale",
  "r": [
   {
    "t": "Contabilità",
    "i": [
     0,
     3
    ]
   },
   {
    "t": "Calcoli",
    "i": [
     1,
     2
    ]
   },
   {
    "t": "Analisi",
    "i": [
     4
    ]
   }
  ]
 },
 "Elettrotecnica ed elettronica (tecnici)": {
  "c": "Elettrotecnica",
  "r": [
   {
    "t": "Corrente continua",
    "i": [
     0
    ]
   },
   {
    "t": "Componenti",
    "i": [
     1
    ]
   },
   {
    "t": "Corrente alternata",
    "i": [
     2
    ]
   },
   {
    "t": "Elettronica",
    "i": [
     3
    ]
   }
  ]
 },
 "Meccanica e macchine (tecnici)": {
  "c": "Meccanica",
  "r": [
   {
    "t": "Forze e materiali",
    "i": [
     0,
     1
    ]
   },
   {
    "t": "Moto",
    "i": [
     2
    ]
   },
   {
    "t": "Macchine e fluidi",
    "i": [
     3,
     4
    ]
   }
  ]
 },
 "Costruzioni e topografia (tecnici)": {
  "c": "Costruzioni",
  "r": [
   {
    "t": "Strutture",
    "i": [
     0,
     1
    ]
   },
   {
    "t": "Topografia",
    "i": [
     2,
     3
    ]
   }
  ]
 },
 "Scienze degli alimenti (professionali)": {
  "c": "Scienze degli alimenti",
  "r": [
   {
    "t": "Nutrienti e dieta",
    "i": [
     0,
     1
    ]
   },
   {
    "t": "Sicurezza",
    "i": [
     2
    ]
   },
   {
    "t": "Conservazione",
    "i": [
     3
    ]
   }
  ]
 },
 "Igiene e cultura medico-sanitaria (professionali)": {
  "c": "Igiene e sanità",
  "r": [
   {
    "t": "Prevenzione",
    "i": [
     0,
     1
    ]
   },
   {
    "t": "Assistenza",
    "i": [
     2,
     3
    ]
   }
  ]
 },
 "Teoria, analisi e composizione (liceo musicale)": {
  "c": "Teoria musicale",
  "r": [
   {
    "t": "Suono",
    "i": [
     0
    ]
   },
   {
    "t": "Armonia",
    "i": [
     1
    ]
   },
   {
    "t": "Ritmo e forma",
    "i": [
     2
    ]
   }
  ]
 },
 "Geometria descrittiva (liceo artistico)": {
  "c": "Geometria descrittiva",
  "r": [
   {
    "t": "Proiezioni",
    "i": [
     0
    ]
   },
   {
    "t": "Assonometria",
    "i": [
     1
    ]
   },
   {
    "t": "Prospettiva",
    "i": [
     2
    ]
   }
  ]
 }
};

  const MAPPA_COLORI = [
    {bar:'#2C6B67', soft:'#DCEAE7'}, {bar:'#8A3C42', soft:'#F0DEDD'}, {bar:'#B8842E', soft:'#EADFC4'},
    {bar:'#4A5170', soft:'#E4E6EF'}, {bar:'#5E7F3E', soft:'#E3EBD6'}, {bar:'#6B4C7A', soft:'#EADFF0'}
  ];
  function mappaEsc(t){ return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  function mappaWrap(testo, max){
    const parole = String(testo).split(/\s+/); const righe = []; let cur = '';
    parole.forEach(p=>{
      if((cur + ' ' + p).trim().length > max && cur){ righe.push(cur); cur = p; }
      else cur = (cur + ' ' + p).trim();
    });
    if(cur) righe.push(cur);
    return righe;
  }
  function mappaMentaleSvg(materia, stretta){
    const spec = FORMULARI_MAPPE[materia]; const arg = FORMULARI[materia];
    if(!spec || !arg) return '';
    const BW = stretta ? 380 : 350;            // larghezza dei blocchi
    const CH = stretta ? 54 : 13;              // caratteri per riga nelle voci
    const maxCh = stretta ? 54 : 50;
    const LH = 18, BAR = 34, GAP = 16;
    // costruisce i blocchi
    const blocchi = spec.r.map((r, bi)=>{
      const col = MAPPA_COLORI[bi % MAPPA_COLORI.length];
      const righe = [];
      const nomi = r.i.map(ix=>arg[ix].argomento);
      const pref = nomi.map(n=>n.indexOf(' — ')>0 ? n.slice(0, n.indexOf(' — ')) : null);
      const prefComune = (nomi.length>1 && pref[0] && pref.every(p=>p===pref[0])) ? pref[0] : null;
      r.i.forEach((ix,vi)=>{
        const nomeVoce = prefComune ? nomi[vi].slice(prefComune.length + 3) : nomi[vi];
        const righeVoce = mappaWrap('• ' + nomeVoce.charAt(0).toUpperCase() + nomeVoce.slice(1), maxCh);
        righeVoce.forEach((rg, k)=> righe.push(k===0 ? rg : '   ' + rg));
      });
      return {r, col, righe, h: BAR + 14 + righe.length*LH + 10};
    });
    const centroRighe = mappaWrap(spec.c, stretta ? 28 : 18);
    let W, H, out = '';
    if(stretta){
      W = 440; const topH = 30 + centroRighe.length*20 + 26;
      let y = topH + 24; const posizioni = [];
      blocchi.forEach(b=>{ posizioni.push(y); y += b.h + GAP; });
      H = y + 6;
      out += `<line x1="30" y1="${topH}" x2="30" y2="${H-20}" stroke="#B5A080" stroke-width="3" stroke-linecap="round"/>`;
      out += `<rect x="60" y="10" width="320" height="${topH-10}" rx="${(topH-10)/2}" fill="#20263B"/>`;
      centroRighe.forEach((rg,k)=>{ out += `<text x="220" y="${10 + (topH-10)/2 + (k - (centroRighe.length-1)/2)*20 + 6}" text-anchor="middle" font-size="16" font-weight="700" fill="#fff" font-family="Georgia,serif">${mappaEsc(rg)}</text>`; });
      out += `<path d="M60 ${10+(topH-10)/2} C 40 ${10+(topH-10)/2}, 30 ${topH-10}, 30 ${topH}" fill="none" stroke="#B5A080" stroke-width="3"/>`;
      blocchi.forEach((b,k)=>{
        const y0 = posizioni[k];
        out += `<path d="M30 ${y0+BAR/2} L50 ${y0+BAR/2}" stroke="${b.col.bar}" stroke-width="3" fill="none"/>`;
        out += mappaBlocco(b, 50, y0, BW, BAR, LH);
      });
    } else {
      W = 900;
      const sx = [], dx = [];
      blocchi.forEach((b,k)=> (k%2===0 ? sx : dx).push(b));
      const altezzaCol = col => col.reduce((s,b)=>s+b.h,0) + Math.max(0,col.length-1)*GAP;
      const hs = altezzaCol(sx), hd = altezzaCol(dx);
      H = Math.max(hs, hd, 120) + 40;
      const cy = H/2; const cw = 150, chh = 30 + centroRighe.length*20;
      const posiziona = (col, x, lato)=>{
        let y = (H - altezzaCol(col))/2;
        col.forEach(b=>{
          const mid = y + BAR/2;
          const x1 = lato==='s' ? 450 - cw/2 : 450 + cw/2;
          const x2 = lato==='s' ? x + BW : x;
          const cx1 = lato==='s' ? x1 - 50 : x1 + 50, cx2 = lato==='s' ? x2 + 50 : x2 - 50;
          out += `<path d="M${x1} ${cy} C ${cx1} ${cy}, ${cx2} ${mid}, ${x2} ${mid}" fill="none" stroke="${b.col.bar}" stroke-width="3" stroke-linecap="round"/>`;
          out += mappaBlocco(b, x, y, BW, BAR, LH);
          y += b.h + GAP;
        });
      };
      posiziona(sx, 12, 's'); posiziona(dx, W-12-BW, 'd');
      out += `<ellipse cx="450" cy="${cy}" rx="${cw/2}" ry="${chh/2}" fill="#20263B"/>`;
      centroRighe.forEach((rg,k)=>{ out += `<text x="450" y="${cy + (k - (centroRighe.length-1)/2)*20 + 6}" text-anchor="middle" font-size="16" font-weight="700" fill="#fff" font-family="Georgia,serif">${mappaEsc(rg)}</text>`; });
    }
    return `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Mappa mentale: ${mappaEsc(spec.c)}" style="display:block; background:#fff; border:1px solid var(--line); border-radius:10px;" xmlns="http://www.w3.org/2000/svg"><title>Mappa mentale: ${mappaEsc(spec.c)}</title>${out}</svg>`;
  }
  function mappaBlocco(b, x, y, w, BAR, LH){
    let s = `<rect x="${x}" y="${y}" width="${w}" height="${b.h}" rx="10" fill="${b.col.soft}" stroke="${b.col.bar}" stroke-width="1.5"/>`;
    s += `<path d="M${x} ${y+10} Q${x} ${y} ${x+10} ${y} L${x+w-10} ${y} Q${x+w} ${y} ${x+w} ${y+10} L${x+w} ${y+BAR} L${x} ${y+BAR} Z" fill="${b.col.bar}"/>`;
    s += `<text x="${x+14}" y="${y+22}" font-size="15" font-weight="700" fill="#fff" font-family="Georgia,serif">${mappaEsc(b.r.t)}</text>`;
    b.righe.forEach((rg,k)=>{ s += `<text x="${x+14}" y="${y+BAR+22+k*LH}" font-size="13" fill="#20263B" font-family="system-ui,Segoe UI,Arial,sans-serif" xml:space="preserve">${mappaEsc(rg.replace(/^ +/, m=>'\u00A0'.repeat(m.length)))}</text>`; });
    return s;
  }

  /* Le nuove sezioni (EXTRA_3) entrano nelle mappe come rami per classe */
  Object.keys(FORMULARI_EXTRA_3).forEach(m=>{
    if(!FORMULARI_LIVELLI[m]) FORMULARI_LIVELLI[m] = ["Secondaria II grado"];
    if(!FORMULARI_MAPPE[m] && FORMULARI[m]) FORMULARI_MAPPE[m] = { c: m.replace(/\s*\(.*\)\s*$/, ''), r: [] };
  });
  Object.keys(FORMULARI_EXTRA_3).forEach(m=>{
    const spec = FORMULARI_MAPPE[m]; const arr = FORMULARI[m];
    if(!spec || !arr) return;
    const gruppi = {}; const ordine = [];
    arr.forEach((a,ix)=>{ if(a.ramo){ if(!gruppi[a.ramo]){ gruppi[a.ramo]=[]; ordine.push(a.ramo); } gruppi[a.ramo].push(ix); } });
    ordine.forEach(r=> spec.r.push({t:r, i:gruppi[r]}));
  });

  window.FORMULARI_DATI = { FORMULARI: FORMULARI, FORMULARI_LIVELLI: FORMULARI_LIVELLI, FORMULARI_MAPPE: FORMULARI_MAPPE };

  function renderFormulari(){
    window.__FORM = FORMULARI;
    const container = document.getElementById('formulari-container');
    const activeBtn = document.querySelector('.formulari-materia-btn.active');
    if(!activeBtn){ container.innerHTML = ''; return; }
    const materia = activeBtn.dataset.materia;
    const filterText = (document.getElementById('formulari-search-input').value || '').toLowerCase().trim();
    const argomenti = FORMULARI[materia] || [];
    const filtrati = argomenti.map(a=>({
      argomento:a.argomento,
      formule: a.formule.filter(f=>
        !filterText || a.argomento.toLowerCase().includes(filterText) || f.nome.toLowerCase().includes(filterText) || f.formula.toLowerCase().includes(filterText)
      )
    })).filter(a=>a.formule.length>0);
    const stretta = window.innerWidth < 700;
    const mappaHtml = (!filterText && FORMULARI_MAPPE[materia]) ? `<div class="formulari-mappa" style="margin:4px 0 18px;"><div style="font-size:0.78rem; letter-spacing:0.08em; text-transform:uppercase; color:var(--ink-soft); margin-bottom:6px;">Mappa della materia</div>${mappaMentaleSvg(materia, stretta)}</div>` : '';
    container.innerHTML = mappaHtml + (filtrati.length ? filtrati.map(a=>`
      <div class="formulario-argomento">
        <div class="formulario-argomento-titolo">${a.argomento}</div>
        ${a.formule.map(f=>`
          <div class="formulario-riga">
            <span class="nome">${f.nome}</span>
            <span class="formula">${f.formula}</span>
          </div>`).join('')}
      </div>`).join('') : `<p style="font-size:0.9rem; color:var(--ink-soft); padding:12px 4px;">Nessuna formula trovata.</p>`);
  }
  let formulariStretta = window.innerWidth < 700;
  window.addEventListener('resize', ()=>{
    const ora = window.innerWidth < 700;
    if(ora !== formulariStretta){ formulariStretta = ora; renderFormulari(); }
  });

  populateFormulariLivelli();
  populateFormulariMaterie();
  document.getElementById('formulari-search-input').addEventListener('input', renderFormulari);
})();
});
