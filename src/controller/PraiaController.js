import { ListarPraia } from '../repository/praiaRepository.js';
import { FiltrarPraia } from '../repository/praiaRepository.js';
import { ConsultarPraia } from '../repository/praiaRepository.js';
import { InserirPraia } from '../repository/praiaRepository.js';
import { AlterarPraia } from '../repository/praiaRepository.js';
import { DeletarPraia } from '../repository/praiaRepository.js';



import { Router } from 'express';
const endpoints = Router();



endpoints.get('/praia', async (req, resp) => {

    let registros = await ListarPraia();
    resp.send(registros)
})

endpoints.get('/praia/filtro', async (req, resp) =>{

    let nome = req.query.nome;
    let registros = await FiltrarPraia();


    resp.send(registros)
})

endpoints.get('/praia/:id', async (req, resp) =>{

    let id = Number(req.params.id);
    let registros = await ConsultarPraia(id)

    resp.send(registros)
})

endpoints.post('/praia', async (req, resp) =>{
    let novoPraia = req.body;

    let id = await InserirPraia(novoPraia)
    resp.send({ novoID: id})
})


endpoints.put('/praia/:id', async (req, resp) =>{
    let id = Number(req.params.id);
    let novasPraias = req.body;

    let resultados = await AlterarPraia(novasPraias, id);
    resp.send();
})

endpoints.delete('/praia/:id', async (req, resp) =>{
    let id = Number(req.params.id);
    
    await DeletarPraia(id);

    resp.send();
})

export default endpoints;