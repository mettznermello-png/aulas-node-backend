import jwt from "jsonwebtoken"

const segredo = "Mateus é um v14d0"

export default async function authMiddleware(req, res, next) {
    console.log("AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQUI")
    try {
        //verificação se o jWT é valido
        const token = req.headers['authorization']
        console.log(token)
        if (!token) {
            throw new Error()
        }

        const decoded = jwt.verify(token, segredo)

        req.session = decoded
        console.log(decoded)
        next()
    } catch (error) {
        res.status(403).send({
            message: "Sem permição para fazer esse processo"
        })
    }
}