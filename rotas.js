import produtoController from './src/controller/ProdutoController.js';
import SalariosController from './src/controller/SalariosController.js';
import CarroController from './src/controller/CarroController.js';
import HospitalController from './src/controller/HospitalController.js';
import NikeboyController from './src/controller/NikeboyController.js';

export function adicionarRotas(api) {
    api.use(produtoController);
    api.use(SalariosController);
    api.use(CarroController);
    api.use(HospitalController);
    api.use(NikeboyController);
}
