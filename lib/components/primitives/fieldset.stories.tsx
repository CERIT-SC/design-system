import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Fieldset,
  FieldsetDescription,
  FieldsetError,
  FieldsetLegend,
} from "./fieldset";
import { RadioGroup, RadioGroupItem } from "./radio-group";
import { Checkbox } from "./checkbox";
import { Label } from "./label";

const meta = {
  title: "Primitives/Fieldset",
  component: Fieldset,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof Fieldset>;

export default meta;
type Story = StoryObj<typeof meta>;

export const RadioChoice: Story = {
  render: () => (
    <Fieldset className="w-80">
      <FieldsetLegend>Do you want email notifications?</FieldsetLegend>
      <RadioGroup defaultValue="yes" className="flex gap-4">
        <div className="flex items-center gap-2">
          <RadioGroupItem id="fieldset-notify-yes" value="yes" />
          <Label htmlFor="fieldset-notify-yes">Yes</Label>
        </div>
        <div className="flex items-center gap-2">
          <RadioGroupItem id="fieldset-notify-no" value="no" />
          <Label htmlFor="fieldset-notify-no">No</Label>
        </div>
      </RadioGroup>
    </Fieldset>
  ),
};

export const CheckboxGroupWithError: Story = {
  render: () => (
    <Fieldset className="w-80">
      <FieldsetLegend>Which topics interest you?</FieldsetLegend>
      <FieldsetDescription>You can choose more than one.</FieldsetDescription>
      <div className="flex items-center gap-2">
        <Checkbox id="fieldset-topic-compute" aria-invalid />
        <Label htmlFor="fieldset-topic-compute">Computing</Label>
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id="fieldset-topic-data" aria-invalid />
        <Label htmlFor="fieldset-topic-data">Data storage</Label>
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id="fieldset-topic-cloud" aria-invalid />
        <Label htmlFor="fieldset-topic-cloud">Cloud</Label>
      </div>
      <FieldsetError>Select at least one topic</FieldsetError>
    </Fieldset>
  ),
};
