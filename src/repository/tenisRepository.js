import { conection } from "./conection.js";

export async function ListarTenis() {
    const comando = `select * from tenis`

    let [registros] = await conection.query(comando)
    return registros;
}

export async function ConsultarTenis(id) {
    const comando =  `select * from tenis
        where id = ?`
    
        let [registros] = await conection.query(comando, [id])
        return registros[0];
}

export async function FiltrarTenis(nome) {
    const comando = `select * from tenis
    where nome like ?`

    let [registros] = await conection.query(comando, ['%'+nome+'%']);
    return registros;   
}

export async function InserirTenis(novoTenis) {
    const comando = `insert into tenis
    values (?, ?, ?, ?, ?, ?, ?)`

    let [info] = await conection.query(comando, [

        novoTenis.nome,
        novoTenis.marca,
        novoTenis.cor,
        novoTenis.tamanho,
        novoTenis.preco,
        novoTenis.categoria,
        novoTenis.estoque
    ]);

    return info.insertId;

}

export async function AlterarTenis(id, novosDados) {
    const comando = `
        UPDATE tb_produto
           SET nome = ?,
               marca = ?,
               cor = ?,
               tamanho = ?,
               preco = ?,
               categoria = ?,
               estoque = ?,
        WHERE id = ?
    `;

    let [info] = await conection.query(comando, [
        novosDados.nome,
        novosDados.marca,
        novosDados.cor,
        novosDados.tamanho,
        novosDados.preco,
        novosDados.categoria,
        novosDados.estoque,
        id
    ]);
}


export async function DeletarTenis(id) {
    const comando = `delete from tenis
    where id = ?`

    let info = await conection.query(comando, [id]);
}
