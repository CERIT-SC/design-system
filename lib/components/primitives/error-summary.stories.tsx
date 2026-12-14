import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  ErrorSummary,
  ErrorSummaryHeading,
  ErrorSummaryItem,
  ErrorSummaryLink,
  ErrorSummaryList,
} from "./error-summary";
import { Input } from "./input";
import { Label } from "./label";

const meta = {
  title: "Primitives/Error Summary",
  component: ErrorSummary,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof ErrorSummary>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { focusOnMount: false },
  render: (args) => (
    <div className="grid w-96 gap-4">
      <div className="grid gap-2">
        <Label htmlFor="summary-name">Full name</Label>
        <Input id="summary-name" aria-invalid />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="summary-email">Email address</Label>
        <Input id="summary-email" type="email" aria-invalid />
      </div>
      <ErrorSummary {...args}>
        <ErrorSummaryHeading>
          To continue, you must correct the following errors
        </ErrorSummaryHeading>
        <ErrorSummaryList>
          <ErrorSummaryItem>
            <ErrorSummaryLink href="#summary-name">
              Full name must be filled in
            </ErrorSummaryLink>
          </ErrorSummaryItem>
          <ErrorSummaryItem>
            <ErrorSummaryLink href="#summary-email">
              Email address must contain an @ sign
            </ErrorSummaryLink>
          </ErrorSummaryItem>
        </ErrorSummaryList>
      </ErrorSummary>
    </div>
  ),
};
