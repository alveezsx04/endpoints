import { conection } from "../repository/conection.js";


export async function listarHospitais() {
    const comando = `select * from tb_hospital`;
    let [registros] = await conection.query(comando);
    return registros;
}

export async function consultarHospital(id) {
    const comando = `select * from tb_hospital where id_hospital = ?`;
    let [registros] = await conection.query(comando, [id]);
    return registros[0];
}

export async function inserirHospital(hospital) {
    const comando = `
        insert into tb_hospital (nm_paciente, nmr_sala, nm_problema, nm_medico, bt_alta, dt_atendimento)
        values (?, ?, ?, ?, ?, ?)
    `;
    let [info] = await conection.query(comando, [
        hospital.nm_paciente,
        hospital.nmr_sala,
        hospital.nm_problema,
        hospital.nm_medico,
        hospital.bt_alta,
        hospital.dt_atendimento
    ]);
    return info.insertId;
}

export async function alterarHospital(id, hospital) {
    const comando = `
        update tb_hospital
        set nm_paciente = ?,
            nmr_sala = ?,
            nm_problema = ?,
            nm_medico = ?,
            bt_alta = ?,
            dt_atendimento = ?
        where id_hospital = ?
    `;
    await conection.query(comando, [
        hospital.nm_paciente,
        hospital.nmr_sala,
        hospital.nm_problema,
        hospital.nm_medico,
        hospital.bt_alta,
        hospital.dt_atendimento,
        id
    ]);
}

export async function deletarHospital(id) {
    const comando = `delete from tb_hospital where id_hospital = ?`;
    await conection.query(comando, [id]);
}
