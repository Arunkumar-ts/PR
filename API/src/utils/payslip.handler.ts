import { PrismaClient } from "@prisma/client";
import Handlebars from "handlebars";
import pdf from "html-pdf"
import { BlobServiceClient } from '@azure/storage-blob';
import ReturnResponse from "../models/return-response";
import { Container } from "@decorators/express";
import { Injectable } from "@decorators/di";
import excel from 'exceljs'
import PayslipResponse from "../data-contracts/response/payslip-response";
import PayslipRequest from "../data-contracts/request/payslip-request";
import dayjs from "dayjs";
import nodemailer from 'nodemailer'

const prisma = new PrismaClient();
const containerName: string = process.env.AZURE_STORAGE_CONTAINER_NAME ?? "";
const folderName: string = process.env.EMPLOYEE_PAYSLIP_FOLDERNAME ?? "";
const account:string = process.env.AZURE_STORAGE_ACCOUNT_NAME ?? "";
const sas:string = process.env.AZURE_STORAGE_SAS_TOKEN ?? "";
const blobServiceClient = new BlobServiceClient(`https://${account}.blob.core.windows.net?${sas}`);
const payslipTemplate = process.env.PAYSLIP_GENERATE_TEMPLATE_FILENAME
const userName: string = process.env.EMAIL_USERNAME ?? "";
const password: string = process.env.EMAIL_PASSWORD ?? "";

@Injectable()
export class PayslipHandler {

    async Generate (): Promise<ReturnResponse> {
        try {
            const payslips = await prisma.payslip.findMany({
                where:{
                    PayslipStatus:"Pending",
                    IsDelete:false
                },
                 include: {
                    employee: {
                        include: {
                           designation: true,
                        },
                    },
                },
            })
            const payslipData = payslips.map(item=>({
               payslipId:item.PayslipId,
               wageMonth:item.WageMonth,
               employeeName:item.employee.EmployeeName,
               employeeCode:item.employee.EmployeeCode,
               designation:item.employee.designation.Designation,
               dateOfJoin:dayjs(item.employee.DateOfJoin).format('DD-MM-YYYY'),
               totalWorkingDay:item.TotalWorkingDay,
               totalLeaveTaken:item.TotalLeaveTaken.toFixed(2),
               lopCount:item.LOPCount.toFixed(2),
               employeeWorkingDay:item.EmployeeWorkingDay.toFixed(2),
               basicSalary:item.BasicSalary.toFixed(2),
               lopAmount:item.LOPAmount.toFixed(2),
               grossSalary:item.GrossSalary.toFixed(2),
               totalDeduction:item.TotalDeduction.toFixed(2),
               netSalary:item.NetSalary.toFixed(2)
            }))
            const containerClient = blobServiceClient.getContainerClient(containerName);
            const payslipBlobClient = containerClient.getBlobClient(`${payslipTemplate}`);
            const downloadBlobResponse = await payslipBlobClient.download();
            const downloadedBuffer = await this.streamToBuffer(downloadBlobResponse.readableStreamBody!);
            const template = Handlebars.compile(downloadedBuffer.toString('utf-8'));
            const options = {
               format: 'A4',
               orientation: 'portrait',
            };
            await Promise.all(
                payslipData.map(async (data) => {
                    const finalHtml = template(data);
                    const fileName = `${folderName}/${data.payslipId}.pdf`;
                    return new Promise<void>((resolve, reject) => {
                        pdf.create(finalHtml, options).toBuffer(async (err: Error | null, buffer: Buffer) => {
                            if (err) {
                                console.error('PDF generation error:', err);
                                return reject(err);
                            }
                            try {
                                const blockBlobClient = containerClient.getBlockBlobClient(fileName);
                                await blockBlobClient.uploadData(buffer, {
                                    blobHTTPHeaders: { blobContentType: "application/pdf" },
                                });
                                console.log('fileName:', fileName);

                                await prisma.payslip.update({
                                    data: {
                                        PayslipStatus: "Payslip generated"
                                    },
                                    where: {
                                        PayslipId: data.payslipId
                                    }
                                });
                                resolve();
                            } catch (uploadErr) {
                                console.log('Blob Error:', uploadErr);
                                reject(uploadErr);
                            }
                        });
                    });
                })
            );
            return ReturnResponse.createSuccess("Payslips generated", []);
        }
        catch (error) {
           const err = error instanceof Error ? error : new Error('Unknown error');
           console.log('Error:',err.message)
           return ReturnResponse.createFailure(err.message);
        }
    }

    async Reconciliation (): Promise<void> {
        try {
            const deletedPayslips = await prisma.payslip.findMany({
                where:{ IsDelete:true },
                select:{ PayslipId:true }
            })

            if (deletedPayslips.length === 0) {
                return;
            }
             
            const containerClient = blobServiceClient.getContainerClient(containerName);
              await Promise.all(
                deletedPayslips.map(async (data) => {
                    try {
                      const fileName = `${folderName}/${data.PayslipId}.pdf`;
                      const blobClient = containerClient.getBlockBlobClient(fileName);
                      await blobClient.deleteIfExists();
                    }
                    catch (blobErr) {
                     
                    }
                })
            );
            await prisma.payslip.deleteMany({
                where:{ IsDelete:true }
            })
        }
        catch (error) {
           
        }

    }

    async Excel ( wageMonth: string, requestData: PayslipRequest, payslipData: PayslipResponse[] ): Promise<string> {
        try {
            const workbook = new excel.Workbook();
            const worksheet = workbook.addWorksheet(`Payslip - ${wageMonth} `);
            const startDate = dayjs(requestData.startDate).format('DD-MM-YYYY');
            const endDate = dayjs(requestData.endDate).format('DD-MM-YYYY');
            worksheet.views = [ { state: 'frozen', ySplit: 4 } ];
            worksheet.mergeCells('A1:K1');
            worksheet.getCell('A1').value = 'MEHA INFOTECH';
            worksheet.getCell('A1').font = { size: 14, bold: true };
            worksheet.getCell('A1').alignment = { horizontal: 'center' };

            worksheet.mergeCells('A2:K2');
            worksheet.getCell('A2').value = `Payslip Report - (${wageMonth})`;
            worksheet.getCell('A2').font = { size: 12, bold: true };
            worksheet.getCell('A2').alignment = { horizontal: 'center' };

            worksheet.mergeCells('A3:K3');
            worksheet.getCell('A3').value = `From Date : ${startDate}  To Date : ${endDate}`;
            worksheet.getCell('A3').alignment = { horizontal: 'center' };

            const headerRowValues = [
                'EMPLOYEE CODE', 'EMPLOYEE NAME', 'TOTAL WORKING DAYS', 'LEAVE TAKEN', 'LOP COUNT',
                'EMPLOYEE WORKED DAYS', 'BASIC SALARY', 'LOP AMOUNT', 'GROSS SALARY',
                'TOTAL DEDUCTIONS', 'NET SALARY'
            ];
            const headerRow = worksheet.addRow(headerRowValues);
            headerRow.font = { bold: true };
            headerRow.alignment = { horizontal: 'center', vertical: 'middle' };
            headerRow.eachCell((cell, colNumber) => {
                cell.fill = {
                    type: 'pattern',
                    pattern: 'solid',
                    fgColor: { argb: 'FFD3D3D3' }
                };
                cell.border = {
                    top: { style: 'thin' },
                    bottom: { style: 'thin' },
                    left: { style: 'thin' },
                    right: { style: 'thin' }
                };
                worksheet.getColumn(colNumber).width = (cell.value? cell.value.toString().length: 0) + 5;
            });

            payslipData.forEach((data) => {
                worksheet.addRow([
                    data.employeeCode,
                    data.employeeName,
                    data.totalWorkingDay,
                    data.totalLeaveTaken,
                    data.lopCount,
                    data.employeeWorkingDay,
                    data.basicSalary,
                    data.lopAmount,
                    data.grossSalary,
                    data.totalDeduction,
                    data.netSalary
                ]);
            });

            const arrayBuffer = await workbook.xlsx.writeBuffer();
            const buffer = Buffer.from(arrayBuffer);
            return buffer.toString('base64');
           
        }
         catch (error) {
           return ''
        }
    }

    async  streamToBuffer(readableStream: NodeJS.ReadableStream): Promise<Buffer> {

        return new Promise((resolve, reject) => {

            if (!readableStream) return resolve(Buffer.alloc(0));
            
            const chunks: Buffer[] = [];
            readableStream.on('data', (data) => chunks.push(data instanceof Buffer ? data : Buffer.from(data)));
            readableStream.on('end', () => resolve(Buffer.concat(chunks)));
            readableStream.on('error', reject);
        });
    }

    async SendMail (): Promise<void> {
        try {

            const transporter = nodemailer.createTransport({
                service: 'gmail',
                auth: {
                    user: userName,
                    pass: password,
                },
            });
            const data = await prisma.payslip.findMany({
                where:{
                    PayslipStatus: "Payslip generated"
                },
                include:{
                    employee:true
                }
            })
            const containerClient = blobServiceClient.getContainerClient(containerName);
            await Promise.all (
                data.map( async ( item ) => {
                    let employeeName = item.employee.EmployeeName;
                    let employeeCode = item.employee.EmployeeCode;
                    let wageMonth = item.WageMonth;
                    let subject = `Payslip of the month ${wageMonth}`;
                    let text = `Dear ${employeeName} (${employeeCode}),\r\n \r\n\ Please find your payslip for the month of ${wageMonth}.`;
                    let fileName = `${employeeCode}_${employeeName}_${wageMonth}.pdf`
                    const blobFolder = `${folderName}/${item.PayslipId}.pdf`;
                    const blobClient = containerClient.getBlockBlobClient(blobFolder);
                    const response = await blobClient.download();
                    const buffer = await this.streamToBuffer(response.readableStreamBody!)
                    const mailOptions = {
                        from: process.env.EMAIL_USER,
                        to: item.employee.PersonalEmail,
                        subject: subject,
                        text: text,
                        attachments: [
                            {
                                filename: fileName,
                                content: buffer,
                            },
                        ],
                    };
                    const info = await transporter.sendMail(mailOptions);
                    await prisma.payslip.update({
                        data: {
                              PayslipStatus:"Completed"
                        },
                        where:{
                              PayslipId:item.PayslipId
                        }
                    })
                    console.log('Email sent:', info.response );
                })
            )
        }
        catch (error) {
           
        }
    }
} 

Container.provide([
  { provide: PayslipHandler, useClass: PayslipHandler }
]);