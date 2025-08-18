import { ListarTenis } from '../repository/tenisRepository.js';
import { FiltrarTenis } from '../repository/tenisRepository.js';
import { ConsultarTenis } from '../repository/tenisRepository.js';
import { InserirTenis } from '../repository/tenisRepository.js';
import { AlterarTenis } from '../repository/tenisRepository.js';
import { DeletarTenis } from '../repository/tenisRepository.js';
import { Router } from 'express';
const endpoints = Router();

endpoints.get('/tenis', async (req, resp) => {

    let registros = await ListarTenis();
    resp.send(registros)
})

endpoints.get('/tenis/filtro', async (req, resp) =>{

    let nome = req.query.nome;
    let registros = await FiltrarTenis();


    resp.send(registros)
})

endpoints.get('/tenis/:id', async (req, resp) =>{

    let id = Number(req.params.id);
    let registros = await ConsultarTenis(id)

    resp.send(registros)
})

endpoints.post('/tenis', async (req, resp) =>{
    let novoTenis = req.body;

    let id = await InserirTenis(novoTenis)
    resp.send({ novoID: id})
})



endpoints.put('/tenis', async (req, resp) =>{
    let id = Number(req.params.id);
    let novosTenis = req.body;

    await AlterarTenis(id, novosTenis);
    resp.send();
})

endpoints.delete('/tenis/:id', async (req, resp) =>{
    let id = Number(req.params.id);
    
    await DeletarTenis(id);

    resp.send();
})

export default endpoints;
