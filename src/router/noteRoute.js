import { create, deleteList, getAll, updateList } from "../controller/noteController.js"
import express from 'express'
import { hastoken } from "../middleware/hastoken.js";

const noteRoute=express.Router()
noteRoute.post('/create',hastoken,create);
noteRoute.get('/getAll',hastoken,getAll);
noteRoute.put('/update/:id',hastoken,updateList);
noteRoute.delete('/delete/:id',hastoken,deleteList);

export default noteRoute