import express from 'express';
import mongoose from 'mongoose';

//user mongdb: professorwagnerlobo_db_user
//password: nwVT94uwtaQtyrtS
// mongodb+srv://professorwagnerlobo_db_user:nwVT94uwtaQtyrtS@cluster0.o0w7aap.mongodb.net/Usuarios?appName=Cluster0

// request -> frontend pede
// response -> backend responde
// thunder client (simula um frontend)
// json (javascript object notation) formato dos dados
// bd - banco de dados

const app = express()
app.use(express.json()) // Avisando ao express que vou usar json

mongoose.connect('mongodb+srv://professorwagnerlobo_db_user:nwVT94uwtaQtyrtS@cluster0.o0w7aap.mongodb.net/Usuarios?appName=Cluster0')
.then(() => console.log("Conectado ao banco de dados mongo"))

.catch(() => console.log("Ërro ao conectar ao banco de dados mongo"))

const usuarioSchema = new mongoose.Schema({
    nome: { type: String, required: true },
    email: { type: String, required: true, unique: true},
    idade: { type: Number, required: true}
}, { timestamps: true })

const Usuario = mongoose.model('Usuario', usuarioSchema)

let usuarios = []

// Criacao de ROTAS
app.get('/usuarios', async (request, response) => {
 
const usuariosDoBanco = await Usuario.find()

response.json(usuariosDoBanco)
})

// Criar rota POST 
app.post('/usuarios', async (request, response) => {

const usuarioCriado = await Usuario.create(request.body)

response.json(request.usuarioCriado)

})

app.listen(3003, () => {
console.log("Servidor rodando na porta 3003")
})