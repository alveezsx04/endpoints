import { conection } from "../repository/conection.js";



export async function listarCarros() {
    const comando = `select * from tb_carro`;
    let [registros] = await conection.query(comando);
    return registros;
}

export async function consultarCarro(id) {
    const comando = `select * from tb_carro where id_carro = ?`;
    let [registros] = await conection.query(comando, [id]);
    return registros[0];
}

export async function filtrarcarro(nome) {
    const comando = `select * from tb_carro where ds_marca like ?`;
    let [registros] = await conection.query(comando, [nome]);
    return registros[0];
}

export async function inserirCarro(carro) {
    const comando = `
        insert into tb_carro (ds_marca, ds_modelo, nr_ano, vl_preco, img_carro, dt_inclusao)
        values (?, ?, ?, ?, ?, ?)
    `;
    let [info] = await conection.query(comando, [
        carro.ds_marca,
        carro.ds_modelo,
        carro.nr_ano,
        carro.vl_preco,
        carro.img_carro,
        carro.dt_inclusao
    ]);
    return info.insertId;
}


export async function alterarCarro(id, carro) {
    const comando = `
        update tb_carro
        set ds_marca = ?,
            ds_modelo = ?,
            nr_ano = ?,
            vl_preco = ?,
            img_carro = ?,
            dt_inclusao = ?
        where id_carro = ?
    `;
    await conection.query(comando, [
        carro.ds_marca,
        carro.ds_modelo,
        carro.nr_ano,
        carro.vl_preco,
        carro.img_carro,
        carro.dt_inclusao,
        id
    ]);
}


export async function deletarCarro(id) {
    const comando = `delete from tb_carro where id_carro = ?`;
    await conection.query(comando, [id]);
}
