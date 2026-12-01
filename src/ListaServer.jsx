import SchedaServer from "./SchedaServer";

function ListaServer({ servers }) {
  return (
    <section className="lista-server">
      <div className="griglia-server">
        {servers.map((server) => (
          <SchedaServer key={server.nome} server={server} />
        ))}
      </div>
    </section>
  );
}

export default ListaServer;