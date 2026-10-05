import express from "express"
import ControllerUsuario from "../controller/usuario.js"
import authMiddleware from "../middleware/auth.js"

const router = express.Router()

//Login
router.post("/login", ControllerUsuario.Login)
//Buscar todos
router.get("/todos", authMiddleware, ControllerUsuario.Buscar)
//Buscar um
router.get("/um:id", authMiddleware, ControllerUsuario.Um)
//Criar
router.post("/criar", authMiddleware, ControllerUsuario.Criar)
//Alterar
router.post("/alterar", authMiddleware, ControllerUsuario.Alterar)
//Deletar
router.post("/delete", authMiddleware, ControllerUsuario.Delete)

export default router