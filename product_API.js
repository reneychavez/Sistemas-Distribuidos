const express = require('express');
const app = express();
const port = 3000; // Você pode usar 8000 se preferir, como no exemplo Python

// --- Middleware ---
// Isso é crucial para o Express entender o JSON que você envia no body
app.use(express.json());

// --- "Banco de Dados" em Memória ---
// Usando um objeto (Map) como no exemplo Python
let db_products = {};
let auto_increment_id = 0;

// --- Endpoints da API ---

// 1. POST /api/products (Criar produto)
app.post('/api/products', (req, res) => {
    // Pega os dados do corpo (body) da requisição
    const { name, price } = req.body;

    // Validação simples
    if (!name || price === undefined) {
        return res.status(400).json({ error: 'Nome e preço são obrigatórios.' });
    }

    auto_increment_id++;
    const newId = auto_increment_id;

    const newProduct = {
        id: newId,
        name: name,
        price: price
    };

    // Salva no "banco"
    db_products[newId] = newProduct;

    // Retorna o produto criado com status 201 (Created)
    res.status(201).json(newProduct);
});

// 2. GET /api/products (Listar todos)
app.get('/api/products', (req, res) => {
    // O Express converte o array para JSON automaticamente
    res.json(Object.values(db_products));
});

// 3. GET /api/products/:id (Buscar por ID)
app.get('/api/products/:id', (req, res) => {
    const productId = parseInt(req.params.id, 10); // Pega o ID da URL
    const product = db_products[productId];

    if (product) {
        res.json(product);
    } else {
        res.status(404).json({ error: 'Produto não encontrado' });
    }
});

// 4. PUT /api/products/:id (Atualizar)
app.put('/api/products/:id', (req, res) => {
    const productId = parseInt(req.params.id, 10);

    // Verifica se o produto existe
    if (!db_products[productId]) {
        return res.status(404).json({ error: 'Produto não encontrado' });
    }

    const { name, price } = req.body;

    // Validação
    if (!name || price === undefined) {
        return res.status(400).json({ error: 'Nome e preço são obrigatórios.' });
    }

    // Cria o produto atualizado
    const updatedProduct = {
        id: productId,
        name: name,
        price: price
    };

    // Substitui no "banco"
    db_products[productId] = updatedProduct;

    res.json(updatedProduct);
});

// 5. DELETE /api/products/:id (Deletar)
app.delete('/api/products/:id', (req, res) => {
    const productId = parseInt(req.params.id, 10);

    if (!db_products[productId]) {
        return res.status(404).json({ error: 'Produto não encontrado' });
    }

    // Deleta o produto
    delete db_products[productId];

    // Retorna uma mensagem de sucesso (HTTP 200 OK ou 204 No Content)
    res.json({ message: 'Produto deletado com sucesso' });
    // Alternativa: res.status(204).send(); // 204 não envia corpo (body)
});


// --- Iniciando o Servidor ---
app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});