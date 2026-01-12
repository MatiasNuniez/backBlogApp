import { userDTO, userLoginDTO } from "../DTOS/userDTO";
import { prisma } from "../lib/prisma";
import { PrismaClient } from "@prisma/client/extension";
import bcrypt from "bcryptjs";
import { Jwt } from "jsonwebtoken";

export class AuthService {
  private secretKey: string;
  private prisma: PrismaClient;
  constructor() {
    this.secretKey = process.env.SECRETKEY || "";
    this.prisma = prisma;
  }

  async createUser(user: userDTO) {
    const hash = bcrypt.hashSync(user.password, 10);
    user = { ...user, password: hash };
    return await this.prisma.user.create({ data: user });
  }

  async loginUser(user: userLoginDTO) {
    const existsUser = await prisma.user.findUnique({
      where: { email: user.email },
    });
    if (existsUser && (await bcrypt.compare(user.password, existsUser.password))) {
      let token = 
    }
  }
}
