import { ListarLivro } from "../repository/livroRepository.js";
import { FiltrarLivro } from "../repository/livroRepository.js";
import { ConsultarLivro } from "../repository/livroRepository.js";
import { InserirLivro } from "../repository/livroRepository.js";
import { AlterarLivro } from "../repository/livroRepository.js";
import { DeletarLivro } from "../repository/livroRepository.js";
import { Router } from "express";
const endpoints = Router();


endpoints.get('/livro', async (req,resp) =>{
    let registros = await ListarLivro();
    resp.send(registros);
})

endpoints.get('/livro/filtro', async (req, resp) =>{
    let nome = req.query.nome;
    let registros = await FiltrarLivro(nome);


    resp.send(registros)
})

endpoints.get('/livro/:id', async (req, resp) =>{

    let id = Number(req.params.id);
    let registros = await ConsultarLivro(id)

    resp.send(registros)
})

endpoints.post('/livro', async (req, resp) =>{
    let novoLivro = req.body;

    let id = await InserirLivro(novoLivro)
    resp.send({ novoID: id})
})


endpoints.put('/livro/:id', async (req, resp) =>{
    let id = req.params.id;
    let novosLivros = req.body;

    let resultados = await AlterarLivro(novosLivros, id);
    resp.send(resultados);
})

endpoints.delete('/livro/:id', async (req, resp) =>{
    let id = Number(req.params.id);
    
    await DeletarLivro(id);

    resp.send();
})

export default endpoints;