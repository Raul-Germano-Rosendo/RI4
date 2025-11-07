import { Empresa, Cliente, Telefone, Endereco } from './modulo.js';

// Criar empresa
const enderecoEmpresa = new Endereco('Rua das Empresas, 123', 'São Paulo', 'SP', '01234-567');
const empresa = new Empresa('12.345.678/0001-90', 'Tech Solutions Ltda', enderecoEmpresa);

// Adicionar telefones à empresa
const telEmpresa1 = new Telefone('Comercial', '(11) 1234-5678');
const telEmpresa2 = new Telefone('Suporte', '(11) 8765-4321');
empresa.adicionarTelefone(telEmpresa1);
empresa.adicionarTelefone(telEmpresa2);

// Criar cinco clientes
const clientes = [];
for (let i = 1; i <= 5; i++) {
    const enderecoCliente = new Endereco(`Rua do Cliente ${i}, ${i*10}`, 'São Paulo', 'SP', `012${i*10}-000`);
    const cliente = new Cliente(`123.456.789-0${i}`, `Cliente ${i}`, enderecoCliente);

    // Adicionar dois telefones por cliente
    const tel1 = new Telefone('Celular', `(11) 9${i}000-000${i}`);
    const tel2 = new Telefone('Residencial', `(11) 2${i}00-000${i}`);
    cliente.adicionarTelefone(tel1);
    cliente.adicionarTelefone(tel2);

    // Adicionar cliente à empresa
    empresa.adicionarCliente(cliente);
    clientes.push(cliente);
}

// Gerar e exibir descrição
console.log(empresa.descrever());
