import { useState, useEffect } from "react";
import dayjs from "dayjs";
import monthSelectPlugin from "flatpickr/dist/plugins/monthSelect";
import "flatpickr/dist/plugins/monthSelect/style.css";

import { Page } from "@components/ui/Page";
import { Button, DatePicker } from "@components/ui";
import { generate, getexcel } from "@services/payslip.service";
import { ArrowDownTrayIcon } from "@heroicons/react/24/solid";
import type { PayslipRequest } from "@viewmodel/requests/payroll/payslip.request.viewmodel";
import { toast } from "sonner";
import { SubRowPayroll } from "./SubRowPayroll";
import { PayrollColumns } from "./PayrollColumns";
import { CommonTable } from "@components/ui/commontable";
import type { Payslip } from "@viewmodel/payroll/payslip.viewmodel";
import { getall } from "@services/payslip.service.ts";
import { useNavigate } from "react-router";
import { getpdf } from "@services/payslip.service";

const Payroll = () => {
  // ----- States -----
  const navigate = useNavigate();
  const [selectedMonth, setSelectedMonth] = useState<Date | null>(null);
  const [resetSelectiontable, setResetSelectiontable] = useState(0);
  const [wagePeriod, setWagePeriod] = useState<{
    startDate: string | null;
    endDate: string | null;
  }>({
    startDate: null,
    endDate: null,
  });
  const [payRollData, setPayRollData] = useState<Payslip[]>([]);

  const today = new Date();
  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();
  const minMonth = currentMonth >= 2 ? currentMonth - 2 : 0;

  const loadData = async () => {
    try {
      if (wagePeriod.startDate) {
        const data = await getall(wagePeriod.startDate);
        setPayRollData(data);
      }
    } catch (error) {
      console.error("Failed to fetch payroll data", error);
    }
  }

  // ----- Side Effects -----
  useEffect(() => {
    const loadDay = dayjs(today).add(-1, 'month').set('date', 1).format('YYYY-MM-DD')
    setSelectedMonth(new Date(loadDay))
  }, [])

  useEffect(() => {
    if (selectedMonth) {
      const startDate = dayjs(selectedMonth)
        .startOf("month")
        .format("YYYY-MM-DD");
      const endDate = dayjs(selectedMonth).endOf("month").format("YYYY-MM-DD");
      setWagePeriod({ startDate, endDate });
    }
    loadData();
  }, [selectedMonth]);

  useEffect(() => {
    loadData();
  }, [wagePeriod])

  // ----- Event Handlers -----
  const onMonthSelect = (dates: Date[]) => {
    if (dates[0]) setSelectedMonth(dates[0]);
  };


  const OnDownloadExcel = async () => {
    if (!wagePeriod.startDate || !wagePeriod.endDate) {
      toast.warning(
        "Please select a valid wage month before generating payroll.",
        {
          className: "soft-color",
          position: "top-right",
        }
      );
      return;
    }

    const startDate = dayjs(selectedMonth)
      .startOf("month")
      .format("YYYY-MM-DD");
    const monthYear = dayjs(startDate).format("MMMM_YYYY");
    const TEMPLATE_FILE_NAME = `Payslip_${monthYear}.xlsx`;

    try {
      const databyte = await getexcel(startDate);
      if (!databyte) throw new Error("Empty Excel data");

      const byteCharacters = atob(databyte);
      const byteNumbers = Array.from(byteCharacters, (char) =>
        char.charCodeAt(0)
      );
      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });

      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = TEMPLATE_FILE_NAME;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Excel download error:", error);
      toast.error("Failed to generate payslip.", {
        className: "soft-color",
        position: "top-right",
      });
    }
  };

  function onViewPayslip(payslipId: string) {
    navigate("/payroll/viewpayslip", { state: { id: payslipId } });
  }

  const onDownloadPDF = async (row: Payslip) => {
    try {
      const currentDate = dayjs().format("MMMM-YYYY");
      const PDF_FileName = `${row.employeeCode}_${row.employeeName}_${currentDate}.pdf`;

      const databyte = await getpdf(row.payslipId);

      if (!databyte) {
        throw new Error("PDF data is empty or null.");
      }

      const byteCharacters = atob(databyte);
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

  // ----- API CALL -----
  const OnGenerate = async (employeeIds: number[] = []) => {
    if (!wagePeriod.startDate || !wagePeriod.endDate) {
      toast.warning(
        "Please select a valid wage month before generating payroll.",
        {
          className: "soft-color",
          position: "top-right",
        }
      );
      return;
    }

    const request: PayslipRequest = {
      startDate: new Date(wagePeriod.startDate),
      endDate: new Date(wagePeriod.endDate),
      employeeId: employeeIds,
    };

    try {
      const { success } = await generate(request);

      if (success) {
        if (employeeIds.length > 0) {
          toast.success("Payslip regenerated for selected employees!", {
            className: "soft-color",
            position: "top-right",
          });
        } else {
          toast.success("Payslip generated successfully!", {
            className: "soft-color",
            position: "top-right",
          });
        }
        setResetSelectiontable((prev) => prev + 1);
      } else {
        toast.warning("No payslips found for the selected period.", {
          className: "soft-color",
          position: "top-right",
        });
      }
    } catch (error) {
      toast.error("Failed to generate payslip.", {
        className: "soft-color",
        position: "top-right",
      });
      console.error("Payroll generation error:", error);
    }
  };

  // ----- Render -----
  return (
    <Page title="Payslip">
      <div className="transition-content px-6 pb-10 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between py-2">
          <h2 className="text-2xl font-semibold text-gray-800 dark:text-white">
            Employee Payroll
          </h2>

          <div className="flex flex-wrap items-center gap-2 justify-end">
            <Button
              color="primary"
              className="rounded-full"
              onClick={() => OnGenerate()}
            >
              Generate Payroll
            </Button>
            <Button
              color="primary"
              className="rounded-full"
              variant="soft"
              data-tooltip
              data-tooltip-content="Monthly Excel Report"
              data-tooltip-place="bottom"
              onClick={OnDownloadExcel}
            >
              <ArrowDownTrayIcon className="size-5" /> Download
            </Button>
          </div>
        </div>

        {/* Date Picker */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2">
          <DatePicker
            value={selectedMonth}
            options={{
              dateFormat: "F Y",
              plugins: [
                monthSelectPlugin({
                  shorthand: true,
                  dateFormat: "F Y",
                  altFormat: "F Y",
                  theme: "light",
                }),
              ],
              allowInput: true,
              disable: [
                (date: Date) => {
                  const year = date.getFullYear();
                  const month = date.getMonth();
                  return (
                    year !== currentYear ||
                    month < minMonth ||
                    month >= currentMonth
                  );
                },
              ],
            }}
            placeholder="Select Wage Month"
            id="wageMonth"
            label="Month"
            onChange={onMonthSelect}
          />
        </div>

        {/* Table */}
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-md p-4 shadow-sm">
          <CommonTable
            data={payRollData}
            columns={PayrollColumns({
              view: (row) => onViewPayslip(row?.payslipId),
              download: (row) => onDownloadPDF(row),
            })}
            SubComponent={SubRowPayroll}
            onSelectedRow={OnGenerate}
            resetSignal={resetSelectiontable}
          />
        </div>
      </div>
    </Page>
  );
};

export default Payroll;