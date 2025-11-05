import { createTableTagComponent } from "@components/ui/table/TableTags"

export const TBody = createTableTagComponent({
  className: "table-tbody group/tbody",
  component: "tbody",
});

export const THead = createTableTagComponent({
  className: "table-thead group/thead",
  component: "thead",
});

export const TFoot = createTableTagComponent({
  className: "table-tfoot group/tfoot",
  component: "tfoot",
});

export const Tr = createTableTagComponent({
  className: "table-tr group/tr",
  component: "tr",
});

export const Th = createTableTagComponent({
  className: "table-th group/th",
  component: "th",
});

export const Td = createTableTagComponent({
  className: "table-td group/td",
  component: "td",
});