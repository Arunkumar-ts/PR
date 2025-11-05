import { EyeIcon, ArrowDownTrayIcon } from "@heroicons/react/24/outline";
import { Button } from "@components/ui";
import { getpdf } from "@services/payslip.service";
import dayjs from "dayjs";
import type { RowActionsProps } from "@viewmodel/common/row.viewmodel";
import { useNavigate } from "react-router";

export function RowActions({ row }: RowActionsProps) {
  const payslipId = row.original.payslipId;
  const currentDate = dayjs().format("MMMM-YYYY");
  const PDF_FileName = `${row.original.employeeCode}_${row.original.employeeName}_${currentDate}.pdf`;
  const navigate = useNavigate();
  const onDownloadPDF = async (payslipId: string) => {
    try {
      const databyte = await getpdf(payslipId);

      if (!databyte) {
        throw new Error("PDF data is empty or null.");
      }

      const byteCharacters = atob(databyte); // Decode base64
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }

      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], { type: "application/pdf" });

      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = PDF_FileName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Download failed:", error);
    }
  };

  function onViewPayslip(payslipId: string) {
    navigate("/payroll/viewpayslip", { state: { id: payslipId } });
  }

  return (
    <div className="flex space-x-2">
      <Button
        variant="outlined"
        className="w-10 px-2"
        onClick={() => onViewPayslip(payslipId)}
      >
        <EyeIcon className="mr-1 h-5 w-5 text-blue-500 stroke-blue-600 stroke-[2.5]" />
      </Button>

      <Button
        variant="outlined"
        className="w-10 px-2"
        onClick={() => onDownloadPDF(payslipId)}
      >
        <ArrowDownTrayIcon className="mr-1 h-5 w-5 text-blue-500 stroke-blue-500 stroke-[2.5]" />
      </Button>
    </div>
  );
}
