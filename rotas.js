import produtoController from './src/controller/ProdutoController.js'

export function adicionarRotas(api) {
    api.use(produtoController)
}