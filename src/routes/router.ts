import { Router } from "express";

export class BaseRouter<TController> {
  public router: Router;
  protected controller: TController;

  constructor(Controller: TController) {
    this.router = Router();
    this.controller = Controller;
  }

  routes(): void {}
}
