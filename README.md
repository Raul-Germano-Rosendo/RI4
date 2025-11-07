# RI4 - Construindo Módulos em JavaScript

Este projeto implementa um módulo ES6 para criação de objetos relacionados a empresas e clientes, conforme especificado na atividade RI4. O módulo inclui classes para `Telefone`, `Endereco`, `Cliente` e `Empresa`, com testes de funcionalidade.

## Estrutura do Projeto

- `modulo.js`: Módulo ES6 contendo as classes `Telefone`, `Endereco`, `Cliente` e `Empresa`.
- `teste.js`: Arquivo de teste que cria instâncias das classes e gera uma descrição da empresa e seus clientes.
- `todo.md`: Lista de tarefas e objetivos da atividade.
- `RI4.pdf`: Arquivo PDF com a descrição da atividade.

## Pré-requisitos

- Node.js instalado (versão 14 ou superior, para suporte a módulos ES6).
- Git (para versionamento).

## Como Executar

1. Clone o repositório:
   ```
   git clone https://github.com/Raul-Germano-Rosendo/RI4.git
   cd RI4
   ```

2. Execute o arquivo de teste:
   ```
   node --experimental-modules teste.js
   ```

   Isso irá criar uma empresa com endereço e telefones, adicionar cinco clientes com seus respectivos endereços e telefones, e imprimir uma descrição completa no console.

## Funcionalidades Implementadas

- **Telefone**: Classe sem atributos privados, com métodos para retornar valores em caixa alta e baixa.
- **Endereco**: Classe sem atributos privados, com métodos para retornar valores em caixa alta e baixa.
- **Cliente**: Classe com CPF privado (imutável), lista de telefones, métodos getters e para manipulação de telefones.
- **Empresa**: Classe com CNPJ privado (imutável), conjunto de clientes, métodos para adicionar clientes e gerar descrição completa.

## Exemplo de Saída

Ao executar `teste.js`, você verá uma saída no console descrevendo a empresa e seus clientes, incluindo endereços e telefones.

## Contribuição

Este projeto foi desenvolvido como atividade acadêmica. Para sugestões ou melhorias, abra uma issue no repositório.

## Licença

Este projeto é para fins educacionais.
