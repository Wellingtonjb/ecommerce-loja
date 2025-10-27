# Play Laser - Loja de Produtos

Um mini-site de e-commerce completo com carrinho de compras, exibição de produtos com imagens, valores, descontos e formas de pagamento. Desenvolvido com HTML, CSS e JavaScript vanilla, pronto para ser hospedado no Netlify.

## Características

- **Listagem de Produtos**: Exibição de produtos com imagens, preços e descontos
- **Carrinho de Compras**: Adicionar, remover e atualizar quantidades de produtos
- **Cálculo Automático**: Cálculo automático de totais, descontos e formas de pagamento
- **Formas de Pagamento**: À Vista, Pix, Cartão de Crédito e Parcelado
- **Design Responsivo**: Interface adaptada para desktop, tablet e mobile
- **Estilo Visual**: Design moderno com Tailwind CSS, mantendo a identidade visual da Play Laser

## Estrutura do Projeto

```
ecommerce-loja/
├── public/
│   ├── index.html       # Arquivo HTML principal
│   └── app.js           # Lógica da aplicação
├── package.json         # Configurações do projeto
├── .gitignore          # Arquivos a ignorar no Git
└── README.md           # Este arquivo
```

## Como Usar Localmente

1. **Clonar ou Baixar o Projeto**:
   ```bash
   cd ecommerce-loja
   ```

2. **Iniciar um Servidor Local**:
   ```bash
   python3 -m http.server 8000 --directory public
   ```
   Ou use qualquer outro servidor HTTP (ex: Live Server do VS Code)

3. **Acessar no Navegador**:
   ```
   http://localhost:8000
   ```

## Como Adicionar Produtos

Para adicionar novos produtos, edite o array `PRODUTOS` no arquivo `public/app.js`:

```javascript
const PRODUTOS = [
    {
        id: 1,
        nome: "Nome do Produto",
        preco: 10.00,
        desconto: 2.00,
        imagem: "URL_DA_IMAGEM",
        descricao: "Descrição do produto"
    },
    // ... mais produtos
];
```

### Campos de Produto:
- `id`: Identificador único do produto
- `nome`: Nome do produto
- `preco`: Preço original
- `desconto`: Valor do desconto
- `imagem`: URL da imagem do produto
- `descricao`: Descrição breve do produto

## Como Customizar

### Alterar Cores e Estilos

Os estilos estão definidos no arquivo `public/index.html` na seção `<style>`. Você pode modificar as cores principais:

- Azul (primário): `#1e40af`
- Verde (secundário): `#10b981`
- Vermelho (destaque): `#ef4444`

### Alterar Informações da Empresa

No rodapé do arquivo `public/app.js`, altere as informações da Play Laser:

```javascript
<p><strong>Play Laser Gravação</strong></p>
<p>Av. Beira Rio nº 261, Santa Izabel, Cuiabá - MT, CEP: 78035-175</p>
<p>(65) 99816-4421 | @playlasergravacao</p>
```

## Implantação no Netlify

### Opção 1: Arraste e Solte (Mais Fácil)

1. Acesse [Netlify](https://app.netlify.com/)
2. Faça login na sua conta
3. Na seção "Sites", arraste e solte a pasta `public` do projeto
4. Pronto! Seu site estará online

### Opção 2: Conectar ao GitHub

1. Faça upload do projeto para um repositório GitHub
2. Acesse [Netlify](https://app.netlify.com/)
3. Clique em "New site from Git"
4. Selecione seu repositório
5. Configure as opções de build:
   - **Build command**: `echo 'No build needed'`
   - **Publish directory**: `public`
6. Clique em "Deploy site"

### Opção 3: Deploy Manual

1. Acesse [Netlify](https://app.netlify.com/)
2. Faça login na sua conta
3. Vá para o site que deseja atualizar
4. Na aba "Deploys", clique em "Deploy manually"
5. Arraste e solte a pasta `public` ou selecione o arquivo ZIP

## Funcionalidades Implementadas

### Carrinho de Compras
- Adicionar produtos ao carrinho
- Remover produtos do carrinho
- Atualizar quantidade de produtos
- Visualizar total do carrinho

### Cálculo de Preços
- Cálculo automático de subtotal
- Aplicação de descontos por produto
- Cálculo de total com desconto

### Formas de Pagamento
- **À Vista**: Preço sem acréscimo
- **Pix**: Com taxa configurável
- **Cartão de Crédito**: Com tarifa de processamento
- **Parcelado**: Com acréscimo e número de parcelas configuráveis

## Tecnologias Utilizadas

- **HTML5**: Estrutura semântica
- **CSS3**: Estilos e responsividade
- **JavaScript Vanilla**: Lógica da aplicação
- **Tailwind CSS**: Framework CSS para design responsivo
- **Placeholder.com**: Serviço de imagens de exemplo

## Customizações Avançadas

### Adicionar Imagens Reais

Substitua as URLs de imagens placeholder pelas URLs reais dos seus produtos:

```javascript
imagem: "https://seu-dominio.com/imagens/produto.jpg"
```

### Integrar com Sistema de Pagamento

Para integrar com sistemas de pagamento (Stripe, PayPal, etc.), você pode adicionar um botão de checkout que redireciona para o serviço de pagamento com os dados do carrinho.

### Adicionar Mais Funcionalidades

- Filtros de produtos
- Busca de produtos
- Avaliações de clientes
- Carrinho persistente (localStorage)
- Integração com API de produtos

## Suporte

Para dúvidas ou sugestões, entre em contato com a Play Laser:
- **Telefone**: (65) 99816-4421
- **Instagram**: @playlasergravacao

## Licença

MIT License - Sinta-se livre para usar e modificar este projeto.

