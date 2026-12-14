import type { Meta, StoryObj } from "@storybook/react-vite";
import { Switch } from "./switch";
import { Label } from "./label";

const meta = {
  title: "Primitives/Switch",
  component: Switch,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      <Switch id="switch-default" />
      <Label htmlFor="switch-default">Wi-Fi</Label>
    </div>
  ),
};

export const Checked: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      <Switch id="switch-checked" defaultChecked />
      <Label htmlFor="switch-checked">Bluetooth</Label>
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      <Switch id="switch-disabled" disabled />
      <Label htmlFor="switch-disabled" className="text-text">
        Airplane mode
      </Label>
    </div>
  ),
};

export const ReadOnly: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      <Switch id="switch-readonly" readOnly defaultChecked />
      <Label htmlFor="switch-readonly">Managed by your administrator</Label>
    </div>
  ),
};

export const Invalid: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      <Switch id="switch-invalid" aria-invalid />
      <Label htmlFor="switch-invalid">Enable two-factor sign-in</Label>
    </div>
  ),
};

export const WithLabel: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      <Switch id="airplane-mode" />
      <Label htmlFor="airplane-mode">Airplane Mode</Label>
    </div>
  ),
};
