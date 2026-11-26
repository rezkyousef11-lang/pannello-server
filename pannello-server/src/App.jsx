// src/App.jsx
import "./App.css";
import { sistema, servers, avvisi } from "./dati";
// Per la sfida (Richiesta 8), sostituisci la riga sopra con:
// import { sistema, servers, avvisi } from "./dati-blackout";

import {
  contaPerStato,
  cpuMedia,
  piuLento,
  trovaServer
} from "./calcoli";

import Intestazione from "./intestazione";
import Riepilogo from "./riepilogo";
import GrigliaServer from "./GrigliaServer";
import ServerInEvidenza from "./ServerInEvidenza";
import Avvisi from "./Avvisi";

export default function App() {
  const online = servers.filter(s => s.online).length;
  const cercato = "db-01";
  const serverTrovato = trovaServer(servers, cercato);

  return (
    <div className="pannello">
      <Intestazione
        nome={sistema.nome}
        aggiornato={sistema.aggiornato}
        online={online}
        totale={servers.length}
      />

      <Riepilogo
        ok={contaPerStato(servers, "ok")}
        attenzione={contaPerStato(servers, "attenzione")}
        critici={contaPerStato(servers, "critico")}
        offline={contaPerStato(servers, "offline")}
        mediaCpu={cpuMedia(servers)}
        lento={piuLento(servers)}
      />

      <GrigliaServer servers={servers} />

      <ServerInEvidenza cercato={cercato} server={serverTrovato} />

      <Avvisi elenco={avvisi} />
    </div>
  );
}

/*
 * RISPOSTE ALLE DOMANDE DELLA SFIDA (Richiesta 8):
 *
 * 1. Se dati-blackout.js avesse 7 server, nella griglia se ne vedrebbero comunque 6,
 *    perché GrigliaServer li richiama a mano da servers[0] a servers[5] (il settimo verrebbe ignorato).
 *    Se ne avesse 5, servers[5] varrebbe undefined e l'app andrebbe in crash (pagina bianca)
 *    non appena SchedaServer tentasse di destrutturare `server`.
 *
 * 2. L'idea è l'approccio dichiarativo (UI come funzione dei dati): i componenti descrivono
 *    come deve apparire l'interfaccia in base alle props ricevute. Cambiando i dati alla radice,
 *    il flusso unidirezionale propaga i nuovi valori e aggiorna tutto automaticamente.
 */