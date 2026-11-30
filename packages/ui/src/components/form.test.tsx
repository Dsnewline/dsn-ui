import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import {
  Form, FormControl, FormErrorSummary, FormField, FormItem, FormLabel, FormMessage, FormReset, FormSubmit,
  type FormProps,
} from "./form";
import { Input } from "./input";

function Example(props: FormProps) {
  return (
    <Form {...props} aria-label="Event" noValidate>
      <FormErrorSummary />
      <FormField name="title">
        <FormItem>
          <FormLabel>Title</FormLabel>
          <FormControl><Input name="title" required /></FormControl>
          <FormMessage />
        </FormItem>
      </FormField>
      <FormSubmit>Save</FormSubmit>
      <FormReset>Reset</FormReset>
    </Form>
  );
}

describe("Form", () => {
  it("shows validation errors, focuses the invalid field and clears local errors on reset", async () => {
    const user = userEvent.setup();
    const onValidSubmit = vi.fn();
    render(<Example validate={() => ({ title: "Enter a title" })} onValidSubmit={onValidSubmit} />);
    const title = screen.getByRole("textbox", { name: "Title" });

    await user.click(screen.getByRole("button", { name: "Save" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Enter a title");
    expect(title).toHaveFocus();
    expect(title).toHaveAttribute("aria-invalid", "true");
    expect(onValidSubmit).not.toHaveBeenCalled();

    await user.click(screen.getByRole("button", { name: "Reset" }));
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(title).not.toHaveAttribute("aria-invalid");
  });

  it("prevents duplicate submissions while the async submit handler is pending", async () => {
    const user = userEvent.setup();
    let finish!: () => void;
    const onValidSubmit = vi.fn(
      (_data: FormData) => new Promise<void>((resolve) => { finish = resolve; }),
    );
    render(<Example onValidSubmit={onValidSubmit} />);
    const save = screen.getByRole("button", { name: "Save" });

    await user.type(screen.getByRole("textbox", { name: "Title" }), "Planning");
    await user.click(save);
    expect(save).toBeDisabled();
    fireEvent.submit(screen.getByRole("form", { name: "Event" }));
    expect(onValidSubmit).toHaveBeenCalledTimes(1);
    expect(onValidSubmit.mock.calls[0]?.[0].get("title")).toBe("Planning");

    finish();
    await waitFor(() => expect(save).toBeEnabled());
  });
});
