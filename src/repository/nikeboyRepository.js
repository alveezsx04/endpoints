import { conection } from "../repository/conection.js";


export async function listarNikeboys() {
    const comando = `select * from nikeboy`;
    let [registros] = await conection.query(comando);
    return registros;
}


export async function consultarNikeboy(id) {
    const comando = `select * from nikeboy where id_nikeboy = ?`;
    let [registros] = await conection.query(comando, [id]);
    return registros[0];
}


export async function inserirNikeboy(nikeboy) {
    const comando = `
        insert into nikeboy (tipo, marca, tamanho, cor, preco)
        values (?, ?, ?, ?, ?)
    `;
    let [info] = await conection.query(comando, [
        nikeboy.tipo,
        nikeboy.marca,
        nikeboy.tamanho,
        nikeboy.cor,
        nikeboy.preco
    ]);
    return info.insertId;
}


export async function alterarNikeboy(id, nikeboy) {
    const comando = `
        update nikeboy
        set tipo = ?,
            marca = ?,
            tamanho = ?,
            cor = ?,
            preco = ?
        where id_nikeboy = ?
    `;
    await conection.query(comando, [
        nikeboy.tipo,
        nikeboy.marca,
        nikeboy.tamanho,
        nikeboy.cor,
        nikeboy.preco,
        id
    ]);
}

// Deletar
export async function deletarNikeboy(id) {
    const comando = `delete from nikeboy where id_nikeboy = ?`;
    await conection.query(comando, [id]);
}
