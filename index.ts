// Classe Endereco
class Endereco {
    rua: string;
    numero: number;
    cidade: string;
    estado: string;

    constructor(rua: string, numero: number, cidade: string, estado: string) {
        this.rua = rua;
        this.numero = numero;
        this.cidade = cidade;
        this.estado = estado;
    }
}

// Classe Telefone
class Telefone {
    ddd: string;
    numero: number;
    tipo: string;

    constructor(ddd: string, numero: number, tipo: string) {
        this.ddd = ddd;
        this.numero = numero;
        this.tipo = tipo;
    }
}

// Classe Produto
class Produto {
    codigo: number;
    descricao: string;
    valor: number;

    constructor(codigo: number, descricao: string, valor: number) {
        this.codigo = codigo;
        this.descricao = descricao;
        this.valor = valor;
    }
}

// Classe Cliente
class Cliente {
    nome: string;
    cpf: number;
    data_nascimento: number;
    sexo: string;
    endereco: Endereco;
    telefones: Telefone[];

    constructor(
        nome: string,
        cpf: number,
        data_nascimento: number,
        sexo: string,
        endereco: Endereco,
        telefones: Telefone[]
    ) {
        this.nome = nome;
        this.cpf = cpf;
        this.data_nascimento = data_nascimento;
        this.sexo = sexo;
        this.endereco = endereco;
        this.telefones = telefones;
    }
}

// Classe Venda
class Venda {
    codigo: number;
    data: number;
    cliente: Cliente;
    produtos: Produto[];

    constructor(codigo: number, data: number, cliente: Cliente, produtos: Produto[]) {
        this.codigo = codigo;
        this.data = data;
        this.cliente = cliente;
        this.produtos = produtos;
    }

    calcularTotal(): number {
        let total = 0;

        for (let p of this.produtos) {
            total += p.valor;
        }

        return total;
    }
}