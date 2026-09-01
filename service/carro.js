import RepositoryCarro from "../repository/carro.js"

class ServiceCarro {

    //core
    async Buscar() {
        return RepositoryCarro.Find()
    }

    Um(id) {
        if (!id) {
            throw new Error("Favor informar o ID")
        }
        const carro = RepositoryCarro.Find(it => it.id === id)

        if (!carro) {
            throw new Error(`Favor informar o ID ${id} de um carro existente`)
        }

        return carro
    }

    //Função(parametros, parametros, parametros, parametros, parametros) 
    async Criar(id, marca, ano) {
        if (!id || !marca || !ano) {
            throw new Error({ message: "Favor informar todos os dados" })
        }

        await RepositoryCarro.push({ id, marca, ano })

        return { id, marca, ano }
    }

    async Alterar() { 
        //fazer dps nessa porra do klr vtnc PC fudido da porra
    }

    async Delete(id) {
        if (!id) {
            throw new Error({ message: "Favor informar todos os dados" })
        }

        await RepositoryCarro
            .splice(it => it.id === id, 1)

        return id
    }
}

export default new ServiceCarro