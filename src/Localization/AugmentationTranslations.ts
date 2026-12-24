import { AugmentationName, FactionName } from "@enums";
import { useCallback, useEffect, useState } from "react";
import { Settings, type Language } from "../Settings/Settings";
import { LanguageChanged } from "./Localization";

const augmentationInfoTranslations: Partial<Record<AugmentationName, string>> = {
  [AugmentationName.ADRPheromone1]:
    "Il corpo viene geneticamente modificato per produrre il feromone ADR-V1, un feromone artificiale scoperto dagli scienziati. Quando viene secreto, il feromone ADR-V1 suscita sentimenti di ammirazione e approvazione nelle altre persone.",
  [AugmentationName.ADRPheromone2]:
    "Il corpo viene geneticamente modificato per produrre il feromone ADR-V2, simile all'ADR-V1 ma più potente. Quando viene secreto, questo feromone suscita negli altri ammirazione, approvazione e rispetto.",
  [AugmentationName.ArtificialBioNeuralNetwork]:
    "Una rete composta da milioni di nanoprocessori è integrata nel cervello. Imita il modo in cui un cervello biologico risolve i problemi, con ogni nanoprocessore che agisce come un neurone di una rete neurale. Questi nanoprocessori eseguono calcoli molto più velocemente dei neuroni organici, permettendo di risolvere problemi più complessi in molto meno tempo.",
  [AugmentationName.ArtificialSynapticPotentiation]:
    "Al corpo viene iniettata una sostanza chimica che induce artificialmente il potenziamento sinaptico, ovvero il rafforzamento delle sinapsi. Ne conseguono capacità cognitive superiori.",
  [AugmentationName.BeautyOfAphrodite]:
    "Un erogatore di feromoni iniettato nel nervo toracodorsale. Emette un profumo gradevole che rende più disponibili le persone con cui si conversa.",
  [AugmentationName.BigDsBigBrain]:
    "Un chip che contiene la psiche del più grande BitRunner mai esistito. L'installazione di questa reliquia aumenta significativamente TUTTE le tue statistiche. Potrebbe però avere conseguenze impreviste sul benessere mentale dell'utente.",
  [AugmentationName.BionicArms]:
    "Braccia cibernetiche in plasteel e fibre di carbonio che sostituiscono completamente quelle organiche.",
  [AugmentationName.BionicLegs]:
    "Gambe cibernetiche in plasteel e fibre di carbonio che aumentano la velocità di corsa.",
  [AugmentationName.BionicSpine]:
    "La colonna vertebrale viene ricostruita con plasteel e fibre di carbonio. Può stimolare e regolare i segnali neurali che attraversano il midollo spinale, migliorando i sensi e la velocità di reazione. La «Bionic Spine» si interfaccia anche con tutti gli altri impianti «Bionic».",
  [AugmentationName.BitWire]:
    "Un piccolo impianto cerebrale che regola e migliora le capacità di calcolo del cervello.",
  [AugmentationName.BladeArmor]:
    "Un esoscheletro corazzato potenziato, progettato per le unità __FACTIONNAME_BLADEBURNERS__. Estremamente adattabile, protegge da traumi contundenti, perforanti, concussivi, termici, chimici ed elettrici. Migliora anche le capacità fisiche di chi lo indossa.",
  [AugmentationName.BladeArmorEnergyShielding]:
    "Potenzia l'armatura Tesla BLADE-51b con un sistema di propulsione al plasma in grado di proiettare un campo di forza protettivo.",
  [AugmentationName.BladeArmorIPU]:
    "Potenzia l'armatura Tesla BLADE-51b con un'unità di elaborazione delle informazioni basata su IA, progettata appositamente per analizzare dati e informazioni sugli Synthoid.",
  [AugmentationName.BladeArmorOmnibeam]:
    "Potenzia l'augmentation Unibeam dell'armatura Tesla BLADE-51b con un sistema a fibre multiple. L'arma combina più moduli laser a fibra in un unico raggio più potente, fino a 2000 MW.",
  [AugmentationName.BladeArmorPowerCells]:
    "Potenzia l'armatura Tesla BLADE-51b con celle energetiche ioniche, capaci di immagazzinare e utilizzare l'energia con maggiore efficienza.",
  [AugmentationName.BladeArmorUnibeam]:
    "Potenzia l'armatura Tesla BLADE-51b con un'arma laser al fluoruro di deuterio concentrato. La sua precisione permette di neutralizzare rapidamente le minacce riducendo al minimo le vittime.",
  [AugmentationName.BladeRunner]:
    "Un'augmentation cibernetica per il piede, creata appositamente per __FACTIONNAME_BLADEBURNERS__ durante la Rivolta dei Synthoid. La muscolatura organica del piede viene potenziata con matrici flessibili di nanotubi di carbonio controllate da servomotori intelligenti.",
  [AugmentationName.BladesSimulacrum]:
    "Un modulo avanzato di sfasamento della materia, impiantato nel tronco encefalico e nel cervelletto. Consente di proiettare e controllare un simulacro olografico a grande distanza. Le unità Bladeburner hanno trasformato questi ologrammi in armi da usare contro i Synthoid.",
  [AugmentationName.BrachiBlades]: "Lame retrattili di plasteel impiantate sotto la pelle del braccio.",
  [AugmentationName.CRTX42AA]:
    "Il gene CRTX42-AA viene iniettato nel genoma. Sintetizzato artificialmente, prende di mira la corteccia visiva e prefrontale, migliorando le capacità cognitive.",
  [AugmentationName.CashRoot]:
    "Una raccolta di risorse digitali salvate su un piccolo chip impiantato nel polso. Un piccolo connettore permette di collegarlo a un computer e caricare le risorse.",
  [AugmentationName.ChaosOfDionysus]:
    "Un impianto opto-occipitale che elabora i segnali visivi prima che vengano interpretati dal cervello.",
  [AugmentationName.CombatRib1]:
    "La gabbia toracica viene potenziata per rilasciare continuamente stimolanti nel flusso sanguigno, aumentando la capacità del sangue di trasportare ossigeno.",
  [AugmentationName.CombatRib2]:
    "Una versione migliorata dell'augmentation Combat Rib, con potenti stimolanti che aumentano concentrazione e resistenza, riducendo al contempo tempi di reazione e affaticamento.",
  [AugmentationName.CombatRib3]:
    "L'ultima versione dell'augmentation Combat Rib rilascia steroidi anabolizzanti avanzati che migliorano massa muscolare e prestazioni fisiche senza effetti collaterali.",
  [AugmentationName.CongruityImplant]:
    "Sviluppato da un pioniere della ricerca sul Grafting, questo impianto genera impulsi di stabilità che sembrano neutralizzare il virus Entropy.\n\nNota: per ragioni sconosciute, la lettera minuscola «v» sembra essere essenziale per il suo funzionamento.",
  [AugmentationName.CordiARCReactor]:
    "Nella cavità toracica viene installata una piccola camera che contiene e mantiene plasma di idrogeno. Il plasma genera energia tramite fusione nucleare, fornendo al corpo energia pulita in quantità illimitata.",
  [AugmentationName.CranialSignalProcessorsG1]:
    "La prima generazione dei Cranial Signal Processors, un insieme di microprocessori specializzati collegati ai neuroni del cervello. Questi chip elaborano i segnali neurali per eseguire rapidamente e automaticamente calcoli specifici, alleggerendo il lavoro del cervello.",
  [AugmentationName.CranialSignalProcessorsG2]:
    "La seconda generazione dei Cranial Signal Processors, un insieme di microprocessori specializzati collegati ai neuroni del cervello. Questi chip elaborano i segnali neurali per eseguire rapidamente e automaticamente calcoli specifici, alleggerendo il lavoro del cervello.",
  [AugmentationName.CranialSignalProcessorsG3]:
    "La terza generazione dei Cranial Signal Processors, un insieme di microprocessori specializzati collegati ai neuroni del cervello. Questi chip elaborano i segnali neurali per eseguire rapidamente e automaticamente calcoli specifici, alleggerendo il lavoro del cervello.",
  [AugmentationName.CranialSignalProcessorsG4]:
    "La quarta generazione dei Cranial Signal Processors, un insieme di microprocessori specializzati collegati ai neuroni del cervello. Questi chip elaborano i segnali neurali per eseguire rapidamente e automaticamente calcoli specifici, alleggerendo il lavoro del cervello.",
  [AugmentationName.CranialSignalProcessorsG5]:
    "La quinta generazione dei Cranial Signal Processors, un insieme di microprocessori specializzati collegati ai neuroni del cervello. Questi chip elaborano i segnali neurali per eseguire rapidamente e automaticamente calcoli specifici, alleggerendo il lavoro del cervello.",
  [AugmentationName.DataJack]:
    "Un impianto cerebrale che offre un'interfaccia per la comunicazione wireless diretta tra la memoria principale di un computer e la mente. Consente di accedere alla memoria del computer, modificarla ed eliminarla.",
  [AugmentationName.DermaForce]:
    "Pelle sintetica innestata sul corpo, composta da milioni di nanobot capaci di proiettare fasci di muoni ad alta densità e creare una barriera energetica attorno all'utente.",
  [AugmentationName.Eloquence]:
    "Un impianto neurale che migliora la capacità di entrare in sintonia con gli altri. Analizza e interpreta le emozioni delle persone vicine, aiutando a comprenderle e influenzarle.",
  [AugmentationName.EMS4Recombination]:
    "Una ricombinazione del DNA del gene EMS-4. Questa tecnica di ingegneria genetica fu usata sui Bladeburner durante la rivolta dei Synthoid per favorire vigilanza e concentrazione, sopprimere la paura, ridurre l'empatia e migliorare riflessi e memoria.",
  [AugmentationName.ENM]:
    "Un sottile dispositivo impiantato nel braccio, dotato di un modulo wireless capace di connettersi alle reti vicine. Una volta connesso, l'Embedded Netburner Module può acquisire ed elaborare tutto il traffico della rete. Da solo è poco utile, ma potenti aggiornamenti consentono di controllarne completamente il traffico.",
  [AugmentationName.ENMAnalyzeEngine]:
    "Installa l'Analyze Engine per l'Embedded Netburner Module: un cluster di CPU molto più potente del processore single-core integrato nel Netburner Module.",
  [AugmentationName.ENMCore]:
    "La libreria Core è un impianto che aggiorna il firmware dell'Embedded Netburner Module, consentendogli di generare dati propri sulla rete.",
  [AugmentationName.ENMCoreV2]:
    "La libreria Core V2 è un impianto che aggiorna il firmware dell'Embedded Netburner Module. Il firmware aggiornato permette di controllare le informazioni sulla rete reindirizzando il traffico, falsificando gli indirizzi IP e alterando i dati nei pacchetti.",
  [AugmentationName.ENMCoreV3]:
    "La libreria Core V3 è un impianto che aggiorna il firmware dell'Embedded Netburner Module. Il firmware aggiornato permette al modulo di inserire codice in modo trasparente nei dispositivi della rete.",
  [AugmentationName.ENMDMA]:
    "Questo impianto installa un controller DMA (Direct Memory Access) nell'Embedded Netburner Module. Il modulo può così inviare e ricevere dati direttamente dalla memoria principale dei dispositivi in rete.",
  [AugmentationName.EnhancedMyelinSheathing]:
    "I segnali elettrici inducono nel corpo una nuova forma artificiale di mielinogenesi, che produce guaine mieliniche sintetiche nel sistema nervoso. Queste guaine propagano i segnali neurali molto più rapidamente di quelle organiche, aumentando la velocità di elaborazione e migliorando le funzioni cerebrali.",
  [AugmentationName.EnhancedSocialInteractionImplant]:
    "Un impianto cranico che aiuta ad analizzare situazioni e interazioni sociali. Il sistema valuta fattori come espressioni facciali, linguaggio del corpo, tono e inflessione della voce per determinare la strategia migliore. Un software di deep learning apprende continuamente nuovi comportamenti e le risposte più efficaci.",
  [AugmentationName.EsperEyewear]:
    "Occhiali protettivi retrattili di grado balistico, progettati per le unità Bladeburner. Una montatura meccanica impiantata nell'orbita cranica si interfaccia con il cervello e permette di estrarre e ritrarre automaticamente gli occhiali. Proteggono da detriti, schegge, laser, lampi accecanti e gas. Integrano inoltre un chip programmabile per visualizzare un HUD in realtà aumentata e assistere nelle missioni sul campo.",
  [AugmentationName.FloodOfPoseidon]: "Un reticolatore VVD Transtinatium usato per il riconoscimento ottico-sterbing.",
  [AugmentationName.FocusWire]:
    "Un impianto cranico che contrasta la procrastinazione bloccando specifici percorsi neurali nel cervello.",
  [AugmentationName.Glib]:
    "Un impianto che, una volta attivato, fa apparire chi parla incredibilmente ragionevole e credibile agli ascoltatori per un'ora. Non richiede concentrazione, ma solo un comando verbale di attivazione. Inganna anche la maggior parte dei sistemi di rilevamento elettronico.",
  [AugmentationName.GoldenTongue]:
    "Un impianto uditivo che migliora la capacità di comunicare e persuadere. Un modello predittivo suggerisce le parole che il pubblico desidera sentire. È usato comunemente da dirigenti di alto livello e funzionari governativi.",
  [AugmentationName.GolemSerum]:
    "Un siero che migliora permanentemente molte capacità umane, tra cui forza, velocità, sistema immunitario ed efficienza mitocondriale. Fu sviluppato inizialmente dall'esercito cinese nel tentativo di creare super soldati.",
  [AugmentationName.GrapheneBionicArms]:
    "Un potenziamento dell'augmentation Bionic Arms. Le braccia protesiche vengono rinforzate con un materiale avanzato in grafene, diventando più resistenti e leggere.",
  [AugmentationName.GrapheneBionicLegs]:
    "Un potenziamento dell'augmentation Bionic Legs. Le gambe vengono fuse con il grafene, migliorando notevolmente la capacità di salto.",
  [AugmentationName.GrapheneBionicSpine]:
    "Un potenziamento dell'augmentation Bionic Spine. La colonna vertebrale viene fusa con il grafene, aumentandone la resistenza e potenziando tutte le funzioni corporee.",
  [AugmentationName.GrapheneBoneLacings]:
    "Il grafene viene innestato e fuso nella struttura scheletrica, aumentando la densità ossea e la resistenza alla trazione.",
  [AugmentationName.GrapheneBrachiBlades]:
    "Un potenziamento dell'augmentation BrachiBlades. Le lame retrattili vengono rinforzate con un materiale avanzato in grafene, diventando più resistenti e leggere.",
  [AugmentationName.HacknetNodeCPUUpload]:
    "L'architettura e i dettagli di progettazione della CPU di un Hacknet Node vengono caricati nel cervello. Ciò permette di progettare hardware e software personalizzati che ne migliorano le prestazioni.",
  [AugmentationName.HacknetNodeCacheUpload]:
    "L'architettura e i dettagli della cache della memoria principale di un Hacknet Node vengono caricati nel cervello. Ciò permette di progettare una cache hardware personalizzata più efficiente.",
  [AugmentationName.HacknetNodeCoreDNI]:
    "Installa nel braccio un'interfaccia neurale diretta capace di collegarsi a un Hacknet Node. Permette di accedere alla logica di elaborazione del nodo e modificarla tramite segnali elettrochimici.",
  [AugmentationName.HacknetNodeKernelDNI]:
    "Installa nel braccio un'interfaccia neurale diretta capace di collegarsi a un Hacknet Node. Permette di accedere al kernel del nodo e modificarlo tramite segnali elettrochimici.",
  [AugmentationName.HacknetNodeNICUpload]:
    "L'architettura e i dettagli della scheda di interfaccia di rete (NIC) di un Hacknet Node vengono caricati nel cervello. Ciò permette di progettare una NIC personalizzata più efficiente.",
  [AugmentationName.HemoRecirculator]:
    "Un impianto cardiaco che aumenta notevolmente la capacità del corpo di utilizzare e pompare il sangue in modo efficace.",
  [AugmentationName.HiveMind]: `Un impianto cerebrale sviluppato da ${FactionName.ECorp}. Non rivelano cosa faccia esattamente, ma promettono che migliorerà notevolmente le tue capacità.`,
  [AugmentationName.HuntOfArtemis]:
    "Un magneto-turboencabulator basato sulla tecnologia di Micha Eike Siemon, che aumenta la sensibilità elettromagnetica dell'utente.",
  [AugmentationName.KnowledgeOfApollo]:
    "Un dispositivo di ritenzione neodinica e di spoofing fjengeln basato su karmion -φ, con un effetto positivo netto sull'onda delta dell'impiantato.",
  [AugmentationName.HydroflameLeftArm]:
    "Il braccio sinistro di un leggendario BitRunner asceso oltre questo mondo. Proietta uno scudo energetico azzurro che protegge le parti interne esposte. Pur non avendo armi, la lega avanzata di tungsteno e titanio porta la forza dell'utente a livelli incredibili.",
  [AugmentationName.HyperionV1]:
    "Una coppia di mini cannoni al plasma impiantati nelle mani. Hyperion spara rapidamente dardi di plasma ad alta densità. È progettato contro nemici potenziati, poiché il plasma ionizzato interferisce con i sistemi elettrici delle Augmentation; l'elevata temperatura e la forza d'impatto lo rendono efficace anche contro gli altri nemici.",
  [AugmentationName.HyperionV2]:
    "Una coppia di mini cannoni al plasma impiantati nelle mani. Questa versione è più avanzata e potente del modello V1: consuma meno energia, è più precisa e spara dardi al plasma a velocità molto maggiori.",
  [AugmentationName.Hypersight]:
    "Un impianto oculare bionico che migliora la vista ben oltre i limiti umani. I circuiti integrati rilevano calore e movimento attraverso oggetti solidi, come le pareti, offrendo capacità simili alla visione a raggi X.",
  [AugmentationName.INFRARet]:
    "Un minuscolo chip posizionato dietro la retina, che permette di rilevare visivamente la radiazione infrarossa.",
  [AugmentationName.INTERLINKED]:
    "Un farmaco che induce una modifica del DNA nella matrice extracellulare (ECM) del corpo. Migliora il sostegno strutturale fornito dall'ECM, aumentando forza e resistenza.",
  [AugmentationName.LuminCloaking1]:
    "Un impianto cutaneo che rinforza la pelle con cellule sintetiche avanzate. Quando alimentate, queste cellule hanno un indice di rifrazione negativo e deviano la luce attorno al corpo, rendendo l'utente molto più difficile da vedere a occhio nudo.",
  [AugmentationName.LuminCloaking2]:
    "Una versione più avanzata dell'augmentation LuminCloaking-V1. Le cellule sintetiche dell'impianto, quando alimentate, deviano non solo la luce ma anche il calore, rendendo l'utente più resistente e furtivo.",
  [AugmentationName.Magnetism]:
    "Un impianto cranico che aumenta la forza attrattiva di chi lo indossa. (Nemmeno il suo inventore sa esattamente come funzioni.)",
  [AugmentationName.MightOfAres]:
    "Neuroni extraoculari prelevati da un antico maestro di arti marziali. Iniettarli permette di prevedere i movimenti del nemico.",
  [AugmentationName.NanofiberWeave]:
    "Nanofibre sintetiche vengono intrecciate nella matrice extracellulare della pelle tramite elettrofilatura, migliorandone la rigenerazione e l'omeostasi.",
  [AugmentationName.Neotra]:
    "Un farmaco tecno-organico avanzato, iniettato nel sistema scheletrico e tegumentario. Modifica permanentemente il DNA delle cellule cutanee e ossee, permettendo loro di ripararsi e ristrutturarsi.",
  [AugmentationName.NeuralAccelerator]:
    "Un microprocessore impiantato nel cranio che accelera l'elaborazione delle reti neurali biologiche.",
  [AugmentationName.NeuralRetentionEnhancement]:
    "Iniezioni chimiche modificano e rafforzano permanentemente i circuiti neuronali del cervello, migliorando la capacità di trattenere le informazioni.",
  [AugmentationName.Neuralstimulator]:
    "Un impianto cranico che stimola in modo intelligente determinate aree del cervello per migliorare le funzioni cognitive.",
  [AugmentationName.Neuregen]:
    "Un farmaco che modifica geneticamente i neuroni cerebrali, inducendoli a rigenerarsi e rafforzarsi continuamente.",
  [AugmentationName.NeuroFluxGovernor]:
    "Nanobot di adamantio non rilevabili vengono iniettati nel flusso sanguigno. Il NeuroFlux Governor monitora e regola ogni aspetto del corpo umano, governandolo e migliorando le prestazioni nella maggior parte delle azioni.",
  [AugmentationName.Neurolink]: `Un impianto cerebrale che crea un collegamento neurale diretto ad alta larghezza di banda tra la mente e i server dati di ${FactionName.BitRunners}, che, secondo quanto riferito, custodiscono il più grande archivio al mondo di strumenti e informazioni sull'hacking.`,
  [AugmentationName.NeuronalDensification]:
    "Il cervello viene riprogettato chirurgicamente per aumentarne la densità neuronale riducendo gli spazi tra i neuroni. Il corpo viene poi modificato geneticamente per incrementare la produzione e le capacità delle cellule staminali neurali.",
  [AugmentationName.NeuroreceptorManager]:
    "Un impianto cerebrale disposto attorno alle sinapsi, che gestisce con precisione l'attività e i livelli di diverse sostanze neurorecettrici e modula l'attività elettrica per ottimizzare la concentrazione e favorire il multitasking.",
  [AugmentationName.Neurotrainer1]:
    "Un impianto cranico decentralizzato che migliora la capacità di apprendimento. Milioni di nanobot vengono rilasciati nel cervello e si collegano a percorsi neurali diversi, migliorando la capacità di conservare e recuperare informazioni.",
  [AugmentationName.Neurotrainer2]:
    "Un impianto cranico decentralizzato che migliora la capacità di apprendimento. È una versione più potente di Neurotrainer I, ma non richiede Neurotrainer I come prerequisito.",
  [AugmentationName.Neurotrainer3]:
    "Un impianto cranico decentralizzato che migliora la capacità di apprendimento. È più potente di Neurotrainer I e Neurotrainer II, ma non richiede nessuno dei due come prerequisito.",
  [AugmentationName.NuoptimalInjectorImplant]:
    "Questo impianto per il torso inietta automaticamente integratori nootropici nel flusso sanguigno per migliorare la memoria, aumentare la concentrazione e potenziare altre funzioni cognitive.",
  [AugmentationName.NutriGen]:
    "Un generatore artificiale di nutrimento alimentato dal calore. Sintetizza glucosio, amminoacidi e vitamine e li distribuisce nel corpo, sfruttando l'energia che normalmente viene dispersa sotto forma di calore.",
  [AugmentationName.nextSENS]:
    "Il corpo viene riprogettato geneticamente per mantenere uno stato di senescenza trascurabile, impedendo il deterioramento dovuto all'età.",
  [AugmentationName.OmniTekInfoLoad]:
    "L'archivio di dati e informazioni di OmniTek viene caricato nel cervello, migliorando le capacità di programmazione e hacking.",
  [AugmentationName.OrionShoulder]:
    "Un'augmentation bionica per la spalla destra. La spalla ORION-MKIV potenzia forza e destrezza del braccio destro e lo protegge con una placcatura in grafene cristallizzato.",
  [AugmentationName.PCDNI]:
    "Installa nel braccio un'interfaccia neurale diretta compatibile con la maggior parte dei computer. Collegandosi tramite questo connettore, è possibile interagire con il computer usando i segnali elettrochimici del cervello.",
  [AugmentationName.PCDNINeuralNetwork]:
    "Un'installazione aggiuntiva che potenzia l'interfaccia neurale diretta per PC. Quando si è connessi a un computer, la rete neurale consente di usare la potenza di elaborazione del cervello per assisterlo nei calcoli.",
  [AugmentationName.PCDNIOptimizer]:
    "Un aggiornamento del sottomodulo dell'interfaccia neurale diretta per PC. Migliora le prestazioni dell'interfaccia e offre più opzioni di controllo sul computer collegato.",
  [AugmentationName.PCMatrix]:
    "Una «matrice di calcolo delle probabilità» viene installata nella corteccia frontale. Usa algoritmi matematici avanzati per individuare e calcolare rapidamente gli esiti statistici di quasi ogni situazione.",
  [AugmentationName.PhotosyntheticCells]:
    "I cloroplasti vengono aggiunti alle cellule staminali epidermiche e applicati al corpo tramite un innesto cutaneo. Le cellule risultanti generano energia e nutrimento sfruttando la luce solare.",
  [AugmentationName.PowerRecirculator]:
    "I nervi del corpo vengono collegati a nanocircuiti di polipirrolo, capaci di recuperare l'energia dispersa sotto forma di calore e convertirla nuovamente in energia utilizzabile.",
  [AugmentationName.Primer]:
    "Una base di conoscenze all'avanguardia, costruita interamente con logica ad aste nanotecnologiche, che addestra l'utente all'ingegneria sociale. Ritenuta una tecnologia rubata, la sua esistenza è rimasta segreta fino a poco tempo fa.",
  [AugmentationName.QLink]: `Un impianto cerebrale che si collega senza fili al supercomputer quantistico degli ${FactionName.Illuminati}, permettendo di accedere alla sua straordinaria potenza di calcolo.`,
  [AugmentationName.SNA]:
    "Un impianto cranico che influenza la personalità, migliorando le capacità di negoziazione nelle situazioni sociali.",
  [AugmentationName.SocialDynamo]:
    "Migliora le capacità di leadership e mentoring aumentando la consapevolezza delle dinamiche sociali. Non è un impianto vero e proprio, ma una serie di corsi e seminari tenuti da un famoso relatore di nome Denis.",
  [AugmentationName.SPTN97]:
    "Il gene SPTN-97 viene iniettato nel genoma. Sintetizzato artificialmente dalla DARPA per creare super soldati tramite modifiche genetiche, fu messo al bando nel 2056.",
  [AugmentationName.ShadowsSimulacrum]:
    "Un rudimentale ma funzionale modulo di sfasamento della materia, impiantato nel tronco encefalico e nel cervelletto. Sviluppato da organizzazioni criminali, permette di proiettare e controllare simulacri olografici a grande distanza, usati spesso per spionaggio e sorveglianza.",
  [AugmentationName.SmartJaw]:
    "Una mascella bionica dotata di hardware e software avanzati, in grado di analizzare e profilare la personalità altrui tramite immagini ottiche.",
  [AugmentationName.SmartSonar]:
    "Un impianto cocleare che aiuta a rilevare e localizzare i nemici sfruttando la propagazione del suono.",
  [AugmentationName.SpeechEnhancement]:
    "Un impianto neurale avanzato che migliora le capacità oratorie, rendendo più convincenti e gradevoli nelle conversazioni e migliorando le interazioni sociali.",
  [AugmentationName.SpeechProcessor]:
    "Un impianto cocleare con un computer integrato che analizza il parlato in ingresso. Ne esamina caratteristiche come tono e inflessione per cogliere segnali sottili e facilitare le interazioni sociali.",
  [AugmentationName.StaneksGift1]:
    "Allison «Mother» Stanek ti offre il suo dono: un'augmentation sperimentale impiantata alla base del collo. Permette di portare l'intero sistema oltre i limiti, modificandone attentamente la configurazione.",
  [AugmentationName.StaneksGift2]:
    "La prossima evoluzione è vicina: un'unione tra uomo e macchina, una sintesi superiore alla nascita dell'organismo umano. Il tempo trascorso con il dono ha permesso di abituarsi all'augmentation invasiva e al suo impatto sul corpo, riducendo al 5% la penalità alle statistiche.",
  [AugmentationName.StaneksGift3]:
    "La sintesi tra uomo e macchina non è nulla da temere: è il nostro destino. Diventerai più della somma delle nostre parti. Come Uno. Accogli il dono senza riserve e liberati del suo maledetto prezzo. La serenità porta tranquillità: non subirai più penalità alle statistiche.",
  [AugmentationName.SubdermalArmor]:
    "Il NEMEAN Subdermal Weave è una placcatura sottile e leggera in grafene che contiene un fluido dilatante. Impiantato sotto la pelle, è il sistema di difesa più avanzato mai creato. Il fluido, pur essendo leggero e sottile, arresta efficacemente i colpi perforanti e riduce i traumi contundenti. Il grafene attenua anche i danni da fuoco ed elettricità.",
  [AugmentationName.SynapticEnhancement]:
    "Un piccolo impianto cranico che stimola continuamente il cervello con deboli segnali elettrici, inducendo una maggiore attività sinaptica e migliorando le capacità cognitive.",
  [AugmentationName.SynfibrilMuscle]:
    "Le miofibrille dei muscoli vengono trattate con sostanze chimiche che reagiscono con le proteine e ne modificano la struttura. Il risultato sono muscoli più forti ed elastici. Gli scienziati hanno chiamato queste unità potenziate «sinfibrille».",
  [AugmentationName.SyntheticHeart]:
    "Questo cuore artificiale avanzato, realizzato in plasteel e grafene, pompa il sangue con maggiore efficienza rispetto a un cuore organico.",
  [AugmentationName.TITN41Injection]:
    "TITN è una serie di virus che modifica le sequenze del DNA umano nei geni che controllano la personalità. Il ceppo TITN-41 rende il soggetto più estroverso e socievole.",
  [AugmentationName.Targeting1]:
    "Un impianto cranico inserito nelle strutture dell'orecchio interno e nei nervi ottici. Regola e migliora equilibrio e coordinazione occhio-mano.",
  [AugmentationName.Targeting2]:
    "Questa versione potenziata dell'impianto «Augmented Targeting» mostra in realtà aumentata i punti deboli e i segni vitali delle minacce.",
  [AugmentationName.Targeting3]:
    "L'ultima versione dell'impianto «Augmented Targeting» permette anche di agganciare e tracciare le minacce.",
  [AugmentationName.TheBlackHand]:
    "Una mano bionica altamente avanzata. Oltre a potenziare forza e destrezza, la protesi integra hardware e firmware che permettono di connettersi ai dispositivi e hackerarli semplicemente toccandoli.",
  [AugmentationName.TheBrokenWings]:
    "Un'augmentation sperimentale che permette incredibili intuizioni e voli di fantasia. Creata da una figura misteriosa nota solo come «The Sculptor», appare come motivi metallici argentati sulla parte alta della schiena e sulle spalle. Viene assegnata a chi scopre i segreti del Labirinto. Installarla approfondirà l'oscurità...",
  [AugmentationName.TheBoots]:
    "Ispirato agli stivali alati della mitologia, questo impianto fornisce un'energia sociale inesauribile. Il suo enigmatico creatore, The Sculptor, non rivela come funzioni e borbotta solo di «liveware API». Viene assegnato a chi scopre i segreti del Labirinto. Installarlo approfondirà l'oscurità...",
  [AugmentationName.TheHammer]:
    "Questa augmentation unica permette di andare dritti al cuore della questione e rimuovere gli ostacoli che impediscono di raggiungere i propri obiettivi. Sembra un semplice emblema sull'avambraccio, ma la sua vera funzione è ignota. Si dice che sia uno degli strumenti di The Sculptor. Viene assegnata a chi scopre i segreti del Labirinto. Installarla approfondirà l'oscurità...",
  [AugmentationName.TheStaff]:
    "Questa augmentation scheletrica migliora notevolmente resistenza e salute. Si ispira al leggendario Staff of Medicine, donato a Dedalo per aver completato il Labirinto e considerato l'antenato di tutte le augmentation moderne. Viene assegnata a chi scopre i segreti del Labirinto. Installarla approfondirà l'oscurità...",
  [AugmentationName.TheLaw]:
    "Un impianto neurale avanzato che integra algoritmi di inferenza bayesiana nei processi decisionali del cervello. Migliora la capacità di valutare probabilità, prevedere risultati e adattare strategie in tempo reale, rendendo l'utente particolarmente persuasivo e sicuro nelle trattative e nelle interazioni sociali. Viene assegnato a chi scopre i segreti del Labirinto. Installarlo approfondirà l'oscurità...",
  [AugmentationName.TheSword]:
    "Un impianto neurale all'avanguardia che sfrutta l'induzione di Solomonoff per analizzare e prevedere schemi con precisione ineguagliabile. Aiuta a dedurre strategie ottimali e formulare argomentazioni convincenti, trasformando ogni interazione in un successo calcolato. La tecnica è talvolta detta «lightsaber di Solomonoff»: una versione più potente del rasoio di Occam. È l'ultima augmentation assegnata a chi scopre i segreti del Labirinto.",
  [AugmentationName.TheThread]:
    "Un sistema di filamenti neurali a fibre ottiche, semplice e cristallino, ispirato ai fili mitici con cui la principessa Arianna conquistò il Labirinto. Mentre molti eroi avevano fallito, lei usò il materiale più umile, il filo per calze, per trovare un percorso sicuro attraverso il Labirinto. Questo sistema a fibre ottiche è ormai sinonimo di logica passo dopo passo e percorsi guidati.",
  [AugmentationName.TheRedPill]: "È ora di lasciare la grotta.",
  [AugmentationName.TrickeryOfHermes]:
    "Una valvola pentadinamo-neurovascolare inserita nel legamento carpale, che migliora la destrezza.",
  [AugmentationName.UnstableCircadianModulator]:
    "Un'iniezione sperimentale di nanobot. La sua natura instabile produce risultati imprevedibili in base al ritmo circadiano.",
  [AugmentationName.VangelisVirus]:
    "Un virus simbiotico sintetico iniettato nel tessuto cerebrale umano. Il virus Vangelis intensifica i sensi e la concentrazione dell'ospite, migliorandone anche l'intuizione.",
  [AugmentationName.VangelisVirus3]:
    "Una versione migliorata di Vangelis, un virus simbiotico sintetico iniettato nel tessuto cerebrale umano. Oltre ai benefici del virus originale, accelera la guarigione e potenzia i riflessi.",
  [AugmentationName.WKSharmonizer]: `Una copia dell'armonizzatore WKS del leader MIA di ${FactionName.ShadowsOfAnarchy} inietta cellule a base di *Γ che forniscono un potenziamento generale al corpo.`,
  [AugmentationName.WiredReflexes]:
    "Potenziamenti nervosi sintetici vengono iniettati nelle principali parti del sistema nervoso somatico, accelerando la propagazione dei segnali neurali e aumentando la velocità dei riflessi.",
  [AugmentationName.WisdomOfAthena]:
    "Un impianto cerebrale connettivo per SASHA, specializzato nel riconoscimento di schemi e nella creazione di modelli predittivi.",
  [AugmentationName.Wit]:
    "Un impianto cerebrale connettivo che riduce notevolmente il tempo di reazione verbale. Permette di pensare e rispondere più rapidamente nelle trattative, avendo sempre l'ultima parola.",
  [AugmentationName.Xanipher]:
    "Una miscela di nanobot avanzati da ingerire. I nanobot inducono cambiamenti fisiologici e migliorano significativamente il funzionamento del corpo sotto ogni aspetto.",
  [AugmentationName.ZOE]:
    "L'Omnicerebrum Ënhancer di Zoë per le sleeve installa un omnicerebrum nella tua sleeve. È una simulazione quasi perfetta del cervello umano, che permette di sfruttare una maggiore varietà di augmentation. Ma dovresti saperlo, BitRunner: ne hai uno anche tu!",
};

const manualStatsTranslations: Partial<Record<AugmentationName, string>> = {
  [AugmentationName.BeautyOfAphrodite]:
    "Questa augmentation semplifica il minigioco Bribe indicando i percorsi errati.",
  [AugmentationName.BigDsBigBrain]: "Fornisce accesso a un potere inimmaginabile.",
  [AugmentationName.BladesSimulacrum]:
    "Questa augmentation permette di eseguire contemporaneamente le azioni Bladeburner e altre attività, come lavorare o commettere crimini.",
  [AugmentationName.ChaosOfDionysus]: "Questa augmentation semplifica il minigioco Backwards capovolgendo le parole.",
  [AugmentationName.CongruityImplant]:
    "Questa augmentation rimuove il virus Entropy e impedisce che possa colpirti di nuovo.",
  [AugmentationName.FloodOfPoseidon]:
    "Questa augmentation semplifica il minigioco Symbol matching indicando la scelta corretta.",
  [AugmentationName.HuntOfArtemis]:
    "Questa augmentation semplifica il minigioco Minesweeper mostrando la posizione di tutte le mine e mantenendola visibile.",
  [AugmentationName.KnowledgeOfApollo]:
    "Questa augmentation semplifica il minigioco Wire Cutting indicando i fili errati.",
  [AugmentationName.MightOfAres]:
    "Questa augmentation semplifica il minigioco Slash indicando quando la sentinella è distratta.",
  [AugmentationName.NeuroreceptorManager]:
    "Questa augmentation elimina la penalità per non concentrarsi su attività come lavorare per un'azienda o una fazione.",
  [AugmentationName.StaneksGift1]: "La sua natura instabile riduce tutte le statistiche del 10%.",
  [AugmentationName.StaneksGift2]: "La penalità del dono si riduce al 5%.",
  [AugmentationName.StaneksGift3]: "Il Dono di Stanek non comporta penalità.",
  [AugmentationName.TheBrokenWings]:
    "Questa augmentation aumenta di uno il limite dei collegamenti stasi, il carisma del 5%, l'agilità del 10% e i guadagni darknet del 30%.",
  [AugmentationName.TheBoots]:
    "Questa augmentation aumenta carisma e destrezza del 6% e la velocità di authentication e heartbleed del 20%.",
  [AugmentationName.TheHammer]:
    "Questa augmentation aumenta di uno il limite dei collegamenti stasi, la forza del 10%, il carisma del 7% e i guadagni darknet del 10%.",
  [AugmentationName.TheStaff]:
    "Questa augmentation aumenta di uno il limite dei collegamenti stasi e del 10% l'esperienza carisma, la difesa e i guadagni darknet.",
  [AugmentationName.TheLaw]:
    "Questa augmentation aumenta il carisma del 9%, la reputazione aziendale del 5% e i guadagni darknet del 15%.",
  [AugmentationName.TheSword]:
    "Questa augmentation aumenta del 10% carisma, hacking, guadagni darknet e reputazione aziendale.",
  [AugmentationName.TheThread]:
    "Migliora tutte le statistiche dell'1%. Il bonus aumenta di un ulteriore 1% additivo per ogni rocchetto di filo installato.",
  [AugmentationName.TrickeryOfHermes]:
    "Questa augmentation semplifica il minigioco Cheat Code mostrando quale carattere apparirà successivamente.",
  [AugmentationName.WKSharmonizer]:
    "Questa augmentation rende più semplici e produttive molte attività di infiltrazione: aumenta timer e ricompense e riduce i danni subiti.",
  [AugmentationName.WisdomOfAthena]:
    "Questa augmentation semplifica il minigioco Bracket rimuovendo tutte le parentesi quadre.",
  [AugmentationName.ZOE]:
    "Permette alle sleeve di beneficiare del Dono di Stanek, ma l'effetto è meno potente se se ne installano diverse.",
};

const augmentationUiTranslations: Record<string, string> = {
  Augmentations: "Potenziamenti",
  "Purchased Augmentations": "Augmentation acquistate",
  "Below is a list of all Augmentations you have purchased but not yet installed. Click the button below to install them.":
    "Qui trovi le Augmentation acquistate ma non ancora installate. Premi il pulsante qui sotto per installarle.",
  "WARNING: Installing your Augmentations resets most of your progress, including:":
    "ATTENZIONE: installare le Augmentation azzera gran parte dei progressi, tra cui:",
  "- Stats/Skill levels and Experience": "- Statistiche, livelli ed esperienza delle abilità",
  "- Money": "- Denaro",
  "- Scripts on every computer but your home computer": "- Gli script su tutti i computer tranne quello di casa",
  "- Cloud servers": "- Server cloud",
  "- Hacknet": "- Hacknet",
  "- Faction/Company reputation": "- Reputazione presso fazioni e aziende",
  "- Stocks": "- Azioni",
  "Installing Augmentations lets you start over with the perks and benefits granted by all of the Augmentations you have ever installed. Also, you will keep any scripts and RAM/Core upgrades on your home computer (but you will lose all programs besides NUKE.exe)":
    "Installare le Augmentation ti permette di ricominciare con i vantaggi di tutte quelle che hai installato. Manterrai gli script e gli aggiornamenti di RAM e core del computer di casa, ma perderai tutti i programmi tranne NUKE.exe.",
  "Installing will reset": "L'installazione azzererà:",
  "- money": "- il denaro",
  "- skill / experience": "- le abilità e l'esperienza",
  "- every server except home": "- tutti i server tranne quello di casa",
  "- factions and reputation": "- le fazioni e la reputazione",
  "- current work activity": "- l'attività lavorativa in corso",
  "You will keep:": "Manterrai:",
  "- All scripts on home": "- tutti gli script sul computer di casa",
  "- home ram and cores": "- la RAM e i core del computer di casa",
  "It is recommended to install several Augmentations at once.":
    "Ti consigliamo di installare più Augmentation contemporaneamente.",
  "'I never asked for this'": "'Non l'ho mai chiesto'",
  "Install Augmentations": "Installa le Augmentation",
  "It's always a good idea to backup/export your save!": "È sempre una buona idea esportare una copia del salvataggio!",
  "Backup Save": "Esporta salvataggio",
  "(+1 favor to all factions)": "(+1 favore a tutte le fazioni)",
  "Currently accumulated": "Donazioni raccolte finora:",
  "donations.": "donazioni.",
  "Bitburner blood donation community program": "Programma comunitario di donazione del sangue di Bitburner",
  "The blood donation program is a continuous real life event started on 2022-04-01. To participate, simply go donate blood, plasma, or platelets to a local organization and take a picture as proof (hide your personal information). Then, send the proof to hydroflame on reddit or discord.":
    "Il programma di donazione del sangue è un'iniziativa reale avviata il 2022-04-01. Per partecipare, dona sangue, plasma o piastrine a un'organizzazione locale e scatta una foto come prova (nascondi i tuoi dati personali). Poi inviala a hydroflame su Reddit o Discord.",
  "NeuroFlux Governor - Level": "NeuroFlux Governor - Livello",
  "The power of NeuroFlux Governor increases with blood donations from players in real life.":
    "La potenza di NeuroFlux Governor aumenta grazie alle donazioni di sangue effettuate dai giocatori.",
  "Learn more": "Scopri di più",
  here: "qui",
  "Entropy Virus - Level": "Virus Entropy - Livello",
  "Source Files": "File sorgente",
  Level: "Livello",
  "Level:": "Livello:",
  "Active level:": "Livello attivo:",
  "Installed Augmentations": "Augmentation installate",
  "Sorts the Augmentations alphabetically": "Ordina alfabeticamente le Augmentation",
  "Sort Alphabetically": "Ordina alfabeticamente",
  "Sorts the Augmentations based on when you acquired them (same as default)":
    "Ordina le Augmentation in base all'ordine di acquisizione (predefinito)",
  "Sort by Time of Acquisition": "Ordina per data di acquisizione",
  "No Augmentations have been installed yet": "Non hai ancora installato Augmentation",
  "Faction Augmentations": "Augmentation della fazione",
  "These are all of the Augmentations that are available to purchase from":
    "Queste sono tutte le Augmentation acquistabili da",
  "Augmentations are powerful upgrades that will enhance your abilities.":
    "Le Augmentation sono potenti potenziamenti che migliorano le tue capacità.",
  "The price of every Augmentation increases for every queued Augmentation and it is reset when you install them.":
    "Il prezzo di ogni Augmentation aumenta per ogni Augmentation in coda e si azzera quando le installi.",
  "This price multiplier increases for each": "Questo moltiplicatore del prezzo aumenta per ogni",
  "augmentation already purchased. The multiplier is NOT reset when installing augmentations.":
    "augmentation già acquistata. Il moltiplicatore NON si azzera quando installi le augmentation.",
  "Price multiplier:": "Moltiplicatore del prezzo:",
  "Reputation multiplier:": "Moltiplicatore della reputazione:",
  "Sort by Cost": "Ordina per costo",
  "Sort by Reputation": "Ordina per reputazione",
  "Sort by Default Order": "Ordina secondo l'ordine predefinito",
  "Sort by Purchasable": "Ordina per acquistabilità",
  Back: "Indietro",
  "Grafting Laboratory": "Laboratorio di grafting",
  "You find yourself in a secret laboratory, owned by a mysterious researcher.":
    "Ti trovi in un laboratorio segreto, di proprietà di un ricercatore misterioso.",
  "The scientist explains that they've been studying augmentation grafting, the process of applying augmentations without requiring a body reset.":
    "Lo scienziato spiega di aver studiato il grafting delle augmentation: il processo permette di applicarle senza dover azzerare il corpo.",
  "Through legally questionable connections, the scientist has access to a vast array of augmentation blueprints, even private designs. They offer to build and graft the augmentations to you, in exchange for both a hefty sum of money, and being a lab rat.":
    "Grazie a contatti dalla legalità discutibile, lo scienziato dispone di molti progetti di augmentation, anche privati. In cambio di una grossa somma e della tua disponibilità a fare da cavia, si offre di costruirle e innestartele.",
  "When grafting augmentations, prerequisites work the same way as usual. If an augmentation has prerequisites, you must buy, install or graft those prerequisites before you can graft the augmentation.":
    "Nel grafting, i prerequisiti funzionano come al solito. Se un'augmentation ne richiede altre, devi prima acquistarle, installarle o innestarle.",
  "Graft Augmentations": "Innesta Augmentation",
  "Prerequisites:": "Prerequisiti:",
  "Graft Augmentation (": "Innesta Augmentation (",
  "Cancelling grafting will": "Annullando il grafting,",
  not: "non",
  "save grafting progress, and the money you spent will": "salverai i progressi e il denaro speso",
  "be returned.": "ti verrà restituito.",
  "Additionally, grafting an augmentation will increase the potency of the Entropy virus.":
    "Inoltre, innestare un'augmentation aumenterà la potenza del virus Entropy.",
  "Time to Graft:": "Tempo necessario per il grafting:",
  "All augmentations owned": "Possiedi tutte le augmentation",
  "This Augmentation has the following pre-requisite(s):": "Questa Augmentation richiede i seguenti prerequisiti:",
  "Pre-requisites Owned": "Prerequisiti posseduti",
  "Missing ": "Mancano ",
  " pre-requisite(s)": " prerequisiti",
  "This Augmentation can only be acquired from the following source(s):":
    "Questa Augmentation è disponibile solo presso le seguenti fonti:",
  " faction": " (fazione)",
  "Certain ": "Alcune ",
  gangs: "bande",
  Grafting: "Grafting",
  "Would you like to purchase the ": "Vuoi acquistare l'Augmentation ",
  " Augmentation for": " al prezzo di",
  Purchase: "Acquista",
  Owned: "Preso",
  Buy: "Compra",
  "Filter augmentations": "Filtra le augmentation",
  "Entropy Virus": "Virus Entropy",
  "Entropy strength:": "Potenza di Entropy:",
  "All multipliers decreased by:": "Riduzione di tutti i moltiplicatori:",
  "(multiplicative)": "(moltiplicativa)",
  "When installed on an unconscious individual, augmentations are scanned by the body on awakening, eliminating hidden malware. However, grafted augmentations do not provide this security measure.":
    "Quando vengono installate su una persona incosciente, al risveglio il corpo analizza le augmentation ed elimina eventuali malware nascosti. Le augmentation innestate, però, non offrono questa protezione.",
  'Individuals who tested augmentation grafting have reported symptoms of an unknown virus, which persists even after a body reset. They\'ve dubbed it "Entropy". This virus seems to grow more potent with each grafted augmentation...':
    'Chi ha sperimentato il grafting ha riferito sintomi di un virus sconosciuto, che persiste anche dopo l\'azzeramento del corpo. Lo hanno chiamato "Entropy". Sembra diventare più potente a ogni augmentation innestata...',
  "You must be in New Tokyo to begin grafting an augmentation.":
    "Devi trovarti a New Tokyo per iniziare il grafting di un'augmentation.",
  "You do not have enough money.": "Non hai abbastanza denaro.",
  "You do not have the pre-requisites augmentations.": "Non possiedi le augmentation richieste come prerequisiti.",
  "You have not purchased any Augmentations to install!": "Non hai acquistato Augmentation da installare!",
};

export function translateAugmentationUI(english: string): string {
  return Settings.Language === "it" ? augmentationUiTranslations[english] ?? english : english;
}

export function translateAugmentationInstallDialog(augmentationList: string): string {
  if (Settings.Language !== "it") {
    return (
      "You slowly drift to sleep as scientists put you under in order to install the following Augmentations:\n" +
      augmentationList +
      "\nYou wake up in your home... you feel different..."
    );
  }
  return (
    "Ti addormenti lentamente mentre gli scienziati ti anestetizzano per installare le seguenti Augmentation:\n" +
    augmentationList +
    "\nTi risvegli a casa... ti senti diverso..."
  );
}

export function useAugmentationUITranslation(): (english: string) => string {
  const [language, setLanguage] = useState<Language>(Settings.Language);
  useEffect(() => LanguageChanged.subscribe(setLanguage), []);
  return useCallback(
    (english: string) => (language === "it" ? augmentationUiTranslations[english] ?? english : english),
    [language],
  );
}

export function translateAugmentationInfo(name: AugmentationName, english: string): string {
  if (Settings.Language !== "it") return english;
  return augmentationInfoTranslations[name] ?? english;
}

export function translateAugmentationStats(name: AugmentationName, english: string): string {
  if (Settings.Language !== "it") return english;
  const manualTranslation = manualStatsTranslations[name];
  if (manualTranslation) return manualTranslation;
  if (name === AugmentationName.HiveMind) {
    return english
      .replace(
        "Many hackers say that they can spoof money much better than normal after installing this augmentation.",
        "Molti hacker affermano di riuscire a falsificare il denaro molto meglio del normale dopo aver installato questa augmentation.",
      )
      .replace("A leaked document from ", "Un documento trapelato di ")
      .replace(" contains this weird message: ", " contiene questo strano messaggio: ");
  }
  const neuroFluxMatch = english.match(
    /^This special augmentation can be leveled up infinitely\. Each level of this augmentation increases MOST multipliers by 1% \(\+(.+?)\), stacking multiplicatively\.$/,
  );
  if (name === AugmentationName.NeuroFluxGovernor && neuroFluxMatch) {
    return `Questa augmentation speciale può salire di livello all'infinito. Ogni livello aumenta la MAGGIOR PARTE dei moltiplicatori dell'1% (+${neuroFluxMatch[1]}), con accumulo moltiplicativo.`;
  }

  const replacements: ReadonlyArray<readonly [string, string]> = [
    ["Effects:", "Effetti:"],
    ["exp for all skills", "esperienza per tutte le abilità"],
    ["all skills", "tutte le abilità"],
    ["combat skills", "abilità di combattimento"],
    ["hacking skill", "abilità di hacking"],
    ["strength skill", "forza"],
    ["defense skill", "difesa"],
    ["dexterity skill", "destrezza"],
    ["agility skill", "agilità"],
    ["charisma skill", "carisma"],
    ["combat exp", "esperienza di combattimento"],
    ["hacking exp", "esperienza di hacking"],
    ["strength exp", "esperienza di forza"],
    ["defense exp", "esperienza di difesa"],
    ["dexterity exp", "esperienza di destrezza"],
    ["agility exp", "esperienza di agilità"],
    ["charisma exp", "esperienza di carisma"],
    ["faster hack(), grow(), and weaken()", "hack(), grow() e weaken() più veloci"],
    ["hack() success chance", "probabilità di successo di hack()"],
    ["hack() power", "potenza di hack()"],
    ["grow() power", "potenza di grow()"],
    ["reputation from factions and companies", "reputazione presso fazioni e aziende"],
    ["reputation from factions", "reputazione presso le fazioni"],
    ["reputation from companies", "reputazione presso le aziende"],
    ["crime money", "guadagni dai crimini"],
    ["crime success rate", "probabilità di successo dei crimini"],
    ["work money", "guadagni dal lavoro"],
    ["hacknet production", "produzione Hacknet"],
    ["hacknet purchase cost", "costo di acquisto Hacknet"],
    ["hacknet level upgrade cost", "costo di potenziamento del livello Hacknet"],
    ["hacknet RAM upgrade cost", "costo di potenziamento della RAM Hacknet"],
    ["hacknet core upgrade cost", "costo di potenziamento dei core Hacknet"],
    ["Bladeburner Max Stamina", "resistenza massima Bladeburner"],
    ["Bladeburner Stamina gain", "recupero della resistenza Bladeburner"],
    ["Bladeburner Field Analysis effectiveness", "efficacia dell'analisi sul campo Bladeburner"],
    ["Bladeburner action success chance", "probabilità di successo delle azioni Bladeburner"],
    ["Start with ", "Inizia con "],
    [" after installing Augmentations.", " dopo aver installato le Augmentation."],
    ["Grants access to unimaginable power.", "Fornisce accesso a un potere inimmaginabile."],
  ];
  return replacements.reduce((text, [source, translation]) => text.replaceAll(source, translation), english);
}
