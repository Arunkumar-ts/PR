import { Page } from "@components/ui/Page";
import { useEffect, useState } from "react";
import { Worker, Viewer } from "@react-pdf-viewer/core";
import "@react-pdf-viewer/core/lib/styles/index.css";
import "@react-pdf-viewer/default-layout/lib/styles/index.css";
import { useLocation } from "react-router";
import { getpdf } from "@services/payslip.service";
import { Button } from "@components/ui";
import { useNavigate } from "react-router";

const ViewPayslip: React.FC = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const payslipId = state?.id;
  const [base64, setBase64] = useState("");
  const pdfBlobUrl = `data:application/pdf;base64,${base64}`;
  useEffect(() => {
    if (payslipId) {
      GetPaySlip();
    }
  }, []);

  const GetPaySlip = async () => {
    try {
      const data = await getpdf(payslipId);
      setBase64(data);
    } catch (error) {
      console.error("Download failed:", error);
    }
  };

  return (
    <>
      <Page title="View Payslip">
        <div className="px-4 py-6 space-y-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-xl font-semibold text-gray-800 dark:text-white">
              View Payslip
            </h2>
            <Button
              color="primary"
              onClick={() => navigate("/payroll/payroll")}
            >
              Back
            </Button>
          </div>
          <Worker
            workerUrl={`https://unpkg.com/pdfjs-dist@3.11.174/build/pdf.worker.min.js`}
          >
            <Viewer fileUrl={pdfBlobUrl} />
          </Worker>
        </div>
      </Page>
    </>
  );
};

export default ViewPayslip;
