import { conection } from "./conection.js";

export async function ListarPraia() {
  const comando = `select * from prainha`;

  let [registros] = await conection.query(comando);
  return registros;
}

export async function ConsultarPraia(id) {
  const comando = `select * from prainha
   where id_praias = ?`;

  let [registros] = await conection.query(comando, [id]);
  return registros[0];
}


export async function FiltrarPraia(nome) {
  const comando = `select * from prainha
    where nm_praia like ?`;

  let [registros] = await conection.query(comando, ["%" + nome + "%"]);
  return registros;
}



export async function InserirPraia(novaPraia) {
  const comando = `insert into prainha (nm_praia, nm_local, bl_destaque, tp_chegada, nt_avaliacao, tm_tamanho)
    values(?, ?, ?, ?, ?, ?)`;

  let [info] = await conection.query(comando, [
    novaPraia.nm_praia,
    novaPraia.nm_local,
    novaPraia.bl_destaque,
    novaPraia.tp_destaque,
    novaPraia.tp_chegada,
    novaPraia.nt_avaliacao,
    novaPraia.tm_tamanho
  ]);
  return info.insertId;
}


export async function AlterarPraia(novosDados, id) {
  const comando = `
        update prainha
            set nm_praia = ?,
                nm_local = ?,
                bl_destaque = ?,
                tp_chegada = ?,
                nt_avaliacao = ?,
                tm_tamanho = ?
         where id_praias = ?
    `;

  let [info] = await conection.query(comando, [
    novosDados.nm_praia,
    novosDados.nm_local,
    novosDados.bl_destaque,
    novosDados.tp_chegada,
    novosDados.nt_avaliacaoa,
    novosDados.tm_tamanho,
    id
  ]);
}


export async function DeletarPraia(id) {
  const comando = `delete from prainha
    where id_praias = ?`;

  let info = await conection.query(comando, [id]);
}
