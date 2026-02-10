import { Produto } from "../model/Produto";
import { ProdutoRepository } from "../repository/ProdutoRepository";
import { Colors } from "../util/Colors";

export class ProdutoController implements ProdutoRepository {

    private listaProduto = new Array<Produto>();
    public id: number = 0;

    // Métodos do CRUD

    procurarPorId(id: number): void {
        const buscaProduto = this.buscarNoArray(id);

        if (buscaProduto !== null)
            buscaProduto.visualizar();
        else
            console.log(
                Colors.fg.red,
                `\nO Produto número ${id} nao foi localizado!`,
                Colors.reset
            );
    }

    listarTodos(): void {
        for (let produto of this.listaProduto) {
            produto.visualizar();
        }
    }

    cadastrar(produto: Produto): void {
        this.listaProduto.push(produto);
        console.log(
            Colors.fg.green,
            `\nO Produto número ${produto.id} foi cadastrado com sucesso!`,
            Colors.reset
        );
    }

    atualizar(produto: Produto): void {
        const buscaProduto = this.buscarNoArray(produto.id);

        if (buscaProduto !== null) {
            this.listaProduto[this.listaProduto.indexOf(buscaProduto)] = produto;
            console.log(
                Colors.fg.green,
                `\nO Produto número ${produto.id} foi atualizado com sucesso!`,
                Colors.reset
            );
        } else {
            console.log(
                Colors.fg.red,
                `\nO Produto número ${produto.id} nao foi encontrado!`,
                Colors.reset
            );
        }
    }

    deletar(id: number): void {
        const buscaProduto = this.buscarNoArray(id);

        if (buscaProduto !== null) {
            this.listaProduto.splice(this.listaProduto.indexOf(buscaProduto), 1);
            console.log(
                Colors.fg.green,
                `\nO Produto número ${id} foi deletado com sucesso!`,
                Colors.reset
            );
        } else {
            console.log(
                Colors.fg.red,
                `\nO Produto número ${id} nao foi localizado!`,
                Colors.reset
            );
        }
    }

    // Métodos Auxiliares
    

    public buscarNoArray(id: number): Produto | null {
        for (let produto of this.listaProduto) {
            if (produto.id === id) {
                return produto;
            }
        }
        return null;
    }

    public gerarId(): number {
        return ++this.id;
    }
}