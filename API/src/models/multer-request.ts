import { Request as ApiRequest } from 'express';
import { File as MulterFile } from 'multer';

export default interface MulterRequest extends ApiRequest {
    file: MulterFile;
}