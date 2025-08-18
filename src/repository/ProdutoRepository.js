import { conection } from "./conection.js";

export async function ListarProduto() {
  const comando = `select  * from tb_produto`;

  let [registros] = await conection.query(comando);
  return registros;
}

export async function ConsultarProduto(id) {
  const comando = `select * from tb_produto
    where id_produto = ?`;

  let [registros] = await conection.query(comando, [id]);
  return registros[0];
}

export async function FiltrarProduto(nome) {
  const comando = `select * from tb_produto
    where nm_produto like ?`;

  let [registros] = await conection.query(comando, ["%" + nome + "%"]);
  return registros;
}

export async function InserirProduto(novoproduto) {
  let [resultados] = await conection.query(
    `INSERT INTO tb_produto (nm_produto, vl_preco, vl_preco_promocional, 
            bt_destaque, bt_promocao, bt_disponivel, qtd_estoque, ds_detalhes)   
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      novoproduto.nm_produto,
      novoproduto.vl_preco,
      novoproduto.vl_preco_promocional,
      novoproduto.bt_destaque,
      novoproduto.bt_promocao,
      novoproduto.bt_disponivel,
      novoproduto.qtd_estoque,
      novoproduto.ds_detalhes,
    ]
  );

  return resultados.insertId;
}

export async function AlterarProduto(id, novosDados) {
  const comando = `
        UPDATE tb_produto
           SET nm_produto = ?,
               vl_preco = ?,
               vl_preco_promocional = ?,
               bt_destaque = ?,
               bt_promocao = ?,
               bt_disponivel = ?,
               qtd_disponivel = ?,
               ds_detalhes = ?
         WHERE id = ?
    `;

  let [info] = await conection.query(comando, [
    novosDados.nm_produto,
    novosDados.vl_preco,
    novosDados.vl_preco_promocional,
    novosDados.bt_destaque,
    novosDados.bt_promocao,
    novosDados.bt_disponivel,
    novosDados.qtd_estoque,
    novosDados.ds_detalhes,
    id,
  ]);
}

export async function DeletarProduto(id) {
  const comando = `delete from tb_produto
    where id_produto = ?`;

  let info = await conection.query(comando, [id]);
}
