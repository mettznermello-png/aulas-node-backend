import RepositoryUsuario from "../repository/usuario.js"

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
        if ( !email || !senha) {
            throw new Error({ message: "Favor informar todos os dados" })
        }

        const usuario = await RepositoryUsuario.Create(email, senha)

        return usuario
    }

    async Alterar() { 
        if(!id || !email|| !senha) {
            throw new Error(
                "Favor informar krl, fdp"
            )
        }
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
}

export default new ServiceUsuario