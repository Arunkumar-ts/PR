import { createSafeContext } from "../../../utils/createSafeContext";
import type { PaginationContextValue } from "@components/types/paginationcontextvalue"


export const [PaginationProvider, usePaginationContext] =
  createSafeContext<PaginationContextValue>(
    "Pagination component was not found in tree"
  );
