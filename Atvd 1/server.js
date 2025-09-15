const express = require (`express`);
const bodyParser = require(`bodyParser`);
const app = express();
const PORT = 8081;

app.use(bodyParser.json());

app.post(`/mensagem`, (req,res) => {
    try {
        return res.status(200).send(`Olá, ${nome}! você tem ${idade} anos e torce para o ${timeFavorito} !`);
    } catch (error) {
        return res.status(500).json({erro:"ocorreu um erro no servidor!"});
    }
});

app.listen (PORT, ()=>{
    console.log(`servidor está rodando na porta ${PORT}`);
    
})