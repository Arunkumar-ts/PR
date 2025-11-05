import { Component } from "react";
import type { InputHTMLAttributes } from "react";

import flatpickr from "flatpickr";
import type { Options as FlatpickrOptions } from "flatpickr/dist/types/options";
import type { FlatpickrProps } from "../../../modals/flatpickerprops";
import type { Instance as FlatpickrInstance } from "flatpickr/dist/types/instance";


const hooks: (keyof FlatpickrProps)[] = [
  "onChange",
  "onOpen",
  "onClose",
  "onMonthChange",
  "onYearChange",
  "onReady",
  "onValueUpdate",
  "onDayCreate",
];



export class Flatpickr extends Component<FlatpickrProps> {
  static defaultProps: Partial<FlatpickrProps> = {
    options: {},
  };

  private node: HTMLInputElement | null = null;
  private flatpickr: FlatpickrInstance | null = null;

  componentDidMount() {
    this.createFlatpickrInstance();
  }

  componentWillUnmount() {
    this.destroyFlatpickrInstance();
  }

  componentDidUpdate(prevProps: FlatpickrProps) {
    const newOptions = mergeHooks(this.props.options || {}, this.props);
    const oldOptions = mergeHooks(prevProps.options || {}, prevProps);

    for (const key of Object.keys(newOptions) as (keyof FlatpickrOptions)[]) {
      if (newOptions[key] !== oldOptions[key] && this.flatpickr) {
        this.flatpickr.set(key, newOptions[key]);
      }
    }

    if (
      "value" in this.props &&
      this.props.value !== prevProps.value &&
      this.flatpickr
    ) {
      this.flatpickr.setDate(this.props.value as any, false);
    }
  }

  createFlatpickrInstance = () => {
    if (!this.node) return;

    let options: Partial<FlatpickrOptions> = {
      onClose: () => this.node?.blur?.(),
      ...(this.props.options || {}),
    };

    options = mergeHooks(options, this.props);

    this.flatpickr = flatpickr(this.node, options);

    if (this.props.value !== undefined) {
      this.flatpickr.setDate(this.props.value as any, false);
    }

    if (this.props.onCreate) {
      this.props.onCreate(this.flatpickr);
    }
  };

  destroyFlatpickrInstance = () => {
    if (this.props.onDestroy) {
      this.props.onDestroy(this.flatpickr);
    }

    if (this.flatpickr) {
      this.flatpickr.destroy();
      this.flatpickr = null;
    }
  };

  handleNodeChange = (node: HTMLInputElement | null) => {
    this.node = node;
    if (this.flatpickr) {
      this.destroyFlatpickrInstance();
      this.createFlatpickrInstance();
    }
  };

  render() {
    const {
      options,
      defaultValue,
      value,
      children,
      render,
      onCreate,
      onDestroy,
      ...rest
    } = this.props;

    // Remove all flatpickr-only props before assigning to inputProps
    const { 
      onChange, onOpen, onClose, onMonthChange, onYearChange, onReady, onValueUpdate, onDayCreate,
      options: _options, render: _render, children: _children, value: _value, defaultValue: _defaultValue,
      ...inputRest
    } = rest;

    const inputProps: InputHTMLAttributes<HTMLInputElement> = { ...inputRest };

    if (render) {
      // Only pass value if it's string, number, or readonly string[]
      const inputValue =
        typeof value === "string" ||
        typeof value === "number" ||
        (Array.isArray(value) && value.every(v => typeof v === "string"))
          ? value
          : undefined;
      return render({ ...inputProps, defaultValue, value: inputValue }, this.handleNodeChange);
    }

    return options?.wrap ? (
      <div {...inputProps} ref={this.handleNodeChange as any}>
        {children}
      </div>
    ) : (
      <input
        {...inputProps}
        defaultValue={defaultValue}
        ref={this.handleNodeChange}
      />
    );
  }
}

function mergeHooks(
  inputOptions: Partial<FlatpickrOptions>,
  props: FlatpickrProps
): Partial<FlatpickrOptions> {
  const options: Partial<FlatpickrOptions> = { ...inputOptions };

  for (const hook of hooks) {
    const hookValue = props[hook];
    if (hookValue) {
      const existing = options[hook as keyof FlatpickrOptions];
      const hookArray = Array.isArray(hookValue) ? hookValue : [hookValue];

      if (!existing) {
        options[hook as keyof FlatpickrOptions] = hookArray as any;
      } else if (Array.isArray(existing)) {
        options[hook as keyof FlatpickrOptions] = [...existing, ...hookArray] as any;
      } else {
        options[hook as keyof FlatpickrOptions] = [existing, ...hookArray] as any;
      }
    }
  }

  return options;
}