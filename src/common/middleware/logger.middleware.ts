import { Injectable, NestMiddleware } from "@nestjs/common";

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
    use(req: any, res: any, next: (error?: any) => void) {
        const time = Date.now();
        const { method, url} = req;

        console.log(`[${new Date().toISOString()}] ${method} ${url}`);
        next();
    }
    
}