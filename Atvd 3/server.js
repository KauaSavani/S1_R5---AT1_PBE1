const express = require(`express`);
const bodyParser = require(`bodyParser`);
const app = express();
const PORT = 8081;

app.use(bodyParser.json());

const usuarioCorreto = "admin";
const senhaCorreta = "1234";

app.post('/login', (req, res) => {

  try {

    const { usuario, senha } = req.body;

    if (!usuario || !senha) {

      return res.status(400).json({ error :  'usuário e senha são necessários' });

    }

    if (usuario === usuarioCorreto && senha === senhaCorreta) {
      return res.status(200).json({ retorno : "Login realizado corretamente"});
    } else {

      return res.status(401).json({ error : "usuário ou senha incorretos", usuario });
    }

  } catch (error) {

    res.status(500).json({ error : "erro interno do servidor" });

  }
});

        
app.listen(PORT, ()=>{
     console.log("Servidor rodando na porta ${PORT}");
        });