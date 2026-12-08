import { Module } from "@nestjs/common";
import { JwtModule } from "@nestjs/jwt";
import { AuthController } from "./auth.controller.js";

@Module({
  imports: [
    JwtModule.register({
      secret: process.env.JWT_SECRET ?? "development-only-change-me",
      signOptions: { expiresIn: 900 },
    }),
  ],
  controllers: [AuthController],
})
export class AuthModule {}
