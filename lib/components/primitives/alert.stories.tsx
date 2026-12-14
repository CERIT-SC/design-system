import type { Meta, StoryObj } from "@storybook/react-vite";
import { Alert, AlertDescription, AlertTitle } from "./alert";
import { Info, CircleCheck, CircleAlert, CircleX } from "lucide-react";

const meta = {
  title: "Primitives/Alert",
  component: Alert,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "success", "warning", "error"],
    },
  },
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    variant: "default",
  },

  render: () => (
    <Alert className="w-100">
      <Info className="h-4 w-4" />
      <AlertTitle asChild>
        <h2>Maintenance scheduled</h2>
      </AlertTitle>
      <AlertDescription>
        The storage service is offline on Sunday from 02:00 to 04:00 UTC.
      </AlertDescription>
    </Alert>
  ),
};

export const Success: Story = {
  args: {
    variant: "success",
  },

  render: () => (
    <Alert variant="success" className="w-100">
      <CircleCheck className="h-4 w-4" />
      <AlertTitle asChild>
        <h2>Settings saved</h2>
      </AlertTitle>
      <AlertDescription>
        Your notification preferences are now active.
      </AlertDescription>
    </Alert>
  ),
};

export const Warning: Story = {
  args: {
    variant: "warning",
  },

  render: () => (
    <Alert variant="warning" className="w-100">
      <CircleAlert className="h-4 w-4" />
      <AlertTitle asChild>
        <h2>Allocation expires in 3 days</h2>
      </AlertTitle>
      <AlertDescription>
        Renew the allocation before 12 March to keep access to your data.
      </AlertDescription>
    </Alert>
  ),
};

export const Error: Story = {
  args: {
    variant: "error",
  },

  render: () => (
    <Alert variant="error" className="w-100">
      <CircleX className="h-4 w-4" />
      <AlertTitle asChild>
        <h2>Session expired</h2>
      </AlertTitle>
      <AlertDescription>
        You were signed out after 30 minutes of inactivity. Sign in again to
        continue.
      </AlertDescription>
    </Alert>
  ),
};
