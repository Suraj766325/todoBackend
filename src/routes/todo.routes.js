import { Router } from "express";
import verifyJWT from "../middlewares/auth.middleware.js";
import { addTodo, deleteTodo, listTodo, toggleCompleted, updateTodo } from "../controllers/todo.controller.js";


const router=Router()

router.use(verifyJWT)

router.route('/')
    .post(addTodo)
    .get(listTodo)

router.route('/:todoId')
    .delete(deleteTodo)
    .patch(updateTodo)

router.route('/:todoId/toggle').patch(toggleCompleted)

export default router