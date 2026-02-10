import { Produto } from "./Produto";

export class FabricacaoPropria extends Produto {
    private _integral: boolean;

    constructor(
        id: number,
        nome: string,
        tipo: number,
        preco: number,
        integral: boolean
    ) {
        super(id, nome, tipo, preco);
        this._integral = integral;
    }

    public get integral(): boolean {
        return this._integral;
    }

    public set integral(value: boolean) {
        this._integral = value;
    }

    public visualizar(): void {
        super.visualizar();
        console.log(`Integral: ${this._integral ? "Sim" : "Nao"}`);
    }
}