# Aplicação WEB do SUSHIMAN

## Execução do Código
### Para executar o código basta usar o comando: 
* docker compose up 
### Para ele buildar os containeres junto de executar o projeto, é só adicionar a flag --build:
* docker compose up --build 
### Para a execução não obstruir e ocupar o terminal, é só adicionar a flag -d:
* docker compose up -d --build

### Para encerrar o container:
* docker compose down

# Em desenvolvimento o projeto pode ser acessado pela rota localhost:8080

# Para rodar os testes:
* docker compose exec backend python manage.py test

# Migrações
Ao clonar o repositório, basta fazer o comando:
docker compose exec backend python manage.py migrate

## Versionamento & Branchs
com o comando:
* git switch -c 'nome-da-branch'

você altera a branch
depois só fazer os comandos normais:
* git add .
* git commit -m 'Mensagem'

e finalizar com um:

* git push -u origin 'nome-da-branch'

Comando para verificar todas as branchs para serem apagadas:
* git for-each-ref --format="%(refname:short)" refs/heads/ | Where-Object { $_ -ne "main" }

Comando para apagar todas as branchs que foram listadas com o comando de cima:
* git for-each-ref --format="%(refname:short)" refs/heads/ | Where-Object { $_ -ne "main" } | ForEach-Object { git branch -D $_ }

Com esses comandos, a branch main não será apagada.


## Configuração

Configurei o settings.py do django já para usar o banco de dados criado no container docker. Configurei o nginx, fiz os dockerfiles do django e do next. Fiz o docker-compose do projeto em dois arquivos, .yml para ambiente de desenvolvimento e .prod.yml para ambiente de produção.
Comfigurei o sistema de logging do django para salvar e fazer rotação de arquivos de logs. Deixei pronto .env.examples com algumas explicações do que colocar em cada variável.
* Já deixei pronta a arquitetura de hierarquia de componentes com as pastas atoms, molecules, organisms e pages.
* Também deixei criado o app accounts que ficará responsável por lidar com o usuário
* App inventory criado para lidar com tudo referente a estoque
* App products para lidar com a tabela Produto, a qual alimentará o catálogo do site
* App orders, esse app vai lidar com os pedidos dos clientes

# Arquitetura

O Projeto é divido em NextJS, Django, Nginx, PostgreSQL; Tudo orquestrado via Docker.
Com o app Next está o frontend, organizado em uma arquitetura de componentes chamada de design Atômico; atoms/ molecules/ organisms/ pages/
normalmente usam templates em vez de pages, mas eu prefiro chamar a pasta de pages.

O projeto Django é dividido em Apps, com cada app cuidando de uma parte do projeto. No projeto Django está a API e a lógica dos dados.

O Postgres é o banco de dados usado pelo projeto.

Nginx é o proxy reverso do projeto, ele recebe as requisições e decide se passa para o frontend, para o backend e ainda serve os arquivos estáticos para o django.


# Cobertura de testes
Os testes foram criados são para os serializers e para as views. Se as views criadas foram através do ModelViewSet, então eles cobrem as regras aplicadas através das configurações

O app Patch_Notes conta com testes para o Model também.

# Lógica do Sistema
Para gerenciar o estoque, é utilizado um método de livro-razão com uma estrutura FIFO para decidir em quais entradas de estoque o sistema da baixa. A proprosta é que o sistema consiga calcular quantas ingredientes, estão disponíveis, quanto foram as despesas, quanto foi faturado.

# Cookies

### Access Token
Esse token está salvo em cookies e tem a duração de 5 minutosm

### Refresh Token
Esse token está também salvo cookies e tem a duração de 7 dias.

### CSRF Token
Esse token também está salvo como cookie.