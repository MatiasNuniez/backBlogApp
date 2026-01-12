import { BaseRouter } from "./router";
import { AuthController } from "../controllers/auth.contoller";

class AuthRoute extends BaseRouter<AuthController> {
  constructor() {
    super(new AuthController());
  }

  routes(): void {
    this.router.post("/signUp", this.controller.signUp);
    this.router.post("/login", this.controller.login);
  }
}
