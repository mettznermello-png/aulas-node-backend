import ServiceCarro from "../service/usuario.js"

class ControllerCarro {

    //core
    async Buscar(_, res) {
        try {
            const carros = await ServiceCarro.Buscar()

            res
            .status(200)
            .send({ message: carros })
        } catch (error) {
            res.stauts(500).send({
                mensagem: error.message
            })
        }
    }

    async Um(req, res) {
        try {
            const { id } = req.params.id

            const carro = await ServiceCarro.Um(id)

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

    async Criar(req, res) {
        try {
            const {  marca, ano } = req.body

            await ServiceCarro.Criar( marca, ano)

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

    async Alterar(req, res) {
        try {
            const {id, marca, ano} = req.params
            await ServiceCarro.Alterar(id, marca, ano)

        } catch (error) {
            res.stauts(500).send({
                mensagem: error.message
            })
        }

    }

    async Delete(req, res) {
        try {
            const batata = req.body.id

            await ServiceCarro.Delete(batata)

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