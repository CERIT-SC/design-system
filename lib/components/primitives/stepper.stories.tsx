import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import {
  Stepper,
  StepperContent,
  StepperFooter,
  StepperHeader,
  useStepper,
} from "./stepper";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./card";
import { Input } from "./input";
import { Label } from "./label";
import { Textarea } from "./textarea";
import { Button } from "./button";
import { BookUser, CircleCheck, FileSearch, FileText } from "lucide-react";

const meta = {
  title: "Primitives/Stepper",
  component: Stepper,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  // Stepper requires `children`; satisfying it here keeps render-only stories
  // below from each having to restate args.
  args: { children: null },
} satisfies Meta<typeof Stepper>;

export default meta;
type Story = StoryObj<typeof meta>;

// Define the steps for the stepper
const steps = [
  { label: "Publication Info", description: "Enter publication details" },
  { label: "Duplicity Check", description: "Check for duplicates" },
  { label: "Authors", description: "Add authors" },
  { label: "Acknowledgements", description: "Add acknowledgements" },
];

// Example Step Components
function Step1PublicationInfo() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Publication Information</CardTitle>
        <CardDescription>
          Enter the basic information about your publication
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="title">Publication Title</Label>
          <Input id="title" placeholder="Enter publication title" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="abstract">Abstract</Label>
          <Textarea
            id="abstract"
            placeholder="Enter publication abstract"
            rows={4}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="year">Publication Year</Label>
          <Input id="year" type="number" placeholder="2026" />
        </div>
      </CardContent>
    </Card>
  );
}

function Step2DuplicityCheck() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Duplicity Check</CardTitle>
        <CardDescription>
          Check if this publication already exists in the system
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="text-center py-8">
          <p className="text-sm text-text">
            Checking for duplicate publications...
          </p>
          <p className="text-sm text-success-800 dark:text-success-300 mt-4">
            No duplicates found!
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

function Step3Authors() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Authors</CardTitle>
        <CardDescription>Add authors to this publication</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="author-name">Author Name</Label>
          <Input id="author-name" placeholder="John Doe" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="author-email">Author Email</Label>
          <Input
            id="author-email"
            type="email"
            placeholder="john@example.com"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="author-affiliation">Affiliation</Label>
          <Input id="author-affiliation" placeholder="University Name" />
        </div>
      </CardContent>
    </Card>
  );
}

function Step4Acknowledgements() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Acknowledgements</CardTitle>
        <CardDescription>
          Add acknowledgements and funding information
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="acknowledgements">Acknowledgements</Label>
          <Textarea
            id="acknowledgements"
            placeholder="Enter acknowledgements"
            rows={4}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="funding">Funding Information</Label>
          <Textarea
            id="funding"
            placeholder="Enter funding information"
            rows={3}
          />
        </div>
      </CardContent>
    </Card>
  );
}

/**
 * The default stepper implementation uses header navigation only,
 * with content areas for each step.
 */
export const Default: Story = {
  render: () => (
    <div className="w-200">
      <Stepper totalSteps={steps.length}>
        <StepperHeader steps={steps} />
        <StepperContent>
          <Step1PublicationInfo />
          <Step2DuplicityCheck />
          <Step3Authors />
          <Step4Acknowledgements />
        </StepperContent>
      </Stepper>
    </div>
  ),
};

/**
 * Hides the Previous button on the first step instead of showing it disabled.
 */
export const HidePreviousOnFirstStep: Story = {
  render: () => (
    <div className="w-200">
      <Stepper totalSteps={steps.length}>
        <StepperHeader steps={steps} />
        <StepperContent>
          <Step1PublicationInfo />
          <Step2DuplicityCheck />
          <Step3Authors />
          <Step4Acknowledgements />
        </StepperContent>
        <StepperFooter
          hidePreviousOnFirstStep
          previousLabel="Previous step"
          nextLabel="Next step"
          finishLabel="Submit"
        />
      </Stepper>
    </div>
  ),
};

/**
 * Demonstrates starting the stepper at a non-zero step index.
 * Useful when resuming a partially completed process or deep-linking
 * to a specific step in a wizard.
 */
export const WithInitialStep: Story = {
  render: () => (
    <div className="w-200">
      <Stepper initialStep={2} totalSteps={steps.length}>
        <StepperHeader steps={steps} />
        <StepperContent>
          <Step1PublicationInfo />
          <Step2DuplicityCheck />
          <Step3Authors />
          <Step4Acknowledgements />
        </StepperContent>
      </Stepper>
    </div>
  ),
};

/**
 * Shows how to add optional custom actions in the footer; the built-in
 * header navigation is hidden so the controls are not duplicated.
 */
export const WithCustomFooter: Story = {
  render: () => (
    <div className="w-200">
      <Stepper totalSteps={steps.length}>
        <StepperHeader steps={steps} showNavigation={false} />
        <StepperContent>
          <Step1PublicationInfo />
          <Step2DuplicityCheck />
          <Step3Authors />
          <Step4Acknowledgements />
        </StepperContent>
        <StepperFooter showDefaultButtons={false}>
          <CustomFooterActions />
        </StepperFooter>
      </Stepper>
    </div>
  ),
};

/**
 * Demonstrates the onStepChange callback for tracking step transitions.
 * Useful for analytics, logging, or performing actions when users
 * navigate between steps.
 */
export const OnStepChange: Story = {
  render: () => (
    <div className="w-200">
      <Stepper
        totalSteps={steps.length}
        onStepChange={(step) => {
          console.log(`Step changed to: ${String(step)}`);
        }}
      >
        <StepperHeader steps={steps} />
        <StepperContent>
          <Step1PublicationInfo />
          <Step2DuplicityCheck />
          <Step3Authors />
          <Step4Acknowledgements />
        </StepperContent>
      </Stepper>
    </div>
  ),
};

function CustomFooterActions() {
  const { currentStep, totalSteps, nextStep, previousStep } = useStepper();
  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === totalSteps - 1;

  return (
    <div className="flex w-full items-center justify-between gap-4">
      <Button variant="outline" onClick={previousStep} disabled={isFirstStep}>
        Back
      </Button>
      <Button
        onClick={
          isLastStep
            ? () => {
                alert("Finished!");
              }
            : nextStep
        }
      >
        {isLastStep ? "Submit" : "Continue"}
      </Button>
    </div>
  );
}

/**
 * Demonstrates using the useStepper hook to create custom navigation controls.
 * This advanced example shows how to build a footer with direct step navigation
 * buttons, allowing users to jump to any step at any time.
 */
function CustomNavigationFooter() {
  const { currentStep, totalSteps, nextStep, previousStep, goToStep } =
    useStepper();
  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === totalSteps - 1;

  return (
    <div className="mt-8 flex flex-wrap justify-between items-center gap-4">
      <Button variant="outline" onClick={previousStep} disabled={isFirstStep}>
        Previous
      </Button>
      <div className="flex gap-2">
        {Array.from({ length: totalSteps }, (_, i) => (
          <Button
            key={i}
            variant={currentStep === i ? "default" : "outline"}
            size="sm"
            onClick={() => {
              goToStep(i);
            }}
            aria-label={`Go to step ${String(i + 1)}`}
          >
            {i + 1}
          </Button>
        ))}
      </div>
      <Button
        onClick={
          isLastStep
            ? () => {
                alert("Finished!");
              }
            : nextStep
        }
      >
        {isLastStep ? "Finish" : "Next"}
      </Button>
    </div>
  );
}

export const WithCustomNavigation: Story = {
  render: () => (
    <div className="w-200">
      <Stepper totalSteps={steps.length}>
        <StepperHeader steps={steps} showNavigation={false} />
        <StepperContent>
          <Step1PublicationInfo />
          <Step2DuplicityCheck />
          <Step3Authors />
          <Step4Acknowledgements />
        </StepperContent>
        <CustomNavigationFooter />
      </Stepper>
    </div>
  ),
};

const iconSteps = [
  { label: "Publication Info", icon: FileText },
  { label: "Duplicity Check", icon: FileSearch },
  { label: "Authors", icon: BookUser },
  { label: "Finish", icon: CircleCheck },
];

/**
 * Steps can show an icon in their marker instead of the step number.
 */
export const WithIcons: Story = {
  render: () => (
    <div className="w-200">
      <Stepper initialStep={1} totalSteps={iconSteps.length}>
        <StepperHeader steps={iconSteps} />
        <StepperContent>
          <Step1PublicationInfo />
          <Step2DuplicityCheck />
          <Step3Authors />
          <Step4Acknowledgements />
        </StepperContent>
      </Stepper>
    </div>
  ),
};

/**
 * The parent owns the step via the step prop; the header navigation is
 * hidden in favor of custom footer controls.
 */
export const ControlledExternally: Story = {
  render: function ControlledStory() {
    const [step, setStep] = useState(1);
    return (
      <div className="w-200">
        <Stepper step={step} totalSteps={steps.length} onStepChange={setStep}>
          <StepperHeader steps={steps} showNavigation={false} />
          <StepperContent>
            <Step1PublicationInfo />
            <Step2DuplicityCheck />
            <Step3Authors />
            <Step4Acknowledgements />
          </StepperContent>
          <StepperFooter showDefaultButtons={false}>
            <CustomFooterActions />
          </StepperFooter>
        </Stepper>
      </div>
    );
  },
};
