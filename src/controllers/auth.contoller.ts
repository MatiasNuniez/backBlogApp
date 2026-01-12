import { Request, Response } from "express";
import { userDTO, userLoginDTO } from "../DTOS/userDTO";
import { AuthService } from "../services/auth.service";
import { LoginI } from "../interfaces/LoginI";

export class AuthController extends AuthService {
  super() {}

  signUp = async (req: Request, res: Response) => {
    const data: userDTO = req.body;
    if (!data)
      return res.status(400).json({
        msj: "No se proporciono los datos necesarios para el registro del usuario",
      });
    try {
      const newUser = await this.createUser(data);
      return res
        .status(201)
        .json({ msg: "usuario creado correctamente", user: newUser });
    } catch (error) {
      res.status(400).json({ msj: "Error al intentar crear usuario" });
    }
  };

  login = async (req: Request, res: Response) => {
    const data: userLoginDTO:LoginI = req.body;
    if (!data)
      return res.status(400).json({
        msj: "No se proporciono los datos necesarios para el inicio de sesion del usuario",
      });
    try {
      const dataLogin = await this.loginUser(data);
      return res
        .status(200)
        .json({ user: dataLogin.user, token: dataLogin.token });
    } catch (error) {
      return res.status(404).json({ msj: "Error al iniciar sesion" });
    }
  };
}
