import type { Meta, StoryObj } from "@storybook/react-vite";
import { RadioGroup, RadioGroupItem } from "./radio-group";
import { Label } from "./label";

const meta = {
  title: "Primitives/Radio Group",
  component: RadioGroup,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <RadioGroup
      defaultValue="email"
      aria-label="Notification channel"
      className="gap-3"
    >
      <div className="flex items-center gap-2">
        <RadioGroupItem id="radio-option-1" value="email" />
        <Label htmlFor="radio-option-1">Email</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem id="radio-option-2" value="sms" />
        <Label htmlFor="radio-option-2">Text message</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem id="radio-option-3" value="app" />
        <Label htmlFor="radio-option-3">In-app only</Label>
      </div>
    </RadioGroup>
  ),
};

export const ReadOnly: Story = {
  render: () => (
    <RadioGroup
      readOnly
      defaultValue="annual"
      aria-label="Billing period"
      className="gap-3"
    >
      <div className="flex items-center gap-2">
        <RadioGroupItem id="radio-ro-monthly" value="monthly" />
        <Label htmlFor="radio-ro-monthly">Monthly</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem id="radio-ro-annual" value="annual" />
        <Label htmlFor="radio-ro-annual">Annual</Label>
      </div>
    </RadioGroup>
  ),
};
