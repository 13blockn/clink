import { NestMiddleware } from '@nestjs/common';
import { expressjwt } from 'express-jwt';
import { expressJwtSecret, GetVerificationKey } from 'jwks-rsa';
import * as jwt from 'jsonwebtoken';

export class AuthMiddleware implements NestMiddleware {
  use(req, res, next) {
    expressjwt({
      secret: expressJwtSecret({
        cache: true,
        rateLimit: true,
        jwksRequestsPerMinute: 5,
        jwksUri: `https://${process.env.AUTH0_DOMAIN}/.well-known/jwks.json`,
      }) as GetVerificationKey,
      audience: process.env.BASE_SERVICE_URL,
      issuer: `https://${process.env.AUTH0_DOMAIN}/`,
      algorithms: ['RS256'],
    })(req, res, (err) => {
      if (err) {
        const status = err.status || 500;
        const message =
          err.message || 'Sorry, we were unable to process your request.';
        return res.status(status).send({
          message,
        });
      }

      // Decode the JWT token and extract user ID
      const token = req.headers.authorization?.split(' ')[1];
      if (token) {
        const decodedToken = jwt.decode(token) as { sub: string };
        req.user = { userId: decodedToken.sub };
        //req.headers[USER_ID_HEADER_NAME] = decodedToken.sub;
      }
      next();
    });
  }
}
