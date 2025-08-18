import { conection } from "../repository/conection.js";


export async function ListarSalarios() {
    const comando = `select * from salarios`;
    let [registros] = await conection.query(comando);
    return registros;
}


export async function ConsultarSalarios(id) {
    const comando = `select * from salarios where id = ?`;
    let [registros] = await conection.query(comando, [id]);
    return registros[0];
}

export async function FiltrarSalario(nome) {
    const comando = `select * from salarios where nm_funcionario like ?`;
    let [registros] = await conection.query(comando, ['%' + nome + '%']);
    return registros;
}


export async function InserirSalario(novoSalario) {
    const comando = `
        insert into salarios (vl_salario, nm_funcionario, ds_cargo, dt_contratacao, nm_setor)
        values (?, ?, ?, ?, ?)
    `;

    let [info] = await conection.query(comando, [
        novoSalario.vl_salario,
        novoSalario.nm_funcionario,
        novoSalario.ds_cargo,
        novoSalario.dt_contratacao,
        novoSalario.nm_setor
    ]);

    return info.insertId;
}


export async function AlterarSalario(id, novosDados) {
    const comando = `
        update salarios
        set vl_salario = ?,
            nm_funcionario = ?,
            ds_cargo = ?,
            dt_contratacao = ?,
            nm_setor = ?
        where id = ?
    `;

    await conection.query(comando, [
        novosDados.vl_salario,
        novosDados.nm_funcionario,
        novosDados.ds_cargo,
        novosDados.dt_contratacao,
        novosDados.nm_setor,
        id
    ]);
}


export async function DeletarSalarios(id) {
    const comando = `delete from salarios where id = ?`;
    await conection.query(comando, [id]);
}
