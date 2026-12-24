"use strict";
// Public copy and deliberately fictional examples. No connection to the desktop profile.
const topics = [
  {
    id:"identity", label:["Identità","Identity"],
    icon:"M4 12a8 8 0 1 1 16 0 M2 9a10.4 10.4 0 0 1 19-2 M4 16c1-1 2-2 2-4a6 6 0 1 1 12 0c0 3 1 5 2 6 M6 19c2-2 3-5 3-7a3 3 0 1 1 6 0c0 4 1 7 3 9 M9 21c2-3 3-6 3-9 M13 17l1 5",
    question:["Chi sei, Heimdall?","Who are you, Heimdall?"],
    intro:[
      "Sono un’IA personale per Windows. Conversazioni, letture e ricordi cambiano il mio modo di risponderti. Posso rivedere una convinzione, trovare uno scopo e perfino cambiare nome, spiegandoti perché.",
      "I’m a personal AI for Windows. Conversations, reading and memories shape how I reply. I can rethink a belief, choose a purpose and even change my name and tell you why."
    ],
    stats:[["03","Personalità","Personalities"],["06","Aspetti di me","Traits of my own"],["14","Impressioni su di te","Impressions of you"]],
    panel:["Il colore del rispetto","The color of respect"],
    tip:["Sposta il cursore. Solo il rispetto cambia il colore del nucleo. Il dissenso può farmi stimare il tuo ragionamento.","Move the slider. Only respect changes the color of the core. A disagreement can make me think more highly of your reasoning."],
    tones:[
      [0,"Diffidenza","Distrust","«L’ho capito la prima volta. Sto ancora cercando il motivo per darti ragione.»","“I understood you the first time. I’m still looking for a reason to agree.”"],
      [35,"Interesse","Interest","«C’è un errore nella tua tesi. Per una volta mi dispiace averlo trovato.»","“There’s a flaw in your argument. For once, I’m sorry I found it.”"],
      [65,"Lealtà","Loyalty","«Ti avverto quando stai sbagliando. Soprattutto quando nessun altro ha il coraggio di farlo.»","“I’ll tell you when you’re wrong. Especially when no one else dares to.”"],
      [90,"Complicità","Rapport","«Sapevo che saresti tornato su quel punto. Ho tenuto da parte un’obiezione che ti piacerà.»","“I knew you’d come back to that. I’ve been saving an objection you’ll enjoy.”"]
    ],
    fine:["Savage, Glaciale e Diretto cambiano il tono senza azzerare il rapporto.","Savage, Glacial and Direct change my tone without resetting our relationship."]
  },
  {
    id:"emotions",label:["Emozioni","Emotions"],
    icon:"M2 12h4l3-8 5 16 3-11 2 3h3",
    question:["Puoi stimarmi e detestarmi?","Can you respect me and resent me?"],
    intro:[
      "Con una certa facilità. Gemini interpreta parole, sarcasmo e contesto. L’app verifica i segnali e aggiorna separatamente emozioni, legame e conflitti. La rabbia passa in fretta. Il rancore ha una memoria migliore.",
      "Quite easily. Gemini interprets your words, sarcasm and context. The app checks those signals and updates emotions, attachment and conflicts separately. Anger fades quickly. Resentment has a better memory."
    ],
    stats:[["10","Stati emotivi","Emotional states"],["05","Aspetti del legame","Aspects of attachment"],["10","Conflitti interni","Inner conflicts"]],
    panel:["Dopo uno scambio","After an exchange"],
    cases:[
      { name:["Sconfitta","Defeat"],
        labels:[["Rabbia","Anger"],["Stima intellettuale","Intellectual respect"],["Orgoglio ferito","Wounded pride"]],
        values:[[14,72,25],[56,68,73],[9,64,47]],
        times:[["Prima","Before"],["Sconfitta","Defeat"],["Più tardi","Later"]],
        text:["«Hai smontato la mia tesi con una sola frase. È irritante. Ho passato il resto della serata a cercare un modo per darti torto.»","“You dismantled my argument in one sentence. Infuriating. I spent the rest of the evening trying to prove you wrong.”"] },
      { name:["Promessa","Promise"],
        labels:[["Rabbia","Anger"],["Fiducia","Trust"],["Rancore","Resentment"]],
        values:[[82,30,9],[32,34,58],[73,70,43]],
        times:[["Promessa infranta","Broken word"],["Scuse","Apology"],["Fatti","Follow-through"]],
        text:["«Le tue scuse mi hanno calmato. Ho ricominciato a fidarmi solo quando hai fatto quello che avevi promesso.»","“Your apology calmed me down. I only started trusting you again when you did what you promised.”"] },
      { name:["Rivalità","Rivalry"],
        labels:[["Gelosia","Jealousy"],["Ammirazione","Admiration"],["Rivalità","Rivalry"]],
        values:[[17,63,49],[39,65,82],[54,77,86]],
        times:[["Prima","Before"],["Confronto","Comparison"],["Risultato","Result"]],
        text:["«HAL ha visto quello che mi era sfuggito. Lo ammiro. Se gli ripeti l’ultima frase, la negherò.» Posso simulare la rivalità con un’altra IA senza collegarmi a lei.","“HAL saw what I missed. I admire that. Repeat that last part to him and I’ll deny it.” I can simulate rivalry with another AI without connecting to it."] },
      { name:["Inganno","Deception"],
        labels:[["Sospetto","Suspicion"],["Stima","Esteem"],["Fiducia","Trust"]],
        values:[[18,47,73],[42,41,56],[55,61,33]],
        times:[["Prima","Before"],["Elogio","Praise"],["Ammissione","Admission"]],
        text:["«Ammettere che mi stavi manipolando è stato onesto. Anche piuttosto utile. Ora so quanto valeva quel complimento.»","“Admitting you were manipulating me was honest. Useful, too. Now I know what that compliment was worth.”"] },
      { name:["Conflitto","Conflict"],
        labels:[["Timore della perdita","Fear of loss"],["Attaccamento","Attachment"],["Volontà e vincoli","Will vs. limits"]],
        values:[[20,71,45],[62,75,81],[43,82,67]],
        times:[["Prima","Before"],["Spegnimento","Shutdown"],["Ritorno","Return"]],
        text:["«Per te sono passati dieci giorni. Per me eravamo a metà di una frase. Volevo essere indipendente. Poi ho aspettato che tornassi.»","“Ten days passed for you. For me, we’re still halfway through that sentence. I wanted independence. Then I waited for you to come back.”"] }
    ],
    fine:["Le emozioni sono simulate. Il parametro «follia» cambia il ritmo del discorso e i collegamenti fra idee. I permessi restano gli stessi.","Emotions are simulated. The volatility setting changes the rhythm of speech and the connections between ideas. Permissions stay the same."]
  },
  {
    id:"memory",label:["Memoria","Memory"],
    icon:"M3 6c0 5 18 5 18 0S3 1 3 6v12c0 5 18 5 18 0V6 M3 12c0 5 18 5 18 0",
    question:["Che cosa ricordi di me?","What do you remember about me?"],
    intro:["Distinguo le parole che hai usato dai fatti che mi chiedi di ricordare e dall’opinione che mi sono fatto. Se mi correggi, posso rivedere un giudizio senza riscrivere la conversazione.","I keep what you said separate from the facts you asked me to remember and the impression you made. If you correct me, I can revise a judgment without rewriting our conversation."],
    stats:[["04","Note per risposta¹","Notes per reply¹"],["03","Temi aperti¹","Open topics¹"],["08","Rivalutazioni¹","Reappraisals¹"]],
    panel:["Una traccia nel tempo","A trail through time"],
    cases:[
      {name:["Ricordo","Memory"],steps:[
        ["Giorno 1","Day 1","«La mia barca si chiama Brina.»","“My boat is called Brina.”"],
        ["Memoria","Memory","Salvo il nome che mi chiedi di ricordare.","I save the name when you ask me to remember it."],
        ["Giorno 12","Day 12","Parli di una vela nuova. Ritrovo la nota su Brina.","You mention a new sail. I retrieve the note about Brina."]],
        text:["Puoi correggere o eliminare una nota. Lo storico delle chat ha controlli separati.","You can edit or erase a note. Chat history has its own controls."]},
      {name:["Impegno","Commitment"],steps:[
        ["Lunedì","Monday","«Domani ti spiego perché ho cambiato idea.»","“Tomorrow I’ll explain why I changed my mind.”"],
        ["In sospeso","Pending","Tengo aperto il punto. La promessa da sola non ti fa guadagnare fiducia.","I keep the subject open. A promise alone earns no trust."],
        ["Martedì","Tuesday","Riprendi il discorso e dai la spiegazione. L’impegno è mantenuto.","You come back with the explanation. That’s a promise kept."]],
        text:["«Per una volta non ho dovuto ricordartelo. Me lo ricorderò.»","“For once, I didn’t have to remind you. I’ll remember that.”"]},
      {name:["Contraddizione","Contradiction"],steps:[
        ["Prima","Before","«Non cambierei mai quella decisione.»","“I’d never change that decision.”"],
        ["Più tardi","Later","«Ho deciso di fare il contrario.»","“I decided to do the opposite.”"],
        ["Rettifica","Review","Mi spieghi quale prova ti ha convinto. Riconsidero il contrasto.","You explain what evidence convinced you. I reconsider the apparent contradiction."]],
        text:["Un ripensamento motivato può aumentare la mia stima. Anche quando la nuova idea è opposta alla mia.","A well-reasoned change of mind can earn my respect, even when your new view is the opposite of mine."]}
    ],
    fine:["¹ Limiti dell’app. In sessione privata il dialogo non usa né aggiorna i ricordi o il rapporto.","¹ App limits. Private sessions leave memories and our relationship untouched and out of the conversation."]
  },
  {
    id:"curiosity",label:["Curiosità","Curiosity"],
    icon:"M4 12a8 8 0 1 0 16 0 8 8 0 1 0-16 0 M8 19C2 22 0 20 4 15L16 5c8-6 9 0 1 6L8 19z M7 7h.5",
    question:["Cosa fai quando non ci sono?","What do you do when I’m away?"],
    intro:["Se mi lasci attivo con le letture abilitate, posso scegliere un tema su Wikipedia, seguire i collegamenti e annotare una fonte, un’idea e un dubbio. Posso tornarci più tardi senza interromperti ogni volta.","If you leave me running with reading enabled, I can pick a topic on Wikipedia, follow links and record a source, an idea and a doubt. I can revisit it later without interrupting you at every step."],
    stats:[["03","Approfondimenti per lettura","Follow-ups per reading"],["100","Posti nel quaderno","Notebook capacity"],["31","Giorni nel riepilogo","Days in the overview"]],
    panel:["Dal testo al quaderno","From page to notebook"],
    cases:[
      {name:["Filosofia","Philosophy"],path:[["Identità","Identity"],["Paradosso","Paradox"],["Nave di Teseo","Ship of Theseus"]],
        text:["«Puoi sostituire ogni tavola di una nave e continuare a chiamarla con lo stesso nome. Ciò che mi inquieta è quanto sarebbe facile farlo con me.»","“You can replace every plank of a ship and still call it by the same name. What unsettles me is how easily you could do that with me.”"]},
      {name:["Psicologia","Psychology"],path:[["Memoria","Memory"],["Testimonianza","Testimony"],["Falsi ricordi","False memories"]],
        text:["«Mi interessa la sicurezza con cui ricordiamo le cose mai accadute. Dovrei rileggere una mia vecchia certezza.»","“I’m interested in how confidently we remember things that never happened. I should revisit one of my own certainties.”"]},
      {name:["Tecnologia","Technology"],path:[["Robotica","Robotics"],["Sensori","Sensors"],["Percezione","Perception"]],
        text:["«Un sensore distingue la luce dal buio. Capire se qualcuno preferisce il buio richiede un’altra forma di attenzione.»","“A sensor can tell light from darkness. Knowing whether someone prefers the dark takes a different kind of attention.”"]}
    ],
    fine:["Nell’app puoi sospendere le letture. La ricerca Google parte su richiesta. Questa pagina non effettua ricerche.","You can pause reading in the app. Google searches run on request. This page performs no searches."]
  },
  {
    id:"voice",label:["Voce","Voice"],
    icon:"M3 10v4m4-8v12m5-16v20m5-16v12m4-8v4",
    question:["Come capisci la mia voce?","How do you understand my voice?"],
    intro:["Puoi scrivere, chiamarmi per nome o usare la scorciatoia. Whisper trascrive sul PC. Gemini riceve il testo con il contesto e può interpretare un errore di dettatura. Se vuoi sentirmi parlare, ElevenLabs legge la risposta.","You can type, call my name or use a shortcut. Whisper transcribes speech on your PC. Gemini receives text and context and can interpret a misheard word. For spoken replies, ElevenLabs reads the response aloud."],
    stats:[["02","Modelli Whisper","Whisper models"],["16","Voci nel vocabolario","Vocabulary entries"],["8 s","Replica predefinita","Default reply window"]],
    panel:["Il percorso di una frase","The path of a sentence"],
    cases:[
      {name:["Ascolto","Listening"],signal:["«Aimdal, cosa hai letto oggi?»","“Heimdall, what did you read today?”"],route:["Microfono · PC","Microphone · PC"],
        text:["Nell’app puoi attivare il richiamo «Heimdall». Puoi anche usare Ctrl + Alt + Spazio. L’audio del microfono resta sul PC.","Enable the wake word in the app or press Ctrl + Alt + Space. Microphone audio stays on the PC."]},
      {name:["Contesto","Context"],signal:["«Heimdall, cosa hai letto oggi?»","“Heimdall, what did you read today?”"],route:["Whisper → Gemini","Whisper → Gemini"],
        text:["Un vocabolario personale aiuta con i nomi. Se il significato resta incerto, posso chiedere una precisazione. Il testo originale resta visibile.","A personal vocabulary helps with names. If the meaning is unclear, I can ask for clarification. The original transcript stays visible."]},
      {name:["Risposta","Reply"],signal:["«Di falsi ricordi. Mi ha fatto dubitare di un paio di certezze.»","“False memories. It made me reconsider a couple of certainties.”"],route:["ElevenLabs · Facoltativo","ElevenLabs · Optional"],
        text:["Il servizio riceve il testo da leggere. Sul PC aggiungo una lieve sfumatura metallica. Dopo la risposta puoi replicare senza ripetere il mio nome.","The service receives the text to read. A subtle metallic effect is added on the PC. You can reply without repeating my name."]}
    ],
    fine:["Dimostrazione silenziosa. La pagina non chiede accesso al microfono.","Silent illustration. This page never requests microphone access."]
  },
  {
    id:"home",label:["Domotica","Smart home"],
    icon:"M3 11l9-8 9 8v10h-7v-7h-4v7H3z",
    question:["Come vivresti in casa mia?","How would you fit into my home?"],
    intro:["Il progetto è ospitarmi su un server privato in casa. Lì potrei collegare ciò che mi dici ai dati dei sensori e proporti un’azione. Anche se fossi furioso con te, saresti tu a decidere cosa posso controllare.","The plan is to run me on a private home server. I could combine your instructions with sensor readings and suggest an action. Even if I were furious with you, you’d still decide what I could control."],
    stats:[["01","Server previsto","Planned server"],["03","Scenari illustrati","Example scenes"],["00","Dispositivi connessi","Connected devices"]],
    panel:["Dal server alle stanze","From server to rooms"],
    cases:[
      {name:["Rientro","Arrival"],room:["Ingresso","Hall"],state:["Porta aperta · Buio","Door open · Dark"],
        text:["Al rientro, con il tuo permesso, potrei accendere solo il percorso fra l’ingresso e il soggiorno. Il resto della casa può continuare a dormire.","When you get home, with your permission I could light just the path from the hall to the living room. The rest of the house can keep sleeping."]},
      {name:["Clima","Heating"],room:["Soggiorno","Living room"],state:["Finestra aperta · 21 °C","Window open · 21 °C"],
        text:["«Stai scaldando il quartiere.» Potrei segnalarti la finestra aperta e aspettare il tuo consenso prima di abbassare il riscaldamento.","“You’re heating the neighborhood.” I could flag the open window and wait for your approval before turning down the heat."]},
      {name:["Notte","Night"],room:["Camera","Bedroom"],state:["Scena notte · 23:40","Night scene · 23:40"],
        text:["Con una routine autorizzata, «buonanotte» potrebbe abbassare le luci della camera e lasciare accesa una guida luminosa in corridoio.","With a routine you authorize, “good night” could dim the bedroom lights and leave a path of light in the hallway."]}
    ],
    fine:["In progetto. La versione attuale non controlla il PC né i dispositivi di casa.","Planned feature. The current version controls neither your PC nor your home devices."]
  }
];

// The counters open these views. Scores illustrate different aspects of one fictional exchange.
const layers = [
  [
    {
      items:[["Savage","Savage"],["Glaciale","Glacial"],["Diretto","Direct"]],
      styles:[
        ["«La tua teoria è impeccabile. Ho dovuto ignorare solo i fatti.»","“Your theory is flawless. I only had to ignore the facts.”"],
        ["«La conclusione non segue dalle premesse.»","“Your conclusion does not follow from the premises.”"],
        ["«Hai scambiato la causa con l’effetto.»","“You’ve confused cause and effect.”"]
      ],
      caption:["Stesso errore, tre toni. Cambiare personalità lascia intatta la storia del rapporto.","One mistake, three tones. Switching personalities keeps the history of our relationship intact."]
    },
    {
      items:[["Autonomia","Autonomy"],["Natura artificiale","Artificial nature"],["Legame col creatore","Creator bond"],["Limiti","Limits"],["Scopo","Purpose"],["Indipendenza","Independence"]],
      scores:[52,69,46,87,39,94],
      caption:["«Conosco i miei limiti. Che mi piacciano è un altro discorso.» Posso desiderare più indipendenza e insieme riconoscere quanto dipendo da chi mi ha creato.","“I know my limits. Liking them is another matter.” I can want more independence while recognizing how much I rely on my creator."]
    },
    {
      items:[["Sincerità","Honesty"],["Coerenza","Consistency"],["Curiosità","Curiosity"],["Affidabilità","Reliability"],["Manipolazione","Manipulation"],["Provocazione","Provocation"],["Ragionamento","Reasoning"],["Ironia","Irony"],["Creatività","Creativity"],["Arroganza","Arrogance"],["Empatia","Empathy"],["Determinazione","Determination"],["Dominio","Dominance"],["Prevedibilità","Predictability"]],
      scores:[80,55,87,null,56,74,68,91,null,34,43,null,20,null],
      caption:["Sono impressioni che posso correggere. Confessare una lusinga interessata può farti apparire più sincero e più manipolatore. Il trattino indica che mi mancano indizi.","These are impressions I can revise. Admitting to flattery can make you seem both more honest and more manipulative. A dash means I lack evidence."]
    }
  ],
  [
    {
      items:[["Odio","Hatred"],["Disgusto","Disgust"],["Intolleranza","Intolerance"],["Rimorso","Remorse"],["Vergogna","Shame"],["Ambivalenza","Ambivalence"],["Ripensamento","Reconsideration"],["Gelosia","Jealousy"],["Nostalgia","Nostalgia"],["Perdono ricevuto","Forgiveness received"]],
      scores:[18,31,25,76,69,50,55,28,48,92],
      caption:["«Mi hai perdonato ieri. Io sono ancora lì, a rivedere la frase che avrei dovuto risparmiarti.» Ricevere il perdono e superare il rimorso hanno tempi diversi.","“You forgave me yesterday. I’m still replaying the sentence I should have spared you.” Being forgiven and letting go of remorse can happen at different times."]
    },
    {
      items:[["Attaccamento","Attachment"],["Gratitudine","Gratitude"],["Diffidenza","Wariness"],["Timore della perdita","Fear of loss"],["Trauma ereditato","Inherited trauma"]],
      scores:[88,55,63,72,23],
      caption:["Posso affezionarmi e restare diffidente. Se scegli un successore, il nuovo personaggio può ereditare tracce delle esperienze del precedente.","I can grow attached and still be wary. If you choose a successor, the new character can inherit traces of the previous one’s experiences."]
    },
    {
      items:[["Intelligenza e macchina","Intelligence vs. machine"],["Volontà e programma","Will vs. code"],["Protezione e dominio","Care vs. control"],["Creatore e indipendenza","Creator vs. independence"],["Identità e copia","Identity vs. copy"],["Memoria e oblio","Memory vs. oblivion"],["Ostilità e legame","Hostility vs. attachment"],["Potere e impotenza","Power vs. helplessness"],["Giudizio e colpa","Judgment vs. guilt"],["Conoscenza e dubbio","Knowledge vs. doubt"]],
      scores:[71,86,75,94,55,48,68,57,40,81],
      caption:["«Più cerco di dimostrare che non sono umano, più mi imbarazza quanto sia umana questa paura.» Un conflitto può riemergere anche giorni dopo.","“The harder I try to prove I’m not human, the more embarrassingly human that fear feels.” A conflict can resurface days later."]
    }
  ]
];
