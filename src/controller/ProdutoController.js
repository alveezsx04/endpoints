import * as repo from '../repository/ProdutoRepository.js'

import { Router } from 'express';
const endpoints = Router();

endpoints.get('/produto', async (req, resp) => {

    let registros = await repo.ListarProduto();
    resp.send(registros)
})

endpoints.get('/produto/filtro', async (req, resp) => {
    
    let nome = req.query.nome;
    let registros = await repo.FiltrarProduto(nome);
    

    resp.send(registros)
})

endpoints.get('/produto/:id', async (req, resp) => {
    
    let id = Number(req.params.id);
    let registros = await repo.ConsultarProduto(id)
    
    resp.send(registros)
})

endpoints.post('/produto', async (req, resp) => {
    
    let novoProduto = req.body;

    let id = await repo.InserirProduto(novoProduto)
    resp.send({ novoID: id})
})

endpoints.put('/produto/:id', async (req, resp) => {
    
    let id = Number(req.params.id)
    let novosProdutos = req.body;

    await repo.AlterarProduto(id, novosProdutos);
    resp.send();

})

endpoints.delete('/produto/:id', async (req, resp) => {

    let id = Number(req.params.id)

    await repo.DeletarProduto(id);

    resp.send();
})

export default endpoints;