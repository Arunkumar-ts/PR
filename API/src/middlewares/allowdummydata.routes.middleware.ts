import { NextFunction, Request, Response } from 'express';
import { parseBoolean } from '../utils/extension-methods.utils';

export function AllowDummyDataRoutesMiddleware(_request: Request, response: Response, next: NextFunction): void {
    //TODO: Need to implement root path based restriction
    if ( parseBoolean( process.env.ALLOW_DUMMY_DATA_GENERATION ) ) {
        next();
    } else {
        response.status(403).json({message: 'Access Forbidden: Not accessible in live mode. Contact site administrator for more details.'});
    }
    
}
