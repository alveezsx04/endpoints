import { conection } from "./conection.js";

export async function ListarLivro() {
  const comando = `select * from livros`;
  let [registros] = await conection.query(comando);
  return registros;
}

export async function ConsultarLivro(id) {
  const comando = `select * from livros
    where id = ?`;

  let [registros] = await conection.query(comando, [id]);
  return registros[0];
}

export async function FiltrarLivro(nome) {
  const comando = `select * from livros
    where titulo like ?`;

  let [registros] = await conection.query(comando, ["%" + nome + "%"]);
  return registros;
}

export async function InserirLivro(novoLivro) {
  const comando = `insert into livros (titulo, autor, ano_publicacao, genero, editora, preco)
    values (?, ?, ?, ?, ?, ?)`;

  let [info] = await conection.query(comando, [
    novoLivro.titulo,
    novoLivro.autor,
    novoLivro.ano_publicacao,
    novoLivro.genero,
    novoLivro.editora,
    novoLivro.preco
  ]);

  return info.insertId;
}

export async function AlterarLivro(novosDados, id) {
  const comando = `
        update livros
            set titulo = ?,
                autor = ?,
                ano_publicacao = ?,
                genero = ?,
                editora = ?,
                preco = ?
         where id = ?
    `;

  let [info] = await conection.query(comando, [
    novosDados.titulo,
    novosDados.autor,
    novosDados.ano_publicacao,
    novosDados.genero,
    novosDados.editora,
    novosDados.preco,
    id
  ]);
}

export async function DeletarLivro(id) {
    const comando = `delete from livros
    where id = ?`

    let info = await conection.query(comando, [id]);
}

