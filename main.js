// Classe base (abstração)
class Veiculo {
    constructor(marca, modelo) {
        this.marca = marca;
        this.modelo = modelo;
    }

    exibirInfo() {
        console.log(`Marca: ${this.marca}, Modelo: ${this.modelo}`);
    }
}

// Classe herdeira: Carro
class Carro extends Veiculo {
    constructor(marca, modelo, numeroPortas) {
        super(marca, modelo);
        this.numeroPortas = numeroPortas;
    }

    exibirInfo() {
        super.exibirInfo();
        console.log(`Número de portas: ${this.numeroPortas}`);
    }
}

// Classe herdeira: Moto
class Moto extends Veiculo {
    constructor(marca, modelo, cilindradas) {
        super(marca, modelo);
        this.cilindradas = cilindradas;
    }

    exibirInfo() {
        super.exibirInfo();
        console.log(`Cilindradas: ${this.cilindradas}`);
    }
}

// Instâncias
const carro1 = new Carro("Toyota", "Corolla", 4);
const moto1 = new Moto("Honda", "CB500", 500);
const moto2 = new Moto("Yamaha", "MT-03", 321);

// Exibindo informações
console.log("Carro:");
carro1.exibirInfo();

console.log("\nMoto 1:");
moto1.exibirInfo();

console.log("\nMoto 2:");
moto2.exibirInfo();
