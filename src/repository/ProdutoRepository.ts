import { Produto } from "../model/Produto";

export interface ProdutoRepository{

    procurarPorId(ID: number): void;
    listarTodos(): void;
    cadastrar(produto: Produto): void;
    atualizar(produto: Produto): void;
    deletar(ID: number): void;

}