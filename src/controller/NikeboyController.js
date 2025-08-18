import * as repo from '../repository/nikeboyRepository.js';
import { Router } from 'express';

const endpoint = Router();

endpoint.get('/nikeboys', async (req, resp) => {
    let registros = await repo.listarNikeboys();
    resp.send(registros);
});

endpoint.get('/nikeboys/:id', async (req, resp) => {
    let id = Number(req.params.id);
    let registro = await repo.consultarNikeboy(id);
    resp.send(registro);
});

endpoint.post('/nikeboys', async (req, resp) => {
    let nikeboy = req.body;
    let id = await repo.inserirNikeboy(nikeboy);
    resp.send({ novoID: id });
});

endpoint.put('/nikeboys/:id', async (req, resp) => {
    let id = Number(req.params.id);
    let nikeboy = req.body;
    await repo.alterarNikeboy(id, nikeboy);
    resp.send();
});

endpoint.delete('/nikeboys/:id', async (req, resp) => {
    let id = Number(req.params.id);
    await repo.deletarNikeboy(id);
    resp.send();
});

export default endpoint;
