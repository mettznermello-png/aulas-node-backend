import express from 'express'
import carro from './router/carros.js'
import database from './config/database.js'

const app = express()
app.use(express.json())

app.use("/api/v1", carro)

database.db
.sync({ force: false })
.then((_) => {
    app.listen(3000, () => {
        console
        .log(" Averiguando possivel resenha")
    })
})
.catch((e) => {
    console.log(e)
})