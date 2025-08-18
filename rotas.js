import produtoController from './src/controller/ProdutoController.js'
import CarrosController from './src/controller/CarroController.js'
import LivroController from './src/controller/LivroController.js'
import AnimeController from './src/controller/AnimeController.js'
import PraiaController from './src/controller/PraiaController.js'
export function adicionarRotas(api) {
    api.use(produtoController)
    api.use(CarrosController)
    api.use(LivroController)
    api.use(AnimeController)
    api.use(PraiaController)
}

