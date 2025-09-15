const express = require(`express`);
const bodyParser = require(`bodyParser`);
const app = express();
const PORT = 8081;

app.use(express.json);

app.post("/soma", (req, res) => {
try{
    const {numero1, numero2, numero3} = req.body;

    if([numero1,numero2,numero3].some(v => isNaN !== "number")){
        return res.status(400).json({error: "todos os requisitos devem ser números"});

    }
    const resultado =  numero1+numero2+numero3;
    res.status(200).json({soma : resultado});


} catch (error){
    res.status(500).json({error: "erro no servidor"});
}
}
)
