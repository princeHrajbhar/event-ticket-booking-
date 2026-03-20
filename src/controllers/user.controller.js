import { createUserSchema } from "../validatores/user.validation";
import * as userService from "../services/user.service.js";
export const createUserController = async (req, res) => {
    try {
        const parsed = createUserSchema.parse(req.body);
        const user = await userService.createUser(parsed);
        res.status(201).json({
            success: true,
            data: user,
        });
    }
    catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};
