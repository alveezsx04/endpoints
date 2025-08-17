import * as repo from '../repository/hospitalRepository.js';
import { Router } from 'express';

const endpoint = Router();

endpoint.get('/hospitais', async (req, resp) => {
    let registros = await repo.listarHospitais();
    resp.send(registros);
});

endpoint.get('/hospitais/:id', async (req, resp) => {
    let id = Number(req.params.id);
    let registro = await repo.consultarHospital(id);
    resp.send(registro);
});

endpoint.post('/hospitais', async (req, resp) => {
    let hospital = req.body;
    let id = await repo.inserirHospital(hospital);
    resp.send({ novoID: id });
});

endpoint.put('/hospitais/:id', async (req, resp) => {
    let id = Number(req.params.id);
    let hospital = req.body;
    await repo.alterarHospital(id, hospital);
    resp.send();
});

endpoint.delete('/hospitais/:id', async (req, resp) => {
    let id = Number(req.params.id);
    await repo.deletarHospital(id);
    resp.send();
});

export default endpoint;
