import { Container } from "@decorators/express";

export class FileHandler {
	async  streamToBuffer(readableStream: NodeJS.ReadableStream): Promise<Buffer> {
       return new Promise((resolve, reject) => {
         const chunks: Buffer[] = [];
         readableStream.on('data', (data) => {
           chunks.push(Buffer.isBuffer(data) ? data : Buffer.from(data));
         });
         readableStream.on('end', () => {
           resolve(Buffer.concat(chunks));
         });
         readableStream.on('error', reject);
       });
    }
}

Container.provide([
  { provide: FileHandler, useClass: FileHandler }
]);