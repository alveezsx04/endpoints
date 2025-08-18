import { conection } from "./conection.js";

export async function ListarAnime() {
  const comando = `select * from animes`;

  let [registros] = await conection.query(comando);
  return registros;
}

export async function ConsultarAnime(id) {
  const comando = `select * from animes
   where id = ?`;

  let [registros] = await conection.query(comando, [id]);
  return registros[0];
}

export async function FiltrarAnime(nome) {
  const comando = `select * from animes
    where nome like ?`;

  let [registros] = await conection.query(comando, ["%" + nome + "%"]);
  return registros;
}

export async function InserirAnime(novoAnime) {
  const comando = `insert into animes (nome, genero, episodios, ano_lancamento, estudio, avaliacao)
    values(?, ?, ?, ?, ?, ?)`;

  let [info] = await conection.query(comando, [
    novoAnime.nome,
    novoAnime.genero,
    novoAnime.episodios,
    novoAnime.ano_lancamento,
    novoAnime.estudio,
    novoAnime.avaliacao
  ]);
  return info.insertId;
}

export async function AlterarAnime(id, novosDados) {
  const comando = `
        update animes
            set nome = ?,
                genero = ?,
                episodios = ?,
                ano_lancamento = ?,
                estudio = ?,
                avaliacao = ?
         where id = ?
    `;

  let [info] = await conection.query(comando, [
    novosDados.nome,
    novosDados.genero,
    novosDados.episodios,
    novosDados.ano_lancamento,
    novosDados.estudio,
    novosDados.avaliacao,
    id,
  ]);
}

export async function DeletarAnime(id) {
  const comando = `delete from animes
    where id = ?`;

  let info = await conection.query(comando, [id]);
}
