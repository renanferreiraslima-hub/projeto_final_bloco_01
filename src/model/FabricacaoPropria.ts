import { Produto } from "./Produto";

export class FabricacaoPropria extends Produto{
    private _integral: string;


	constructor(id: number, nome: string, tipo: number, preco: number, integral: string) {
        super(id, nome, tipo, preco);
		this._integral = integral;
	}

	public get integral(): string {
		return this._integral;
	}

	public set integral(value: string) {
		this._integral = value;
	}

    public visualizar(): void {
        super.visualizar();
        console.log(`Integral: ${this._integral}`)
    }
}