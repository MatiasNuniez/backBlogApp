import { Request, Response } from "express";
import { newUserDTO, userLoginDTO } from "../DTOS/userDTO";
import { AuthService } from "../services/auth.service";

export class AuthController {
  private authService: AuthService;

  constructor(authService: AuthService) {
    this.authService = authService;
  }

  signUp = async (req: Request, res: Response) => {
    const data: newUserDTO = req.body;
    if (!data.email || !data.lastName || !data.name || !data.password)
      return res.status(400).json({
        msj: "No se proporciono los datos necesarios para el registro del usuario",
      });
    try {
      const newUser = await this.authService.createUser(data);
      return res
        .status(201)
        .json({ msg: "usuario creado correctamente con el email:", user: newUser });
    } catch (error) {
      res.status(400).json({ msj: "Error al intentar crear usuario" });
    }
  };

  login = async (req: Request, res: Response) => {
    const data: userLoginDTO = req.body;
    if (!data.email || !data.password)
      return res.status(400).json({
        msj: "No se proporciono los datos necesarios para el inicio de sesion del usuario",
      });
    try {
      const dataLogin = await this.authService.loginUser(data);

      return res
        .status(200)
        .json({ token: dataLogin});
    } catch (error) {
      return res.status(404).json({ msj: "Error al iniciar sesion" });
    }
  };
}
