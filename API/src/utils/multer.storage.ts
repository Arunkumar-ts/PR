import multer from 'multer';
import {Request} from 'express';

const storage = multer.memoryStorage();

export const upload = multer({
    storage: storage,
    limits: {
        fileSize: 5 * 1024 * 1024, // 5 MB limit
    },
    fileFilter: (request: Request, file, cb) => {
        const contentType: string | undefined = request.headers['content-type'];

        if (!contentType || !contentType.startsWith('multipart/form-data'))
            cb(new Error("no files available in the stream"));

        const allowedMimeTypes = [
            "application/vnd.ms-excel", // .xls
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" // .xlsx
        ];

        if (allowedMimeTypes.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(new Error("Only .xls and .xlsx files are allowed"));
        }
    },
});