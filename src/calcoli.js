// src/calcoli.js

export const SOGLIE = {
  attenzione: 70,
  critico: 90
};

export function statoServer(server) {
  if (!server.online) {
    return "offline";
  }
  if (server.cpu >= SOGLIE.critico) {
    return "critico";
  }
  if (server.cpu >= SOGLIE.attenzione) {
    return "attenzione";
  }
  return "ok";
}

export function contaPerStato(servers, stato) {
  return servers.filter(s => statoServer(s) === stato).length;
}

// --- NUOVE FUNZIONI DELLA SEZIONE 03 ---

export function cpuMedia(servers) {
  const online = servers.filter(s => s.online);
  if (online.length === 0) {
    return null;
  }
  const somma = online.reduce((acc, s) => acc + s.cpu, 0);
  return somma / online.length;
}

export function piuLento(servers) {
  const online = servers.filter(s => s.online);
  return online.reduce((lento, s) => {
    if (lento === null || s.latenza > lento.latenza) {
      return s;
    }
    return lento;
  }, null);
}

export function trovaServer(servers, nome) {
  return servers.find(s => s.nome === nome);
}