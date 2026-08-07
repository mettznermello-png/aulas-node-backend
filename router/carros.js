import express from 'express'
import carros from '../repository/carro.js'

const router = express.Router()

//Buscar todos
router.get("/todos", (req, res) => {
    res
    .send ({
        message: carros
    })
})
//Buscar um
router.get("/um:id", (req, res) => {
    const id = req.params.id

    const carro = carros.find(it => it.id === id)

    res
    .send ({
        message: carro
    })
})
//Criar
router.post("/criar", (req, res) => {
    const { id, marca, ano } = req.body

    if ( !id || !marca || !ano) {
        res
        .status(500)
        .send({ message: "Favor informar todos os dados"})
        return
    }

    carros.push({ id, marca, ano })
    res
    .send({ 
        message: "Cadastrado com susseso"
    })
})
//Alterar
router.post("/alterar", (req, res) => {
    as
})
//Deletar
router.post("/delete", (req, res) => {
    const id = req.body.id

    carros
    .splice(it => it.id === id, 1)

    res
    .send( "Deletado")
})

export default router