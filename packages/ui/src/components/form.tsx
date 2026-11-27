"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@dsnewline/utils";
import { Label } from "./label";

type FormFieldContextValue = {
  name?: string;
  error?: string;
};

const FormFieldContext = React.createContext<FormFieldContextValue>({});

type FormItemContextValue = {
  id: string;
};

const FormItemContext = React.createContext<FormItemContextValue | null>(null);

export type FormFieldProps = {
  name?: string;
  error?: string;
  children: React.ReactNode;
};

export function FormField({ name, error, children }: FormFieldProps) {
  return <FormFieldContext.Provider value={{ name, error }}>{children}</FormFieldContext.Provider>;
}

function useFormField() {
  const fieldContext = React.useContext(FormFieldContext);
  const itemContext = React.useContext(FormItemContext);

  if (!itemContext) {
    throw new Error("useFormField must be used within <FormItem>");
  }

  const { id } = itemContext;
  const { name, error } = fieldContext;

  return {
    id,
    name,
    error,
    formItemId: `${id}-form-item`,
    formDescriptionId: `${id}-form-item-description`,
    formMessageId: `${id}-form-item-message`,
  };
}

export type FormProps = React.ComponentProps<"form">;

export function Form({ className, ...props }: FormProps) {
  return <form data-slot="form" className={cn("dsn-form", className)} {...props} />;
}

export type FormItemProps = React.ComponentProps<"div">;

export function FormItem({ className, ...props }: FormItemProps) {
  const id = React.useId();

  return (
    <FormItemContext.Provider value={{ id }}>
      <div data-slot="form-item" className={cn("dsn-form-item", className)} {...props} />
    </FormItemContext.Provider>
  );
}

export type FormLabelProps = React.ComponentProps<typeof Label>;

export function FormLabel({ className, ...props }: FormLabelProps) {
  const { error, formItemId } = useFormField();

  return (
    <Label
      data-slot="form-label"
      className={cn(error && "dsn-form-label-error", className)}
      htmlFor={formItemId}
      {...props}
    />
  );
}

export type FormControlProps = React.ComponentProps<typeof Slot>;

export function FormControl(props: FormControlProps) {
  const { error, formItemId, formDescriptionId, formMessageId } = useFormField();

  return (
    <Slot
      data-slot="form-control"
      id={formItemId}
      aria-describedby={error ? `${formDescriptionId} ${formMessageId}` : formDescriptionId}
      aria-invalid={error ? true : undefined}
      {...props}
    />
  );
}

export type FormDescriptionProps = React.ComponentProps<"p">;

export function FormDescription({ className, ...props }: FormDescriptionProps) {
  const { formDescriptionId } = useFormField();

  return (
    <p
      data-slot="form-description"
      id={formDescriptionId}
      className={cn("dsn-form-description", className)}
      {...props}
    />
  );
}

export type FormMessageProps = React.ComponentProps<"p">;

export function FormMessage({ className, children, ...props }: FormMessageProps) {
  const { error, formMessageId } = useFormField();
  const body = error ?? children;

  if (!body) return null;

  return (
    <p
      data-slot="form-message"
      id={formMessageId}
      className={cn("dsn-form-message", className)}
      {...props}
    >
      {body}
    </p>
  );
}

export { useFormField };
