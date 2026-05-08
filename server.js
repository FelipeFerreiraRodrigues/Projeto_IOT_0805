const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

let historicoSensores = [
    { id: 1, temperatura: 28, umidade: 53, hora: "09:12" },
    { id: 2, temperatura: 31, umidade: 46, hora: "13:46" },
    { id: 3, temperatura: 19, umidade: 58, hora: "20:32" },
    { id: 4, temperatura: 14, umidade: 54, hora: "02:05" }
];

app.get('/api/dados', (req, res) => {
    res.json(historicoSensores);
});

app.get('/api/dados/:id', (req,res) => {
    const id = parseInt(req.params.id);
    const dadosId = historicoSensores.find(s => s.id === id);

    if (!dadosId){
        return res.status(404).json({mensagem:"ID não encontrado!"})
    }
    res.json(dadosId);
});

app.post('/api/dados', (req, res) => {
    const { temperatura, umidade, hora } = req.body;

    if (!temperatura || !umidade || !hora){
        return res.status(400).json({mensagem:"Dados incompletos | Verifique e tente novamente!"});
    }

    const novosDados = {
        id: historicoSensores.length + 1,
        temperatura,
        umidade,
        hora
    };

    historicoSensores.push(novosDados);

    res.status(201).json({
        mensagem: "Dados enviados com sucesso!",
        dados: novosDados
    });
});

app.delete('/api/dados/:id', (req,res) => {
    const id = parseInt(req.params.id);
    const index = historicoSensores.findIndex (s => s.id === id);

    if(index === -1){
        return res.status(404).json({mensagem:"Não é possível deletar um dado inexistente!"});
    };

    historicoSensores.splice(index,1);
    res.json({mensagem:"Dados excluidos com sucesso!"});
});

app.put('/api/dados/:id', (req,res) => {
    const id = parseInt(req.params.id);
    const index = historicoSensores.findIndex(s => s.id === id);

    if (index === -1){
        return res.status(404).json({mensagem:"Não é possível atualizar um dado inexistente!"});
    }

    const{temperatura,umidade,hora}=req.body;

    historicoSensores[index] = {id,temperatura,umidade,hora};

    res.json({mensagem:"Dados atualizados com sucesso!"});

});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`O servidor está rodando na porta ${PORT}`);
});