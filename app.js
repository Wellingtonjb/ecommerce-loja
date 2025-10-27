// Dados de produtos padrão
const PRODUTOS_PADRAO = [
    {
        id: 1,
        nome: "Copo Personalizado 360ml",
        preco: 12.50,
        desconto: 2.50,
        imagem: "https://via.placeholder.com/300x300?text=Copo+360ml",
        descricao: "Copo de vidro personalizado com sua logo"
    },
    {
        id: 2,
        nome: "Caneta Laser Gravada",
        preco: 8.00,
        desconto: 1.00,
        imagem: "https://via.placeholder.com/300x300?text=Caneta+Laser",
        descricao: "Caneta personalizada com gravação a laser"
    },
    {
        id: 3,
        nome: "Chaveiro Acrílico",
        preco: 5.50,
        desconto: 0.50,
        imagem: "https://via.placeholder.com/300x300?text=Chaveiro",
        descricao: "Chaveiro acrílico com gravação personalizada"
    },
    {
        id: 4,
        nome: "Adesivo Personalizado",
        preco: 3.00,
        desconto: 0.30,
        imagem: "https://via.placeholder.com/300x300?text=Adesivo",
        descricao: "Adesivo em vinil com sua marca"
    },
    {
        id: 5,
        nome: "Camiseta Personalizada",
        preco: 35.00,
        desconto: 5.00,
        imagem: "https://via.placeholder.com/300x300?text=Camiseta",
        descricao: "Camiseta 100% algodão com estampa personalizada"
    },
    {
        id: 6,
        nome: "Caneca Térmica",
        preco: 18.00,
        desconto: 3.00,
        imagem: "https://via.placeholder.com/300x300?text=Caneca+Termica",
        descricao: "Caneca térmica com gravação a laser"
    }
];

// Estado global da aplicação
let produtos = [];
let carrinho = [];
let taxaPix = 0;
let tarifaCartao = 4.98;
let taxaAcrescimo = 9.64;
let numParcelas = 2;
let telaAtual = 'loja'; // 'loja', 'carrinho', 'admin'
let produtoEmEdicao = null;
let senhaAdmin = 'admin123'; // Senha padrão - MUDE ISSO!

// Carregar produtos do localStorage
function carregarProdutos() {
    const produtosSalvos = localStorage.getItem('produtos');
    if (produtosSalvos) {
        produtos = JSON.parse(produtosSalvos);
    } else {
        produtos = JSON.parse(JSON.stringify(PRODUTOS_PADRAO));
        salvarProdutos();
    }
}

// Salvar produtos no localStorage
function salvarProdutos() {
    localStorage.setItem('produtos', JSON.stringify(produtos));
}

// Função para formatar moeda
function formatarMoeda(valor) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(valor);
}

// Função para calcular preço com desconto
function calcularPrecoComDesconto(produto) {
    return produto.preco - produto.desconto;
}

// Função para adicionar ao carrinho
function adicionarAoCarrinho(produtoId) {
    const produto = produtos.find(p => p.id === produtoId);
    const itemCarrinho = carrinho.find(item => item.id === produtoId);
    
    if (itemCarrinho) {
        itemCarrinho.quantidade++;
    } else {
        carrinho.push({
            ...produto,
            quantidade: 1
        });
    }
    
    renderizar();
}

// Função para remover do carrinho
function removerDoCarrinho(produtoId) {
    carrinho = carrinho.filter(item => item.id !== produtoId);
    renderizar();
}

// Função para atualizar quantidade
function atualizarQuantidade(produtoId, novaQuantidade) {
    if (novaQuantidade <= 0) {
        removerDoCarrinho(produtoId);
        return;
    }
    
    const item = carrinho.find(item => item.id === produtoId);
    if (item) {
        item.quantidade = novaQuantidade;
        renderizar();
    }
}

// Função para calcular totais
function calcularTotais() {
    const subtotal = carrinho.reduce((total, item) => {
        const precoComDesconto = calcularPrecoComDesconto(item);
        return total + (precoComDesconto * item.quantidade);
    }, 0);
    
    const descontoTotal = carrinho.reduce((total, item) => {
        return total + (item.desconto * item.quantidade);
    }, 0);
    
    const valorACobrarPix = subtotal + (subtotal * taxaPix / 100);
    const valorACobrarCartao = subtotal + (subtotal * tarifaCartao / 100);
    const valorFinalCliente = subtotal + (subtotal * taxaAcrescimo / 100);
    const valorParcela = valorFinalCliente / numParcelas;
    
    return {
        subtotal,
        descontoTotal,
        valorACobrarPix,
        valorACobrarCartao,
        valorFinalCliente,
        valorParcela
    };
}

// Funções do Admin
function abrirAdmin() {
    const senha = prompt('Digite a senha do admin:');
    if (senha === senhaAdmin) {
        telaAtual = 'admin';
        renderizar();
    } else {
        alert('Senha incorreta!');
    }
}

function fecharAdmin() {
    telaAtual = 'loja';
    produtoEmEdicao = null;
    renderizar();
}

function abrirFormularioProduto(produtoId = null) {
    if (produtoId) {
        produtoEmEdicao = produtos.find(p => p.id === produtoId);
    } else {
        produtoEmEdicao = {
            id: Math.max(...produtos.map(p => p.id), 0) + 1,
            nome: '',
            preco: 0,
            desconto: 0,
            imagem: '',
            descricao: ''
        };
    }
    renderizar();
}

function fecharFormularioProduto() {
    produtoEmEdicao = null;
    renderizar();
}

function salvarProduto() {
    const nome = document.getElementById('produtoNome').value;
    const preco = parseFloat(document.getElementById('produtoPreco').value);
    const desconto = parseFloat(document.getElementById('produtoDesconto').value);
    const imagem = document.getElementById('produtoImagem').value;
    const descricao = document.getElementById('produtoDescricao').value;
    
    if (!nome || !preco || !imagem) {
        alert('Por favor, preencha todos os campos obrigatórios!');
        return;
    }
    
    if (produtoEmEdicao.id && produtos.find(p => p.id === produtoEmEdicao.id)) {
        // Editar produto existente
        const index = produtos.findIndex(p => p.id === produtoEmEdicao.id);
        produtos[index] = {
            id: produtoEmEdicao.id,
            nome,
            preco,
            desconto,
            imagem,
            descricao
        };
    } else {
        // Adicionar novo produto
        produtos.push({
            id: produtoEmEdicao.id,
            nome,
            preco,
            desconto,
            imagem,
            descricao
        });
    }
    
    salvarProdutos();
    produtoEmEdicao = null;
    renderizar();
}

function deletarProduto(produtoId) {
    if (confirm('Tem certeza que deseja deletar este produto?')) {
        produtos = produtos.filter(p => p.id !== produtoId);
        salvarProdutos();
        renderizar();
    }
}

function mudarTela(tela) {
    telaAtual = tela;
    renderizar();
}

// Função para renderizar a página
function renderizar() {
    const root = document.getElementById('root');
    const totais = calcularTotais();
    
    let conteudo = '';
    
    if (telaAtual === 'admin') {
        if (produtoEmEdicao) {
            // Formulário de edição/criação de produto
            conteudo = `
                <div class="min-h-screen bg-gray-100 py-8">
                    <div class="container mx-auto max-w-2xl">
                        <button onclick="fecharFormularioProduto()" class="mb-6 text-blue-700 font-semibold hover:underline">← Voltar</button>
                        
                        <div class="bg-white rounded-lg shadow-md p-8">
                            <h2 class="text-3xl font-bold text-gray-800 mb-6">
                                ${produtoEmEdicao.id && produtos.find(p => p.id === produtoEmEdicao.id) ? 'Editar Produto' : 'Novo Produto'}
                            </h2>
                            
                            <form onsubmit="event.preventDefault(); salvarProduto();">
                                <div class="mb-4">
                                    <label class="block text-gray-700 font-bold mb-2">Nome do Produto *</label>
                                    <input type="text" id="produtoNome" value="${produtoEmEdicao.nome}" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500" required>
                                </div>
                                
                                <div class="grid grid-cols-2 gap-4 mb-4">
                                    <div>
                                        <label class="block text-gray-700 font-bold mb-2">Preço (R$) *</label>
                                        <input type="number" id="produtoPreco" value="${produtoEmEdicao.preco}" step="0.01" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500" required>
                                    </div>
                                    <div>
                                        <label class="block text-gray-700 font-bold mb-2">Desconto (R$)</label>
                                        <input type="number" id="produtoDesconto" value="${produtoEmEdicao.desconto}" step="0.01" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500">
                                    </div>
                                </div>
                                
                                <div class="mb-4">
                                    <label class="block text-gray-700 font-bold mb-2">URL da Imagem *</label>
                                    <input type="url" id="produtoImagem" value="${produtoEmEdicao.imagem}" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500" placeholder="https://exemplo.com/imagem.jpg" required>
                                    <p class="text-gray-600 text-sm mt-2">Cole a URL completa da imagem (ex: https://via.placeholder.com/300x300)</p>
                                </div>
                                
                                <div class="mb-6">
                                    <label class="block text-gray-700 font-bold mb-2">Descrição</label>
                                    <textarea id="produtoDescricao" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500" rows="4">${produtoEmEdicao.descricao}</textarea>
                                </div>
                                
                                <div class="flex gap-4">
                                    <button type="submit" class="btn-primary flex-1">Salvar Produto</button>
                                    <button type="button" onclick="fecharFormularioProduto()" class="flex-1 px-4 py-2 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400">Cancelar</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            `;
        } else {
            // Painel de admin
            conteudo = `
                <div class="min-h-screen bg-gray-100 py-8">
                    <div class="container mx-auto">
                        <div class="flex justify-between items-center mb-8">
                            <h1 class="text-4xl font-bold text-blue-700">Painel de Administração</h1>
                            <button onclick="fecharAdmin()" class="btn-primary">Voltar para Loja</button>
                        </div>
                        
                        <div class="bg-white rounded-lg shadow-md p-6 mb-8">
                            <div class="flex justify-between items-center mb-6">
                                <h2 class="text-2xl font-bold text-gray-800">Produtos</h2>
                                <button onclick="abrirFormularioProduto()" class="btn-secondary">+ Novo Produto</button>
                            </div>
                            
                            <div class="overflow-x-auto">
                                <table class="w-full">
                                    <thead class="bg-gray-200">
                                        <tr>
                                            <th class="px-4 py-2 text-left">ID</th>
                                            <th class="px-4 py-2 text-left">Nome</th>
                                            <th class="px-4 py-2 text-left">Preço</th>
                                            <th class="px-4 py-2 text-left">Desconto</th>
                                            <th class="px-4 py-2 text-left">Ações</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        ${produtos.map(produto => `
                                            <tr class="border-b hover:bg-gray-50">
                                                <td class="px-4 py-2">${produto.id}</td>
                                                <td class="px-4 py-2">${produto.nome}</td>
                                                <td class="px-4 py-2">${formatarMoeda(produto.preco)}</td>
                                                <td class="px-4 py-2">${formatarMoeda(produto.desconto)}</td>
                                                <td class="px-4 py-2">
                                                    <button onclick="abrirFormularioProduto(${produto.id})" class="text-blue-600 hover:text-blue-800 font-semibold mr-4">Editar</button>
                                                    <button onclick="deletarProduto(${produto.id})" class="text-red-600 hover:text-red-800 font-semibold">Deletar</button>
                                                </td>
                                            </tr>
                                        `).join('')}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }
    } else if (telaAtual === 'carrinho') {
        // Carrinho
        conteudo = `
            <div class="min-h-screen flex flex-col">
                <header class="header">
                    <div class="container">
                        <div class="flex justify-between items-center">
                            <div>
                                <h1 class="text-2xl font-bold text-blue-700">Play Laser</h1>
                                <p class="text-gray-600 text-sm">Loja de Produtos Personalizados</p>
                            </div>
                            <button onclick="mudarTela('loja')" class="btn-primary">← Voltar para Loja</button>
                        </div>
                    </div>
                </header>
                
                <div class="container flex-1 py-8">
                    <h2 class="text-3xl font-bold text-gray-800 mb-6">Seu Carrinho</h2>
                    
                    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        <!-- Itens do Carrinho -->
                        <div class="lg:col-span-2">
                            <div class="bg-white rounded-lg shadow-md p-6">
                                ${carrinho.length === 0 ? `
                                    <p class="text-gray-600 text-center py-8">Seu carrinho está vazio</p>
                                ` : `
                                    ${carrinho.map(item => `
                                        <div class="border-b pb-4 mb-4 last:border-b-0 last:pb-0 last:mb-0">
                                            <div class="flex gap-4">
                                                <img src="${item.imagem}" alt="${item.nome}" class="w-20 h-20 object-cover rounded">
                                                <div class="flex-1">
                                                    <h3 class="font-bold text-gray-800">${item.nome}</h3>
                                                    <p class="text-gray-600 text-sm mb-2">${formatarMoeda(calcularPrecoComDesconto(item))} por unidade</p>
                                                    <div class="flex items-center gap-2">
                                                        <button onclick="atualizarQuantidade(${item.id}, ${item.quantidade - 1})" class="px-2 py-1 bg-gray-200 rounded">-</button>
                                                        <span class="w-8 text-center font-bold">${item.quantidade}</span>
                                                        <button onclick="atualizarQuantidade(${item.id}, ${item.quantidade + 1})" class="px-2 py-1 bg-gray-200 rounded">+</button>
                                                        <button onclick="removerDoCarrinho(${item.id})" class="ml-auto text-red-600 font-semibold hover:text-red-800">Remover</button>
                                                    </div>
                                                </div>
                                                <div class="text-right">
                                                    <p class="font-bold text-blue-700">${formatarMoeda(calcularPrecoComDesconto(item) * item.quantidade)}</p>
                                                </div>
                                            </div>
                                        </div>
                                    `).join('')}
                                `}
                            </div>
                        </div>
                        
                        <!-- Resumo e Formas de Pagamento -->
                        <div>
                            <div class="bg-white rounded-lg shadow-md p-6 mb-6">
                                <h3 class="text-xl font-bold text-blue-700 mb-4">Resumo</h3>
                                <div class="space-y-2 text-sm mb-4">
                                    <div class="flex justify-between">
                                        <span>Subtotal:</span>
                                        <span class="font-bold">${formatarMoeda(totais.subtotal)}</span>
                                    </div>
                                    <div class="flex justify-between text-green-700">
                                        <span>Desconto Total:</span>
                                        <span class="font-bold">-${formatarMoeda(totais.descontoTotal)}</span>
                                    </div>
                                    <div class="border-t pt-2 flex justify-between font-bold text-lg">
                                        <span>Total:</span>
                                        <span>${formatarMoeda(totais.subtotal)}</span>
                                    </div>
                                </div>
                            </div>
                            
                            <div class="bg-white rounded-lg shadow-md p-6">
                                <h3 class="text-xl font-bold text-blue-700 mb-4">Formas de Pagamento</h3>
                                
                                <div class="space-y-4">
                                    <div class="p-3 border-2 border-blue-300 rounded-lg bg-blue-50">
                                        <p class="font-bold text-blue-700 mb-1">💵 À Vista</p>
                                        <p class="text-lg font-bold text-blue-800">${formatarMoeda(totais.subtotal)}</p>
                                    </div>
                                    
                                    <div class="p-3 border-2 border-green-300 rounded-lg bg-green-50">
                                        <p class="font-bold text-green-700 mb-1">📱 Pix</p>
                                        <p class="text-lg font-bold text-green-800">${formatarMoeda(totais.valorACobrarPix)}</p>
                                    </div>
                                    
                                    <div class="p-3 border-2 border-yellow-300 rounded-lg bg-yellow-50">
                                        <p class="font-bold text-yellow-800 mb-1">💳 Cartão</p>
                                        <p class="text-lg font-bold text-yellow-900">${formatarMoeda(totais.valorACobrarCartao)}</p>
                                    </div>
                                    
                                    <div class="p-3 border-2 border-purple-300 rounded-lg bg-purple-50">
                                        <p class="font-bold text-purple-700 mb-1">💰 Parcelado</p>
                                        <p class="text-sm text-purple-600 mb-2">Em ${numParcelas}x de ${formatarMoeda(totais.valorParcela)}</p>
                                        <p class="text-lg font-bold text-purple-900">${formatarMoeda(totais.valorFinalCliente)}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <footer class="bg-white border-t mt-8">
                    <div class="container py-6 text-center text-gray-600 text-sm">
                        <p><strong>Play Laser Gravação</strong></p>
                        <p>Av. Beira Rio nº 261, Santa Izabel, Cuiabá - MT, CEP: 78035-175</p>
                        <p>(65) 99816-4421 | @playlasergravacao</p>
                    </div>
                </footer>
            </div>
        `;
    } else {
        // Loja (listagem de produtos)
        conteudo = `
            <div class="min-h-screen flex flex-col">
                <header class="header">
                    <div class="container">
                        <div class="flex justify-between items-center">
                            <div>
                                <h1 class="text-2xl font-bold text-blue-700">Play Laser</h1>
                                <p class="text-gray-600 text-sm">Loja de Produtos Personalizados</p>
                            </div>
                            <div class="flex gap-4">
                                <button onclick="mudarTela('carrinho')" class="btn-primary relative">
                                    🛒 Carrinho
                                    ${carrinho.length > 0 ? `<span class="cart-badge">${carrinho.length}</span>` : ''}
                                </button>
                                <button onclick="abrirAdmin()" class="btn-secondary">⚙️ Admin</button>
                            </div>
                        </div>
                    </div>
                </header>
                
                <div class="container flex-1 py-8">
                    <h2 class="text-3xl font-bold text-gray-800 mb-8">Nossos Produtos</h2>
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        ${produtos.map(produto => `
                            <div class="product-card">
                                <div class="relative">
                                    <img src="${produto.imagem}" alt="${produto.nome}" class="w-full h-48 object-cover">
                                    ${produto.desconto > 0 ? `
                                        <div class="absolute top-2 right-2 badge-discount">
                                            -${formatarMoeda(produto.desconto)}
                                        </div>
                                    ` : ''}
                                </div>
                                <div class="p-4">
                                    <h3 class="text-lg font-bold text-gray-800 mb-2">${produto.nome}</h3>
                                    <p class="text-gray-600 text-sm mb-4">${produto.descricao}</p>
                                    <div class="mb-4">
                                        <div class="flex justify-between items-center mb-2">
                                            <span class="text-gray-600">Preço:</span>
                                            <span class="text-lg font-bold text-gray-800">${formatarMoeda(produto.preco)}</span>
                                        </div>
                                        ${produto.desconto > 0 ? `
                                            <div class="flex justify-between items-center">
                                                <span class="text-gray-600">Com Desconto:</span>
                                                <span class="text-lg font-bold text-green-700">${formatarMoeda(calcularPrecoComDesconto(produto))}</span>
                                            </div>
                                        ` : ''}
                                    </div>
                                    <button onclick="adicionarAoCarrinho(${produto.id})" class="btn-secondary w-full">
                                        Adicionar ao Carrinho
                                    </button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <footer class="bg-white border-t mt-8">
                    <div class="container py-6 text-center text-gray-600 text-sm">
                        <p><strong>Play Laser Gravação</strong></p>
                        <p>Av. Beira Rio nº 261, Santa Izabel, Cuiabá - MT, CEP: 78035-175</p>
                        <p>(65) 99816-4421 | @playlasergravacao</p>
                    </div>
                </footer>
            </div>
        `;
    }
    
    root.innerHTML = conteudo;
}

// Carregar produtos e renderizar na primeira carga
carregarProdutos();
renderizar();

