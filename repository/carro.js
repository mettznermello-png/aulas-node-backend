import carro from "../model/carro.js"

class RepositoryCarro {
    async Find() {
    // //INSERT INTO 
    // carros
    // (marca, ano)
    // VALUES
    // ("BMW", 2026)
        // async/await = dessyncronizar o codigo
        const carros = await carro.findAll()
        //findALL é uma função que é pra encontrar todos os Espaços do Repository

        return carros
    }

    async Create() {
        
    }

    async Update() {

    }

    async Delete() {

    }
}

export default new RepositoryCarro()