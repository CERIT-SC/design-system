import type { Meta, StoryObj } from "@storybook/react-vite";
import { Input } from "./input";
import { Label } from "./label";

const meta = {
  title: "Primitives/Input",
  component: Input,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placeholder: "Enter text...",
  },
};

export const Email: Story = {
  args: {
    type: "email",
    placeholder: "email@example.com",
  },
};

export const Password: Story = {
  args: {
    type: "password",
    placeholder: "Enter password",
  },
};

export const Disabled: Story = {
  args: {
    placeholder: "Disabled input",
    disabled: true,
  },
};

export const WithValue: Story = {
  args: {
    defaultValue: "Default value",
    "aria-label": "Example input",
  },
};

export const ReadOnly: Story = {
  render: (args) => (
    <div className="grid w-[320px] gap-2">
      <Label htmlFor="input-readonly">Username</Label>
      <Input {...args} id="input-readonly" readOnly defaultValue="jnovakova" />
    </div>
  ),
};

export const Invalid: Story = {
  render: (args) => (
    <div className="grid w-[320px] gap-2">
      <Label htmlFor="input-invalid">Email address</Label>
      <Input
        {...args}
        id="input-invalid"
        type="email"
        aria-invalid
        aria-describedby="input-invalid-message"
        defaultValue="jnovakova@"
      />
      <p
        id="input-invalid-message"
        className="text-error-700 dark:text-error-300 text-sm"
      >
        Email address must include a domain, for example name@example.com.
      </p>
    </div>
  ),
};
