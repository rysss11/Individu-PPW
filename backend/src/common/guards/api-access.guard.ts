import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';

@Injectable()
export class ApiAccessGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const expectedToken = process.env.APP_API_TOKEN;
    if (!expectedToken) {
      throw new UnauthorizedException('Konfigurasi APP_API_TOKEN belum diatur');
    }

    const headerToken = request.headers['x-api-token'];
    const authHeader = request.headers['authorization'];
    const bearerToken =
      typeof authHeader === 'string' && authHeader.startsWith('Bearer ')
        ? authHeader.slice(7).trim()
        : undefined;

    const providedToken =
      typeof headerToken === 'string' ? headerToken.trim() : bearerToken;

    if (!providedToken || providedToken !== expectedToken) {
      throw new UnauthorizedException(
        'Akses ditolak: token autentikasi tidak valid atau tidak disertakan',
      );
    }

    return true;
  }
}
