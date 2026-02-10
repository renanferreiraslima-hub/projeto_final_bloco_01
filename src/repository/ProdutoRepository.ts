import { Produto } from "../model/Produto";

export interface ContaRepository{

    procurarPorNumero(ID: number): void;
    listarTodas(): void;
    cadastrar(produto: Produto): void;
    atualizar(produto: Produto): void;
    deletar(ID: number): void;

}