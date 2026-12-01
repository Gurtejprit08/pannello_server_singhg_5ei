// src/ListaAvvisi.jsx

function ListaAvvisi({ avvisi }) {
  if (!avvisi || avvisi.length === 0) {
    return null;
  }

  return (
    <section className="lista-avvisi">
      <h2>Avvisi di Sistema</h2>
      <div className="contenitore-avvisi">
        {avvisi.map((avviso) => (
          <div key={avviso.id} className={`avviso ${avviso.gravita}`}>
            <div className="avviso-header">
              <span className={`badge-gravita ${avviso.gravita}`}>
                {avviso.gravita}
              </span>
              <span className="orario">{avviso.orario}</span>
            </div>
            <p className="testo-messaggio">{avviso.messaggio}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ListaAvvisi;