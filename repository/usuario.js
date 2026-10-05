import Usuario from "../model/usuario.js"

class RepositoryUsuario {
    async Find() {
    // //INSERT INTO 
    // Usuarios
    // (marca, ano)
    // VALUES
    // ("BMW", 2026)
        // async/await = dessyncronizar o codigo
        const Usuarios = await Usuario.findAll()
        //findALL é uma função que é pra encontrar todos os Espaços do Repository

        return Usuarios
    }
    async FindOne() {
    // //INSERT INTO 
    // Usuarios
    // (marca, ano)
    // VALUES
    // ("BMW", 2026)
        // async/await = dessyncronizar o codigo
        const um = await Usuario.findById()
        //findALL é uma função que é pra encontrar todos os Espaços do Repository

        return um
    }

    async Create(marca, ano) {
        const criado = await Usuario.create({ marca, ano})
        return criado

        
    }

    async Update(id, marca, ano) {
        const alterar =  await Usuario.findByPk(id)
        if(!alterar) {
            throw new Error("Usuario não encontrado")
        }
        alterar.marca = marca
        alterar.ano = ano
        const update =  await Usuario.update(id, marca, ano)
        return update
    }

    async Delete(id ) {
        const deleted =  await Usuario.findByPk(id)
        if ( !deleted ) {
            throw new Error("Usuario não encontrado")
        }
        await deleted.destroy()

        return deleted

    }

    async FindByEmail(email) {
        return usuario.findOne  ( { where: {email } } )
    }
}

export default new RepositoryUsuario()