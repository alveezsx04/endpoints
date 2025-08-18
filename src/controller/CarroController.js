import * as repo from '../repository/carroRepository.js';
import { Router } from 'express';

const endpoint = Router();


endpoint.get('/carros', async (req, resp) => {
    let registros = await repo.listarCarros();
    resp.send(registros);
});

endpoint.get('/carros/:id', async (req, resp) => {
    let nome = req.params.id;
    let registros = await repo.consultarCarro(nome);
    resp.send(registros)
});

endpoint.get('/carros/filtro', async (req, resp) => {
    let nome = req.query.nome;
    let registros = await repo.filtrarcarro(nome);
    resp.send(registros)
});


endpoint.post('/carros', async (req, resp) => {
    let carro = req.body;
    let id = await repo.inserirCarro(carro);
    resp.send({ novoID: id });
});


endpoint.put('/carros/:id', async (req, resp) => {
    let id = Number(req.params.id);
    let carro = req.body;
    await repo.alterarCarro(id, carro);
    resp.send();
});


endpoint.delete('/carros/:id', async (req, resp) => {
    let id = Number(req.params.id);
    await repo.deletarCarro(id);
    resp.send();
});

export default endpoint;
