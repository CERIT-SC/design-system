"use client";

import { useId } from "react";
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  Input,
  Label,
  Link,
  P,
  Progress,
  Switch,
} from "../../../../lib/components/index";
import { cn } from "../../../../lib/lib/utils";
import type {
  Appearance,
  ThemeTokens,
  TokenMap,
} from "../../../../lib/lib/theme-generator/index";
import { ComponentPreview } from "../ComponentPreview";

/** Fixed internal theme name, so the preview never collides with a real theme
 * (or with an invalid name the user is still typing). */
const PREVIEW_THEME = "tg-preview";

const HEX = /^#[0-9a-f]{6}$/i;

function tokenBlock(selector: string, map: TokenMap): string {
  // Values go straight into a <style> tag, so only well-formed hex passes.
  const lines = Object.entries(map)
    .filter(([name, value]) => name.startsWith("--") && HEX.test(value))
    .map(([name, value]) => `  ${name}: ${value};`);
  return `${selector} {\n${lines.join("\n")}\n}`;
}

function buildPreviewCss(tokens: ThemeTokens): string {
  const selector = `[data-theme="${PREVIEW_THEME}"]`;
  return [
    tokenBlock(selector, tokens.light),
    tokenBlock(`${selector}.dark`, tokens.dark),
  ].join("\n");
}

/** Scopes the generated tokens to every element with data-theme="tg-preview". */
function PreviewThemeStyle({ tokens }: { tokens: ThemeTokens }) {
  return <style>{buildPreviewCss(tokens)}</style>;
}

/** Props that put an element under the generated theme in the given mode. */
function previewScope(mode: Appearance, className?: string) {
  return {
    "data-theme": PREVIEW_THEME,
    className: cn(mode === "dark" && "dark", "text-text", className),
  };
}

const MODE_LABEL: Record<Appearance, string> = {
  light: "Light",
  dark: "Dark",
};

function PreviewPane({ mode }: { mode: Appearance }) {
  const id = useId();

  return (
    <ComponentPreview
      label={`${MODE_LABEL[mode]} mode`}
      {...previewScope(mode)}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Sign in</CardTitle>
            <CardDescription>Use your e-INFRA CZ account.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor={`${id}-email`}>Email</Label>
              <Input
                id={`${id}-email`}
                type="email"
                placeholder="name@example.com"
              />
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id={`${id}-remember`} defaultChecked />
              <Label htmlFor={`${id}-remember`}>Remember me</Label>
            </div>
          </CardContent>
          <CardFooter className="flex flex-wrap gap-2">
            <Button>Sign in</Button>
            <Button variant="ghost">Cancel</Button>
          </CardFooter>
        </Card>

        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap gap-2">
            <Button size="sm">Primary</Button>
            <Button size="sm" variant="secondary">
              Secondary
            </Button>
            <Button size="sm" variant="tertiary">
              Tertiary
            </Button>
            <Button size="sm" variant="outline">
              Outline
            </Button>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge>Badge</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="secondary">Running</Badge>
          </div>
          <P className="text-text">
            Body text with an{" "}
            <Link href="/docs/foundations/colors">inline link</Link> on the page
            background.
          </P>
          <div className="flex items-center gap-2">
            <Switch id={`${id}-switch`} defaultChecked />
            <Label htmlFor={`${id}-switch`}>Email notifications</Label>
          </div>
          <Progress value={64} aria-label="Quota used" />
          {/* role="note" keeps screen readers from announcing sample content as a live alert. */}
          <Alert role="note">
            <AlertTitle>Maintenance window</AlertTitle>
            <AlertDescription>Nodes restart on Saturday.</AlertDescription>
          </Alert>
        </div>
      </div>
    </ComponentPreview>
  );
}

function ThemeGeneratorPreview({ mode }: { mode: Appearance }) {
  return <PreviewPane mode={mode} />;
}

export {
  PREVIEW_THEME,
  PreviewThemeStyle,
  ThemeGeneratorPreview,
  previewScope,
};
