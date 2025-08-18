import { ListarAnime } from '../repository/animeRepository.js';
import { FiltrarAnime } from '../repository/animeRepository.js';
import { ConsultarAnime } from '../repository/animeRepository.js';
import { InserirAnime } from '../repository/animeRepository.js';
import { AlterarAnime } from '../repository/animeRepository.js';
import { DeletarAnime } from '../repository/animeRepository.js';



import { Router } from 'express';
const endpoints = Router();


endpoints.get('/anime', async (req, resp) => {

    let registros = await ListarAnime();
    resp.send(registros)
})

endpoints.get('/anime/filtro', async (req, resp) =>{

    let nome = req.query.nome;
    let registros = await FiltrarAnime();


    resp.send(registros)
})

endpoints.get('/anime/:id', async (req, resp) =>{

    let id = Number(req.params.id);
    let registros = await ConsultarAnime(id)

    resp.send(registros)
})


endpoints.post('/anime', async (req, resp) =>{
    let novoAnime = req.body;

    let id = await InserirAnime(novoAnime)
    resp.send({ novoID: id})
})

endpoints.put('/anime/:id', async (req, resp) =>{
    let id = Number(req.params.id);
    let novosAnimes = req.body;

    await AlterarAnime(id, novosAnimes);
    resp.send();
})

endpoints.delete('/anime/:id', async (req, resp) =>{
    let id = Number(req.params.id);
    
    await DeletarAnime(id);

    resp.send();
})

export default endpoints;