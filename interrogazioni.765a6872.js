chironeDati("interrogazioni",{},function(){
(function(){
  const TIPOLOGIE_DOMANDE = [
    {
      livello:"Primaria",
      materie:[
        { materia:"Matematica", schemi:[
          {schema:"Perché funziona questa regola?", desc:"Chiedi di spiegare con parole tue, magari con un disegno, perché una regola funziona — non di ripeterla a memoria.", esempio:"\"Perché quando fai 7+8 puoi anche pensarlo come 7+3+5? Prova a spiegarmelo, magari disegnando.\""},
          {schema:"Prova con numeri diversi", desc:"Fai risolvere lo stesso tipo di problema cambiando i numeri, per vedere se ha capito il procedimento o solo quell'esercizio preciso.", esempio:"\"Hai risolto 24 diviso 4. Adesso prova a fare 36 diviso 4 con lo stesso procedimento.\""},
          {schema:"Cosa cambia se...?", desc:"Cambia un dato piccolo del problema (un numero, una condizione) e chiedi cosa cambierebbe nel risultato.", esempio:"\"Se invece di 5 mele ne avessi 8, cosa cambierebbe nel problema?\""}
        ]},
        { materia:"Italiano", schemi:[
          {schema:"Inventa un esempio tuo", desc:"Chiedi di inventare una frase nuova che usi la regola o il concetto studiato, non di ripetere l'esempio del libro.", esempio:"\"Mi hai detto cos'è un aggettivo. Ora prova a inventare tu una frase con un aggettivo, diversa da quelle del libro.\""},
          {schema:"Trova un esempio in un testo", desc:"Chiedi di cercare un esempio del concetto studiato (un tempo verbale, una figura retorica) in un libro o racconto già letto.", esempio:"\"Nel libro che stai leggendo, riesci a trovare una frase con un verbo al passato?\""},
          {schema:"Racconta con parole tue", desc:"Chiedi di raccontare o riassumere qualcosa con parole proprie, senza leggere dal libro.", esempio:"\"Raccontami con parole tue cosa è successo nel capitolo che hai letto, senza guardare il libro.\""}
        ]},
        { materia:"Storia", schemi:[
          {schema:"Racconta perché, non solo cosa", desc:"Chiedi il motivo per cui è successo un evento, non solo l'elenco dei fatti in ordine.", esempio:"\"Perché secondo te gli antichi Egizi costruivano le piramidi? Non dirmi solo cosa sono, dimmi perché le facevano.\""},
          {schema:"Confronta due cose studiate", desc:"Chiedi in cosa si assomigliano e in cosa sono diverse due civiltà, personaggi o periodi già studiati.", esempio:"\"In cosa si assomigliano e in cosa sono diverse la civiltà egizia e quella greca?\""}
        ]},
        { materia:"Scienze", schemi:[
          {schema:"Cosa succederebbe se...?", desc:"Cambia una condizione di un fenomeno studiato (es. 'se non ci fosse il sole') e chiedi di immaginare le conseguenze.", esempio:"\"Cosa succederebbe se il sole smettesse di scaldare la Terra? Prova a immaginarlo.\""},
          {schema:"Spiega con un disegno", desc:"Chiedi di spiegare un processo (il ciclo dell'acqua, un apparato) disegnandolo e raccontandolo insieme.", esempio:"\"Disegna e raccontami come funziona il ciclo dell'acqua, dal sole alla pioggia.\""}
        ]},
        { materia:"Geografia", schemi:[
          {schema:"Perché pensi che sia così?", desc:"Chiedi il motivo di una caratteristica del territorio (perché lì ci sono montagne, perché quella zona è più popolata), non solo di descriverla.", esempio:"\"Perché secondo te in montagna fa più freddo che in pianura?\""}
        ]},
        { materia:"Inglese", schemi:[
          {schema:"Costruisci una frase nuova", desc:"Chiedi di costruire una frase nuova che usi la struttura o le parole studiate, senza copiarla dal libro.", esempio:"\"Hai imparato 'I like...'. Prova a costruire una frase nuova, diversa da quelle del libro, con 'I like'.\""}
        ]},
        { materia:"Educazione civica", schemi:[
          {schema:"Perché è importante questa regola?", desc:"Chiedi il motivo per cui esiste una regola o un diritto, non solo di elencarlo.", esempio:"\"Perché è importante che tutti i bambini abbiano diritto ad andare a scuola? Cosa succederebbe senza questo diritto?\""},
          {schema:"Fai un esempio pratico", desc:"Chiedi un esempio concreto, dalla vita di tutti i giorni, di una regola o di un principio studiato.", esempio:"\"Mi hai parlato delle regole della classe. Fammi un esempio di una regola e dimmi perché serve.\""}
        ]},
        { materia:"Tecnologia", schemi:[
          {schema:"Spiega a cosa serve", desc:"Chiedi la funzione pratica di uno strumento o processo studiato, non solo la sua descrizione.", esempio:"\"A cosa serve il disegno tecnico? Perché non basta descrivere a parole un oggetto?\""},
          {schema:"Cosa succederebbe se...?", desc:"Cambia una condizione e chiedi di immaginare le conseguenze pratiche.", esempio:"\"Cosa succederebbe se costruissimo qualcosa senza fare prima un disegno o un progetto?\""}
        ]},
        { materia:"Arte e immagine", schemi:[
          {schema:"Descrivi cosa vedi e perché", desc:"Chiedi di osservare un'immagine e descrivere colori, forme e la sensazione che trasmette.", esempio:"\"Guardando questo disegno, quali colori vedi? Che sensazione ti dà, calma o energia?\""},
          {schema:"Prova tu stesso una tecnica", desc:"Chiedi di applicare in pratica una tecnica studiata, non solo di descriverla.", esempio:"\"Hai imparato cos'è il chiaroscuro. Prova a disegnare qualcosa usando luce e ombra.\""}
        ]},
        { materia:"Musica", schemi:[
          {schema:"Ascolta e descrivi", desc:"Chiedi di ascoltare un brano e descrivere ritmo, velocità, sensazione trasmessa.", esempio:"\"Ascoltando questo brano, ti sembra veloce o lento? Allegro o triste? Perché?\""},
          {schema:"Prova tu stesso", desc:"Chiedi di riprodurre fisicamente un elemento musicale studiato (ritmo, battito).", esempio:"\"Prova a battere le mani seguendo un ritmo regolare, poi uno più veloce.\""}
        ]}
      ]
    },
    {
      livello:"Secondaria di primo grado",
      materie:[
        { materia:"Matematica", schemi:[
          {schema:"Perché funziona questa regola o formula?", desc:"Non far enunciare solo la regola: chiedi il ragionamento che la rende vera.", esempio:"\"Perché quando moltiplichi due potenze con la stessa base sommi gli esponenti? Spiegami il ragionamento, non solo la regola.\""},
          {schema:"Applica a un caso nuovo", desc:"Fai risolvere un esercizio con numeri diversi da quelli visti sul libro, mostrando ogni passaggio, non solo il risultato finale.", esempio:"\"Hai risolto 2x+3=11. Ora prova a risolvere 3x+5=20 con lo stesso procedimento, mostrandomi ogni passaggio.\""},
          {schema:"Cosa succederebbe se...?", desc:"Cambia un dato del problema (raddoppia un valore, cambia un segno) e chiedi cosa cambierebbe nel risultato, e perché.", esempio:"\"Nel problema che hai risolto, cosa cambierebbe se il numero al posto di 8 fosse -8?\""},
          {schema:"Verifica e argomenta", desc:"Dato un caso specifico, chiedi di verificare se rispetta una proprietà o regola, mostrando il calcolo, non solo la risposta sì/no.", esempio:"\"Il triangolo ha lati 6, 8, 10. È un triangolo rettangolo? Dimostramelo con i calcoli, non solo a occhio.\""},
          {schema:"Confronta due metodi", desc:"Chiedi se esiste un altro modo per arrivare allo stesso risultato, e in quali situazioni conviene l'uno o l'altro.", esempio:"\"C'è un altro modo per risolvere questo problema, oltre a quello che hai usato? Quale conviene di più?\""}
        ]},
        { materia:"Italiano", schemi:[
          {schema:"Costruisci un esempio originale", desc:"Non far usare un esempio già visto: fai costruire una frase, un periodo o una figura retorica nuova, che dimostri di aver capito il concetto.", esempio:"\"Mi hai spiegato cos'è una metafora. Ora inventane una tua, diversa da quelle del libro.\""},
          {schema:"Confronta due concetti simili", desc:"Prendi due nozioni che si assomigliano (due figure retoriche, due tipi di proposizione) e chiedi la differenza, con un esempio per ciascuna.", esempio:"\"Qual è la differenza tra una proposizione coordinata e una subordinata? Fammi un esempio per ciascuna.\""},
          {schema:"Analizza un testo specifico", desc:"Dai una frase o un breve testo e chiedi di individuare e classificare gli elementi richiesti (proposizioni, figure retoriche, parti del discorso).", esempio:"\"In questa frase del tuo libro, riesci a trovare e classificare tutte le proposizioni?\""},
          {schema:"Spiega l'effetto, non solo la definizione", desc:"Chiedi perché un autore potrebbe scegliere una certa forma espressiva, e quale effetto produce sul lettore rispetto a un'alternativa più semplice.", esempio:"\"Perché un autore userebbe una metafora invece di dire semplicemente le cose in modo diretto?\""}
        ]},
        { materia:"Storia", schemi:[
          {schema:"Spiega le cause profonde", desc:"Non fermarti a 'cosa successe': chiedi perché successe, quali condizioni resero possibile quell'evento.", esempio:"\"Perché scoppiò la Rivoluzione francese? Non dirmi solo cosa successe, dimmi perché successe.\""},
          {schema:"Confronta due figure o eventi", desc:"Metti a confronto due personaggi o eventi simili, chiedendo somiglianze e differenze argomentate, non solo elencate.", esempio:"\"In cosa si assomigliano e in cosa sono diversi Cavour e Garibaldi nel processo di unificazione italiana?\""},
          {schema:"Collega eventi distanti nel tempo", desc:"Chiedi come un evento precedente abbia reso possibile, o influenzato, un evento successivo, anche lontano nel tempo.", esempio:"\"In che modo la Prima guerra mondiale ha reso possibile la Seconda?\""},
          {schema:"Argomenta una posizione", desc:"Poni una domanda controfattuale ('se non fosse successo X, sarebbe comunque successo Y?') e chiedi di sostenere una tesi con fatti storici precisi.", esempio:"\"Se non ci fosse stata la crisi economica in Francia, pensi che la Rivoluzione sarebbe scoppiata comunque? Argomenta con fatti storici.\""}
        ]},
        { materia:"Scienze", schemi:[
          {schema:"Spiega il meccanismo", desc:"Non fermarti al 'cosa succede': chiedi il perché, a livello di processo, causa o funzionamento interno.", esempio:"\"Perché un metallo conduce elettricità e la plastica no? Spiegami cosa succede agli elettroni.\""},
          {schema:"Scenario ipotetico", desc:"Cambia una condizione del sistema ('cosa succederebbe se mancasse X?') e chiedi di ragionare sulle conseguenze.", esempio:"\"Cosa succederebbe se il DNA di una cellula si danneggiasse?\""},
          {schema:"Collega sistemi dipendenti", desc:"Chiedi come due processi o apparati collegati dipendano l'uno dall'altro, e cosa succederebbe se uno smettesse di funzionare.", esempio:"\"Come sono collegati l'apparato circolatorio e quello respiratorio? Cosa succederebbe se uno si fermasse?\""},
          {schema:"Fai una previsione", desc:"Dato un principio scientifico già studiato, chiedi di prevedere cosa succederebbe in un caso nuovo, e di giustificare la previsione.", esempio:"\"Se aumenti la resistenza in un circuito elettrico, cosa succede alla corrente? Perché?\""}
        ]},
        { materia:"Geografia", schemi:[
          {schema:"Spiega il perché di un fattore geografico", desc:"Non fermarti a descrivere un fenomeno ('ci sono montagne'): chiedi perché si trova lì, e con quali conseguenze pratiche.", esempio:"\"Perché in Italia ci sono sia le Alpi sia la Pianura Padana? Cosa ha determinato questa differenza?\""},
          {schema:"Confronta due regioni o paesi", desc:"Metti a confronto due territori su un aspetto specifico (clima, economia, popolazione) e chiedi di argomentare le differenze.", esempio:"\"In cosa sono diverse l'Africa e l'Asia dal punto di vista del clima?\""},
          {schema:"Collega fisico e umano", desc:"Chiedi come un elemento fisico (territorio, clima) influenzi un aspetto umano (economia, insediamenti, cultura) di quella zona.", esempio:"\"Perché il Nord Italia ha più industrie del Sud? Quali fattori geografici c'entrano?\""}
        ]},
        { materia:"Inglese", schemi:[
          {schema:"Explain the difference with an example", desc:"Chiedi la differenza tra due tempi verbali o costrutti simili, con un esempio originale per ciascuno, non copiato dal libro.", esempio:"\"What's the difference between Present Perfect and Past Simple? Give me an example for each.\""},
          {schema:"When would you use...?", desc:"Chiedi in quale situazione useresti una forma piuttosto di un'altra, con un esempio pratico che ne mostri l'uso corretto.", esempio:"\"When would you use 'since' instead of 'for'? Give me an example sentence.\""}
        ]},
        { materia:"Educazione civica", schemi:[
          {schema:"Spiega la funzione di un'istituzione", desc:"Chiedi cosa fa concretamente un'istituzione studiata, non solo il suo nome.", esempio:"\"Cosa fa il Parlamento italiano, e perché è diviso in due camere invece di una sola?\""},
          {schema:"Collega un principio a un caso concreto", desc:"Chiedi un esempio pratico di come un principio costituzionale si applica nella vita reale.", esempio:"\"La Costituzione dice che tutti i cittadini sono uguali davanti alla legge. Fammi un esempio concreto di cosa significa in pratica.\""},
          {schema:"Confronta due organizzazioni", desc:"Chiedi la differenza tra due enti o organizzazioni studiate, in termini di scopi e composizione.", esempio:"\"Qual è la differenza tra l'ONU e l'Unione Europea, come scopi e come paesi coinvolti?\""}
        ]},
        { materia:"Tecnologia", schemi:[
          {schema:"Spiega il funzionamento", desc:"Chiedi come funziona un processo o un sistema studiato, passo per passo.", esempio:"\"Come funziona un algoritmo? Fammi un esempio di sequenza di istruzioni per un compito di tutti i giorni.\""},
          {schema:"Confronta due materiali o soluzioni", desc:"Chiedi perché si sceglie un materiale o una soluzione tecnica invece di un'altra, in base alle proprietà.", esempio:"\"Perché per certe costruzioni si usa il metallo e per altre la plastica? Quali proprietà contano di più?\""},
          {schema:"Scenario ipotetico", desc:"Chiedi cosa succederebbe se mancasse un elemento chiave di un sistema tecnologico.", esempio:"\"Cosa succederebbe se un robot dovesse svolgere un compito senza istruzioni precise?\""}
        ]},
        { materia:"Arte e immagine", schemi:[
          {schema:"Confronta due stili o periodi", desc:"Chiedi la differenza tra due correnti artistiche o periodi studiati.", esempio:"\"In cosa si differenzia l'arte del Medioevo da quella del Rinascimento?\""},
          {schema:"Spiega l'effetto di una scelta tecnica", desc:"Chiedi perché un artista potrebbe fare una scelta tecnica specifica, e quale effetto produce.", esempio:"\"Perché un artista sceglierebbe colori caldi invece di colori freddi per un dipinto?\""},
          {schema:"Collega arte e contesto storico", desc:"Chiedi come un periodo storico si riflette nelle opere d'arte di quel tempo.", esempio:"\"In che modo il Rinascimento, come periodo storico, si riflette nelle opere d'arte di quel tempo?\""}
        ]},
        { materia:"Musica", schemi:[
          {schema:"Confronta due generi o epoche", desc:"Chiedi la differenza tra due generi musicali o periodi studiati.", esempio:"\"Che differenza c'è tra la musica medievale e quella rinascimentale?\""},
          {schema:"Spiega la funzione di un elemento musicale", desc:"Chiedi perché un elemento della musica (ritmo, armonia) è importante, e cosa cambierebbe senza di esso.", esempio:"\"Perché il ritmo è importante in un brano musicale? Cosa cambierebbe senza un ritmo regolare?\""}
        ]},
        { materia:"Francese", schemi:[
          {schema:"Explique la différence avec un exemple", desc:"Chiedi la differenza tra due strutture grammaticali, con un esempio per ciascuna.", esempio:"\"Quelle est la différence entre 'être' et 'avoir'? Donne-moi un exemple avec chacun.\""},
          {schema:"Construis une phrase nouvelle", desc:"Chiedi di costruire una frase nuova con la struttura studiata, senza copiarla dal libro.", esempio:"\"Tu as appris le verbe 'parler' au présent. Construis une nouvelle phrase avec 'je parle'.\""}
        ]},
        { materia:"Tedesco", schemi:[
          {schema:"Erkläre den Unterschied mit einem Beispiel", desc:"Chiedi la differenza tra due elementi grammaticali, con un esempio per ciascuno.", esempio:"\"Was ist der Unterschied zwischen 'der', 'die' und 'das'? Gib mir ein Beispiel für jedes.\""},
          {schema:"Bilde einen neuen Satz", desc:"Chiedi di costruire una frase nuova con la struttura studiata, senza copiarla dal libro.", esempio:"\"Du hast das Verb 'sein' gelernt. Bilde einen neuen Satz mit 'ich bin'.\""}
        ]},
        { materia:"Spagnolo", schemi:[
          {schema:"Construye una frase nueva", desc:"Chiedi di costruire una frase nuova con la struttura studiata, senza copiarla dal libro.", esempio:"\"Has aprendido el verbo 'ser' en presente. Construye una frase nueva con 'yo soy'.\""}
        ]}
      ]
    },
    {
      livello:"Secondaria di secondo grado",
      materie:[
        { materia:"Matematica", schemi:[
          {schema:"Dimostra, non solo calcola", desc:"Non fermarti al risultato numerico: chiedi di giustificare ogni passaggio con la regola o il teorema che lo permette.", esempio:"\"Hai risolto l'equazione. Ora spiegami perché puoi portare quel termine dall'altra parte: qual è la proprietà che lo permette?\""},
          {schema:"Cambia un dato e prevedi", desc:"Modifica un parametro del problema e chiedi di prevedere l'effetto sul risultato prima di calcolarlo, poi di verificarlo.", esempio:"\"Se il discriminante di questa equazione fosse negativo invece che positivo, cosa cambierebbe nel numero di soluzioni? Prevedilo, poi verifichiamolo insieme.\""},
          {schema:"Collega algebra e geometria", desc:"Chiedi di tradurre un risultato algebrico nel suo significato grafico, o viceversa.", esempio:"\"Questa equazione ha due soluzioni reali. Cosa significa questo per il grafico della parabola associata?\""}
        ]},
        { materia:"Italiano", schemi:[
          {schema:"Argomenta un'interpretazione con il testo", desc:"Chiedi un'interpretazione di un passo letterario, ma pretendi che sia sostenuta con citazioni precise dal testo, non solo impressioni generiche.", esempio:"\"Dici che questo personaggio è ambiguo. Quali parole esatte del testo te lo fanno pensare?\""},
          {schema:"Confronta autori o correnti", desc:"Metti a confronto due autori o movimenti letterari su un tema comune, chiedendo somiglianze e differenze argomentate.", esempio:"\"Come cambia il modo di raccontare la natura tra un poeta romantico e uno verista? Fammi un esempio per ciascuno.\""},
          {schema:"Collega opera e contesto storico", desc:"Chiedi come le idee o gli eventi dell'epoca si riflettono nell'opera studiata.", esempio:"\"In che modo il contesto storico in cui viveva l'autore si riflette in questo testo?\""}
        ]},
        { materia:"Latino", schemi:[
          {schema:"Traduci e giustifica ogni scelta", desc:"Non accettare solo la traduzione finale: chiedi perché ha tradotto un caso o un modo verbale in quel modo specifico.", esempio:"\"Hai tradotto questo ablativo come causa. Perché non poteva essere un ablativo di mezzo? Cosa te lo fa escludere?\""},
          {schema:"Riconosci la struttura prima di tradurre", desc:"Prima di far tradurre, chiedi di individuare verbo, soggetto e le proposizioni presenti nel periodo.", esempio:"\"Prima di tradurre, dimmi: qual è il verbo della principale? E quante proposizioni subordinate riconosci?\""},
          {schema:"Confronta costrutti simili", desc:"Chiedi la differenza tra due costrutti che si assomigliano (ablativo assoluto e participio congiunto, per esempio), con un esempio per ciascuno.", esempio:"\"Qual è la differenza tra un ablativo assoluto e un participio congiunto? Fammi un esempio per ciascuno.\""}
        ]},
        { materia:"Greco", schemi:[
          {schema:"Riconosci la forma prima del significato", desc:"Chiedi di analizzare morfologicamente una forma verbale o nominale prima di tradurla.", esempio:"\"Prima di tradurre questa parola, dimmi: che caso, genere e numero ha? O, se è un verbo, che tempo e modo?\""},
          {schema:"Spiega l'aspetto verbale", desc:"Chiedi perché l'autore ha scelto un tempo verbale specifico (aoristo invece di imperfetto, per esempio) e cosa cambia nel significato.", esempio:"\"Perché qui c'è l'aoristo e non l'imperfetto? Cosa cambia nel significato dell'azione?\""}
        ]},
        { materia:"Storia", schemi:[
          {schema:"Distingui cause immediate e di fondo", desc:"Chiedi di separare esplicitamente le cause scatenanti di un evento da quelle che si sono accumulate nel tempo.", esempio:"\"Tra le cause che mi hai elencato, quali sono immediate e quali sono di fondo, accumulate nel tempo?\""},
          {schema:"Valuta il peso delle cause", desc:"Chiedi quale causa, tra quelle elencate, ha avuto il ruolo più determinante, e perché.", esempio:"\"Tra le cause della crisi che hai descritto, quale pensi abbia pesato di più? Perché?\""},
          {schema:"Evita il presentismo", desc:"Chiedi di spiegare le scelte di un personaggio storico nel suo contesto, senza giudicarle con i valori di oggi.", esempio:"\"Prova a spiegarmi questa decisione politica pensando a cosa sapevano e cosa temevano le persone dell'epoca, non a come la giudicheremmo oggi.\""}
        ]},
        { materia:"Filosofia", schemi:[
          {schema:"Ricostruisci l'argomento passo per passo", desc:"Chiedi di scomporre il ragionamento di un filosofo in premesse e conclusione, non solo di riassumerne la tesi.", esempio:"\"Qual è la premessa da cui parte questo argomento, e come arriva alla conclusione? Scomponimelo passo per passo.\""},
          {schema:"Trova un contro-esempio", desc:"Chiedi di immaginare un caso che metterebbe in difficoltà la tesi di un filosofo.", esempio:"\"Riesci a pensare a un caso che renderebbe difficile sostenere questa tesi?\""},
          {schema:"Confronta due posizioni filosofiche", desc:"Metti a confronto due filosofi su uno stesso problema, chiedendo di individuare il punto preciso di disaccordo.", esempio:"\"Su questo problema, dove esattamente non sono d'accordo questi due filosofi? Qual è il punto preciso della divergenza?\""}
        ]},
        { materia:"Scienze umane", schemi:[
          {schema:"Distingui correlazione e causa", desc:"Chiedi se un dato che collega due fenomeni dimostra davvero che uno causa l'altro, o se potrebbero esserci altre spiegazioni.", esempio:"\"Questo studio mostra che i due fenomeni sono collegati. Dimostra anche che uno causa l'altro? Che altre spiegazioni potrebbero esserci?\""},
          {schema:"Verifica il campione dello studio", desc:"Chiedi su che tipo di persone è stato condotto uno studio citato, per capire se il risultato si può generalizzare.", esempio:"\"Su chi è stato condotto questo studio? Il risultato si applica a tutti, o solo a quel tipo di persone?\""}
        ]},
        { materia:"Inglese", schemi:[
          {schema:"Justify your interpretation with the text", desc:"Chiedi un'interpretazione di un testo letterario in inglese, sostenuta con citazioni precise, non impressioni generiche.", esempio:"\"Why do you think the narrator is unreliable? Which exact words in the text make you think that?\""},
          {schema:"Compare register and formality", desc:"Chiedi di riconoscere il registro linguistico di un testo e di riscriverlo in un registro diverso.", esempio:"\"Is this phrasal verb formal or informal? How would you say the same thing in a more formal way?\""}
        ]},
        { materia:"Fisica", schemi:[
          {schema:"Distingui il principio dal calcolo", desc:"Prima di far calcolare, chiedi quale principio fisico si applica al problema e perché.", esempio:"\"Prima di calcolare, dimmi: quale principio fisico regola questa situazione? Perché si applica proprio quello?\""},
          {schema:"Prevedi prima di calcolare", desc:"Chiedi una previsione qualitativa del risultato prima del calcolo numerico, per verificare la comprensione concettuale.", esempio:"\"Prima di fare i calcoli, secondo te la velocità finale sarà maggiore o minore di quella iniziale? Perché te lo aspetti?\""}
        ]}
      ]
    }
  ];

  function renderTipologie(){
    const container = document.getElementById('interro-tipologie-container');
    container.innerHTML = TIPOLOGIE_DOMANDE.map(liv=>`
      <div class="tipologia-livello">
        <h4 style="font-size:0.95rem; margin:18px 0 10px; color:var(--gold);">${liv.livello}</h4>
        ${liv.materie.map(m=>`
          <div class="tipologia-materia">
            <h5>${m.materia}</h5>
            ${m.schemi.map(s=>`
              <div class="tipologia-item">
                <div class="schema">${s.schema}</div>
                <div class="desc">${s.desc}</div>
                ${s.esempio ? `<div class="desc" style="margin-top:6px; font-style:italic; color:var(--gold);">Domanda pronta da dire: ${s.esempio}</div>` : ''}
              </div>`).join('')}
          </div>`).join('')}
      </div>`).join('');
  }
  renderTipologie();

  const PRESET_INTERROGAZIONI = [
    {
      id:"interro-equazioni-secondo-grado-superiori",
      nome:"Equazioni di secondo grado",
      livello:"Secondaria II grado",
      materia:"Matematica",
      domande:[
        {domanda:"Cos'è il discriminante di un'equazione di secondo grado, e cosa ti dice sul numero di soluzioni?",
         risposta:"Il discriminante è Δ = b²−4ac. Se Δ>0, l'equazione ha due soluzioni reali distinte; se Δ=0, ha una soluzione reale doppia; se Δ<0, non ha soluzioni reali. Una buona risposta spiega anche perché: il discriminante è la parte sotto radice nella formula risolutiva, e una radice quadrata di un numero negativo non esiste nei numeri reali."},
        {domanda:"Risolvi x²−5x+6=0 e spiega ogni passaggio che fai.",
         risposta:"a=1, b=−5, c=6. Δ = 25−24 = 1. x = (5±1)/2, quindi x=3 o x=2. Una buona risposta mostra il calcolo del discriminante separatamente, poi l'applicazione della formula risolutiva con entrambi i segni, non solo il risultato finale."},
        {domanda:"Un'equazione di secondo grado ha Δ negativo. Cosa significa questo per il grafico della parabola associata?",
         risposta:"Se Δ<0, la parabola non interseca mai l'asse x — resta interamente sopra o interamente sotto, a seconda del segno del coefficiente a. Una risposta completa collega l'algebra (nessuna soluzione reale) alla geometria (nessuna intersezione con l'asse x), mostrando di capire il legame tra equazione e grafico, non solo la regola a memoria."},
        {domanda:"Perché nella formula risolutiva compare un ± davanti alla radice del discriminante?",
         risposta:"Perché una radice quadrata reale positiva ha sempre due valori che, elevati al quadrato, la producono (uno positivo e uno negativo) — entrambi vanno considerati come soluzioni possibili dell'equazione originale, da cui derivano le due soluzioni x₁ e x₂."}
      ]
    },
    {
      id:"interro-ablativo-assoluto-superiori",
      nome:"L'ablativo assoluto",
      livello:"Secondaria II grado",
      materia:"Latino",
      domande:[
        {domanda:"Cos'è un ablativo assoluto e da quali elementi è composto?",
         risposta:"È un costrutto latino formato da un nome (o pronome) e un participio, entrambi in caso ablativo, che insieme formano una mini-frase autonoma rispetto alla principale — 'assoluto' significa proprio 'sciolto', staccato dal resto della frase. Una buona risposta specifica che nome e participio devono concordare in genere, numero e caso."},
        {domanda:"Come distingui un vero ablativo assoluto da un semplice ablativo di mezzo o modo?",
         risposta:"Nell'ablativo assoluto ci sono sempre due elementi che concordano tra loro, un nome/pronome e un participio, che formano un'azione con un proprio soggetto implicito. Un ablativo di mezzo o modo è invece un singolo elemento (es. 'gladio', con la spada) senza participio associato. Una risposta completa fa un esempio di entrambi per mostrare la differenza."},
        {domanda:"Traduci 'urbe capta, milites discesserunt' e spiega come hai riconosciuto l'ablativo assoluto.",
         risposta:"'Presa la città, i soldati se ne andarono' (letteralmente: 'essendo la città stata presa'). Si riconosce l'ablativo assoluto perché 'urbe' (nome, ablativo) e 'capta' (participio perfetto passivo, ablativo) concordano in genere femminile, numero singolare, caso ablativo, e formano insieme un'azione separata dalla principale."},
        {domanda:"L'ablativo assoluto con participio perfetto esprime un'azione contemporanea o anteriore rispetto alla principale? Perché?",
         risposta:"Anteriore, perché il participio perfetto indica un'azione già compiuta rispetto al momento della principale — per questo si traduce spesso con un gerundio composto ('avendo fatto') o con una subordinata temporale al passato ('dopo che...'), non con un'azione simultanea."}
      ]
    },
    {
      id:"interro-cause-storiche-superiori",
      nome:"Analizzare le cause di un evento storico",
      livello:"Secondaria II grado",
      materia:"Storia",
      domande:[
        {domanda:"Perché è sbagliato spiegare un evento storico importante con una sola causa?",
         risposta:"Perché la maggior parte degli eventi storici significativi nasce dall'intreccio di più fattori che agiscono insieme — politici, economici, sociali — non da un singolo fattore isolato. Una buona risposta fa un esempio concreto (es. le cause della Prima guerra mondiale) elencando almeno tre tipi di cause diverse."},
        {domanda:"Qual è la differenza tra una causa immediata e una causa di fondo? Fai un esempio.",
         risposta:"La causa immediata è il fatto scatenante, vicino nel tempo all'evento (es. l'attentato di Sarajevo); la causa di fondo è una condizione che si è accumulata nel tempo, spesso per decenni (es. le tensioni tra le potenze europee prima del 1914). Una risposta completa distingue chiaramente le due categorie con esempi specifici, non generici."},
        {domanda:"Come si stabilisce quale causa, tra diverse possibili, ha 'pesato di più' in un evento storico?",
         risposta:"Un metodo utile è chiedersi: se questa causa non ci fosse stata, l'evento sarebbe comunque successo, o sarebbe cambiato in modo sostanziale? Le cause la cui assenza avrebbe cambiato di più l'esito sono generalmente considerate le più determinanti. Una buona risposta riconosce che si tratta di un giudizio storiografico argomentato, non di un fatto oggettivo indiscutibile."},
        {domanda:"Cos'è il presentismo in storia, e perché è un errore da evitare quando si analizzano le cause di un evento?",
         risposta:"Il presentismo è giudicare le scelte e i comportamenti del passato con i valori morali di oggi, invece di collocarli nel loro contesto storico. È un errore perché porta a fraintendere le vere motivazioni di chi ha vissuto quegli eventi, sostituendo la comprensione storica con un giudizio morale anacronistico."}
      ]
    },
    {
      id:"interro-primo-principio-dinamica-superiori",
      nome:"Il primo principio della dinamica",
      livello:"Secondaria II grado",
      materia:"Fisica",
      domande:[
        {domanda:"Enuncia il primo principio della dinamica e spiega cosa significa davvero, con parole tue.",
         risposta:"Un corpo mantiene il proprio stato di quiete o di moto rettilineo uniforme finché una forza esterna non lo modifica. In parole semplici: un oggetto in movimento non ha bisogno di una forza continua per continuare a muoversi — serve una forza solo per CAMBIARE il suo stato di moto, non per mantenerlo."},
        {domanda:"Una palla che rotola su un pavimento rallenta fino a fermarsi. Questo contraddice il primo principio della dinamica? Spiega perché sì o perché no.",
         risposta:"No, non lo contraddice: la palla rallenta perché una forza esterna reale (l'attrito con il pavimento) agisce su di essa, non perché 'esaurisce' una forza interna. Se non ci fosse attrito, la palla continuerebbe a muoversi a velocità costante per sempre. Una buona risposta identifica esplicitamente l'attrito come la forza esterna responsabile del rallentamento."},
        {domanda:"Perché il primo principio della dinamica si chiama anche 'principio di inerzia'?",
         risposta:"Perché descrive la tendenza naturale (l'inerzia) di un corpo a resistere ai cambiamenti del proprio stato di moto — un corpo fermo tende a restare fermo, un corpo in movimento tende a continuare a muoversi alla stessa velocità, a meno che una forza esterna non intervenga."},
        {domanda:"In un sistema di riferimento inerziale, cosa puoi dire della somma delle forze che agiscono su un corpo fermo?",
         risposta:"La somma vettoriale di tutte le forze applicate deve essere nulla (risultante zero) — è proprio questa condizione di equilibrio delle forze che permette al corpo di restare fermo, in accordo con il primo principio della dinamica."}
      ]
    },
    {
      id:"interro-present-perfect-3media",
      nome:"Present Perfect vs Past Simple",
      livello:"Secondaria I grado",
      materia:"Inglese",
      domande:[
        {domanda:"Explain, in your own words, when you should use Present Perfect instead of Past Simple. Give an example that shows the difference clearly.",
         risposta:"Il Present Perfect si usa quando un'azione passata non ha un momento preciso, o ha ancora rilevanza nel presente — es. 'I have visited Paris' (non importa quando, conta che è successo). Il Past Simple si usa quando c'è un momento preciso — es. 'I visited Paris in 2019'. Una buona risposta include un esempio che mostra chiaramente la differenza di significato, non solo la regola grammaticale astratta."},
        {domanda:"Look at these two sentences: 'I have lived in Rome for five years' and 'I lived in Rome for five years'. Explain the difference in meaning, and say what each sentence tells us about whether the person still lives in Rome.",
         risposta:"'I have lived in Rome for five years' (Present Perfect) implica che la persona vive ancora a Roma: l'azione è iniziata nel passato ma continua nel presente. 'I lived in Rome for five years' (Past Simple) implica invece che la persona non vive più a Roma: l'azione è conclusa in un periodo di tempo ormai chiuso. Una buona risposta collega esplicitamente la scelta del tempo verbale alla situazione attuale della persona, non si limita a tradurre le due frasi."},
        {domanda:"Explain the difference between using 'for' and 'since' with the Present Perfect, and write one example sentence for each.",
         risposta:"'For' si usa per indicare una durata di tempo, cioè quanto è durata un'azione: 'I have lived here for five years' (per cinque anni, un periodo di durata). 'Since' si usa per indicare il punto di partenza nel tempo, cioè da quando è iniziata l'azione: 'I have lived here since 2019' (dal 2019, un momento preciso di inizio). Una risposta completa fornisce esempi corretti per entrambi e spiega la differenza concettuale tra 'durata' e 'punto di partenza', non si limita a dire che sono 'entrambi usati con il Present Perfect'."},
        {domanda:"When would you use 'ever' and 'never' with the Present Perfect? Write an example question using 'ever' and an example answer using 'never'.",
         risposta:"'Ever' si usa nelle domande per chiedere se un'azione è mai successa nella vita di qualcuno, senza specificare quando: 'Have you ever been to Japan?'. 'Never' si usa nelle risposte negative per dire che qualcosa non è mai successo: 'No, I have never been to Japan'. Entrambi si usano tipicamente col Present Perfect proprio perché l'attenzione è sull'esperienza complessiva della vita della persona, non su un momento preciso nel tempo. Una risposta completa fornisce sia la domanda sia la risposta corrette, spiegando il collegamento tra questi avverbi e l'assenza di un momento temporale specifico."}
      ]
    },
{
      id:"interro-territorio-italiano-primaria",
      nome:"Il territorio italiano",
      livello:"Primaria",
      materia:"Geografia",
      domande:[
        {domanda:"Perché in Italia troviamo sia montagne altissime come le Alpi sia grandi pianure come la Pianura Padana? Cosa determina questa varietà di paesaggi?",
         risposta:"L'Italia ha una varietà di paesaggi perché il territorio si è formato in modi diversi in punti diversi: le Alpi e gli Appennini sono catene montuose nate dallo scontro tra placche continentali nel corso di milioni di anni, mentre la Pianura Padana si è formata per il deposito di sedimenti portati dai fiumi nel tempo. Una buona risposta collega la varietà del paesaggio a processi geologici diversi, non si limita a elencare 'ci sono montagne e ci sono pianure'."},
        {domanda:"Se dovessi spiegare perché il Nord Italia ha più industrie del Sud, quali fattori geografici (non solo storici) citeresti? Pensa alla forma del territorio, ai fiumi, alla vicinanza con altri paesi.",
         risposta:"Il Nord Italia ha grandi pianure, come la Pianura Padana, adatte a costruire fabbriche e infrastrutture, grandi fiumi come il Po utili per il trasporto di merci e come fonte di acqua per l'industria, ed è geograficamente più vicino ad altri paesi europei industrializzati, facilitando gli scambi commerciali. Il Sud, con un territorio più montuoso e collinare in molte zone, ha storicamente avuto meno spazio pianeggiante per grandi insediamenti industriali. Una buona risposta cita più di un fattore geografico concreto, non si limita a un generico 'il Nord è più sviluppato'."},
        {domanda:"Qual è la differenza principale tra le Alpi e gli Appennini, in termini di posizione e origine geologica? Perché non sono la stessa cosa anche se entrambe sono catene montuose italiane?",
         risposta:"Le Alpi si trovano lungo il confine settentrionale dell'Italia, formando un arco che separa il paese dal resto dell'Europa continentale, e sono nate dallo scontro tra la placca africana e quella europea. Gli Appennini attraversano invece l'Italia per tutta la sua lunghezza, come una sorta di spina dorsale del paese, e si sono formati con un processo geologico correlato ma distinto, legato ai movimenti della crosta terrestre nel Mediterraneo. Una risposta completa distingue le due catene per posizione geografica e per origine geologica, non le tratta come intercambiabili solo perché entrambe sono 'montagne italiane'."},
        {domanda:"L'Italia ha molti laghi, ma quelli più grandi (Garda, Maggiore, Como) si trovano tutti nella stessa area geografica, ai piedi delle Alpi. Perché pensi che proprio quella zona ospiti i laghi maggiori del paese?",
         risposta:"I grandi laghi prealpini si formarono principalmente grazie all'azione degli antichi ghiacciai, che durante le glaciazioni scavarono profonde vallate nella roccia ai piedi delle Alpi; quando i ghiacciai si ritirarono, l'acqua di fusione riempì quelle vallate scavate, creando i bacini lacustri. La vicinanza alle Alpi non è casuale: è proprio l'attività glaciale legata alla presenza delle montagne ad aver reso possibile la formazione di questi grandi laghi. Una risposta completa collega la posizione dei laghi all'azione geologica dei ghiacciai alpini, non si limita a osservare la loro posizione geografica senza spiegarne l'origine."}
      ]
    },
{
      id:"interro-elettricita-3media",
      nome:"Elettricità: conduttori e isolanti",
      livello:"Secondaria I grado",
      materia:"Scienze",
      domande:[
        {domanda:"Spiega perché un materiale isolante, come la plastica, non conduce elettricità, mentre un metallo sì. Cosa succede a livello degli elettroni?",
         risposta:"Nei metalli, alcuni elettroni sono debolmente legati agli atomi e possono muoversi liberamente nel materiale, permettendo il flusso di corrente. Nei materiali isolanti come la plastica, gli elettroni sono fortemente legati agli atomi e non possono spostarsi liberamente, quindi la corrente non riesce a fluire. Una buona risposta spiega la differenza a livello di comportamento degli elettroni, non si limita a dire 'i metalli conducono e la plastica no'."},
        {domanda:"In un circuito elettrico, se aumenti la resistenza mantenendo la stessa tensione, cosa succede alla corrente? Usa la legge di Ohm per giustificare la risposta con il ragionamento matematico, non solo a parole.",
         risposta:"Secondo la legge di Ohm, V=R×I, quindi I=V/R. Se la tensione V resta costante e la resistenza R aumenta, la corrente I deve diminuire, perché si divide lo stesso numero per un numero più grande. Per esempio, se V=12 Volt e R passa da 4 a 6 Ohm, la corrente passa da 3 a 2 Ampere. Una buona risposta non si limita a dire 'la corrente diminuisce', ma mostra il ragionamento matematico attraverso la formula riarrangiata, idealmente con un esempio numerico."},
        {domanda:"Qual è la differenza fondamentale tra tensione e corrente? Prova a usare un'analogia (per esempio con l'acqua che scorre in un tubo) per spiegarla in modo intuitivo.",
         risposta:"La tensione è la 'forza' che spinge gli elettroni a muoversi, simile alla pressione dell'acqua in un tubo: più alta è la pressione, più forte è la spinta. La corrente è invece il flusso effettivo di elettroni che si muove, simile alla quantità d'acqua che scorre effettivamente nel tubo in un certo tempo. Una tensione alta può produrre una corrente diversa a seconda della resistenza del circuito, proprio come una pressione alta in un tubo stretto produce meno flusso d'acqua di quanto farebbe in un tubo largo. Una risposta completa usa l'analogia in modo coerente per entrambe le grandezze, distinguendo chiaramente 'la spinta' dal 'flusso effettivo'."},
        {domanda:"In un circuito con due lampadine collegate in serie, se una lampadina si brucia, l'altra si spegne anche lei. In un circuito in parallelo, invece, se una lampadina si brucia l'altra continua a funzionare. Spiega perché, pensando al percorso della corrente in entrambi i casi.",
         risposta:"In un circuito in serie, la corrente ha un unico percorso che attraversa entrambe le lampadine una dopo l'altra: se una si brucia, il percorso si interrompe completamente, e la corrente non può più raggiungere nessuna delle due lampadine. In un circuito in parallelo, invece, ogni lampadina ha un proprio percorso separato collegato alla stessa fonte: se una lampadina si brucia, il suo percorso si interrompe, ma l'altro percorso resta intatto e la corrente continua a fluire verso l'altra lampadina. Una risposta completa spiega la differenza tra un unico percorso condiviso (serie) e percorsi multipli indipendenti (parallelo), non si limita a descrivere cosa succede senza spiegarne la ragione strutturale."}
      ]
    },
{
      id:"interro-pitagora-2media",
      nome:"Il teorema di Pitagora",
      livello:"Secondaria I grado",
      materia:"Matematica",
      domande:[
        {domanda:"Spiega, con parole tue, cosa afferma il teorema di Pitagora e perché si applica solo ai triangoli rettangoli.",
         risposta:"Il teorema dice che, in un triangolo rettangolo, il quadrato costruito sull'ipotenusa ha un'area uguale alla somma delle aree dei quadrati costruiti sui due cateti. Si applica solo ai triangoli rettangoli perché questa relazione dipende proprio dalla presenza dell'angolo di 90 gradi: in un triangolo qualsiasi, senza angolo retto, la relazione tra i quadrati dei lati non è più vera. Una buona risposta specifica il ruolo dell'angolo retto, non si limita a citare la formula."},
        {domanda:"Come useresti il teorema di Pitagora per calcolare la diagonale di un rettangolo, conoscendo base e altezza?",
         risposta:"La diagonale, insieme a un lato e all'altro, forma un triangolo rettangolo dove la diagonale è l'ipotenusa. Si applica quindi: diagonale = √(base² + altezza²). Una buona risposta riconosce che il rettangolo va 'scomposto' mentalmente in un triangolo rettangolo, non applica la formula meccanicamente senza spiegare perché funziona in questo contesto."},
        {domanda:"Un triangolo ha lati 5, 12, 13. Verifica se è rettangolo e individua l'ipotenusa. Poi rispondi: se raddoppiassi tutti e tre i lati, il triangolo risultante sarebbe ancora rettangolo? Spiega perché, senza limitarti a rifare il calcolo da zero.",
         risposta:"Per verificare, controlliamo se il quadrato del lato più lungo è uguale alla somma dei quadrati degli altri due: 13²=169, e 5²+12²=25+144=169. Sono uguali, quindi è rettangolo, con 13 come ipotenusa. Raddoppiando i lati (10, 24, 26), il triangolo resta rettangolo: 26²=676, e 10²+24²=676 — l'uguaglianza si mantiene perché moltiplicare ogni lato per uno stesso fattore k moltiplica ogni quadrato per k², preservando proporzionalmente la relazione originale. Una risposta completa non si limita a ricalcolare il secondo caso da zero, ma riconosce e argomenta questa proprietà di scala."},
        {domanda:"Un'antenna alta 8 metri è fissata al suolo con un cavo che arriva a un punto a 6 metri dalla base dell'antenna. Quanto è lungo il cavo? Mostra il collegamento tra questo problema pratico e il teorema di Pitagora.",
         risposta:"L'antenna, il terreno e il cavo formano un triangolo rettangolo: l'antenna è un cateto (8 m), la distanza sul terreno è l'altro cateto (6 m), e il cavo è l'ipotenusa. Applicando il teorema: cavo=√(8²+6²)=√(64+36)=√100=10 metri. Una risposta completa riconosce che una situazione pratica come questa nasconde un triangolo rettangolo, traduce i dati del problema (altezza, distanza) nei termini del teorema (cateti, ipotenusa), e non si limita ad applicare una formula senza spiegare come il problema reale si trasforma in un problema geometrico."},
        {domanda:"Esistono infinite terne pitagoriche oltre alla più nota (3, 4, 5). Prova a verificare se (6, 8, 10) è una terna pitagorica, e spiega che relazione ha con (3, 4, 5).",
         risposta:"Verificando: 10²=100, e 6²+8²=36+64=100. Sono uguali, quindi (6, 8, 10) è effettivamente una terna pitagorica. Si nota che 6, 8, 10 sono semplicemente il doppio di 3, 4, 5 — questo conferma la proprietà di scala già vista: moltiplicando ogni numero di una terna pitagorica per uno stesso fattore, si ottiene un'altra terna pitagorica valida. Una risposta completa non si limita a verificare numericamente, ma riconosce e spiega il collegamento con la terna di partenza, mostrando di aver capito il principio generale, non solo il caso singolo."}
      ]
    },
{
      id:"interro-analisi-periodo-3media",
      nome:"Analisi del periodo",
      livello:"Secondaria I grado",
      materia:"Italiano",
      domande:[
        {domanda:"Qual è la differenza fondamentale tra una proposizione coordinata e una subordinata? Perché questa distinzione è importante per capire la struttura di una frase complessa?",
         risposta:"Una coordinata ha la stessa importanza grammaticale della proposizione a cui è collegata: entrambe potrebbero, in teoria, stare da sole. Una subordinata dipende da un'altra proposizione per avere senso compiuto: non può stare da sola. La distinzione è importante perché rivela la gerarchia logica del pensiero espresso — capire quali idee sono principali e quali di supporto aiuta a comprendere davvero cosa l'autore vuole comunicare, non solo a etichettare correttamente le parti della frase."},
        {domanda:"Nella frase 'Sebbene fosse stanco, continuò a lavorare perché doveva finire il progetto', individua e classifica tutte le proposizioni, spiegando il ruolo di ciascuna.",
         risposta:"'Continuò a lavorare' è la principale. 'Sebbene fosse stanco' è una subordinata concessiva, che esprime un contrasto rispetto all'azione principale. 'Perché doveva finire il progetto' è una subordinata causale, che spiega il motivo dell'azione principale. Una buona risposta non si limita a nominare i tipi, ma spiega la funzione logica di ciascuna proposizione rispetto al senso generale della frase."},
        {domanda:"Costruisci tu stesso un periodo di almeno tre proposizioni che contenga una principale, una subordinata condizionale e una subordinata relativa. Poi spiega perché ciascuna subordinata non potrebbe funzionare come frase indipendente.",
         risposta:"Esempio: 'Se avessi più tempo, leggerei il libro che mi hai consigliato'. 'Leggerei il libro' è la principale. 'Se avessi più tempo' è una subordinata condizionale: da sola ('Se avessi più tempo') non ha senso compiuto, resta in sospeso, perché esprime una condizione che richiede una conseguenza esplicitata altrove. 'Che mi hai consigliato' è una subordinata relativa: da sola non ha senso perché il pronome 'che' non ha un riferimento autonomo, dipende dal nome 'libro' nella principale. Una risposta completa costruisce un periodo grammaticalmente corretto e argomenta, per ciascuna subordinata, perché manca di autonomia sintattica, non si limita a etichettarle."}
      ]
    },
{
      id:"interro-rivoluzione-francese-3media",
      nome:"Illuminismo e Rivoluzione francese",
      livello:"Secondaria I grado",
      materia:"Storia",
      domande:[
        {domanda:"Perché l'Illuminismo è considerato una delle cause profonde della Rivoluzione francese, e non solo un movimento culturale separato dagli eventi politici?",
         risposta:"L'Illuminismo diffuse idee come la ragione, l'uguaglianza tra le persone e la critica al potere assoluto, che minarono la legittimità dell'Ancien Régime prima ancora della rivoluzione. Pensatori come Montesquieu, Voltaire e Rousseau fornirono gli strumenti concettuali (separazione dei poteri, contratto sociale, sovranità popolare) che i rivoluzionari usarono per giustificare il rovesciamento della monarchia. Una buona risposta collega le idee specifiche di questi pensatori alle scelte politiche della rivoluzione, non si limita a dire genericamente che 'l'Illuminismo influenzò la rivoluzione'."},
        {domanda:"Descrivi, in ordine, le principali fasi della Rivoluzione francese, spiegando come si passa dall'una all'altra.",
         risposta:"Si parte dalla monarchia costituzionale (1791), in cui il re resta ma sottoposto a una costituzione; questa fase entra in crisi quando il re tenta di fuggire e viene sospettato di tradimento, portando alla Repubblica (1792). Segue il Terrore (1793-94), guidato da Robespierre, con violenza politica ed esecuzioni di massa; la reazione a questo eccesso porta al Direttorio (1795-99), governo più moderato ma instabile, che apre la strada a Napoleone. Una buona risposta spiega la logica di transizione da una fase all'altra, non solo le elenca."},
        {domanda:"In che modo Napoleone rappresenta sia una continuazione sia un tradimento degli ideali rivoluzionari? Argomenta entrambi i lati.",
         risposta:"Napoleone diffuse alcuni princìpi rivoluzionari in Europa (il Codice civile con l'uguaglianza di fronte alla legge, l'abolizione dei privilegi feudali nei territori conquistati), continuando in parte l'eredità della rivoluzione. Allo stesso tempo si autoproclamò imperatore nel 1804, restaurando una forma di potere personale assoluto simile a quella monarchica rovesciata — un tradimento del principio di sovranità popolare. Una buona risposta riconosce la tensione reale tra i due aspetti, senza scegliere una sola posizione."},
        {domanda:"Se la Francia non avesse attraversato una crisi economica così grave (debito pubblico, cattivi raccolti, aumento del prezzo del pane), pensi che le sole idee illuministe sarebbero bastate a scatenare una rivoluzione? Argomenta la tua posizione con esempi storici concreti, non solo con un'opinione.",
         risposta:"Le idee illuministe circolavano da decenni prima del 1789 senza da sole scatenare una rivoluzione: fornivano il quadro concettuale (critica dell'assolutismo, sovranità popolare) ma difficilmente avrebbero portato a una mobilitazione di massa senza le condizioni materiali di crisi che colpivano soprattutto il terzo stato, affamato e tassato ingiustamente. Fu la combinazione tra idee circolanti e crisi economica acuta a creare le condizioni concrete per la rivolta. Una risposta valida può argomentare anche in senso opposto, ma deve sostenere la propria tesi con fatti storici precisi (date, eventi, dati economici), non con un'opinione generica: qui conta il ragionamento causale, non quale posizione si sceglie."}
      ]
    },
    /* ---- Interrogazioni di prova aggiuntive ---- */
    {
      id:"interro-guerre-puniche",
      nome:"Le guerre puniche",
      livello:"Secondaria II grado",
      materia:"Storia",
      domande:[
        {domanda:"Perché Roma e Cartagine entrarono in conflitto?",
         risposta:"Entrambe volevano il controllo del Mediterraneo occidentale. La prima guerra (264-241 a.C.) nasce per la Sicilia e termina con la vittoria romana; Roma ottiene la Sicilia. Una buona risposta distingue la causa (rivalità commerciale e territoriale) dall'innesco (Messina)."},
        {domanda:"Chi era Annibale e che cosa fece nella seconda guerra punica?",
         risposta:"Generale cartaginese che dalla Spagna attraversò le Alpi con l'esercito e gli elefanti e vinse i Romani a Canne (216 a.C.). Roma resistette, portò la guerra in Africa e Scipione sconfisse Annibale a Zama (202 a.C.)."},
        {domanda:"Come finì la terza guerra punica?",
         risposta:"Con la distruzione di Cartagine nel 146 a.C.: la città fu rasa al suolo e il suo territorio divenne provincia romana d'Africa. Roma restava la potenza egemone del Mediterraneo."}
      ]
    },
    {
      id:"interro-caduta-repubblica-romana",
      nome:"La crisi della Repubblica romana",
      livello:"Secondaria II grado",
      materia:"Storia",
      domande:[
        {domanda:"Perché la Repubblica romana entrò in crisi?",
         risposta:"Le conquiste portarono ricchezza e schiavi, impoverirono i piccoli contadini, accrebbero il potere dei generali e provocarono tensioni sociali. Le istituzioni pensate per una città non reggevano un impero."},
        {domanda:"Che cosa tentarono di fare i Gracchi?",
         risposta:"Tiberio e Gaio Gracco proposero una riforma agraria per redistribuire terre pubbliche ai cittadini poveri. Furono entrambi uccisi: il conflitto politico diventava violento."},
        {domanda:"Che cosa cambia con Cesare e con Augusto?",
         risposta:"Cesare prende il potere dopo la guerra civile e viene ucciso nel 44 a.C. Dopo altre guerre civili Ottaviano, detto Augusto dal 27 a.C., costruisce il principato: la forma repubblicana resta ma il potere è concentrato in lui."}
      ]
    },
    {
      id:"interro-feudalesimo",
      nome:"Il feudalesimo e la società medievale",
      livello:"Secondaria II grado",
      materia:"Storia",
      domande:[
        {domanda:"Che cos'è un rapporto feudale?",
         risposta:"Un patto in cui il vassallo giura fedeltà al signore e ottiene in cambio un feudo; ne derivano obblighi reciproci. Una buona risposta cita anche l'investitura."},
        {domanda:"Perché si sviluppò il feudalesimo?",
         risposta:"Dopo la crisi dell'Impero carolingio il potere centrale era debole e c'erano invasioni: la protezione e la terra venivano garantite da legami personali."},
        {domanda:"Chi erano i tre ordini della società medievale?",
         risposta:"Chi prega (clero), chi combatte (nobiltà) e chi lavora (contadini). Una risposta migliore osserva che il modello è una semplificazione e che con le città nasce il ceto dei mercanti e artigiani."}
      ]
    },
    {
      id:"interro-riforma-protestante",
      nome:"La Riforma protestante",
      livello:"Secondaria II grado",
      materia:"Storia",
      domande:[
        {domanda:"Perché Lutero protestò nel 1517?",
         risposta:"Contro la vendita delle indulgenze e, più in profondità, contro l'idea che la salvezza si ottenesse con le opere: per Lutero conta la fede (sola fide) e la Scrittura (sola scriptura)."},
        {domanda:"Come si diffuse la Riforma?",
         risposta:"Grazie alla stampa, che fece circolare i testi in lingua volgare, e al sostegno di molti principi tedeschi. In Svizzera la guidarono Zwingli e poi Calvino."},
        {domanda:"Come rispose la Chiesa cattolica?",
         risposta:"Con il Concilio di Trento (1545-63), con riforme interne e con strumenti di controllo come l'Inquisizione e l'Indice dei libri proibiti. Si parla di Controriforma o riforma cattolica."}
      ]
    },
    {
      id:"interro-rivoluzione-industriale",
      nome:"La rivoluzione industriale",
      livello:"Secondaria II grado",
      materia:"Storia",
      domande:[
        {domanda:"Che cosa cambia con la rivoluzione industriale?",
         risposta:"Dalla produzione agricola e artigianale si passa a quella di fabbrica con macchine e nuove fonti di energia. Cambiano anche la società (operai, borghesia industriale) e le città."},
        {domanda:"Perché iniziò in Inghilterra?",
         risposta:"Per la presenza di carbone e ferro, capitali, mercati coloniali, un'agricoltura che liberava manodopera e un contesto politico favorevole agli affari."},
        {domanda:"Quali problemi sociali produsse?",
         risposta:"Lavoro in fabbrica faticoso e pericoloso, lavoro minorile, città sovraffollate e insalubri. Da qui nascono sindacati e movimenti socialisti."}
      ]
    },
    {
      id:"interro-fascismo",
      nome:"L'ascesa del fascismo in Italia",
      livello:"Secondaria II grado",
      materia:"Storia",
      domande:[
        {domanda:"Perché il fascismo si affermò dopo la Prima guerra mondiale?",
         risposta:"Crisi economica, tensioni sociali e paura del bolscevismo, il mito della «vittoria mutilata» e la debolezza dei governi liberali. Una buona risposta distingue cause profonde e fatti immediati."},
        {domanda:"Come Mussolini arrivò al potere?",
         risposta:"Con la marcia su Roma (28 ottobre 1922) il re Vittorio Emanuele III gli affidò l'incarico di governo, senza ricorrere allo stato d'assedio."},
        {domanda:"Come si trasformò il governo in dittatura?",
         risposta:"Con le leggi fascistissime (1925-26): fine dei partiti, censura, tribunale speciale, controllo dello Stato. Fu decisivo il delitto Matteotti (1924)."}
      ]
    },
    {
      id:"interro-resistenza-liberazione",
      nome:"La Resistenza e la Liberazione",
      livello:"Secondaria II grado",
      materia:"Storia",
      domande:[
        {domanda:"Che cosa fu l'8 settembre 1943?",
         risposta:"L'annuncio dell'armistizio con gli Alleati. L'esercito italiano fu lasciato senza ordini, i tedeschi occuparono il centro-nord e il re lasciò Roma."},
        {domanda:"Chi erano i partigiani?",
         risposta:"Uomini e donne di diverse tendenze politiche (comunisti, azionisti, cattolici, monarchici, militari) uniti nel CLN contro nazisti e fascisti della Repubblica sociale."},
        {domanda:"Che cosa celebra il 25 aprile?",
         risposta:"La Liberazione dal nazifascismo del 1945, quando il CLNAI proclamò l'insurrezione generale e le città del Nord furono liberate."}
      ]
    },
    {
      id:"interro-socrate-platone",
      nome:"Socrate e Platone",
      livello:"Secondaria II grado",
      materia:"Filosofia",
      domande:[
        {domanda:"Che cos'è il metodo socratico?",
         risposta:"Un dialogo fatto di domande per far emergere le contraddizioni dell'interlocutore (ironia) e guidarlo a scoprire la verità da solo (maieutica). Socrate non scrive nulla."},
        {domanda:"Che cos'è l'idea in Platone?",
         risposta:"Una realtà eterna e immutabile, modello delle cose sensibili, che si conosce con la ragione. Il mondo sensibile ne è una copia imperfetta."},
        {domanda:"Che cosa significa il mito della caverna?",
         risposta:"Rappresenta il cammino dalla conoscenza apparente (le ombre) a quella vera (il sole, cioè l'idea del Bene). Il filosofo liberato ha il compito di tornare a liberare gli altri."}
      ]
    },
    {
      id:"interro-cartesio",
      nome:"Cartesio e il metodo",
      livello:"Secondaria II grado",
      materia:"Filosofia",
      domande:[
        {domanda:"Che cos'è il dubbio metodico?",
         risposta:"Un dubbio usato come strumento: si mette in discussione tutto ciò che può essere messo in dubbio (sensi, sogno, matematica) per trovare una certezza assoluta."},
        {domanda:"Qual è la prima certezza di Cartesio?",
         risposta:"Il cogito: anche se mi inganno, esisto in quanto penso («cogito ergo sum»). È la prima verità su cui ricostruire la conoscenza."},
        {domanda:"Che ruolo ha Dio nel sistema cartesiano?",
         risposta:"Garantisce la verità delle idee chiare e distinte e quindi l'esistenza del mondo esterno, evitando il rischio di un «genio maligno» che inganni."}
      ]
    },
    {
      id:"interro-hobbes-locke",
      nome:"Hobbes e Locke: lo Stato",
      livello:"Secondaria II grado",
      materia:"Filosofia",
      domande:[
        {domanda:"Che cos'è lo stato di natura in Hobbes?",
         risposta:"Una condizione di guerra di tutti contro tutti, in cui nessuno è sicuro. Gli uomini cedono i diritti a un sovrano assoluto per avere pace."},
        {domanda:"Qual è la differenza con Locke?",
         risposta:"Per Locke nello stato di natura gli uomini hanno già diritti (vita, libertà, proprietà) e lo Stato nasce per tutelarli: il potere è limitato e il popolo può resistere al tiranno."},
        {domanda:"Perché sono importanti per la politica moderna?",
         risposta:"Fondano l'idea di contratto sociale: l'autorità deriva da un accordo tra individui. Locke influenza il liberalismo e la separazione dei poteri."}
      ]
    },
    {
      id:"interro-hegel-marx",
      nome:"Hegel e Marx",
      livello:"Secondaria II grado",
      materia:"Filosofia",
      domande:[
        {domanda:"Che cos'è la dialettica in Hegel?",
         risposta:"Il movimento con cui la realtà si sviluppa attraverso contraddizioni: tesi, antitesi e sintesi. La storia è il processo con cui lo Spirito prende coscienza di sé."},
        {domanda:"Che critica Marx a Hegel?",
         risposta:"Che parta dalle idee: per Marx le idee dipendono dalle condizioni materiali ed economiche. Rovescia la dialettica in senso materialistico."},
        {domanda:"Che cos'è l'alienazione per Marx?",
         risposta:"La condizione dell'operaio che nel lavoro salariato non possiede il prodotto, il processo, se stesso né gli altri: il lavoro diventa estraneo a lui."}
      ]
    },
    {
      id:"interro-nietzsche",
      nome:"Nietzsche",
      livello:"Secondaria II grado",
      materia:"Filosofia",
      domande:[
        {domanda:"Che cosa significa «Dio è morto»?",
         risposta:"Che la credenza in Dio e nei valori assoluti non regge più, con conseguente rischio di nichilismo. Non è un'affermazione sull'esistenza di Dio ma sulla crisi dei valori."},
        {domanda:"Che cos'è il superuomo?",
         risposta:"Colui che crea nuovi valori e accetta la vita nella sua totalità, senza rifugiarsi in verità consolanti."},
        {domanda:"Che cos'è l'eterno ritorno?",
         risposta:"L'idea di vivere ogni istante come se dovesse ripetersi per sempre: una prova di accettazione e affermazione della vita."}
      ]
    },
    {
      id:"interro-inferno-dante",
      nome:"Il canto V dell'Inferno",
      livello:"Secondaria II grado",
      materia:"Italiano",
      domande:[
        {domanda:"Chi sono Paolo e Francesca e dove li incontra Dante?",
         risposta:"Amanti uccisi dal marito di lei, Gianciotto, collocati tra i lussuriosi nel secondo cerchio, travolti da una bufera infernale."},
        {domanda:"Che cos'è il contrappasso in questo canto?",
         risposta:"I lussuriosi, che si sono lasciati travolgere dalla passione, sono trascinati senza pace da una bufera continua."},
        {domanda:"Perché Dante sviene alla fine del canto?",
         risposta:"Per pietà e smarrimento: capisce la forza dell'amore e partecipa al dolore dei due, pur condannando il peccato. Una buona risposta nota l'ambiguità tra comprensione umana e giudizio morale."}
      ]
    },
    {
      id:"interro-petrarca-boccaccio",
      nome:"Petrarca e Boccaccio",
      livello:"Secondaria II grado",
      materia:"Italiano",
      domande:[
        {domanda:"Che cos'è il Canzoniere?",
         risposta:"La raccolta di 366 componimenti in volgare di Petrarca, dedicata soprattutto a Laura, con il conflitto interiore tra amore terreno e aspirazione religiosa."},
        {domanda:"Come è costruito il Decameron?",
         risposta:"Cento novelle raccontate in dieci giorni da dieci giovani fuggiti dalla peste del 1348. La cornice dà ordine al caos e le novelle mostrano fortuna, ingegno e amore."},
        {domanda:"Qual è la differenza tra i due autori?",
         risposta:"Petrarca è lirico e introspettivo, scrive del suo mondo interiore; Boccaccio è narratore, e racconta una società varia con realismo e ironia."}
      ]
    },
    {
      id:"interro-ariosto-tasso",
      nome:"Ariosto e Tasso",
      livello:"Secondaria II grado",
      materia:"Italiano",
      domande:[
        {domanda:"Di che cosa parla l'Orlando furioso?",
         risposta:"Del paladino Orlando che impazzisce per amore di Angelica, nel contesto delle guerre tra cristiani e saraceni. Il poema è pieno di avventure, ironia e fantasia."},
        {domanda:"E la Gerusalemme liberata?",
         risposta:"Narra la conquista di Gerusalemme durante la prima crociata, guidata da Goffredo di Buglione. Il tono è più serio e tormentato."},
        {domanda:"Che cosa dicono i due poemi dei loro tempi?",
         risposta:"Ariosto riflette l'equilibrio e la fiducia del Rinascimento; Tasso la crisi della Controriforma, con il contrasto tra dovere religioso e passioni."}
      ]
    },
    {
      id:"interro-foscolo",
      nome:"Ugo Foscolo",
      livello:"Secondaria II grado",
      materia:"Italiano",
      domande:[
        {domanda:"Di che cosa parla «Dei Sepolcri»?",
         risposta:"Del valore delle tombe: la memoria dei grandi dà alle generazioni future un esempio civile. È una risposta all'editto di Saint-Cloud che imponeva sepolture fuori dalle mura."},
        {domanda:"Che cosa racconta «Le ultime lettere di Jacopo Ortis»?",
         risposta:"Un romanzo epistolare in cui un giovane patriota, deluso dalla politica e dall'amore, si uccide. Riflette il disincanto dopo il trattato di Campoformio."},
        {domanda:"Quali sono i temi foscoliani?",
         risposta:"Le illusioni, la funzione civile della poesia, la bellezza, la patria e il ruolo della memoria."}
      ]
    },
    {
      id:"interro-decadentismo",
      nome:"Il Decadentismo: Pascoli e D'Annunzio",
      livello:"Secondaria II grado",
      materia:"Italiano",
      domande:[
        {domanda:"Che cos'è il Decadentismo?",
         risposta:"Un movimento di fine Ottocento che esprime la crisi di fiducia nella ragione e nel progresso, dando spazio a sensazioni, simboli e irrazionale."},
        {domanda:"Qual è la poetica di Pascoli?",
         risposta:"Il «fanciullino»: il poeta guarda le cose come un bambino. I temi sono la natura, il nido familiare e il lutto; lo stile è innovativo."},
        {domanda:"E quella di D'Annunzio?",
         risposta:"Estetismo, culto del bello e del superuomo, sensualità; poi vita come opera d'arte e impegno politico e militare."}
      ]
    },
    {
      id:"interro-ungaretti-montale",
      nome:"Ungaretti e Montale",
      livello:"Secondaria II grado",
      materia:"Italiano",
      domande:[
        {domanda:"Che cosa caratterizza la poesia di Ungaretti?",
         risposta:"Versi brevissimi, parole isolate e potenti, esperienza della guerra e della fraternità (es. «Veglia», «Soldati»)."},
        {domanda:"Che cos'è il «male di vivere» di Montale?",
         risposta:"La condizione di dolore e aridità dell'esistenza, evocata da immagini di paesaggio («spesso il male di vivere ho incontrato»)."},
        {domanda:"Che cos'è il «correlativo oggettivo»?",
         risposta:"Tecnica di Montale: una sensazione o un'emozione viene espressa non direttamente ma tramite oggetti concreti."}
      ]
    },
    {
      id:"interro-sistema-circolatorio",
      nome:"L'apparato circolatorio",
      livello:"Secondaria II grado",
      materia:"Scienze naturali",
      domande:[
        {domanda:"Com'è fatto il cuore umano?",
         risposta:"Ha quattro cavità: due atri e due ventricoli, con valvole che impediscono il reflusso del sangue."},
        {domanda:"Che cosa sono la grande e la piccola circolazione?",
         risposta:"La piccola porta il sangue dal cuore ai polmoni e ritorno (ossigenazione); la grande lo porta dal cuore a tutto il corpo e ritorno."},
        {domanda:"Che cosa fanno arterie, vene e capillari?",
         risposta:"Le arterie portano il sangue dal cuore, le vene lo riportano al cuore, i capillari permettono lo scambio di gas e sostanze con i tessuti."}
      ]
    },
    {
      id:"interro-fotosintesi",
      nome:"La fotosintesi clorofilliana",
      livello:"Secondaria II grado",
      materia:"Scienze naturali",
      domande:[
        {domanda:"Che cos'è la fotosintesi e dove avviene?",
         risposta:"Il processo con cui le piante producono glucosio da CO₂ e acqua usando la luce; avviene nei cloroplasti, dove c'è la clorofilla."},
        {domanda:"Quali sono le due fasi?",
         risposta:"Fase luminosa (nei tilacoidi): la luce produce ATP e NADPH, rilasciando ossigeno. Fase oscura o ciclo di Calvin (nello stroma): CO₂ viene fissata e trasformata in zuccheri."},
        {domanda:"Perché è fondamentale per la vita?",
         risposta:"Produce l'ossigeno atmosferico e la materia organica alla base delle catene alimentari."}
      ]
    },
    {
      id:"interro-evoluzione",
      nome:"La teoria dell'evoluzione",
      livello:"Secondaria II grado",
      materia:"Scienze naturali",
      domande:[
        {domanda:"Qual è l'idea di Darwin?",
         risposta:"Gli individui di una specie variano e sono in competizione; quelli con caratteri più adatti all'ambiente sopravvivono e si riproducono di più (selezione naturale)."},
        {domanda:"Quali prove ci sono dell'evoluzione?",
         risposta:"Fossili, anatomia comparata (organi omologhi), embriologia, biologia molecolare (DNA simile tra specie imparentate) e osservazioni dirette (es. resistenza ai farmaci)."},
        {domanda:"Qual è l'errore più comune?",
         risposta:"Credere che l'evoluzione abbia uno scopo o che gli individui cambino per volontà: le variazioni sono casuali, la selezione agisce sulle popolazioni."}
      ]
    },
    {
      id:"interro-tettonica",
      nome:"La tettonica a placche",
      livello:"Secondaria II grado",
      materia:"Scienze della Terra",
      domande:[
        {domanda:"Che cosa dice la teoria della tettonica a placche?",
         risposta:"La litosfera è divisa in placche che si muovono sull'astenosfera; ai margini si concentrano terremoti, vulcani e catene montuose."},
        {domanda:"Quali sono i tipi di margine?",
         risposta:"Divergente (le placche si allontanano e nasce nuova crosta), convergente (si scontrano o una scende sotto l'altra) e trasforme (scorrono lateralmente)."},
        {domanda:"Quali prove la sostengono?",
         risposta:"L'adattamento dei continenti, i fossili uguali su continenti lontani, le fasce magnetiche del fondo oceanico e la distribuzione di sismi e vulcani."}
      ]
    },
    {
      id:"interro-reazioni-chimiche",
      nome:"Le reazioni chimiche e la stechiometria",
      livello:"Secondaria II grado",
      materia:"Chimica",
      domande:[
        {domanda:"Che cosa significa bilanciare una reazione?",
         risposta:"Avere lo stesso numero di atomi di ogni elemento nei reagenti e nei prodotti, in accordo con la conservazione della massa di Lavoisier."},
        {domanda:"Che cos'è una mole?",
         risposta:"La quantità di sostanza che contiene 6,022·10²³ particelle; la massa di una mole è la massa molare."},
        {domanda:"Come si risolve un problema di stechiometria?",
         risposta:"Si scrive la reazione bilanciata, si convertono le masse in moli, si usa il rapporto tra i coefficienti, si riconverte in grammi. Si individua il reagente limitante."}
      ]
    },
    {
      id:"interro-gas-perfetti",
      nome:"Le leggi dei gas",
      livello:"Secondaria II grado",
      materia:"Chimica",
      domande:[
        {domanda:"Qual è l'equazione di stato dei gas perfetti?",
         risposta:"PV = nRT: collega pressione, volume, quantità di gas e temperatura assoluta."},
        {domanda:"Che cosa afferma la legge di Boyle?",
         risposta:"A temperatura costante il volume di un gas è inversamente proporzionale alla pressione (PV = costante)."},
        {domanda:"Perché la temperatura nei calcoli va in kelvin?",
         risposta:"Perché la scala Kelvin parte dallo zero assoluto e le leggi dei gas sono proporzionali alla temperatura assoluta; con i gradi Celsius i rapporti non funzionano."}
      ]
    },
    {
      id:"interro-onde-suono",
      nome:"Onde e suono",
      livello:"Secondaria II grado",
      materia:"Fisica",
      domande:[
        {domanda:"Che cos'è un'onda?",
         risposta:"Una perturbazione che si propaga trasportando energia senza trasporto di materia."},
        {domanda:"Qual è la relazione tra velocità, frequenza e lunghezza d'onda?",
         risposta:"v = λ·f. A parità di velocità, frequenza alta significa lunghezza d'onda corta."},
        {domanda:"Che cos'è l'effetto Doppler?",
         risposta:"La variazione apparente della frequenza percepita quando sorgente e osservatore si muovono l'uno rispetto all'altro: l'ambulanza che si avvicina suona più acuta."}
      ]
    },
    {
      id:"interro-circuiti",
      nome:"I circuiti elettrici",
      livello:"Secondaria II grado",
      materia:"Fisica",
      domande:[
        {domanda:"Che cosa dice la legge di Ohm?",
         risposta:"V = R·I: la corrente in un conduttore è proporzionale alla tensione applicata."},
        {domanda:"Qual è la differenza tra resistenze in serie e in parallelo?",
         risposta:"In serie le resistenze si sommano e la corrente è la stessa; in parallelo si sommano gli inversi e la tensione è la stessa."},
        {domanda:"Come si calcola la potenza dissipata?",
         risposta:"P = V·I = R·I². Spiega perché un cavo troppo sottile si scalda."}
      ]
    },
    {
      id:"interro-funzioni-limiti",
      nome:"Limiti e continuità",
      livello:"Secondaria II grado",
      materia:"Matematica",
      domande:[
        {domanda:"Che cos'è un limite?",
         risposta:"Il valore a cui si avvicina f(x) quando x si avvicina a un punto, senza che f sia necessariamente definita in quel punto."},
        {domanda:"Quando una funzione è continua in un punto?",
         risposta:"Quando il limite in quel punto esiste ed è uguale al valore della funzione."},
        {domanda:"Che cos'è un asintoto?",
         risposta:"Una retta a cui il grafico si avvicina indefinitamente: verticale se il limite è infinito, orizzontale se il limite all'infinito è finito."}
      ]
    },
    {
      id:"interro-trigonometria",
      nome:"Trigonometria",
      livello:"Secondaria II grado",
      materia:"Matematica",
      domande:[
        {domanda:"Come si definiscono seno e coseno?",
         risposta:"Sulla circonferenza goniometrica, seno e coseno di un angolo sono ordinata e ascissa del punto corrispondente. Nel triangolo rettangolo: sen = cateto opposto/ipotenusa, cos = cateto adiacente/ipotenusa."},
        {domanda:"Qual è la relazione fondamentale?",
         risposta:"sen²α + cos²α = 1, conseguenza del teorema di Pitagora sulla circonferenza di raggio 1."},
        {domanda:"A che cosa serve il teorema dei seni?",
         risposta:"A risolvere triangoli qualsiasi: a/sen α = b/sen β = c/sen γ = 2R."}
      ]
    },
    {
      id:"interro-probabilita",
      nome:"Probabilità e combinatoria",
      livello:"Secondaria II grado",
      materia:"Matematica",
      domande:[
        {domanda:"Come si calcola la probabilità di un evento?",
         risposta:"Casi favorevoli diviso casi possibili, se tutti sono equiprobabili."},
        {domanda:"Che differenza c'è tra permutazioni e combinazioni?",
         risposta:"Le permutazioni contano gli ordinamenti di n elementi (n!); le combinazioni contano i sottoinsiemi di k elementi tra n, senza ordine: n!/(k!(n−k)!)."},
        {domanda:"Quando due eventi sono indipendenti?",
         risposta:"Quando il verificarsi dell'uno non cambia la probabilità dell'altro: P(A e B) = P(A)·P(B)."}
      ]
    },
    {
      id:"interro-costituzione",
      nome:"I principi della Costituzione",
      livello:"Secondaria II grado",
      materia:"Diritto ed economia",
      domande:[
        {domanda:"Che cosa dice l'art. 1?",
         risposta:"L'Italia è una Repubblica democratica fondata sul lavoro; la sovranità appartiene al popolo, che la esercita nelle forme e nei limiti della Costituzione."},
        {domanda:"Che cosa significa uguaglianza formale e sostanziale (art. 3)?",
         risposta:"Formale: tutti sono uguali davanti alla legge. Sostanziale: la Repubblica deve rimuovere gli ostacoli economici e sociali che limitano libertà e uguaglianza."},
        {domanda:"Perché è definita «rigida»?",
         risposta:"Perché si modifica solo con la procedura aggravata dell'art. 138 (doppia deliberazione, con eventuale referendum), diversa da quella delle leggi ordinarie."}
      ]
    },
    {
      id:"interro-mercato",
      nome:"Domanda, offerta e prezzo",
      livello:"Secondaria II grado",
      materia:"Diritto ed economia",
      domande:[
        {domanda:"Che cosa succede al prezzo se la domanda aumenta e l'offerta resta ferma?",
         risposta:"Il prezzo sale, finché la domanda si riduce e si raggiunge un nuovo equilibrio."},
        {domanda:"Che cos'è l'elasticità della domanda?",
         risposta:"Misura di quanto la quantità domandata varia al cambiare del prezzo; per i beni di prima necessità è bassa."},
        {domanda:"Che cos'è un monopolio e perché può essere dannoso?",
         risposta:"Mercato con un solo venditore: può imporre prezzi più alti e quantità minori. Per questo ci sono leggi antitrust."}
      ]
    },
    {
      id:"interro-ambiente-sviluppo",
      nome:"Sviluppo sostenibile",
      livello:"Secondaria II grado",
      materia:"Educazione civica",
      domande:[
        {domanda:"Che cos'è lo sviluppo sostenibile?",
         risposta:"Uno sviluppo che soddisfa i bisogni attuali senza compromettere quelli delle generazioni future (rapporto Brundtland, 1987)."},
        {domanda:"Che cos'è l'Agenda 2030?",
         risposta:"Il programma ONU del 2015 con 17 obiettivi (SDGs) su povertà, istruzione, clima, parità, energia pulita e altro, da raggiungere entro il 2030."},
        {domanda:"Perché il clima è un problema globale?",
         risposta:"Le emissioni di gas serra si diffondono in tutta l'atmosfera, quindi nessun Paese può risolvere il problema da solo."}
      ]
    },
    {
      id:"interro-egizi-mesopotamia",
      nome:"Le prime civiltà: Mesopotamia ed Egitto",
      livello:"Secondaria I grado",
      materia:"Storia",
      domande:[
        {domanda:"Perché le prime civiltà nascono lungo i fiumi?",
         risposta:"Perché l'acqua permette agricoltura e irrigazione, e quindi cibo abbondante: Tigri ed Eufrate in Mesopotamia, Nilo in Egitto."},
        {domanda:"Che cos'è la scrittura cuneiforme?",
         risposta:"Il sistema di scrittura dei Sumeri, inciso con uno stilo su tavolette d'argilla; è tra le prime scritture della storia."},
        {domanda:"Chi era il faraone?",
         risposta:"Il re dell'Egitto, considerato figlio di un dio. Governava con l'aiuto di scribi e sacerdoti."}
      ]
    },
    {
      id:"interro-greci-persiane",
      nome:"Le guerre persiane",
      livello:"Secondaria I grado",
      materia:"Storia",
      domande:[
        {domanda:"Perché i Greci e i Persiani entrarono in guerra?",
         risposta:"Le città greche dell'Asia Minore si ribellarono al dominio persiano (499 a.C.) e Atene le aiutò; l'impero persiano reagì."},
        {domanda:"Che cosa fu la battaglia di Maratona?",
         risposta:"Nel 490 a.C. gli Ateniesi respinsero i Persiani sulla pianura di Maratona."},
        {domanda:"Che cosa accadde a Salamina?",
         risposta:"Nel 480 a.C. la flotta greca, guidata da Temistocle, sconfisse quella persiana nello stretto di Salamina."}
      ]
    },
    {
      id:"interro-impero-romano-medie",
      nome:"L'Impero romano",
      livello:"Secondaria I grado",
      materia:"Storia",
      domande:[
        {domanda:"Come venne governato l'Impero?",
         risposta:"Dall'imperatore con l'aiuto di funzionari, esercito e province; la rete di strade e le leggi tenevano unito il territorio."},
        {domanda:"Perché l'Impero romano d'Occidente cadde?",
         risposta:"Per crisi economica e politica, pressione dei popoli germanici ai confini e divisione tra Oriente e Occidente. Cade nel 476 d.C."},
        {domanda:"Che cosa rimase di Roma?",
         risposta:"La lingua latina, il diritto, le strade, le città e la religione cristiana."}
      ]
    },
    {
      id:"interro-medioevo-medie",
      nome:"Il Medioevo e le città",
      livello:"Secondaria I grado",
      materia:"Storia",
      domande:[
        {domanda:"Perché dopo il Mille le città tornano a crescere?",
         risposta:"Con più agricoltura, commerci e artigianato nascono mercati e il ceto dei mercanti; le città diventano Comuni."},
        {domanda:"Che cosa sono le crociate?",
         risposta:"Spedizioni militari cristiane in Terra Santa tra XI e XIII secolo; ebbero motivi religiosi, politici ed economici."},
        {domanda:"Che cos'è il Comune?",
         risposta:"Un governo cittadino autonomo, guidato da magistrati eletti, con cittadini e mercanti partecipi."}
      ]
    },
    {
      id:"interro-italia-risorgimento-medie",
      nome:"Il Risorgimento",
      livello:"Secondaria I grado",
      materia:"Storia",
      domande:[
        {domanda:"Che cos'è il Risorgimento?",
         risposta:"Il movimento politico e culturale che portò all'unità d'Italia, completata nel 1861 (Roma nel 1870)."},
        {domanda:"Chi furono i protagonisti?",
         risposta:"Mazzini, Cavour, Garibaldi e Vittorio Emanuele II: tre idee diverse (repubblica, diplomazia, azione militare) che alla fine si sono combinate."},
        {domanda:"Che cos'è la spedizione dei Mille?",
         risposta:"L'impresa del 1860 con cui Garibaldi e circa mille volontari conquistarono la Sicilia e il Sud, che furono poi uniti al Regno."}
      ]
    },
    {
      id:"interro-grammatica-analisi-logica",
      nome:"L'analisi logica",
      livello:"Secondaria I grado",
      materia:"Italiano",
      domande:[
        {domanda:"Che cos'è il soggetto?",
         risposta:"Chi compie l'azione o di chi si dice qualcosa; concorda con il verbo. Si trova chiedendo «chi è che...?»"},
        {domanda:"Che differenza c'è tra complemento oggetto e complementi indiretti?",
         risposta:"L'oggetto risponde a «chi? che cosa?» e non ha preposizione; i complementi indiretti sono introdotti da preposizioni (di, a, da, in, con, su, per...)."},
        {domanda:"Che cos'è il predicato nominale?",
         risposta:"Formato da verbo essere e nome o aggettivo (es. «Il cielo è sereno»), a differenza del predicato verbale."}
      ]
    },
    {
      id:"interro-promessi-sposi-medie",
      nome:"I Promessi sposi",
      livello:"Secondaria I grado",
      materia:"Italiano",
      domande:[
        {domanda:"Chi sono i protagonisti?",
         risposta:"Renzo e Lucia, due giovani promessi sposi ostacolati da don Rodrigo; accanto a loro fra Cristoforo, don Abbondio e l'Innominato."},
        {domanda:"Perché il matrimonio non si celebra?",
         risposta:"Don Rodrigo minaccia don Abbondio, che rifiuta di celebrare le nozze; il matrimonio è impedito dalla prepotenza."},
        {domanda:"Qual è il messaggio?",
         risposta:"Il male esiste ma c'è un senso: la fiducia nella Provvidenza e la difesa dei deboli."}
      ]
    },
    {
      id:"interro-numeri-relativi",
      nome:"I numeri relativi",
      livello:"Secondaria I grado",
      materia:"Matematica",
      domande:[
        {domanda:"Che cosa sono i numeri relativi?",
         risposta:"Numeri con segno (positivo o negativo): servono a misurare temperature, debiti, quote."},
        {domanda:"Come si sommano due numeri con segno discorde?",
         risposta:"Si sottraggono i valori assoluti e si mette il segno del numero con valore assoluto maggiore: −7 + 3 = −4."},
        {domanda:"Perché meno per meno fa più?",
         risposta:"Perché moltiplicare per un numero negativo inverte il verso: invertire due volte riporta al verso iniziale. Anche (−1)·(−1) deve valere 1 per mantenere le proprietà."}
      ]
    },
    {
      id:"interro-equazioni-primo-grado",
      nome:"Le equazioni di primo grado",
      livello:"Secondaria I grado",
      materia:"Matematica",
      domande:[
        {domanda:"Che cos'è un'equazione?",
         risposta:"Una uguaglianza con un'incognita, vera solo per certi valori."},
        {domanda:"Quali principi si usano per risolverla?",
         risposta:"Si può aggiungere o togliere lo stesso numero ai due membri e moltiplicare o dividere i due membri per lo stesso numero (diverso da zero)."},
        {domanda:"Risolvi 3x + 5 = 20 spiegando i passaggi.",
         risposta:"3x = 20 − 5 = 15, quindi x = 15/3 = 5. Verifica: 3·5+5 = 20."}
      ]
    },
    {
      id:"interro-cellula-medie",
      nome:"La cellula",
      livello:"Secondaria I grado",
      materia:"Scienze",
      domande:[
        {domanda:"Che cos'è la cellula?",
         risposta:"L'unità fondamentale degli esseri viventi. Tutti i viventi sono fatti di una o più cellule."},
        {domanda:"Che differenza c'è tra cellula animale e vegetale?",
         risposta:"La vegetale ha parete cellulare, cloroplasti e grande vacuolo; l'animale no."},
        {domanda:"A che cosa serve il nucleo?",
         risposta:"Contiene il DNA, cioè le istruzioni genetiche, e dirige le attività della cellula."}
      ]
    },
    {
      id:"interro-sistema-solare-medie",
      nome:"Il Sistema solare",
      livello:"Secondaria I grado",
      materia:"Scienze",
      domande:[
        {domanda:"Quali sono i pianeti?",
         risposta:"Mercurio, Venere, Terra, Marte (rocciosi); Giove, Saturno, Urano, Nettuno (giganti)."},
        {domanda:"Perché ci sono le stagioni?",
         risposta:"Per l'inclinazione dell'asse terrestre rispetto al piano dell'orbita, non per la distanza dal Sole."},
        {domanda:"Che cosa causa le fasi lunari?",
         risposta:"La posizione della Luna rispetto a Terra e Sole: vediamo parti diverse della sua metà illuminata."}
      ]
    },
    {
      id:"interro-italia-fisica-medie",
      nome:"La geografia fisica dell'Italia",
      livello:"Secondaria I grado",
      materia:"Geografia",
      domande:[
        {domanda:"Quali sono i principali rilievi italiani?",
         risposta:"Alpi a nord, Appennini lungo la penisola; vulcani come Etna, Vesuvio e Stromboli."},
        {domanda:"Quali sono i principali fiumi?",
         risposta:"Il Po è il più lungo; poi Adige, Tevere, Arno. I fiumi alpini hanno regime più costante, quelli appenninici più irregolare."},
        {domanda:"Perché l'Italia è soggetta a terremoti?",
         risposta:"Per la posizione tra placca africana ed euroasiatica: lungo l'Appennino la crosta è sotto tensione."}
      ]
    },
    {
      id:"interro-conflitti-fasi-primaria",
      nome:"Le fasi della storia (primaria)",
      livello:"Primaria",
      materia:"Storia",
      domande:[
        {domanda:"Che cosa è successo nella Preistoria?",
         risposta:"Gli uomini vivevano di caccia e raccolta, scoprirono il fuoco e poi l'agricoltura e l'allevamento."},
        {domanda:"Che differenza c'è tra Preistoria e Storia?",
         risposta:"La Storia comincia con la scrittura: prima della scrittura non ci sono documenti scritti."},
        {domanda:"Che cosa sono le fonti storiche?",
         risposta:"Tutto ciò che ci racconta il passato: oggetti, edifici, immagini, testi."}
      ]
    },
    {
      id:"interro-frazioni-primaria",
      nome:"Le frazioni",
      livello:"Primaria",
      materia:"Matematica",
      domande:[
        {domanda:"Che cos'è una frazione?",
         risposta:"Una parte di un intero diviso in parti uguali: nel 3/4, 4 sono le parti e 3 quelle considerate."},
        {domanda:"Come si confrontano 1/2 e 1/3?",
         risposta:"Con lo stesso intero, più parti c'è da dividere, più piccole sono: 1/2 è maggiore di 1/3."},
        {domanda:"Che cosa sono frazioni equivalenti?",
         risposta:"Frazioni che indicano la stessa quantità, come 1/2 e 2/4."}
      ]
    },
    /* ---- Interrogazioni di prova aggiuntive (2) ---- */
    {
      id:"interro-arte-prospettiva-medie",
      nome:"La prospettiva e il Rinascimento",
      livello:"Secondaria I grado",
      materia:"Arte e immagine",
      domande:[
        {domanda:"Che cos'è la prospettiva?",
         risposta:"Un metodo per rappresentare la profondità su una superficie piana: le linee parallele convergono in un punto di fuga e gli oggetti più lontani appaiono più piccoli."},
        {domanda:"Chi inventò la prospettiva nel Quattrocento?",
         risposta:"Brunelleschi la sperimentò a Firenze; Leon Battista Alberti ne scrisse le regole nel «De pictura»."},
        {domanda:"Perché il Rinascimento è importante per l'arte?",
         risposta:"Gli artisti studiano la natura, l'anatomia e i modelli antichi, e l'uomo diventa centrale: Leonardo, Raffaello e Michelangelo ne sono i massimi esempi."}
      ]
    },
    {
      id:"interro-musica-notazione-medie",
      nome:"La notazione musicale",
      livello:"Secondaria I grado",
      materia:"Musica",
      domande:[
        {domanda:"Che cosa sono il pentagramma e le chiavi?",
         risposta:"Il pentagramma è formato da cinque linee e quattro spazi su cui si scrivono le note; la chiave (di violino, di basso) stabilisce a quale suono corrisponde ogni posizione."},
        {domanda:"Quali sono i valori delle note?",
         risposta:"Semibreve (4 movimenti), minima (2), semiminima (1), croma (1/2), semicroma (1/4); le pause hanno la stessa durata."},
        {domanda:"Che cosa indica il tempo 4/4?",
         risposta:"Quattro movimenti per battuta, con la semiminima come unità di battuta."}
      ]
    },
    {
      id:"interro-tecnologia-materiali-medie",
      nome:"I materiali e il loro ciclo di vita",
      livello:"Secondaria I grado",
      materia:"Tecnologia",
      domande:[
        {domanda:"Quali sono le principali proprietà dei materiali?",
         risposta:"Durezza, resistenza, elasticità, plasticità, conducibilità, densità: da esse dipende l'uso."},
        {domanda:"Che cos'è il riciclo e perché conta?",
         risposta:"Trasformare rifiuti in nuove materie prime: riduce rifiuti, consumo di risorse ed emissioni (carta, vetro, alluminio, plastica)."},
        {domanda:"Che cos'è il ciclo di vita di un prodotto?",
         risposta:"Le fasi dalla produzione della materia prima, alla fabbricazione, all'uso, fino allo smaltimento o al riciclo."}
      ]
    },
    {
      id:"interro-edfisica-salute-medie",
      nome:"Movimento e salute",
      livello:"Secondaria I grado",
      materia:"Educazione fisica",
      domande:[
        {domanda:"Perché è utile fare movimento regolare?",
         risposta:"Rafforza cuore, muscoli e ossa, migliora l'umore, il sonno e la concentrazione."},
        {domanda:"Perché si fa il riscaldamento?",
         risposta:"Aumenta la temperatura dei muscoli e la frequenza cardiaca, riducendo il rischio di infortuni."},
        {domanda:"Quali sono le capacità motorie?",
         risposta:"Capacità condizionali (forza, resistenza, velocità, mobilità articolare) e coordinative (equilibrio, ritmo, coordinazione)."}
      ]
    },
    {
      id:"interro-francese-presentarsi-medie",
      nome:"Francese: presentarsi",
      livello:"Secondaria I grado",
      materia:"Francese",
      domande:[
        {domanda:"Come ci si presenta in francese?",
         risposta:"Je m'appelle Marie. J'ai douze ans. J'habite à Milan. Je suis italienne."},
        {domanda:"Come si coniuga être al presente?",
         risposta:"je suis, tu es, il/elle est, nous sommes, vous êtes, ils/elles sont."},
        {domanda:"Come si coniuga avoir al presente?",
         risposta:"j'ai, tu as, il/elle a, nous avons, vous avez, ils/elles ont."}
      ]
    },
    {
      id:"interro-spagnolo-presentarsi-medie",
      nome:"Spagnolo: presentarsi",
      livello:"Secondaria I grado",
      materia:"Spagnolo",
      domande:[
        {domanda:"Come ci si presenta in spagnolo?",
         risposta:"Me llamo Marta. Tengo doce años. Vivo en Madrid. Soy italiana."},
        {domanda:"Come si coniuga ser al presente?",
         risposta:"soy, eres, es, somos, sois, son."},
        {domanda:"Che differenza c'è tra ser ed estar?",
         risposta:"Ser indica identità e caratteristiche; estar uno stato o una posizione: Soy alto, estoy en casa."}
      ]
    },
    {
      id:"interro-tedesco-presentarsi-medie",
      nome:"Tedesco: presentarsi",
      livello:"Secondaria I grado",
      materia:"Tedesco",
      domande:[
        {domanda:"Come ci si presenta in tedesco?",
         risposta:"Ich heiße Anna. Ich bin zwölf Jahre alt. Ich wohne in Mailand. Ich komme aus Italien."},
        {domanda:"Come si coniuga sein al presente?",
         risposta:"ich bin, du bist, er/sie/es ist, wir sind, ihr seid, sie/Sie sind."},
        {domanda:"Come si compone una frase principale?",
         risposta:"Il verbo coniugato va in seconda posizione: Heute spiele ich Fußball."}
      ]
    },
    {
      id:"interro-educ-civica-medie",
      nome:"Le regole della convivenza",
      livello:"Secondaria I grado",
      materia:"Educazione civica",
      domande:[
        {domanda:"Perché servono le regole?",
         risposta:"Per far convivere persone diverse, tutelare i diritti di tutti e risolvere i conflitti senza violenza."},
        {domanda:"Che cos'è la Costituzione?",
         risposta:"La legge fondamentale della Repubblica italiana, entrata in vigore il 1° gennaio 1948; stabilisce diritti, doveri e organizzazione dello Stato."},
        {domanda:"Che differenza c'è tra diritti e doveri?",
         risposta:"I diritti sono ciò che spetta a ciascuno; i doveri sono ciò che ciascuno deve fare per gli altri e per la comunità. I due aspetti sono collegati."}
      ]
    },
    {
      id:"interro-italiano-testo-descrittivo-primaria",
      nome:"Il testo descrittivo",
      livello:"Primaria",
      materia:"Italiano",
      domande:[
        {domanda:"Che cos'è un testo descrittivo?",
         risposta:"Un testo che dice come è fatto una persona, un animale, un luogo o un oggetto."},
        {domanda:"Quali sono i cinque sensi che aiutano a descrivere?",
         risposta:"Vista, udito, olfatto, gusto e tatto."},
        {domanda:"Dammi un esempio di descrizione.",
         risposta:"«Il gatto ha il pelo grigio e morbido, gli occhi verdi e la coda lunga.»"}
      ]
    },
    {
      id:"interro-scienze-viventi-primaria",
      nome:"Viventi e non viventi",
      livello:"Primaria",
      materia:"Scienze",
      domande:[
        {domanda:"Che cosa hanno in comune tutti i viventi?",
         risposta:"Nascono, crescono, si nutrono, respirano, si riproducono e muoiono."},
        {domanda:"Che differenza c'è tra animali e piante?",
         risposta:"Le piante producono il loro nutrimento con la luce del sole; gli animali devono cercarlo e di solito si muovono."},
        {domanda:"Perché l'acqua è importante?",
         risposta:"Serve a tutti i viventi: il corpo ne contiene molta e senza di essa non possiamo vivere."}
      ]
    },
    {
      id:"interro-inglese-primaria",
      nome:"Inglese: saluti e presentazioni",
      livello:"Primaria",
      materia:"Inglese",
      domande:[
        {domanda:"Come si saluta in inglese?",
         risposta:"Hello, hi, good morning, good afternoon, good evening, goodbye."},
        {domanda:"Come si chiede il nome?",
         risposta:"What's your name? — My name is Luca."},
        {domanda:"Come si dice la propria età?",
         risposta:"I am eight years old."}
      ]
    },
    {
      id:"interro-educ-civica-primaria",
      nome:"Le regole a scuola e in famiglia",
      livello:"Primaria",
      materia:"Educazione civica",
      domande:[
        {domanda:"Perché a scuola ci sono le regole?",
         risposta:"Per stare bene insieme, rispettarsi e imparare in serenità."},
        {domanda:"Che cosa significa rispettare gli altri?",
         risposta:"Ascoltare, non prendere in giro, aiutare chi è in difficoltà e usare buone maniere."},
        {domanda:"Come possiamo difendere l'ambiente ogni giorno?",
         risposta:"Non sprecare acqua ed energia, fare la raccolta differenziata e non sporcare."}
      ]
    },
    {
      id:"interro-informatica-reti",
      nome:"Reti e Internet",
      livello:"Secondaria II grado",
      materia:"Informatica",
      domande:[
        {domanda:"Che cos'è un indirizzo IP e a che cosa serve il DNS?",
         risposta:"L'indirizzo IP identifica un dispositivo in rete; il DNS traduce i nomi dei siti (come esempio.it) in indirizzi IP."},
        {domanda:"Che differenza c'è tra HTTP e HTTPS?",
         risposta:"HTTPS cifra il collegamento tra browser e sito (con TLS), proteggendo password e dati da chi intercetta la rete."},
        {domanda:"Che cos'è il modello a livelli ISO/OSI o TCP/IP?",
         risposta:"Un modo di dividere le funzioni della rete in livelli (per esempio applicazione, trasporto, rete, collegamento), ognuno con compiti e protocolli propri."}
      ]
    },
    {
      id:"interro-informatica-algoritmi",
      nome:"Algoritmi e complessità",
      livello:"Secondaria II grado",
      materia:"Informatica",
      domande:[
        {domanda:"Che cos'è un algoritmo?",
         risposta:"Una sequenza finita e non ambigua di istruzioni per risolvere un problema."},
        {domanda:"Che differenza c'è tra ricerca lineare e binaria?",
         risposta:"La lineare scorre tutti gli elementi (O(n)); la binaria richiede un elenco ordinato e dimezza lo spazio a ogni passo (O(log n))."},
        {domanda:"Che cosa descrive la notazione O-grande?",
         risposta:"Come cresce il tempo o lo spazio richiesto al crescere della dimensione dell'input, senza costanti."}
      ]
    },
    {
      id:"interro-arte-impressionismo",
      nome:"L'Impressionismo",
      livello:"Secondaria II grado",
      materia:"Storia dell'arte",
      domande:[
        {domanda:"Qual è la novità dell'Impressionismo?",
         risposta:"Dipingere all'aperto, con pennellate rapide e colori puri, per catturare l'effetto della luce in un momento."},
        {domanda:"Quali sono gli artisti principali?",
         risposta:"Monet, Renoir, Degas, Pissarro, Sisley; Manet è un precursore."},
        {domanda:"Perché si chiama così?",
         risposta:"Dal quadro di Monet «Impressione, levar del sole» (1872), esposto nella mostra del 1874; un critico usò il termine in tono ironico."}
      ]
    },
    {
      id:"interro-arte-barocco",
      nome:"Il Barocco",
      livello:"Secondaria II grado",
      materia:"Storia dell'arte",
      domande:[
        {domanda:"Quali sono i caratteri del Barocco?",
         risposta:"Dinamismo, teatralità, forme curve, forti contrasti di luce, desiderio di stupire."},
        {domanda:"Chi sono i protagonisti?",
         risposta:"Caravaggio e Rubens in pittura, Bernini in scultura e architettura, Borromini in architettura."},
        {domanda:"Che cosa distingue Caravaggio?",
         risposta:"Un realismo senza idealizzazioni e un forte chiaroscuro, con personaggi popolari nei soggetti sacri (es. «Vocazione di san Matteo»)."}
      ]
    },
    {
      id:"interro-greco-iliade",
      nome:"L'Iliade",
      livello:"Secondaria II grado",
      materia:"Greco",
      domande:[
        {domanda:"Qual è il tema dell'Iliade?",
         risposta:"L'ira di Achille e le sue conseguenze, nell'ultimo anno della guerra di Troia."},
        {domanda:"Chi sono i principali personaggi?",
         risposta:"Achille, Agamennone, Ettore, Priamo, Patroclo, Elena, Paride."},
        {domanda:"Come finisce il poema?",
         risposta:"Con la restituzione del corpo di Ettore a Priamo e i funerali di Ettore; la caduta di Troia non è narrata."}
      ]
    },
    {
      id:"interro-inglese-superiori-shakespeare",
      nome:"Shakespeare e il teatro elisabettiano",
      livello:"Secondaria II grado",
      materia:"Inglese",
      domande:[
        {domanda:"Che cos'era il Globe Theatre?",
         risposta:"Il teatro di Londra (1599) in cui furono rappresentate molte opere di Shakespeare; era a cielo aperto e circolare."},
        {domanda:"Di che cosa parla Macbeth?",
         risposta:"Di un generale scozzese che, spinto dall'ambizione e dalle profezie delle streghe, uccide il re e cade nella colpa."},
        {domanda:"Che cos'è un sonetto shakespeariano?",
         risposta:"Poesia di 14 versi: tre quartine e un distico finale a rima baciata (schema ABAB CDCD EFEF GG)."}
      ]
    },
    {
      id:"interro-terra-clima",
      nome:"Il clima e i suoi cambiamenti",
      livello:"Secondaria II grado",
      materia:"Scienze della Terra",
      domande:[
        {domanda:"Qual è la differenza tra tempo e clima?",
         risposta:"Il tempo è lo stato dell'atmosfera in un luogo e momento; il clima è la media delle condizioni su molti anni (di solito 30)."},
        {domanda:"Che cos'è l'effetto serra?",
         risposta:"Il trattenimento del calore da parte dei gas (CO₂, metano, vapore acqueo): senza di esso la Terra sarebbe molto più fredda. Il problema è l'aumento causato dalle attività umane."},
        {domanda:"Quali sono le cause principali del riscaldamento recente?",
         risposta:"L'aumento di gas serra dovuto soprattutto alla combustione di carbone, petrolio e gas, e alla deforestazione."}
      ]
    },
  ];

  function populateInterroFilters(){
    window.__INTERRO = PRESET_INTERROGAZIONI;
    const materie = [...new Set(PRESET_INTERROGAZIONI.map(d=>d.materia))].sort();
    const ordineLivelli = ["Primaria","Secondaria I grado","Secondaria II grado"];
    const livelli = ordineLivelli.filter(l => PRESET_INTERROGAZIONI.some(d=>d.livello===l));
    const selMateria = document.getElementById('interro-filter-materia');
    const selLivello = document.getElementById('interro-filter-livello');
    materie.forEach(m=>{
      const opt = document.createElement('option');
      opt.value = m; opt.textContent = m;
      selMateria.appendChild(opt);
    });
    livelli.forEach(l=>{
      const opt = document.createElement('option');
      opt.value = l; opt.textContent = l;
      selLivello.appendChild(opt);
    });
  }

  function currentInterroFilters(){
    return {
      text: (document.getElementById('interro-search-input').value || '').toLowerCase().trim(),
      materia: document.getElementById('interro-filter-materia').value,
      livello: document.getElementById('interro-filter-livello').value
    };
  }

  function renderInterro(){
    const f = currentInterroFilters();
    const container = document.getElementById('interro-container');
    const filtered = PRESET_INTERROGAZIONI.filter(d=>
      (!f.text || d.nome.toLowerCase().includes(f.text)) &&
      (!f.materia || d.materia === f.materia) &&
      (!f.livello || d.livello === f.livello)
    );
    if(!filtered.length){
      container.innerHTML = `<p style="font-size:0.9rem; color:var(--ink-soft); padding:12px 4px;">Nessun argomento trovato con questi filtri.</p>`;
      return;
    }
    container.innerHTML = filtered.map(d=>`
      <div class="interro-deck">
        <div class="interro-deck-head"><span>${d.nome}</span><span class="sub">${d.materia} · ${d.livello}</span></div>
        ${d.domande.map((q,i)=>`
          <div class="interro-item" data-deck="${d.id}" data-idx="${i}">
            <button class="interro-q"><span>${q.domanda}</span><span class="chev">+</span></button>
            <div class="interro-a"><div class="interro-a-inner"><span class="lbl">Risposta guida</span>${q.risposta}</div></div>
          </div>`).join('')}
      </div>`).join('');
    container.querySelectorAll('.interro-q').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        const item = btn.closest('.interro-item');
        item.classList.toggle('open');
        const chev = btn.querySelector('.chev');
        chev.textContent = item.classList.contains('open') ? '×' : '+';
      });
    });
  }
  populateInterroFilters();
  renderInterro();
  document.getElementById('interro-search-input').addEventListener('input', renderInterro);
  document.getElementById('interro-filter-materia').addEventListener('change', renderInterro);
  document.getElementById('interro-filter-livello').addEventListener('change', renderInterro);
})();
});
