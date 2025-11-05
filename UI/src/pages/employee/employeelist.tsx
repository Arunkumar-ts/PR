import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import { Page } from "@components/ui/Page";
import { Input, Upload, Button } from "@components/ui";
import { DeleteConfirmModal } from "@components/ui/modal/DeleteConfirmModal";
import { PaginationRounded } from "@components/ui/pagination/PaginationRounded.tsx";
import { EmployeeItem } from "./EmployeeItem.tsx";
import type { EmployeeViewModel } from "@viewmodel/employee/employee.viewmodel.ts";
import type { PaginationRequest } from "@viewmodel/requests/common/pagination.request.viewmodel.ts";
import { getEmployeeList, getEmployeeTemplate, Import, deleteEmployee } from "../../services/employee/employee.service.ts";
import { MagnifyingGlassIcon, CloudArrowUpIcon, PlusCircleIcon, ArrowDownTrayIcon,} from "@heroicons/react/24/solid";
import type { ReturnResponse } from "@viewmodel/responses/common/return.response.ts";
import { toast } from "sonner";
import { ErrorModal } from "./components/ErrorModal.tsx";

export function EmployeeList() {
  // ----- States -----
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize] = useState(8);
  const [data, setData] = useState<EmployeeViewModel[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<number | null>(
    null
  );
  const [errors, setErrors] = useState([]);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const TEMPLATE_FILE_NAME = "ImportEmployee.xlsx";

  const navigate = useNavigate();
  const fileRef = useRef<HTMLInputElement>(null);
  // ----- API CALL -----
  const loadEmployees = async () => {
    setLoading(true);
    const pagination: PaginationRequest = {
      pageIndex: page,
      pageSize,
      searchString: search,
    };

    const result = await getEmployeeList(pagination);

    setData(
      (result.items ?? []).map((item: EmployeeViewModel) => ({
        ...item,
      }))
    );
    setTotalCount(result.totalCount ?? 0);
    setLoading(false);
  };

  useEffect(() => {
    loadEmployees();
  }, [search, page, pageSize]);

  // ----- Event Handlers -----
  const onDownloadTemplate = async () => {
    try {
      const databyte = await getEmployeeTemplate();

      if (!databyte) {
        throw new Error("Template data is empty or null.");
      }

      const byteCharacters = atob(databyte);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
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
      console.error("Download failed:", error);
    }
  };

  const onFileChange = (file: File) => {
    if (file) {
      BulkImport(file).finally(() => {
        if (fileRef.current) {
          fileRef.current.value = "";
        }
      });
    }
  };

  const onPageChange = (newPage: number) => {
    setPage(newPage);
  };

  const onOpenDeleteModal = (uid: number) => {
    setSelectedEmployeeId(uid);
    setIsDeleteModalOpen(true);
  };

  const onCloseDeleteModal = () => {
    setSelectedEmployeeId(null);
    setIsDeleteModalOpen(false);
  };

  const onConfirmDelete = async () => {
    if (selectedEmployeeId !== null) {
      try {
        const result = await deleteEmployee(selectedEmployeeId);
        
        if (result?.code === 200) {
          toast.success(result?.message, {
            className: "soft-color",
            position: "top-right",
          });
          loadEmployees(); 
        } else {
          toast.error(result?.message, {
            className: "soft-color",
            position: "top-right",
          });
        }
      } catch (error) {
        console.error("Employee delete failed:", error);
      } finally {
        onCloseDeleteModal();
      }
    }
  };

  const BulkImport = async (file: File) => {
    try {
      const result: ReturnResponse | null = await Import(file);
      if (result?.code === 201) {
        toast.success(result?.message, {
          className: "soft-color",
          position: "top-right",
        });
        loadEmployees();
      } else {
        toast.error(result?.message, {
          className: "soft-color",
          position: "top-right",
        });
        const errorData = result?.errors;
        setErrors(errorData);
        setIsOpen(true);
      }
    } catch (error) {
      console.error("Import failed:", error);
    }
  };

  // ----- Render -----
  return (
    <Page title="Employee">
      <div className="px-4 py-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-white">
            Employee List
          </h2>
          <ErrorModal
            data={errors ?? []}
            isopen={isOpen}
            onClose={() => setIsOpen(false)}
          />
          <div className="flex flex-wrap items-center gap-2 justify-end">
            <Button
              color="primary"
              variant="soft"
              className="rounded-full border"
              onClick={onDownloadTemplate}
            >
              <ArrowDownTrayIcon className="size-5" />
              <span>Template</span>
            </Button>

            <Upload
              ref={fileRef}
              onChange={onFileChange}
              multiple={false}
              accept=".csv, .xlsx"
            >
              {({ ...props }) => (
                <Button
                  color="primary"
                  {...props}
                  className="space-x-2 rounded-full"
                >
                  <CloudArrowUpIcon className="size-5" />
                  <span>Import</span>
                </Button>
              )}
            </Upload>

            <Button
              color="primary"
              onClick={() => navigate("/employee/employee")}
              className="rounded-full"
            >
              <PlusCircleIcon className="size-5" />
              <span>Add</span>
            </Button>

            <Input
              classNames={{
                input: "h-9 rounded-full text-sm",
              }}
              prefix={<MagnifyingGlassIcon className="size-5" />}
              className="w-full sm:w-[250px]"
              placeholder="Search here..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
            />
          </div>
        </div>

        {/* Delete Modal */}
        <DeleteConfirmModal
          show={isDeleteModalOpen}
          onClose={onCloseDeleteModal}
          onConfirm={onConfirmDelete}
          state="pending"
        />

        {/* Loading & Employee Grid*/}
        {loading ? (
          <div className="text-center py-4">Loading employees...</div>
        ) : data.length === 0 ? (
          <div className="text-center py-4 text-gray-500">No data found.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {data.map((user) => (
              <EmployeeItem
                key={user.employeeId}
                employeeId={user.employeeId}
                employeeName={user.employeeName}
                employeeCode={user.employeeCode}
                avatar={user.avatar ?? null}
                isOnline={user.isOnline}
                designation={user.designation}
                mobileNo={user.mobileNo}
                personalEmail={user.personalEmail}
                dateofJoin={user.dateofJoin}
                onDelete={onOpenDeleteModal}
              />
            ))}
          </div>
        )}

        {/* Pagination */}
        <div className="flex justify-end">
          <PaginationRounded
            totalCount={totalCount}
            pageIndex={page}
            pageSize={pageSize}
            OnChange={onPageChange}
          />
        </div>
      </div>
    </Page>
  );
}

export default EmployeeList;
