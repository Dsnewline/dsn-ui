import type { Meta, StoryObj } from "@storybook/react";
import { Calendar, DatePicker, TimePicker } from "@dsnewline/ui";

const meta = { title: "Forms/Date and time" } satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const DateRange: Story = {
  render: () => <Calendar mode="range" showWeekNumber captionLayout="dropdown" />,
};

export const ManualDate: Story = {
  render: () => <DatePicker editable formatString="dd.MM.yyyy" placeholder="DD.MM.YYYY" />,
};

export const HoursMinutesSeconds: Story = {
  render: () => <TimePicker defaultValue="21:30:15" use24Hour={false} showSeconds secondStep={5} />,
};
