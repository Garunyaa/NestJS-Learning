import { Injectable, NestMiddleware } from '@nestjs/common';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
    use(req: any, res: any, next: () => void) {
        req.role = req.headers['role'];
        console.log('Middleware executed');
        next();
    }
}