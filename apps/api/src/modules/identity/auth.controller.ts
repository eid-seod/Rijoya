import {
  BadRequestException,
  ConflictException,
  Controller,
  ForbiddenException,
  HttpCode,
  HttpStatus,
  Get,
  Post,
  UnauthorizedException,
  Body,
  Req,
  UseGuards,
} from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { IdentityError } from "./identity.errors.js";
import { authenticate, registerCustomer } from "./identity.service.js";
import { loginSchema, registerCustomerSchema } from "./identity.schema.js";
import { JwtAuthGuard, type AuthenticatedRequest } from "./jwt-auth.guard.js";

@Controller("api/v1/auth")
export class AuthController {
  constructor(private readonly jwt: JwtService) {}

  @Post("register")
  async register(@Body() body: unknown) {
    const parsed = registerCustomerSchema.safeParse(body);
    if (!parsed.success) {
      throw new BadRequestException({ code: "validation_error", issues: parsed.error.issues });
    }

    try {
      const user = await registerCustomer(parsed.data);
      return { user, accessToken: await this.jwt.signAsync({ sub: user.id, roles: user.roles }) };
    } catch (error) {
      this.throwIdentityError(error);
    }
  }

  @Post("login")
  @HttpCode(HttpStatus.OK)
  async login(@Body() body: unknown) {
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      throw new BadRequestException({ code: "validation_error", issues: parsed.error.issues });
    }

    try {
      const user = await authenticate(parsed.data);
      return { user, accessToken: await this.jwt.signAsync({ sub: user.id, roles: user.roles }) };
    } catch (error) {
      this.throwIdentityError(error);
    }
  }

  @Get("me")
  @UseGuards(JwtAuthGuard)
  me(@Req() request: AuthenticatedRequest) {
    return { user: request.user };
  }

  private throwIdentityError(error: unknown): never {
    if (!(error instanceof IdentityError)) {
      throw error;
    }
    if (error.code === "email_in_use") {
      throw new ConflictException({ code: error.code });
    }
    if (error.code === "account_unavailable") {
      throw new ForbiddenException({ code: error.code });
    }
    throw new UnauthorizedException({ code: "invalid_credentials" });
  }
}
