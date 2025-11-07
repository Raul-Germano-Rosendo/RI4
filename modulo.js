// Módulo ES6 para criação de objetos Empresa, Cliente, Telefone e Endereço

export class Telefone {
    constructor(tipo, numero) {
        this.tipo = tipo;
        this.numero = numero;
    }

    // Métodos para caixa alta e baixa
    getTipoUpper() {
        return this.tipo.toUpperCase();
    }

    getTipoLower() {
        return this.tipo.toLowerCase();
    }

    getNumeroUpper() {
        return this.numero.toUpperCase();
    }

    getNumeroLower() {
        return this.numero.toLowerCase();
    }
}

export class Endereco {
    constructor(rua, cidade, estado, cep) {
        this.rua = rua;
        this.cidade = cidade;
        this.estado = estado;
        this.cep = cep;
    }

    // Métodos para caixa alta e baixa
    getRuaUpper() {
        return this.rua.toUpperCase();
    }

    getRuaLower() {
        return this.rua.toLowerCase();
    }

    getCidadeUpper() {
        return this.cidade.toUpperCase();
    }

    getCidadeLower() {
        return this.cidade.toLowerCase();
    }

    getEstadoUpper() {
        return this.estado.toUpperCase();
    }

    getEstadoLower() {
        return this.estado.toLowerCase();
    }

    getCepUpper() {
        return this.cep.toUpperCase();
    }

    getCepLower() {
        return this.cep.toLowerCase();
    }
}

export class Cliente {
    #cpf; // Atributo privado

    constructor(cpf, nome, endereco) {
        this.#cpf = cpf;
        this.nome = nome;
        this.endereco = endereco;
        this.telefones = [];
    }

    // Getter para cpf
    get cpf() {
        return this.#cpf;
    }

    // Métodos para adicionar/remover telefones
    adicionarTelefone(telefone) {
        this.telefones.push(telefone);
    }

    removerTelefone(index) {
        if (index >= 0 && index < this.telefones.length) {
            this.telefones.splice(index, 1);
        }
    }

    // Métodos para caixa alta e baixa
    getNomeUpper() {
        return this.nome.toUpperCase();
    }

    getNomeLower() {
        return this.nome.toLowerCase();
    }

    // Para endereco, delegar aos métodos do endereco
    // Para telefones, talvez um método para listar
}

export class Empresa {
    #cnpj; // Atributo privado

    constructor(cnpj, nome, endereco) {
        this.#cnpj = cnpj;
        this.nome = nome;
        this.endereco = endereco;
        this.telefones = [];
        this.clientes = [];
    }

    // Getter para cnpj
    get cnpj() {
        return this.#cnpj;
    }

    // Métodos para adicionar telefones e clientes
    adicionarTelefone(telefone) {
        this.telefones.push(telefone);
    }

    adicionarCliente(cliente) {
        this.clientes.push(cliente);
    }

    // Métodos para caixa alta e baixa
    getNomeUpper() {
        return this.nome.toUpperCase();
    }

    getNomeLower() {
        return this.nome.toLowerCase();
    }

    // Método para gerar descrição
    descrever() {
        let descricao = `Empresa: ${this.nome}\nCNPJ: ${this.cnpj}\nEndereço: ${this.endereco.rua}, ${this.endereco.cidade}, ${this.endereco.estado} - ${this.endereco.cep}\nTelefones:\n`;
        this.telefones.forEach((tel, index) => {
            descricao += `  ${index + 1}. ${tel.tipo}: ${tel.numero}\n`;
        });
        descricao += `Clientes:\n`;
        this.clientes.forEach((cliente, index) => {
            descricao += `  Cliente ${index + 1}: ${cliente.nome}\n  CPF: ${cliente.cpf}\n  Endereço: ${cliente.endereco.rua}, ${cliente.endereco.cidade}, ${cliente.endereco.estado} - ${cliente.endereco.cep}\n  Telefones:\n`;
            cliente.telefones.forEach((tel, idx) => {
                descricao += `    ${idx + 1}. ${tel.tipo}: ${tel.numero}\n`;
            });
        });
        return descricao;
    }
}
