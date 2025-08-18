import * as repo from '../repository/salariosRepository.js';
import { Router } from 'express';

const endpoint = Router();


endpoint.get('/salarios', async (req, resp) => {
    let registros = await repo.ListarSalarios();
    resp.send(registros);
});


endpoint.get('/salarios/filtro', async (req, resp) => {
    let nome = req.query.nome;
    let registros = await repo.FiltrarSalario(nome);
    resp.send(registros);
});


endpoint.get('/salarios/:id', async (req, resp) => {
    let id = Number(req.params.id);
    let registros = await repo.ConsultarSalarios(id);
    resp.send(registros);
});


endpoint.post('/salarios', async (req, resp) => {
    let novoSalario = req.body;
    let id = await repo.InserirSalario(novoSalario);
    resp.send({ novoID: id });
});


endpoint.put('/salarios/:id', async (req, resp) => {
    let id = Number(req.params.id);
    let novoSalario = req.body;

    await repo.AlterarSalario(id, novoSalario);
    resp.send();
});


endpoint.delete('/salarios/:id', async (req, resp) => {
    let id = Number(req.params.id);
    await repo.DeletarSalarios(id);
    resp.send();
});

export default endpoint;
