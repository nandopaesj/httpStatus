const express = require('express');
const app = express();
const PORT = 3000;

app.get('/sucesso', (req, res) => {
    res.status(200).send('Requisição concluída com sucesso (200)');

})

app.post('/criar', (req, res) => {
    res.status(201).send('Recurso criado com sucesso (201)');
})

app.get('/nao-encontrado', (req, res) => {
    res.status(404).send('Página ou recurso não encontrado (404)');
})

app.get('/produto/:id', (req, res) => {
    const produtos = { 1: 'notebook', 2: 'mouse', 3: "teclado" }

    const id = req.params.id;

    if (produtos[id]) {
        res.status(200).send(`Produto encontrado! ${produtos[id]} (200)`);
    } else {
        res.status(404).send('Página ou recurso não encontrados (404)');
    }
})

app.get("/nao-autorizado", (req, res) => {
    res.status(401).json({
        status: 401,
        message: "Você precisa estar logado para acessar esse recurso"
    })
});

app.get("/proibido", (req, res) => {
    res.status(403).send('Usuário não autorizado (403)');
});

app.post("/somente-get", (req, res) => {
    res.status(501).send('Utilize somente o método GET (501)');
});

app.post("/usuario", (req, res) => {
    res.status(409).send('Houve um conflito: Usuário já existe (409)');
});

app.get("/limite", (req, res) => {
    res.status(429).send('Muitas requisições estão sendo feitas! Se acalma ai pai (429)');
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
})