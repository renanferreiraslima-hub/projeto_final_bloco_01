import { formatarMoeda } from "../util/Currency";

export abstract class Produto{
   
    private _id: number;
    private _nome: string;
    private _tipo: number;
    private _preco: number;


	constructor(id: number, nome: string, tipo: number, preco: number) {
		this._id = id;
		this._nome = nome;
		this._tipo = tipo;
		this._preco = preco;
	}



    
	public get id(): number {
		return this._id;
	}


	public get nome(): string {
		return this._nome;
	}


	public get tipo(): number {
		return this._tipo;
	}


	public get preco(): number {
		return this._preco;
	}


	public set id(value: number) {
		this._id = value;
	}


	public set nome(value: string) {
		this._nome = value;
	}


	public set tipo(value: number) {
		this._tipo = value;
	}


	public set preco(value: number) {
		this._preco = value;
	}

        public visualizar(): void {

        let tipo: string;

        switch(this._tipo){
            case 1:
                tipo = "Fabricação Própria";
            break;
            case 2:
                tipo = "Revenda";
            break;
            default:
                tipo = "Tipo Inválido";
        }

        console.log("\n************************************");
        console.log("        DADOS DO PRODUTO            ");
        console.log("************************************");
        console.log(`ID: ${this._id}`);
        console.log(`Nome do produto: ${this._nome}`);
        console.log(`Tipo da conta: ${tipo}`);
        console.log(`Preço: ${formatarMoeda(this._preco)}`);
    }
}