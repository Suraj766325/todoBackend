import Todo from "../models/todo.model.js";
import ApiError from "../utils/apiError.js";
import ApiResponse from "../utils/apiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";



const addTodo=asyncHandler(
    async(req,res)=>{
        const user=req.user
        const {content}=req.body
        if(!content?.trim()) throw new ApiError(400,"content is required")
        const todo=await Todo.create({
            content,
            owner:user._id,
        })
        if(!todo) throw new ApiError(500,"something went wrong")
        res.status(200)
            .json(new ApiResponse(200,"todo added",todo))
    }
)


const deleteTodo=asyncHandler(
    async(req,res)=>{
        const {todoId}=req.params
        const user=req.user
        if(!todoId) throw new ApiError(400,"todoId is required")
        const todo=await Todo.findOneAndDelete({_id:todoId,owner:user._id})
        if(!todo) throw new ApiError(404,"todo not found")
        res.status(200)
            .json(new ApiResponse(200,"todo delete hua",{}))
    }
)


const updateTodo=asyncHandler(
    async(req,res)=>{
        const {todoId}=req.params
        const user=req.user
        if(!todoId) throw new ApiError(400,"todoId is required")
        const {content}=req.body
        if(!content?.trim()) throw new ApiError(400,"content is required")
        const todo=await Todo.findOneAndUpdate({_id:todoId,owner:user._id},{content},{new:true})
        if(!todo) throw new ApiError(404,"todo not found")
        res.status(200)
            .json(new ApiResponse(200,"content updated",todo))
    }
)


const toggleCompleted=asyncHandler(
    async(req,res)=>{
        const {todoId}=req.params
        const user=req.user
        if(!todoId) throw new ApiError(400,"todoId id is required")
        const todo=await Todo.findOne({_id:todoId,owner:user._id})
        if(!todo) throw new ApiError(404,"todo not found")
        todo.completed=!todo.completed
        await todo.save()
        res.status(200)
            .json(new ApiResponse(200,"toggleCompleted",todo))
        
    }
)


const listTodo=asyncHandler(
    async(req,res)=>{
        const user=req.user
        const todo=await Todo.find({owner:user._id}).sort({createdAt:-1})
        res.status(200)
            .json(new ApiResponse(200,"all todo fetched",todo))
    }
)


export {
    addTodo,
    deleteTodo,
    updateTodo,
    toggleCompleted,
    listTodo
}