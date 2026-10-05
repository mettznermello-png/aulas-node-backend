import RepositoryUsuario from "../repository/usuario.js"
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
const segredo = "j123j123j123"

class ServiceUsuario {

    //core
    async Buscar() {
        return RepositoryUsuario.Find()
    }

    Um(id) {
        if (!id) {
            throw new Error("Favor informar o ID")
        }
        const usuario = RepositoryUsuario.Find(it => it.id === id)

        if (!usuario) {
            throw new Error(`Favor informar o ID ${id} de um usuario existente`)
        }

        return usuario
    }

    //Função(parametros, parametros, parametros, parametros, parametros) 
    async Criar(email, senha) {
        if (!email || !senha) {
            throw new Error({ message: "Favor informar todos os dados" })
        }

        const senhaCripto = await bcrypt.hash(senha, 12)

        const usuario = await RepositoryUsuario.Create(email, senhaCripto)

        return usuario
    }

    async Alterar(id, senha, email) {
        if (!id || !email || !senha) {
            throw new Error(
                "Favor informar krl, fdp"
            )
        }
        const senhaCripto = !senha
        ? undefined
        : await bcrypt.hash(senha, 12)

        const alterar = await RepositoryUsuario.Update(id, email, senha)

        return alterar
    }

    async Delete(id) {
        if (!id) {
            throw new Error({ message: "Favor informar todos os dados" })
        }

        const usuario = await RepositoryUsuario.Delete(id)

        return usuario
    }
    async Login(email, senha) {
        if (!email || !senha) {
            throw new Error("email ou senha invalidos")
        }
        const usuario = await RepositoryUsuario.FindByEmail(email)

        if (!usuario) {
            throw new Error("Email ou senha invalidos")
        }
        if (
            (await bcrypt.compare(senha, usuario.senha))
        ) {
            throw new Error ("Email ou senha invalidos")
        }

        return jwt.sign(
            { id: usuario.id, email },
            segredo,
            { expiresin: 60*60 }

        )
    }
}

export default new ServiceUsuario