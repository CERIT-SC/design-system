"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Alert,
  AlertDescription,
  AlertTitle,
  AspectRatio,
  Avatar,
  AvatarFallback,
  AvatarImage,
  Badge,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Bubble,
  BubbleContent,
  Button,
  Calendar,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  Checkbox,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  Content,
  ContentBody,
  ContentHeading,
  ContentSubheading,
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
  CookiesBanner,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  ErrorSummary,
  ErrorSummaryHeading,
  ErrorSummaryItem,
  ErrorSummaryLink,
  ErrorSummaryList,
  Fieldset,
  FieldsetLegend,
  Footer,
  FooterContent,
  FooterLeft,
  FooterMeta,
  FooterRight,
  H2,
  Header,
  HeaderCenter,
  HeaderContent,
  HeaderLeft,
  HeaderRight,
  Input,
  Label,
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
  Message,
  MessageAvatar,
  MessageContent,
  MessageTyping,
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  P,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Progress,
  RadioGroup,
  RadioGroupItem,
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  ScrollArea,
  Searchbar,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Separator,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  Sidebar,
  SidebarContent,
  SidebarHeader,
  Skeleton,
  Slider,
  Small,
  Spinner,
  Stepper,
  StepperContent,
  StepperHeader,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Tag,
  Textarea,
  Toggle,
  ToggleGroup,
  ToggleGroupItem,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  type ChartConfig,
} from "../../../lib/components/index";
import { Info } from "lucide-react";
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import ChatPreview from "./previews/ChatPreview";
import MessageActionsPreview from "./previews/MessageActionsPreview";
import MessageInputPreview from "./previews/MessageInputPreview";
import MessageScrollerPreview from "./previews/MessageScrollerPreview";
import { cn } from "../../../lib/lib/utils";
import type { NavSection } from "../../lib/docs-nav";
import { ComponentOverviewCard } from "./ComponentOverviewCard";
import { docsTypography } from "./docs-typography";

interface ComponentsOverviewGridProps {
  sections: NavSection[];
}

const SECTION_COPY: Record<string, string> = {
  primitives: "Base building blocks used throughout the design system.",
  compounds: "Higher-level composed components ready for product flows.",
  layout: "Page structure components for consistent application layouts.",
};

const ITEM_DESCRIPTIONS: Record<string, string> = {
  accordion: "Expandable content blocks for grouped information.",
  alert: "Status and contextual messaging.",
  "aspect-ratio": "Keeps media at a fixed width to height ratio.",
  avatar: "User profile image and initials.",
  badge: "Compact status and category labels.",
  bubble: "Chat message bubble for user and assistant text.",
  breadcrumb: "Hierarchical navigation paths.",
  button: "Primary and secondary action controls.",
  calendar: "Date selection and calendar display.",
  card: "Structured content containers.",
  carousel: "Swipeable, keyboard-operable content slider.",
  chart: "Themed chart container with tooltip and legend.",
  checkbox: "Binary and multi-select controls.",
  collapsible: "Toggle visibility of optional details.",
  command: "Searchable command list and combobox building block.",
  "context-menu": "Right-click menu with contextual actions.",
  dialog: "Modal overlays and focused workflows.",
  dropdown: "Compact menus for grouped actions.",
  "error-summary": "Page-level list of form errors with links to fields.",
  fieldset: "Groups related controls under one legend.",
  form: "Validated input and submission scaffolding.",
  input: "Single-line text entry.",
  label: "Semantic labels for form fields.",
  menubar: "Desktop-style top command menus.",
  "navigation-menu": "Multi-level site/application navigation.",
  pagination: "Paged content navigation controls.",
  popover: "Non-modal floating panel anchored to a trigger.",
  progress: "Task and operation progress indication.",
  "radio-group": "Exclusive single-choice selection.",
  resizable: "Panel groups the user can resize with a handle.",
  "scroll-area": "Custom scrollable region with styled scrollbars.",
  select: "Combobox-style selection control.",
  separator: "Visual dividers for related content.",
  sheet: "Side panel overlay for secondary tasks.",
  skeleton: "Loading placeholders for async content.",
  slider: "Range input for numeric values.",
  sonner: "Toast notifications for transient feedback.",
  spinner: "Indeterminate loading indicator.",
  switch: "On/off state toggles.",
  table: "Tabular data presentation.",
  tabs: "Segmented content switching.",
  tag: "Short labels for categories, filters and keywords.",
  textarea: "Multi-line text input.",
  toggle: "Two-state button for pressed and unpressed options.",
  "toggle-group": "Set of toggles for single or multiple selection.",
  tooltip: "Contextual helper text overlays.",
  chat: "Full conversation layout with messages and input.",
  message: "A single chat message with avatar and bubble.",
  "message-actions": "Copy, rate and retry actions under a message.",
  "message-input": "Auto-growing input for composing chat messages.",
  "message-scroller": "Scrolling message list that follows new content.",
  "message-typing": "Animated indicator that a reply is coming.",
  searchbar: "Search field with keyboard shortcut hint.",
  "cookies-banner": "Cookie consent messaging and actions.",
  "feedback-form": "Floating feedback collection workflow.",
  content: "Main docs/body content composition.",
  footer: "Structured page footer with links and contacts.",
  header: "Top app bar and global navigation area.",
  sidebar: "Vertical navigation and grouped links.",
};

const ZOOM_BY_SLUG: Record<string, number> = {
  accordion: 1.3,
  avatar: 1.5,
  badge: 1.5,
  breadcrumb: 1.5,
  button: 1,
  checkbox: 1.3,
  calendar: 0.7,
  input: 1,
  label: 1,
  pagination: 1,
  "radio-group": 1,
  select: 1,
  separator: 1,
  slider: 1,
  switch: 1,
  tooltip: 1,
  "cookies-banner": 0.48,
  footer: 0.42,
};

const CHART_DATA = [
  { month: "Jan", cpu: 186, gpu: 80 },
  { month: "Feb", cpu: 305, gpu: 200 },
  { month: "Mar", cpu: 237, gpu: 120 },
  { month: "Apr", cpu: 273, gpu: 190 },
];

const CHART_CONFIG = {
  cpu: { label: "CPU hours", color: "var(--chart-1)" },
  gpu: { label: "GPU hours", color: "var(--chart-2)" },
} satisfies ChartConfig;

function renderPreviewBySlug(slug: string): React.ReactNode {
  switch (slug) {
    case "accordion":
      return (
        <Accordion type="single" collapsible className="w-full max-w-xl">
          <AccordionItem value="a">
            <AccordionTrigger>Is it accessible?</AccordionTrigger>
            <AccordionContent>
              Yes. It follows WAI-ARIA authoring practices.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      );
    case "alert":
      return (
        <Alert className="max-w-xl">
          <Info className="h-4 w-4" />
          <AlertTitle>Draft saved</AlertTitle>
          <AlertDescription>
            Your changes are saved automatically while you work.
          </AlertDescription>
        </Alert>
      );
    case "avatar":
      return (
        <div className="flex gap-4">
          <Avatar>
            <AvatarImage
              src="https://github.com/shadcn.png"
              alt="Profile photo of shadcn"
            />
            <AvatarFallback>SC</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
        </div>
      );
    case "badge":
      return (
        <div className="grid grid-cols-2 gap-y-2 gap-x-2">
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="outline">Outline</Badge>
        </div>
      );
    case "breadcrumb":
      return (
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Docs</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Primitives</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Button</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      );
    case "button":
      return (
        <div className="flex flex-wrap gap-3">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
        </div>
      );
    case "calendar":
      return (
        <Calendar
          mode="single"
          selected={new Date()}
          className="rounded-md border"
        />
      );
    case "card":
      return (
        <Card variant={"secondary"} className="max-w-sm">
          <CardHeader>
            <CardTitle>Card Title</CardTitle>
            <CardDescription>Short supporting description.</CardDescription>
          </CardHeader>
          <CardContent>
            <P className={docsTypography.sectionBody}>Card content preview</P>
          </CardContent>
        </Card>
      );
    case "checkbox":
      return (
        <div className="flex items-center gap-2">
          <Checkbox id="terms-preview" defaultChecked />
          <Label htmlFor="terms-preview">Accept terms and conditions</Label>
        </div>
      );
    case "collapsible":
      return (
        <Collapsible
          defaultOpen
          className="w-full max-w-xl rounded-md border border-border p-3"
        >
          <CollapsibleTrigger asChild>
            <Button variant="ghost" className="w-full justify-start">
              Toggle details
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="pt-2 text-sm text-text">
            Additional context can be expanded or collapsed.
          </CollapsibleContent>
        </Collapsible>
      );
    case "dialog":
      return (
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">Open Dialog</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit profile</DialogTitle>
              <DialogDescription>
                Update your information here.
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      );
    case "dropdown":
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">Open Menu</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem>Billing</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    case "form":
      return (
        <form className="w-full max-w-sm space-y-3">
          <div className="space-y-1.5">
            <Label htmlFor="form-email-preview">Email</Label>
            <Input id="form-email-preview" placeholder="name@example.com" />
          </div>
          <Button size="sm">Submit</Button>
        </form>
      );
    case "input":
      return (
        <div className="grid w-full max-w-sm gap-2">
          <Label htmlFor="preview-input">Name</Label>
          <Input id="preview-input" placeholder="Type your input here" />
        </div>
      );
    case "label":
      return (
        <div className="space-y-1.5">
          <Label htmlFor="label-preview">Project name</Label>
          <Input
            id="label-preview"
            className="max-w-sm"
            defaultValue="Design System"
          />
        </div>
      );
    case "menubar":
      return (
        <Menubar>
          <MenubarMenu>
            <MenubarTrigger>File</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>New Tab</MenubarItem>
              <MenubarItem>Open</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>Edit</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>Undo</MenubarItem>
              <MenubarItem>Redo</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
      );
    case "navigation-menu":
      return (
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Components</NavigationMenuTrigger>
              <NavigationMenuContent>
                <NavigationMenuLink className="block p-3 text-sm">
                  Browse all primitives and compounds.
                </NavigationMenuLink>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      );
    case "pagination":
      return (
        <div className="inline-flex items-center gap-2 rounded-md border border-border bg-background p-2">
          <Button size="sm" variant="ghost">
            Prev
          </Button>
          <Button size="sm">1</Button>
          <Button size="sm" variant="secondary">
            2
          </Button>
          <Small className="px-1 text-sm text-text">...</Small>
          <Button size="sm" variant="ghost">
            Next
          </Button>
        </div>
      );
    case "progress":
      return <Progress value={66} className="w-64" />;
    case "radio-group":
      return (
        <RadioGroup defaultValue="comfortable" className="space-y-2">
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="default" id="r-default" />
            <Label htmlFor="r-default">Default</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="comfortable" id="r-comfortable" />
            <Label htmlFor="r-comfortable">Comfortable</Label>
          </div>
        </RadioGroup>
      );
    case "select":
      return (
        <Select defaultValue="system">
          <SelectTrigger className="w-56">
            <SelectValue placeholder="Select a theme" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="light">Light</SelectItem>
            <SelectItem value="dark">Dark</SelectItem>
            <SelectItem value="system">System</SelectItem>
          </SelectContent>
        </Select>
      );
    case "separator":
      return (
        <div className="w-full max-w-md space-y-2">
          <P className="text-sm font-medium text-text-heading">Section A</P>
          <Separator />
          <P className={docsTypography.sectionBody}>Section B</P>
        </div>
      );
    case "skeleton":
      return (
        <div className="w-full max-w-sm space-y-2">
          <Skeleton className="h-4 w-44" />
          <Skeleton className="h-4 w-60" />
          <Skeleton className="h-24 w-full" />
        </div>
      );
    case "slider":
      return <Slider defaultValue={[55]} max={100} step={1} className="w-56" />;
    case "switch":
      return (
        <div className="flex items-center gap-2">
          <Switch id="switch-preview" defaultChecked />
          <Label htmlFor="switch-preview">Enable notifications</Label>
        </div>
      );
    case "table":
      return (
        <Table className="w-full max-w-lg">
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>Design Tokens</TableCell>
              <TableCell>Ready</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Documentation</TableCell>
              <TableCell>In Review</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      );
    case "tabs":
      return (
        <Tabs defaultValue="account" className="w-full max-w-md">
          <TabsList>
            <TabsTrigger value="account">Account</TabsTrigger>
            <TabsTrigger value="password">Password</TabsTrigger>
          </TabsList>
          <TabsContent value="account" className="text-sm text-text">
            Manage account settings.
          </TabsContent>
          <TabsContent value="password" className="text-sm text-text">
            Update your password.
          </TabsContent>
        </Tabs>
      );
    case "textarea":
      return (
        <div className="grid w-full max-w-md gap-2">
          <Label htmlFor="preview-textarea">Feedback</Label>
          <Textarea
            id="preview-textarea"
            placeholder="Write your feedback..."
          />
        </div>
      );
    case "tooltip":
      return (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline">Hover me</Button>
            </TooltipTrigger>
            <TooltipContent>
              <Small className={docsTypography.small}>Tooltip preview</Small>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      );
    case "cookies-banner":
      return (
        <div
          className="overflow-hidden rounded-md border border-border"
          style={{ width: "960px" }}
        >
          <CookiesBanner
            className="static inset-auto z-0 border-0 shadow-none"
            message={
              <>
                <strong>We use cookies</strong> to improve your experience.
              </>
            }
            learnMoreLink={null}
          />
        </div>
      );
    case "feedback-form":
      return (
        <div className="w-full max-w-md space-y-3 rounded-md border border-border bg-background p-4">
          <P className="text-sm font-semibold text-text-heading leading-tight">
            Leave us feedback
          </P>
          <Textarea
            rows={3}
            defaultValue="Great component library, thank you!"
          />
          <div className="flex justify-end">
            <Button size="sm">Submit Feedback</Button>
          </div>
        </div>
      );
    case "content":
      return (
        <div className="w-full max-w-xl rounded-md border border-border bg-background">
          <Content className="space-y-3 py-4">
            <ContentSubheading>Overview</ContentSubheading>
            <ContentBody>
              <P className={docsTypography.sectionBody}>
                Structured typography and spacing for docs content.
              </P>
            </ContentBody>
          </Content>
        </div>
      );
    case "footer":
      return (
        <div className="w-full overflow-hidden rounded-md border border-border bg-background">
          <Footer className="border-t-0">
            <FooterContent container={false} className="px-3 py-3">
              <FooterLeft className="text-sm font-semibold">Brand</FooterLeft>
              <FooterRight>
                <Button size="sm" variant="outline">
                  Status
                </Button>
              </FooterRight>
            </FooterContent>
            <FooterMeta
              container={false}
              copyright="Copyright © 2026 e-INFRA CZ"
            />
          </Footer>
        </div>
      );
    case "header":
      return (
        <div className="w-full overflow-hidden rounded-md border border-border bg-background">
          <Header className="static h-14 backdrop-blur-none">
            <HeaderContent container={false} className="h-14 px-3">
              <HeaderLeft className="text-sm font-semibold">Brand</HeaderLeft>
              <HeaderCenter className="text-xs text-text">Center</HeaderCenter>
              <HeaderRight>
                <Button size="sm" variant="outline">
                  Login
                </Button>
              </HeaderRight>
            </HeaderContent>
          </Header>
        </div>
      );
    case "sidebar":
      return (
        <div className="h-56 w-full overflow-hidden rounded-md border border-border bg-background">
          <Sidebar className="static top-auto h-full w-56 border-r border-border p-3">
            <SidebarHeader className="p-2">
              <P className="text-sm font-semibold">Navigation</P>
            </SidebarHeader>
            <SidebarContent className="px-2 py-2 text-sm text-text">
              <P className="py-1 text-sm">Getting Started</P>
              <P className="py-1 text-sm">Primitives</P>
              <P className="py-1 text-sm">Compounds</P>
            </SidebarContent>
          </Sidebar>
        </div>
      );
    case "aspect-ratio":
      return (
        <div className="w-full max-w-sm overflow-hidden rounded-md border border-border">
          <AspectRatio ratio={16 / 9}>
            <div className="flex h-full w-full items-center justify-center bg-surface-raised text-sm text-text">
              16:9 area
            </div>
          </AspectRatio>
        </div>
      );
    case "bubble":
      return (
        <div className="flex w-full max-w-sm flex-col gap-3">
          <Bubble variant="muted">
            <BubbleContent>How can I help you today?</BubbleContent>
          </Bubble>
          <Bubble align="end">
            <BubbleContent>I need to increase my storage quota.</BubbleContent>
          </Bubble>
        </div>
      );
    case "carousel":
      return (
        <div className="w-full max-w-xs px-12">
          <Carousel aria-label="Release highlights">
            <CarouselContent>
              {["Faster job scheduling", "New storage dashboard"].map(
                (label) => (
                  <CarouselItem key={label}>
                    <div className="flex h-24 items-center justify-center rounded-md border border-border text-sm text-text">
                      {label}
                    </div>
                  </CarouselItem>
                )
              )}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      );
    case "chart":
      return (
        <ChartContainer config={CHART_CONFIG} className="h-40 w-full max-w-md">
          <BarChart accessibilityLayer data={CHART_DATA}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar dataKey="cpu" fill="var(--color-cpu)" radius={4} />
            <Bar dataKey="gpu" fill="var(--color-gpu)" radius={4} />
          </BarChart>
        </ChartContainer>
      );
    case "command":
      return (
        <Command className="w-72 rounded-md border border-border">
          <CommandInput
            placeholder="Search projects"
            aria-label="Search projects"
          />
          <CommandList>
            <CommandEmpty>No results</CommandEmpty>
            <CommandGroup heading="Projects">
              <CommandItem>Genomics pipeline</CommandItem>
              <CommandItem>Climate archive</CommandItem>
              <CommandItem>Language corpus</CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      );
    case "context-menu":
      return (
        <ContextMenu>
          <ContextMenuTrigger className="flex h-24 w-64 items-center justify-center rounded-md border border-dashed border-border text-sm text-text">
            Right-click here
          </ContextMenuTrigger>
          <ContextMenuContent className="w-48">
            <ContextMenuItem>Rename</ContextMenuItem>
            <ContextMenuItem>Duplicate</ContextMenuItem>
            <ContextMenuSeparator />
            <ContextMenuItem variant="error">Delete</ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      );
    case "error-summary":
      return (
        <ErrorSummary focusOnMount={false} className="w-full max-w-md">
          <ErrorSummaryHeading>
            To continue, you must correct the following errors
          </ErrorSummaryHeading>
          <ErrorSummaryList>
            <ErrorSummaryItem>
              <ErrorSummaryLink href="#overview-name">
                Full name must be filled in
              </ErrorSummaryLink>
            </ErrorSummaryItem>
            <ErrorSummaryItem>
              <ErrorSummaryLink href="#overview-email">
                Email address must contain an @ sign
              </ErrorSummaryLink>
            </ErrorSummaryItem>
          </ErrorSummaryList>
        </ErrorSummary>
      );
    case "fieldset":
      return (
        <Fieldset className="w-80">
          <FieldsetLegend>Do you want email notifications?</FieldsetLegend>
          <RadioGroup defaultValue="yes" className="flex gap-4">
            <div className="flex items-center gap-2">
              <RadioGroupItem id="overview-fieldset-yes" value="yes" />
              <Label htmlFor="overview-fieldset-yes">Yes</Label>
            </div>
            <div className="flex items-center gap-2">
              <RadioGroupItem id="overview-fieldset-no" value="no" />
              <Label htmlFor="overview-fieldset-no">No</Label>
            </div>
          </RadioGroup>
        </Fieldset>
      );
    case "popover":
      return (
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline">Dimensions</Button>
          </PopoverTrigger>
          <PopoverContent>
            <div className="grid gap-2">
              <Label htmlFor="overview-popover-width">Width</Label>
              <Input id="overview-popover-width" defaultValue="100%" />
            </div>
          </PopoverContent>
        </Popover>
      );
    case "resizable":
      return (
        <ResizablePanelGroup
          orientation="horizontal"
          className="max-w-md rounded-lg border border-border"
        >
          <ResizablePanel defaultSize="50%">
            <div className="flex h-32 items-center justify-center p-4 text-sm font-semibold text-text">
              Files
            </div>
          </ResizablePanel>
          <ResizableHandle withHandle aria-label="Resize panels" />
          <ResizablePanel defaultSize="50%">
            <div className="flex h-full items-center justify-center p-4 text-sm font-semibold text-text">
              Preview
            </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      );
    case "scroll-area":
      return (
        <ScrollArea
          className="h-32 w-64 rounded-md border border-border"
          role="region"
          aria-label="Release notes"
        >
          <div className="space-y-2 p-4 text-sm text-text">
            <p>Version 1.4: faster job scheduling.</p>
            <p>Version 1.3: new storage dashboard.</p>
            <p>Version 1.2: improved search.</p>
            <p>Version 1.1: accessibility fixes.</p>
            <p>Version 1.0: first stable release.</p>
          </div>
        </ScrollArea>
      );
    case "sheet":
      return (
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline">Open filters</Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Filters</SheetTitle>
              <SheetDescription>Narrow the list of resources.</SheetDescription>
            </SheetHeader>
          </SheetContent>
        </Sheet>
      );
    case "sonner":
      // toast() lives in the sonner package, so the grid shows a static toast
      // built from the same theme tokens instead of firing a real one.
      return (
        <div
          role="presentation"
          className="flex w-72 items-center gap-3 rounded-lg border border-border bg-surface-raised p-4 text-sm text-text shadow-md"
        >
          <Info className="size-4 shrink-0" aria-hidden="true" />
          Preferences saved
        </div>
      );
    case "spinner":
      return (
        <div className="flex items-center gap-6">
          <Spinner size="sm" label="Loading, small" />
          <Spinner label="Loading, default" />
          <Spinner size="lg" label="Loading, large" />
        </div>
      );
    case "stepper":
      return (
        <div className="w-full max-w-xl">
          <Stepper totalSteps={3}>
            <StepperHeader
              steps={[
                { label: "Info", description: "Enter details" },
                { label: "Authors", description: "Add authors" },
                { label: "Finish", description: "Submit" },
              ]}
            />
            <StepperContent>
              <p className="py-3 text-sm text-text">Enter details</p>
              <p className="py-3 text-sm text-text">Add authors</p>
              <p className="py-3 text-sm text-text">Submit</p>
            </StepperContent>
          </Stepper>
        </div>
      );
    case "tag":
      return (
        <div className="flex flex-wrap gap-3">
          <Tag>Draft</Tag>
          <Tag variant="info">In review</Tag>
          <Tag variant="success">Approved</Tag>
          <Tag variant="warning">Expiring</Tag>
          <Tag variant="error">Rejected</Tag>
          <Tag appearance="outline">Storage</Tag>
        </div>
      );
    case "toggle":
      return (
        <div className="flex flex-wrap items-center gap-4">
          <Toggle variant="outline">Show grid</Toggle>
          <Toggle variant="outline" defaultPressed>
            Show labels
          </Toggle>
          <Toggle variant="outline" disabled>
            Show notes
          </Toggle>
        </div>
      );
    case "toggle-group":
      return (
        <ToggleGroup
          type="single"
          defaultValue="list"
          variant="outline"
          aria-label="View"
        >
          <ToggleGroupItem value="list">List</ToggleGroupItem>
          <ToggleGroupItem value="grid">Grid</ToggleGroupItem>
          <ToggleGroupItem value="table">Table</ToggleGroupItem>
        </ToggleGroup>
      );
    case "chat":
      return <ChatPreview />;
    case "message":
      return (
        <Message className="w-full max-w-sm">
          <MessageAvatar>
            <Avatar>
              <AvatarFallback>AI</AvatarFallback>
            </Avatar>
          </MessageAvatar>
          <MessageContent>
            <Bubble variant="muted">
              <BubbleContent>How can I help you today?</BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>
      );
    case "message-actions":
      return <MessageActionsPreview />;
    case "message-input":
      return <MessageInputPreview />;
    case "message-scroller":
      return <MessageScrollerPreview />;
    case "message-typing":
      return (
        <Bubble variant="muted">
          <BubbleContent>
            <MessageTyping />
          </BubbleContent>
        </Bubble>
      );
    case "searchbar":
      return <Searchbar placeholder="Search documentation…" shortcut="⌘ K" />;
    default:
      return (
        <div className="rounded-md border border-dashed border-border bg-background p-6 text-sm text-text">
          <Small className={docsTypography.small}>
            Preview is available on the component detail page.
          </Small>
        </div>
      );
  }
}

export function ComponentsOverviewGrid({
  sections,
}: ComponentsOverviewGridProps) {
  return (
    <Content>
      <ContentHeading className={docsTypography.h1}>
        Components Overview
      </ContentHeading>
      <ContentBody>
        <P className={docsTypography.sectionLead}>
          Browse all component categories. Each tile contains a live preview in
          a zoomed-out viewport and links directly to full documentation.
        </P>

        {sections.map((section) => (
          <section
            key={section.slug}
            className="space-y-4"
            aria-labelledby={`section-${section.slug}`}
          >
            <div className="space-y-1">
              <H2
                id={`section-${section.slug}`}
                className={cn(docsTypography.h2, "mt-0 mb-0")}
              >
                {section.title}
              </H2>
              <Small className={docsTypography.sectionBody}>
                {SECTION_COPY[section.slug] ??
                  "Component documentation section."}
              </Small>
            </div>

            <div className="grid grid-cols-1 gap-5 xl:grid-cols-2 3xl:grid-cols-3">
              {section.items.map((item) => (
                <ComponentOverviewCard
                  key={item.path}
                  title={item.title}
                  href={item.path}
                  description={ITEM_DESCRIPTIONS[item.slug]}
                  zoom={ZOOM_BY_SLUG[item.slug]}
                >
                  {renderPreviewBySlug(item.slug)}
                </ComponentOverviewCard>
              ))}
            </div>
          </section>
        ))}
      </ContentBody>
    </Content>
  );
}

export default ComponentsOverviewGrid;
