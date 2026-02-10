import { Produto } from "./Produto";

export class Revenda extends Produto {
    private _bebida: boolean;

    constructor(
        id: number,
        nome: string,
        tipo: number,
        preco: number,
        bebida: boolean
    ) {
        super(id, nome, tipo, preco);
        this._bebida = bebida;
    }

    public get bebida(): boolean {
        return this._bebida;
    }

    public set bebida(value: boolean) {
        this._bebida = value;
    }

    public visualizar(): void {
        super.visualizar();
        console.log(`Bebida: ${this._bebida ? "Sim" : "Nao"}`);
    }
}