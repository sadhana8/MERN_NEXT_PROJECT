import { Router } from "express";
import authorize from "../middleware/auth.middleware.js";
import { getUsers, getUser } from "../controller/user.controller.js";
import errorMiddleware from "../middleware/error.middleware.js";

const userRouter = Router();

userRouter.get('/', getUsers);
userRouter.get('/:id', authorize, errorMiddleware, getUser);

userRouter.post('/', (req, res) => {
   res.send({ title: 'Create user', message: 'New user created successfully' });
});

userRouter.put('/:id', (req, res) => {
   res.send({ title: 'Update user', message: `User with ID ${req.params.id} updated successfully` });
});

userRouter.delete('/:id', (req, res) => {
   res.send({ title: 'Delete user', message: `User with ID ${req.params.id} deleted successfully` });
});

export default userRouter;

