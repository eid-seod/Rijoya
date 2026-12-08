import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";

export type AuthenticatedRequest = {
  headers: { authorization?: string };
  user?: { sub: string; email?: string; roles?: string[] };
};

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private readonly jwt: JwtService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const authorization = request.headers.authorization;
    const [scheme, token] = authorization?.split(" ") ?? [];

    if (scheme !== "Bearer" || !token) {
      throw new UnauthorizedException({ code: "missing_access_token" });
    }

    try {
      request.user = await this.jwt.verifyAsync<{ sub: string; email?: string; roles?: string[] }>(token);
      return true;
    } catch {
      throw new UnauthorizedException({ code: "invalid_access_token" });
    }
  }
}
