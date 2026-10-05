import Carro from "../model/carro.js"

class RepositoryCarro {
    async Find() {
    // //INSERT INTO 
    // Carros
    // (marca, ano)
    // VALUES
    // ("BMW", 2026)
        // async/await = dessyncronizar o codigo
        const Carros = await Carro.findAll()
        //findALL é uma função que é pra encontrar todos os Espaços do Repository

        return Carros
    }
    async FindOne() {
    // //INSERT INTO 
    // Carros
    // (marca, ano)
    // VALUES
    // ("BMW", 2026)
        // async/await = dessyncronizar o codigo
        const um = await Carro.findById()
        //findALL é uma função que é pra encontrar todos os Espaços do Repository

        return um
    }

    async Create(marca, ano) {
        const criado = await Carro.create({ marca, ano})
        return criado

        
    }

    async Update(id, marca, ano) {
        const alterar =  await Carro.findByPk(id)
        if(!alterar) {
            throw new Error("Carro não encontrado")
        }
        alterar.marca = marca
        alterar.ano = ano
        const update =  await Carro.update(id, marca, ano)
        return update
    }

    async Delete(id ) {
        const deleted =  await Carro.findByPk(id)
        if ( !deleted ) {
            throw new Error("Carro não encontrado")
        }
        await deleted.destroy()

        return deleted

    }
}

export default new RepositoryCarro()