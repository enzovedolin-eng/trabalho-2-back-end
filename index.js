const express = require('express')
const rotasItens = require('./routes/itens');

const appp = express();
const PORT = 3000;

appp.use(express.json());

app.use('/itens', rotasItens);

app.listen(PORT, () => {
    console.log(`servidor rodando em http://localhost:${PORT}`);
});