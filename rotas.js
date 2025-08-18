import produtoController from './src/controller/ProdutoController.js'
import TenisController from './src/controller/TenisController.js'
import AlunoController from './src/controller/AlunoController.js'

export function adicionarRotas(api) {
    api.use(produtoController)
    api.use(TenisController)
    api.use(AlunoController)
}