import RepositoryCarro from "../repository/carro.js"
import ServiceCarro from "../service/carro.js"

class ControllerCarro {

    //core
    Buscar(_, res) {
        try {
            const carros = ServiceCarro.Buscar()

            res
            .status(200)
            .send({ message: carros })
        } catch (error) {
            res.stauts(500).send({
                mensagem: error.message
            })
        }
    }

    Um(req, res) {
        try {
            const { id } = req.params.id

            const carro = ServiceCarro.Um(id)

            if (!id || !marca || !ano) {
                res
                    .status(500)
                    .send({ message: "Favor informar todos os dados" })
                return
            }

            carros.push({ id, marca, ano })
            res
            .status(200)
                .send({
                    message: "Cadastrado com susseso"
                })
        } catch (error) {
            res.stauts(500).send({
                mensagem: error.message
            })
        }
    }

    Criar(req, res) {
        try {
            const { id, marca, ano } = req.body

            ServiceCarro.Criar(id, marca, ano)

            res
            .status(201)
            .send({
                    message: "Cadastrado com susseso"
                })
        } catch (error) {
            res.stauts(500).send({
                mensagem: error.message
            })
        }
    }

    Alterar(req, res) {
        try {

            ServiceCarro.Alterar

        } catch (error) {
            res.stauts(500).send({
                mensagem: error.message
            })
        }

    }

    Delete(req, res) {
        try {
            const batata = req.body.id

            ServiceCarro.Delete(batata)

            res
            .status(204)
            .send("Deletado")
        } catch (error) {
            res
            .stauts(500)
            .send({
            mensagem: error.message
            })
        }
    }
}

export default new ControllerCarro()