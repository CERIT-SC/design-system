import type { Meta, StoryObj } from "@storybook/react-vite";
import { SkipLink } from "./skip-link";

const meta = {
  title: "Primitives/SkipLink",
  component: SkipLink,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  args: {
    href: "#main",
  },
} satisfies Meta<typeof SkipLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div className="w-100">
      <SkipLink {...args} />
      <header className="border-border mb-4 border-b pb-2 text-sm">
        Site header (press Tab to reveal the link)
      </header>
      <main id="main" tabIndex={-1} className="text-sm outline-none">
        Main content
      </main>
    </div>
  ),
  // Focus reveals the link, so axe checks its contrast while visible.
  play: ({ canvasElement }) => {
    canvasElement.querySelector<HTMLAnchorElement>("a")?.focus();
  },
};

export const CustomLabel: Story = {
  args: { children: "Skip to results" },
  render: (args) => (
    <div className="w-100">
      <SkipLink {...args} />
      <main id="main" tabIndex={-1} className="text-sm outline-none">
        Results
      </main>
    </div>
  ),
  play: ({ canvasElement }) => {
    canvasElement.querySelector<HTMLAnchorElement>("a")?.focus();
  },
};
