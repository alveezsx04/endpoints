import { ListarAluno } from '../repository/alunoRepository.js';
import { FiltrarAluno } from '../repository/alunoRepository.js';
import { ConsultarAluno } from '../repository/alunoRepository.js';
import { InserirALuno } from '../repository/alunoRepository.js';
import { AlterarAluno } from '../repository/alunoRepository.js';
import { DeletarAluno } from '../repository/alunoRepository.js';



import { Router } from 'express';
const endpoints = Router();

endpoints.get('/aluno', async (req, resp) => {

    let registros = await ListarAluno();
    resp.send(registros)
})

endpoints.get('/aluno/filtro', async (req, resp) =>{

    let nome = req.query.nome;
    let registros = await FiltrarAluno();


    resp.send(registros)
})

endpoints.get('/aluno/:id', async (req, resp) =>{

    let id = Number(req.params.id);
    let registros = await ConsultarAluno(id)

    resp.send(registros)
})


endpoints.post('/aluno', async (req, resp) =>{
    let novoAluno = req.body;

    let id = await InserirALuno(novoAluno)
    resp.send({ novoID: id})
})

endpoints.put('/aluno', async (req, resp) =>{
    let id = Number(req.params.id);
    let novosAlunos = req.body;

    await AlterarAluno(id, novosAlunos);
    resp.send();
})


endpoints.delete('/aluno/:id', async (req, resp) =>{
    let id = Number(req.params.id);
    
    await DeletarAluno(id);

    resp.send();
})

export default endpoints;