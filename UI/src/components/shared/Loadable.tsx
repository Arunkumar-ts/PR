import { Suspense} from "react";
import type {ComponentType, FC } from "react";

const Loadable = <P extends object>(
  Component: ComponentType<P>,
  Fallback?: FC
) => (props: P) => (
  <Suspense fallback={Fallback && <Fallback />}>
    <Component {...props} />
  </Suspense>
);

export { Loadable };
