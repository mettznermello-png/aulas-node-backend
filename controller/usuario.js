import ServiceUsuario from "../service/usuario.js"

class ControllerUsuario {

    //core
    async Buscar(_, res) {
        try {
            const usuarios = await ServiceCarro.Buscar()

            res
            .status(200)
            .send({ message: usuarios })
        } catch (error) {
            res.stauts(500).send({
                mensagem: error.message
            })
        }
    }

    async Um(req, res) {
        try {
            const { id } = req.params.id

            const usuario = await ServiceUsuario.Um(id)

            if (!id || !email || !senha) {
                res
                    .status(500)
                    .send({ message: "Favor informar todos os dados" })
                return
            }

            usuario.push({ id, email, senha })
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
            const {  email, senha } = req.body

            await ServiceCarro.Criar( email, senha)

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
            const {id, email, senha} = req.params
            await ServiceCarro.Alterar(id, email, senha)

        } catch (error) {
            res.stauts(500).send({
                mensagem: error.message
            })
        }

    }

    async Delete(req, res) {
        try {
            const batata = req.body.id

            await ServiceUsuario.Delete(batata)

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
    async Login(req, res) {
        try {
            const {email, senha} = req.body

            const token = await ServiceUsuario.Login(email, senha)
        } catch (error) {
            res
            .stauts(500)
            .send({
            mensagem: error.message
        })
    }
    }
}

export default new ControllerUsuario()