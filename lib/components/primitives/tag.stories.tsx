import type { Meta, StoryObj } from "@storybook/react-vite";
import { Tag } from "./tag";

const meta = {
  title: "Primitives/Tag",
  component: Tag,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["neutral", "info", "success", "warning", "error"],
    },
    appearance: {
      control: "select",
      options: ["subtle", "outline"],
    },
    size: {
      control: "select",
      options: ["sm", "default"],
    },
  },
} satisfies Meta<typeof Tag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: "Draft",
  },
};

export const Variants: Story = {
  render: () => (
    <ul aria-label="Allocation status" className="flex flex-wrap gap-3">
      <li>
        <Tag>Draft</Tag>
      </li>
      <li>
        <Tag variant="info">In review</Tag>
      </li>
      <li>
        <Tag variant="success">Approved</Tag>
      </li>
      <li>
        <Tag variant="warning">Expiring</Tag>
      </li>
      <li>
        <Tag variant="error">Rejected</Tag>
      </li>
    </ul>
  ),
};

export const Outline: Story = {
  render: () => (
    <ul aria-label="Project categories" className="flex flex-wrap gap-3">
      <li>
        <Tag appearance="outline">Storage</Tag>
      </li>
      <li>
        <Tag appearance="outline" variant="info">
          Compute
        </Tag>
      </li>
      <li>
        <Tag appearance="outline" variant="success">
          Active
        </Tag>
      </li>
    </ul>
  ),
};

export const Small: Story = {
  render: () => (
    <ul aria-label="Dataset labels" className="flex flex-wrap gap-3">
      <li>
        <Tag size="sm">Public</Tag>
      </li>
      <li>
        <Tag size="sm" variant="warning">
          Embargoed
        </Tag>
      </li>
    </ul>
  ),
};
