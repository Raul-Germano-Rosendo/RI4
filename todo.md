# TODO - RI4: Construindo Módulos em JavaScript

## Objetivos Gerais
- Desenvolver um módulo ES6 para criação de objetos de Empresa, Cliente, Telefone e Endereço.
- Implementar testes do módulo com criação de instâncias e importação ES6.
- Gerar descrições da empresa e clientes.
- Publicar o módulo em uma plataforma de versionamento como GitHub.

## Parte 1: Desenvolvimento do Módulo ES6
- [ ] Criar arquivo `modulo.js` como módulo ES6.
- [ ] Implementar classe `Telefone`:
  - Sem atributos privados.
  - Construtor para inicializar atributos (ex: tipo, numero).
  - Métodos para retornar valores em caixa alta e baixa para cada atributo.
- [ ] Implementar classe `Endereco`:
  - Sem atributos privados.
  - Construtor para inicializar atributos (ex: rua, cidade, estado, cep).
  - Métodos para retornar valores em caixa alta e baixa para cada atributo.
- [ ] Implementar classe `Cliente`:
  - Atributo `cpf` privado (não pode mudar após criação).
  - Lista de telefones (pode crescer/diminuir).
  - Construtor para inicializar cpf, nome, endereco, etc.
  - Método getter para cpf.
  - Métodos para retornar valores em caixa alta e baixa para cada atributo.
  - Métodos para adicionar/remover telefones.
- [ ] Implementar classe `Empresa`:
  - Atributo `cnpj` privado (não pode mudar após criação).
  - Conjunto de clientes.
  - Construtor para inicializar cnpj, nome, endereco, etc.
  - Método getter para cnpj.
  - Métodos para retornar valores em caixa alta e baixa para cada atributo.
  - Métodos para adicionar clientes.
- [ ] Exportar todas as classes do módulo.

## Parte 2: Teste do Módulo
- [ ] Criar arquivo `teste.js` para testes.
- [ ] Importar o módulo ES6 (`modulo.js`).
- [ ] Criar uma instância de `Empresa` com:
  - Endereço.
  - Pelo menos dois telefones.
- [ ] Criar cinco instâncias de `Cliente`, cada um com:
  - Endereço.
  - Dois telefones.
- [ ] Adicionar os cinco clientes ao conjunto de clientes da empresa.

## Parte 3: Geração de Descrição
- [ ] Implementar método na `Empresa` para gerar descrição completa:
  - Descrição da empresa (nome, cnpj, endereco, telefones).
  - Lista de clientes com suas descrições (nome, cpf, endereco, telefones).
- [ ] No `teste.js`, chamar o método de descrição e exibir no console.

## Parte 4: Versionamento e Publicação
- [ ] Inicializar repositório Git no diretório do projeto.
- [ ] Criar repositório no GitHub.
- [ ] Adicionar arquivos ao Git.
- [ ] Commit e push para GitHub.
- [ ] Garantir que o módulo esteja disponível publicamente.

## Execução e Validação
- [ ] Executar `teste.js` com Node.js (usar flag --experimental-modules se necessário).
- [ ] Verificar se as descrições são geradas corretamente.
- [ ] Testar getters e métodos de caixa alta/baixa.
- [ ] Validar que atributos privados não podem ser alterados externamente.
