import { PrismaClient } from "@prisma/client/extension";
import { newUserDTO } from "../DTOS/userDTO";

export class UserService {
  private prisma: PrismaClient;

  constructor() {
    this.prisma = new PrismaClient();
  }

  async getUser(userId: string) {
    const userExisting = await this.prisma.user.findUnique({
      where: { id: userId },
    });
    if (!userExisting) {
      return { message: "Usuario no encontrado" };
    }
    return userExisting;
  }

  async editUser(userId: string, userData: Partial<newUserDTO>) {
    const extistingUser = await this.prisma.user.findUnique({
      where: { id: userId },
    });
    if (!extistingUser) {
      return { message: "Usuario no encontrado para editar" };
    }
    return await this.prisma.user.update({
      where: { id: userId },
      data: userData,
    });
  }

  async deleteUser(userId: string) {
    const userExisting = await this.prisma.user.findUnique({
      where: { id: userId },
    });
    if (!userExisting) {
      return { message: "Usuario no encontrado para eliminar" };
    }
    return await this.prisma.user.delete({ where: { id: userId } });
  }
}
