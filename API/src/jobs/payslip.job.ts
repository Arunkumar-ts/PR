import nodeCron from "node-cron";
import { PayslipHandler } from "../utils/payslip.handler";

export class PayslipJob {

    private payslipHandler = new PayslipHandler();

    async StartReconliation():Promise<void> {
        nodeCron.schedule('0 0 * * *', async () => {
            try {
            await this.payslipHandler.Reconciliation();
            console.log('Running reconciliation job...');
            } 
            catch (err) {
              console.error('Error during reconciliation:', err);
            }
        });
    }

    async StartGenerate():Promise<void> {
        nodeCron.schedule('*/05 * * * *', async () => {
            try {
            await this.payslipHandler.Generate();
            console.log('Running payslip generate job...');
            } 
            catch (err) {
              console.error('Error during payslip generate:', err);
            }
        });
    }
    
     async StartSendMail():Promise<void> {
        nodeCron.schedule('*/05 * * * *', async () => {
            try {
            await this.payslipHandler.SendMail();
            console.log('Running send mail job...');
            } 
            catch (err) {
              console.error('Error during send mail:', err);
            }
        });
    }
}
