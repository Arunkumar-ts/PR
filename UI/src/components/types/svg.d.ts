declare module "*.svg?react" {
  import { ReactElement, SVGProps } from "react";
  const content: (props: SVGProps<SVGSVGElement>) => ReactElement;
  export default content;
}

declare module "*.svg" {
  const content: string;
  export default content;
}

declare module "simplebar-react" {
  import { ComponentType } from "react";
  import "simplebar-react/dist/simplebar.min.css";

  const SimpleBar: ComponentType<any>;
  export default SimpleBar;
}