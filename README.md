# Documentação API REST

## 1 - Pesquisa

### 1.1 - O que é API?

- API é uma sigla para Application Programming Interface, ou em português, Interface de Programação de Aplicações. Uma API é um conjunto de protocolos que permite que dois softwares diferentes comuniquem-se entre si, e também troquem informações normalmente.
- Uma API é importante pois permite a comunicação entre duas plataformas distintas, facilitando o processo de troca de informações e criação de funções.
- Uma analogia a este sistema poderia ser vista como um adaptador de tomada, vejamos: Você comprou um notebook importado da Europa, porém, o conector de tomada do aparelho vem no padrão europeu, e a tomada da sua casa esta no padrão brasileiro; Você então compra um adaptador que permite a entrada da tomada padrão Europeu na tomada padrão Brasileira, permitindo comunicação, assim como API.

### 1.2 - O que é API REST?

- REST assim como API também é uma sigla, este significa Representational State Transfer, Transferência de Estado Representacional no português. REST é um estilo de arquitetura de software que define restrições e boas práticas na criação de serviços web. Não se trata exatamente de uma tecnologia, mas um modelo de como sistemas devem funcionar.
- Quando vemos uma API REST, vemos uma API que foi construida seguindo rigorosamente os princípios arquiteturais de REST. Uma API REST utiliza um protocolo ja existente da internet, o HTTP.

### 1.3 - O que é CRUD?

- CRUD assim como os dois outros exemplos a cima, é uma sigla: Create Read Update Delete - As quatro operações fundamentais que podem ser realizadas em qualquer gerenciador de dados.
#### C - Create: 
- Utiliza do Método HTTP POST para salvar informações no banco de dados.
#### R - Read:
- Utiliza do Método HTTP GET para visualizar os dados já salvos.
#### U - Update:
- Utiliza do Método HTTP PUT para modificar um dado já salvo.
#### D - Delete:
- Utiliza do Método HTTP DELETE para deletar um dado do banco de dados

### 1.4 - Protocolo HTTP

- HTTP serve de sigla para Hypertext Transfer Protocol, ou Protocolo de Transferência de Hypertexto no português. O HTTP é a base de toda comunicação da internet, funcionando num modelo de cliente-servidor:
    - O cliente (Navegador ou aplicativo) envia uma requisição, pedindo ou enviando dados ou informações. O servidor então processa esse pedido e envia uma resposta de volta ao cliente.
- Junto das respostas, o servidor sempre envia um Status Code, ou Código de Status. Se trata de um númerio de três digitos que possui a função de informar o resultado da requisição.

| Código | Nome | Significado | Quando Aparece |
| ------ | ---- | ----------- | -------------- |
|  200   |  OK  | A Requisição foi bem sucedida | Ao realizar uma Requisição GET que retorne as informações com sucesso |
|  201   | Created | A Requisição foi bem sucedida e um novo recurso foi criado | Ao realizar um POST bem sucedido, salvado no banco de dados |
|  400   | Bad Request | O servidor não entendeu a requisição | Ao realizar um POST com dados em branco ou errados |
|  404   | Not Found | O servidor não encontrou o dado requisitado | Ao tentar acessar uma rota inexistente |
|  500   | Internal Server Error | Ocorreu um erro no servidor | Ao perder conexão com o banco de dados |
|  401   | Unauthorized | A Requisição requere autentificação do usuário | Caso o projeto venha ganhar um sistema de Login e o Usuário fazer uma requisição sem estar logado

### 1.5 - O que é JSON?

- JSON é sigla para JavaScript Object Notation, ou Notação de Objetos JavaScript no português. É um formato de texto leve que serve para armazenar dados. Ele é independente de linguagem, ou seja, pode ser lido em Python, Java e quase todas outras linguagens modernas - Tendo um formato parecido com um dicionário, o que faz dele facil de ler para máquinas e pessoas.
- Por ser simples, se tornou o padrão para o API REST, substituindo padrões mais obsoletos como o XML que é mais pesado.
#### Exemplo de JSON (De acordo com o Projeto):
{ 
id: 66,
temperatura: 17,
umidade: 52,
hora: "09:34"
}

## 2 - Documentação dos Endpoints/Rotas

### 2.1 - Acessar informações via ID

![alt text](image.png)

- Se trata de um GET via ID da informação requisitada. Ex: /api/dados/1 - Você receberia as informações do ID 1.
#### Exemplo de Resposta de Sucesso:
- 200 OK
{
id: x,
temperatura: y,
umidade: z,
hora: "00:00"
}
#### Exemplo de Resposta de Erro:
- 404 Not Found
{
    "mensagem": "ID não encontrado!"
}

### 2.2 - Enviar dados novos para o Server

![alt text](image-1.png)

- Se trata de um POST que aceita apenas as informações completas (Temperatura, Umidade e Hora) e cria um ID automático para a informação recebida.
#### Exemplo de Resposta de Sucesso:
- 201 Created
{
    "mensagem": "Dados enviados com sucesso!",
    "dados": {
        id: x,
        temperatura: y,
        umidade: z,
        hora: "00:00"
    }
}
#### Exemplo de Resposta de Erro:
- 400 Bad Request
{
    "mensagem": "Dados incompletos | Verifique e tente novamente!"
}

### 2.3 - Apagar dados existentes do Server

![alt text](image-2.png)

- Se trata de um DELETE que aceita apagar apenas dados já existentes ou registrados nele via ID do dado registrado/existente.
#### Exemplo de Resposta de Sucesso:
- 200 OK
{
    "mensagem": "Dados excluidos com sucesso!"
}
#### Exemplo de Resposta de Erro:
- 404 Not Found
{
    "mensagem": "Não é possível deletar um dado inexistente!"
}

### 2.4 - Atualização de dados existentes do Server

![alt text](image-3.png)

- Se trata de um PUT que aceita apenas atualizar dados já existentes ou registrados nele via ID do dado registrado/existente, também não aceita informações faltando.
#### Exemplo de Resposta de Sucesso:
- 200 OK
{
    "mensagem": "Dados atualizados com sucesso!"
}
#### Exemplo de Resposta de Erro:
- 404 Not Found
{
    "mensagem": "Não é possível atualizar um dado inexistente!"
}

## 3 - Diagrama da Arquitetura

![alt text](image-4.png)

- Aqui o Diagrama da funcionalidade do Sistema, feito via draw.io

## 4 - Como Rodar e Reflexão Final

### 4.1 - Como Rodar

- Para que a API funcione em sua máquina, é necessário que você tenha o node.js instalado, ele permite que o código em JavaScipt rode em seu sistema operacional de forma direta. Você também precisará baixar ou clonar o repositório para o seu computador e abrir a pasta principal no seu terminal ou editor de código de preferência (Recomendo VS Code, foi feito utilizando o mesmo).
- Após isso, certifique-se de que esta na pasta correta e digite o código "npm install". Após isso o Node ira ler o package.json e ira baixar todas dependências necessárias. Após o fim do download, você pode utilizar o código "node server.js" - Caso o servidor tenha rodado com sucesso, ira aparecer a mensagem "O servidor esta rodando na porta 3000".
- Para testar as funcionalidades, eu utilizo o Postman (Você pode usar outros softwares, particularmente uso o Postman). Após abrir o Postman, crie uma nova requisição e selecione o método que desejar (POST, GET, PUT, DELETE...) e coloque a URL "http://localhost:3000/api/dados/:id" (PS: O ":id" requere um número específico). Na aba body, selecione raw e JSON, dependendo do método escolhido o procedimento pode ser diferente, mas nada muito diferente, irei especificar o do POST:
     - Após selecionar raw e JSON utilizando POST, você deve inserir as informações necessárias para aplicar o POST, desta maneira:
     "{
        temperatura: x,
        umidade: y,
        hora: "00:00"
     }"
    - Aperte o botão Send, se aparecer a mensagem com código 201, a API esta rodando com sucesso!

### 4.2 - Tecnologias Usadas

- **Node.js ->** Permite rodar a linguagem JavaScript no servidor em vez de rodar apenas nos navegadores.
- **Express.js ->** Um framework leve para node.js, facilita a criação das rotas, gerencia as requisições e respostas HTTP.
- **JavaScript ->** Linguagem de programação que utilizada para escrever todo o código.
- **Postman ->** Software de testes API que atua como cliente, simula e testa os métodos GET, POST, PUT e DELETE.

### 4.3 - Reflexão Final

- Nessa atividade, gostei de fazer tudo em geral. Não tive muitas dificuldades na escrita do código, nos testes do Postman, nem na escrita do README (Claro, durante a escrita do código e testes do Postman alguns erros acontecem, mas nada extraordinário). A unica "dificuldade" que tive foi utilizar o draw.io para criar o Diagrama, uma leve dificuldade em compreender as funções do programa (Principalmente a das cores que as vezes mudavam sozinhas), mas como disse, nada extraordinario.

# Obrigado por ler!