import { Produto } from "./Produto";

export class Revenda extends Produto{
    private _bebida: string;


    constructor(id: number, nome: string, tipo: number, preco: number, bebida: string) {
        super(id, nome, tipo, preco);
        this._bebida = bebida;
    }

    public get bebida(): string {
        return this._bebida;
    }

    public set bebida(value: string) {
        this._bebida = value;
    }

    public visualizar(): void {
        super.visualizar();
        console.log(`Bebida: ${this._bebida}`)
    }
}