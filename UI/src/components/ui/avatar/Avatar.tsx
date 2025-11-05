import { forwardRef } from "react";
import clsx from "clsx";
import type {
  ReactNode,
  CSSProperties,
  ElementType,
  ImgHTMLAttributes,
  HTMLAttributes,
} from "react";


import { colorFromText } from "@utils/colorFromText";
import { setThisClass } from "@utils/setThisClass";

const variants = {
  filled: "bg-this text-white",
  soft: "text-this-darker bg-this-darker/10 dark:text-this-lighter dark:bg-this-lighter/10",
};

const neutralVariants = {
  filled: "bg-gray-200 text-gray-700 dark:bg-surface-2 dark:text-dark-100",
  soft: "bg-gray-200/30 text-gray-700 dark:bg-surface-2/30 dark:text-dark-100",
};

interface AvatarClassNames {
  root?: string;
  display?: string;
  image?: string;
  initial?: string;
}

export interface AvatarProps extends HTMLAttributes<HTMLElement> {
  component?: ElementType;
  imgComponent?: ElementType;
  alt?: string;
  loading?: "auto" | "lazy" | "eager";
  imgProps?: ImgHTMLAttributes<HTMLImageElement>;
  src?: string;
  srcSet?: string;
  name?: string;
  initialColor?: string;
  initialVariant?: "filled" | "soft";
  initialProps?: HTMLAttributes<HTMLDivElement>;
  className?: string;
  classNames?: AvatarClassNames;
  children?: ReactNode;
  size?: number;
  style?: CSSProperties;
  indicator?: ReactNode;
  date?: Date | string;
}

const Avatar = forwardRef<HTMLElement, AvatarProps>((props, ref) => {
  const {
    component,
    imgComponent,
    alt,
    loading = "lazy",
    imgProps,
    src,
    srcSet,
    name,
    date,
    initialColor = "neutral",
    initialVariant = "filled",
    initialProps,
    className,
    classNames = {},
    children,
    size = 12,
    style,
    indicator,
    ...rest
  } = props;

  const Component = component || "div";
  const ImgComponent = imgComponent || "img";

  let resolvedColor = initialColor;
  let chars;

  function randomColor(): string {
    const colors = [
      "bg-red-200",
      "bg-green-200",
      "bg-blue-200",
      "bg-yellow-200",
      "bg-purple-200",
      "bg-pink-200",
      "bg-indigo-200",
      "bg-teal-200",
      "bg-orange-200",
      "bg-emerald-200",
      "bg-cyan-200",
      "bg-rose-200",
    ];
    const index = Math.floor(Math.random() * colors.length);
    return colors[index];
  }

  if (initialColor === "random") {
    resolvedColor = randomColor();
  } else if (date && initialColor === "auto") {
    const dateKey =
      typeof date === "string" ? date : date.toISOString().slice(0, 10);
    resolvedColor = colorFromText(dateKey);
  }

  if (name) {
    chars = name
      .match(/\b(\w)/g)
      ?.slice(0, 2)
      .join("");
    if (initialColor === "auto" && chars) {
      resolvedColor = colorFromText(chars);
    }
  }

  // Extract day and month
  let day = "";
  let month = "";
  if (date) {
    const d = typeof date === "string" ? new Date(date) : date;
    if (!isNaN(d.getTime())) {
      day = d.toLocaleDateString("en-US", { day: "2-digit" });
      month = d.toLocaleDateString("en-US", { month: "short" });
    }
  }

  return (
    <Component
      className={clsx(
        "avatar relative inline-flex shrink-0 ",
        date ? "rounded-none" : " border border-gray-300 rounded-full",
        className,
        classNames?.root
      )}
      ref={ref}
      style={{ height: `${size / 4}rem`, width: `${size / 4}rem`, ...style }}
      {...rest}
    >
      {src || srcSet ? (
        <ImgComponent
          className={clsx(
            "avatar-image avatar-display relative h-full w-full before:absolute before:inset-0 before:rounded-none before:bg-gray-150 dark:before:bg-dark-60",
            classNames?.display,
            classNames?.image
          )}
          src={src}
          srcSet={srcSet}
          alt={alt || name || "avatar"}
          loading={loading}
          {...imgProps}
        />
      ) : (
        <div
          className={clsx(
            "avatar-initial avatar-display flex h-full w-full select-none items-center justify-center font-medium uppercase",
            date ? "rounded-none" : "rounded-full", // 👈 conditionally round here too
            resolvedColor !== "neutral"
              ? initialColor === "random"
                ? resolvedColor
                : [
                    setThisClass(
                      [
                        "primary",
                        "secondary",
                        "info",
                        "success",
                        "warning",
                        "error",
                      ].includes(resolvedColor)
                        ? (resolvedColor as
                            | "primary"
                            | "secondary"
                            | "info"
                            | "success"
                            | "warning"
                            | "error")
                        : "primary"
                    ),
                    variants[initialVariant],
                  ]
              : neutralVariants[initialVariant],
            classNames?.display,
            classNames?.initial
          )}
          {...initialProps}
        >
          {date ? (
            <div className="flex flex-col items-center justify-center leading-tight">
  <span className="text-base font-bold">{day}</span>
  <span className="text-[0.65rem] uppercase font-bold">{month}</span>
</div>
          ) : name ? (
            chars
          ) : (
            children
          )}
        </div>
      )}

      {indicator}
    </Component>
  );
});

Avatar.displayName = "Avatar";

export { Avatar };
