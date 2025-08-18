import { conection } from "./conection.js";

export async function ListarAluno() {
    const comando = `select * from alunos`

    let [registros] = await conection.query(comando)
    return registros;
}

export async function  ConsultarAluno(id) {
    const comando = `select * from alunos
   where id = ?`

   let [registros] = await conection.query(comando, [id])
   return registros[0];
   
}

export async function FiltrarAluno(nome) {
    const comando = `select * from alunos
    where first_name like ?`

    let [registros] = await conection.query(comando, ['%'+nome+'%']);
    return registros;   
}

export async function InserirALuno(novoAluno) {
    const comando = `insert into alunos
    values(?, ?, ?, ?, ?, ?, ?)`
    
    let [info] = await conection.query(comando, [
        
        novoAluno.id,
        novoAluno.first_name,
        novoAluno.last_name,
        novoAluno.email,
        novoAluno.gender,
        novoAluno.salario,
        novoAluno.Cidade

    ]);
        return info.insertId;
}



export async function AlterarAluno(id, novosDados) {
    const comando = `
        upadate alunos
            set id = ?,
                first_name = ?,
                last_name = ?,
                email = ?,
                gender = ?,
                salario = ?,
                Cidade = ?
         where id = ?
    `;

    let [info] = await conection.query(comando, [
        novosDados.id,
        novosDados.first_name,
        novosDados.email,
        novosDados.gender,
        novosDados.last_name,
        novosDados.salario,
        novosDados.Cidade,
        id
    ]);
}

export async function DeletarAluno(id) {
    const comando = `delete from alunos
    where id = ?`

    let info = await conection.query(comando, [id]);
}

