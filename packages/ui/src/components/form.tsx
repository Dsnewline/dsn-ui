"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@dsnewline/utils";
<<<<<<< HEAD
import { Button, type ButtonProps } from "./button";
import { Label } from "./label";

export type FormErrors = Readonly<Record<string, string | undefined>>;

const FormContext = React.createContext<{
  errors: FormErrors;
  submitting: boolean;
}>({ errors: {}, submitting: false });

=======
import { Label } from "./label";

>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f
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
<<<<<<< HEAD
  const { errors } = React.useContext(FormContext);
  const message = error ?? (name && Object.hasOwn(errors, name) ? errors[name] : undefined);
  return <FormFieldContext.Provider value={{ name, error: message }}>{children}</FormFieldContext.Provider>;
=======
  return <FormFieldContext.Provider value={{ name, error }}>{children}</FormFieldContext.Provider>;
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f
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

<<<<<<< HEAD
export type FormProps = React.ComponentProps<"form"> & {
  errors?: FormErrors;
  validate?: (data: FormData) => FormErrors | Promise<FormErrors>;
  onValidSubmit?: (data: FormData) => void | Promise<void>;
  onSubmissionError?: (error: unknown) => void;
  focusFirstError?: boolean;
};

export function Form({
  className,
  errors,
  validate,
  onValidSubmit,
  onSubmissionError,
  focusFirstError = true,
  onSubmit,
  onReset,
  children,
  ...props
}: FormProps) {
  const [validationErrors, setValidationErrors] = React.useState<FormErrors>({});
  const [submitting, setSubmitting] = React.useState(false);
  const pending = React.useRef(false);
  const resetVersion = React.useRef(0);

  async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    if (pending.current) {
      event.preventDefault();
      return;
    }
    onSubmit?.(event);
    if (event.defaultPrevented) return;
    event.preventDefault();

    const form = event.currentTarget;
    const version = resetVersion.current;
    const submitter = event.submitter;
    pending.current = true;
    setSubmitting(true);

    try {
      const data = new FormData(form, submitter);
      const nextErrors = validate ? await validate(data) : {};
      if (version !== resetVersion.current) return;
      setValidationErrors(nextErrors);
      if (Object.values(nextErrors).some(Boolean)) {
        if (focusFirstError) {
          const firstInvalid = Array.from(form.elements).find((control): control is HTMLElement => {
            const name = control.getAttribute("name");
            return control instanceof HTMLElement && !control.matches(":disabled")
              && name != null && Object.hasOwn(nextErrors, name) && Boolean(nextErrors[name]);
          });
          firstInvalid?.focus();
        }
        return;
      }
      await onValidSubmit?.(data);
    } catch (error) {
      if (version === resetVersion.current) onSubmissionError?.(error);
    } finally {
      pending.current = false;
      setSubmitting(false);
    }
  }

  return (
    <FormContext.Provider value={{ errors: { ...validationErrors, ...errors }, submitting }}>
      <form
        data-slot="form"
        className={cn("dsn-form", className)}
        aria-busy={submitting || undefined}
        {...props}
        onSubmit={validate || onValidSubmit ? handleSubmit : onSubmit}
        onReset={(event) => {
          onReset?.(event);
          if (event.defaultPrevented) return;
          resetVersion.current += 1;
          setValidationErrors({});
        }}
      >
        {children}
      </form>
    </FormContext.Provider>
  );
}

export function FormErrorSummary({ className, ...props }: React.ComponentProps<"ul">) {
  const { errors } = React.useContext(FormContext);
  const entries = Object.entries(errors).filter(([, error]) => Boolean(error));
  if (!entries.length) return null;

  return (
    <ul role="alert" data-slot="form-error-summary" className={cn("dsn-form-message", className)} {...props}>
      {entries.map(([name, error]) => <li key={name}>{error}</li>)}
    </ul>
  );
}

export function FormSubmit({ loading, ...props }: ButtonProps) {
  const { submitting } = React.useContext(FormContext);
  return <Button {...props} type="submit" loading={submitting || loading} />;
}

export function FormReset(props: ButtonProps) {
  return <Button variant="outline" {...props} type="reset" />;
=======
export type FormProps = React.ComponentProps<"form">;

export function Form({ className, ...props }: FormProps) {
  return <form data-slot="form" className={cn("dsn-form", className)} {...props} />;
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f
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
