const express = require("express");

const app = express();

const usuario = {
    nome: "João",
    idade: 42,
    email: "joaopedefeijao@outlook.com"
};


app.get("/usuario/:cep", async(req, res) => {
    const response = await fetch(`https://viacep.com.br/ws/${req.params.cep}/json/`);
    const enderecoViaCep = await response.json();

    if(enderecoViaCep.erro){
        return res.status(404).json({erro: "Endereço não foi encontrado"});
    }

    const usuarioCompleto = {
        nome: usuario.nome,
        idade: usuario.idade,
        email: usuario.email,
        endereco: {
            logradouro: enderecoViaCep.logradouro,
            bairro: enderecoViaCep.bairro,
            localidade: enderecoViaCep.localidade,
            estado: enderecoViaCep.estado
        }
    };

    res.json(usuarioCompleto);
})

app.listen(3000);