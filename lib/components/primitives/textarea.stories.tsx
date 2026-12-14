import type { Meta, StoryObj } from "@storybook/react-vite";
import { Label } from "./label";
import { Textarea } from "./textarea";

const meta = {
  title: "Primitives/Textarea",
  component: Textarea,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placeholder: "Type your message here.",
  },
};

export const WithValue: Story = {
  args: {
    defaultValue: "This is some default text in the textarea.",
    "aria-label": "Example textarea",
  },
};

export const Disabled: Story = {
  args: {
    placeholder: "Disabled textarea",
    disabled: true,
  },
};

export const ReadOnly: Story = {
  render: (args) => (
    <div className="grid w-[320px] gap-2">
      <Label htmlFor="textarea-readonly">Submitted message</Label>
      <Textarea
        {...args}
        id="textarea-readonly"
        readOnly
        defaultValue="The cluster account was approved on Monday."
      />
    </div>
  ),
};

export const Invalid: Story = {
  render: (args) => (
    <div className="grid w-[320px] gap-2">
      <Label htmlFor="textarea-invalid">Project description</Label>
      <Textarea
        {...args}
        id="textarea-invalid"
        aria-invalid
        aria-describedby="textarea-invalid-message"
      />
      <p
        id="textarea-invalid-message"
        className="text-error-700 dark:text-error-300 text-sm"
      >
        Project description must have at least 20 characters.
      </p>
    </div>
  ),
};
