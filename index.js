import express from 'express'
import carro from './router/carros.js'

const app = express()

app.use(express.json())

app.use("/api/v1", carro)

app.listen(8080, () => {
    console
    .log("Servidor ouvindo na porta 3000")
})