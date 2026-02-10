import { Input } from './src/util/Input';
import { Colors } from './src/util/Colors';
import { formatarMoeda } from './src/util/Currency';
import { ProdutoController } from './src/controller/ProdutoController';
import { FabricacaoPropria } from './src/model/FabricacaoPropria';
import { Revenda } from './src/model/Revenda';

const produtoController = new ProdutoController();

const tipoProduto = ["Fabricacao Propria", "Revenda"];

export function main() {

    let opcao: number;
    criarProdutoTeste();

    while (true) {

        console.log(Colors.bg.black, Colors.fg.yellow,
            "*****************************************************");
        console.log("              PADARIA - ESTRELA DA VILA              ");
        console.log("*****************************************************");
        console.log("            1 - Criar Produto                        ");
        console.log("            2 - Listar todos os Produtos             ");
        console.log("            3 - Buscar Produto pelo ID               ");
        console.log("            4 - Atualizar Dados do Produto           ");
        console.log("            5 - Apagar Produto                       ");
        console.log("            0 - Sair                                 ");
        console.log("*****************************************************", Colors.reset);

        console.log("Entre com a opcao desejada: ");
        opcao = Input.questionInt("");

        if (opcao === 0) {
            console.log(Colors.fg.greenstrong, "\nPADARIA - ESTRELA DA VILA - A SUA MELHOR ESCOLHA");
            sobre();
            console.log(Colors.reset, "");
            process.exit(0);
        }

        switch (opcao) {
            case 1:
                criarProduto();
                keyPress();
                break;
            case 2:
                listarTodosProdutos();
                keyPress();
                break;
            case 3:
                buscarProdutoPorId();
                keyPress();
                break;
            case 4:
                atualizarProduto();
                keyPress();
                break;
            case 5:
                deletar();
                keyPress();
                break;
            default:
                console.log(Colors.fg.red, "Opcao inválida!", Colors.reset);
                keyPress();
        }
    }
}

function criarProduto(): void {

    const nome = Input.question("Digite o nome do Produto: ");

    const tipo = Input.keyInSelect(
        tipoProduto,
        "Selecione o tipo de Produto: ",
        { cancel: false }
    ) + 1;

    const preco = Input.questionFloat("Digite o preco do Produto: ");

    switch (tipo) {
        case 1:
            const integral =
                Input.question("O produto é integral? (S/N): ").toUpperCase() === "S";

            produtoController.cadastrar(
                new FabricacaoPropria(
                    produtoController.gerarId(),
                    nome,
                    tipo,
                    preco,
                    integral
                )
            );
            break;

        case 2:
            const bebida =
                Input.question("O produto é uma bebida? (S/N): ").toUpperCase() === "S";

            produtoController.cadastrar(
                new Revenda(
                    produtoController.gerarId(),
                    nome,
                    tipo,
                    preco,
                    bebida
                )
            );
            break;
    }
}

function listarTodosProdutos(): void {
    produtoController.listarTodos();
}

function buscarProdutoPorId(): void {
    console.log("Digite o Id do produto: ");
    const id = Input.questionInt("");
    produtoController.procurarPorId(id);
}

function atualizarProduto(): void {

    console.log("Digite o id do produto: ");
    const id = Input.questionInt("");

    const produto = produtoController.buscarNoArray(id);

    if (produto !== null) {

        let nome: string = produto.nome;
        const tipo: number = produto.tipo;
        let preco: number = produto.preco;

        console.log(`\nPreco atual: ${formatarMoeda(preco)}`);
        console.log("Digite o valor do novo preco: ");
        console.log("(Pressione ENTER para manter o valor atual)");
        preco = Input.questionFloat("", { defaultInput: preco });

        // ✅ CORREÇÃO — AGORA ATUALIZA NO CONTROLLER
        switch (tipo) {
            case 1:
                produtoController.atualizar(
                    new FabricacaoPropria(
                        id,
                        nome,
                        tipo,
                        preco,
                        (produto as FabricacaoPropria).integral
                    )
                );
                break;

            case 2:
                produtoController.atualizar(
                    new Revenda(
                        id,
                        nome,
                        tipo,
                        preco,
                        (produto as Revenda).bebida
                    )
                );
                break;
        }

    } else {
        console.log(Colors.fg.red, `O produto id ${id} não foi encontrado!`, Colors.reset);
    }
}

function deletar(): void {

    console.log("Digite o número do Produto: ");
    const id = Input.questionInt("");

    const conta = produtoController.buscarNoArray(id);

    if (conta !== null) {

        console.log(
            Colors.fg.whitestrong,
            `Tem certeza que deseja deletar o produto ID ${id} [y/n]?`,
            Colors.reset
        );

        const confirma = Input.keyInYNStrict("");

        if (confirma)
            produtoController.deletar(id);
        else
            console.log(Colors.fg.red, "Operacao cancelada!", Colors.reset);

    } else {
        console.log(Colors.fg.red, `O produto ${id} nao foi encontrado!`, Colors.reset);
    }
}

function keyPress(): void {
    console.log("\nPressione ENTER para continuar...");
    Input.prompt();
}

function criarProdutoTeste(): void {

    produtoController.cadastrar(new FabricacaoPropria(produtoController.gerarId(), 'Pao de Sal', 1, 0.5, false));
    produtoController.cadastrar(new FabricacaoPropria(produtoController.gerarId(), 'Pao Baguete', 1, 1.0, true));

    produtoController.cadastrar(new Revenda(produtoController.gerarId(), "Mortadela", 2, 25.00, false));
    produtoController.cadastrar(new Revenda(produtoController.gerarId(), "Coca-Cola", 2, 15.00, true));
}

function sobre(): void {
    console.log("\n*****************************************************");
    console.log("Projeto Desenvolvido por:");
    console.log("Renan Ferreira Soares de Lima");
    console.log("github.com/renanferreiraslima-hub");
    console.log("*****************************************************");
}

main();
