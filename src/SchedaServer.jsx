import { statoServer } from "./calcoli";

function SchedaServer({ server }) {
  const stato = statoServer(server);

  return (
    <div className={`card ${stato}`}>
      <div className="card-header">
        <span className="nome-server">{server.nome}</span>
        <span className={`badge ${stato}`}>{stato}</span>
      </div>

      <div className="card-body">
        <p className="ip">
          {server.tipo} · {server.localita} · {server.ip}
        </p>

        <div className="metriche">
          <p>CPU: {server.online ? `${server.cpu}%` : "—"}</p>
          <p>Latenza: {server.online ? `${server.latenza} ms` : "—"}</p>
          <p>
            Servizi:{" "}
            {server.servizi && server.servizi.length > 0
              ? server.servizi.join(", ")
              : "nessuno"}
          </p>
          <p>
            Manutenzione:{" "}
            {server.manutenzione
              ? `${server.manutenzione.data}, ${server.manutenzione.motivo}`
              : "nessuna in programma"}
          </p>
        </div>
      </div>
    </div>
  );
}

export default SchedaServer;