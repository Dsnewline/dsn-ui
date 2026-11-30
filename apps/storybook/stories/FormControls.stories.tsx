import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  Form,
  FormControl,
  FormErrorSummary,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormReset,
  FormSubmit,
  Input,
  Toggle,
  ToggleGroup,
  ToggleGroupItem,
} from "@dsnewline/ui";

const meta = { title: "Forms/Form controls" } satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Pressed: Story = {
  render: () => <Toggle variant="outline">Show weekends</Toggle>,
};

export const BoundedSelection: Story = {
  render: () => (
    <ToggleGroup type="multiple" minSelected={1} maxSelected={2} defaultValue={["email"]} aria-label="Reminders">
      <ToggleGroupItem value="email">Email</ToggleGroupItem>
      <ToggleGroupItem value="push">Push</ToggleGroupItem>
      <ToggleGroupItem value="sms">SMS</ToggleGroupItem>
    </ToggleGroup>
  ),
};

function EventForm() {
  const [savedTitle, setSavedTitle] = useState<string>();

  return (
    <Form
      noValidate
      validate={(data) => {
        const title = String(data.get("title") ?? "").trim();
        return title ? {} : { title: "Enter an event title." };
      }}
      onValidSubmit={(data) => setSavedTitle(String(data.get("title")).trim())}
      onReset={() => setSavedTitle(undefined)}
    >
      <FormErrorSummary />
      <FormField name="title">
        <FormItem>
          <FormLabel>Event title</FormLabel>
          <FormControl>
            <Input name="title" required />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>
      <div className="flex gap-2">
        <FormSubmit>Save event</FormSubmit>
        <FormReset>Reset</FormReset>
      </div>
      {savedTitle ? <p role="status">{savedTitle} saved.</p> : null}
    </Form>
  );
}

export const Validation: Story = { render: () => <EventForm /> };
