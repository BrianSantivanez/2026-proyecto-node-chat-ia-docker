require("dotenv").config();
const express = require("express");
const { default: OpenAI } = require("openai");

const app = express();

app.use(express.json());

app.use(express.static("public"))

//configuracion de openai
const openai = new OpenAI({
    apiKey: process.env.OPENAI_APIKEY
})

// rutas
app.get("/", function(req, res){
    res.send("<h1>Hola saludos desde mi Página de Node</h1>");
});

app.post("/chat", async function(req, res){
    const {mensaje} = req.body;

    let prompt = "Actua como parte del equipo de ventas, de nuestra tienda de venta de equipos electronicos solo por el momento estamos ofreciendo teclados(5) precio 259.90, y monitores(3) precio 1599";
    
    const respuesta = await openai.responses.create({
        model: "gpt-5.5",
        input: prompt + "responde la consulta del cliente:"+mensaje
    });

    return res.json({
        response: respuesta.output_text
    });

});

app.listen(3000, function(){
    console.log("Servidor ejecutandose en http://localhost:3000");
});
