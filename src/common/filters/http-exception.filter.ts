import { Catch, ExceptionFilter, ArgumentsHost, HttpException } from '@nestjs/common';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
    catch(exception: unknown, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const res = ctx.getResponse();

        let status = 500;
        let message: any = {
            message: 'Internal server error',
            error: '',
        };

        if (exception instanceof HttpException) {
            status = exception.getStatus();
            const response = exception.getResponse();

            if (typeof response === 'string') {
                message = {
                    message: response,
                    error: '',
                };
            } else {
                const responseObj = response as any;
                message = {
                    message: responseObj.message,
                    error: responseObj.error,
                };
            }
        }

        res.status(status).json({
            success: false,
            statusCode: status,
            message,
        });
    }
}