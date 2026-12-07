// ─────────────────────────────────────────────────────────────────────────────
// component-registry.ts
//
// A PLAIN JS object that maps every library component name to its
// implementation. Plain objects are safely iterable with Object.keys/entries,
// unlike ES module namespace objects (which are non-extensible Proxies and
// throw in Turbopack when iterated).
//
// HOW TO ADD A NEW COMPONENT
// ─────────────────────────────────────────────────────────────────────────────
// 1. Add `export * from "./ui/your-component"` to lib/components/index.ts.
// 2. Import the named exports here and add them to the registry object below.
//    That's it — the MDX docs page and sidebar are auto-generated from the
//    /docs filesystem, so no other files need updating.
// ─────────────────────────────────────────────────────────────────────────────

// ── Primitives ────────────────────────────────────────────────────────────────
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../lib/components/primitives/accordion";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "../../lib/components/primitives/alert";
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogPortal,
  AlertDialogOverlay,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogAction,
  AlertDialogCancel,
} from "../../lib/components/primitives/alert-dialog";
import { AspectRatio } from "../../lib/components/primitives/aspect-ratio";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "../../lib/components/primitives/avatar";
import { Badge } from "../../lib/components/primitives/badge";
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "../../lib/components/primitives/breadcrumb";
import {
  Bubble,
  BubbleContent,
  BubbleGroup,
  BubbleReactions,
} from "../../lib/components/primitives/bubble";
import { Button } from "../../lib/components/primitives/button";
import {
  Calendar,
  CalendarDayButton,
} from "../../lib/components/primitives/calendar";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  CardIcon,
  CardMedia,
} from "../../lib/components/primitives/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "../../lib/components/primitives/carousel";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "../../lib/components/primitives/chart";
import { Checkbox } from "../../lib/components/primitives/checkbox";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../../lib/components/primitives/collapsible";
import {
  Command,
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandShortcut,
  CommandSeparator,
} from "../../lib/components/primitives/command";
import {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuCheckboxItem,
  ContextMenuRadioItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuGroup,
  ContextMenuPortal,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuRadioGroup,
} from "../../lib/components/primitives/context-menu";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from "../../lib/components/primitives/dialog";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "../../lib/components/primitives/dropdown-menu";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../../lib/components/primitives/form";
import {
  ErrorSummary,
  ErrorSummaryHeading,
  ErrorSummaryList,
  ErrorSummaryItem,
  ErrorSummaryLink,
} from "../../lib/components/primitives/error-summary";
import {
  Fieldset,
  FieldsetLegend,
  FieldsetDescription,
  FieldsetError,
} from "../../lib/components/primitives/fieldset";
import { Input } from "../../lib/components/primitives/input";
import { Label } from "../../lib/components/primitives/label";
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarPortal,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "../../lib/components/primitives/menubar";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "../../lib/components/primitives/navigation-menu";
import {
  Pagination,
  PaginationContent,
  PaginationLink,
  PaginationItem,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
} from "../../lib/components/primitives/pagination";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverAnchor,
} from "../../lib/components/primitives/popover";
import { Progress } from "../../lib/components/primitives/progress";
import {
  RadioGroup,
  RadioGroupItem,
} from "../../lib/components/primitives/radio-group";
import {
  ResizablePanelGroup,
  ResizablePanel,
  ResizableHandle,
} from "../../lib/components/primitives/resizable";
import {
  ScrollArea,
  ScrollBar,
} from "../../lib/components/primitives/scroll-area";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "../../lib/components/primitives/select";
import { Separator } from "../../lib/components/primitives/separator";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../../lib/components/primitives/sheet";
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  NavItem,
  CollapsibleGroup,
} from "../../lib/components/layout/sidebar";
import { Skeleton } from "../../lib/components/primitives/skeleton";
import { SkipLink } from "../../lib/components/primitives/skip-link";
import { Slider } from "../../lib/components/primitives/slider";
import { Toaster } from "../../lib/components/primitives/sonner";
import { Spinner } from "../../lib/components/primitives/spinner";
import {
  Stepper,
  StepperContent,
  StepperFooter,
  StepperHeader,
} from "../../lib/components/primitives/stepper";
import { Switch } from "../../lib/components/primitives/switch";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "../../lib/components/primitives/table";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../../lib/components/primitives/tabs";
import { Tag } from "../../lib/components/primitives/tag";
import { Textarea } from "../../lib/components/primitives/textarea";
import { Toggle } from "../../lib/components/primitives/toggle";
import {
  ToggleGroup,
  ToggleGroupItem,
} from "../../lib/components/primitives/toggle-group";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../../lib/components/primitives/tooltip";

// ── Layout ────────────────────────────────────────────────────────────────────
import {
  Content,
  ContentHeading,
  ContentSubheading,
  ContentBody,
} from "../../lib/components/layout/content";
import {
  Footer,
  FooterContent,
  FooterLeft,
  FooterLogo,
  FooterLeftText,
  FooterMeta,
  FooterRight,
  FooterNavHeading,
  FooterNavLink,
} from "../../lib/components/layout/footer";
import {
  Header,
  HeaderCenter,
  HeaderContent,
  HeaderLeft,
  HeaderRight,
} from "../../lib/components/layout/header";

// ── Mid-level (Compounds) ─────────────────────────────────────────────────────
import {
  Chat,
  ChatFooter,
  ChatHeader,
  ChatMessages,
} from "../../lib/components/compounds/chat";
import { CookiesBanner } from "../../lib/components/compounds/cookies-banner";
import { FeedbackForm } from "../../lib/components/compounds/feedback-form";
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
  MessageTimestamp,
} from "../../lib/components/compounds/message";
import {
  MessageActions,
  MessageCopyButton,
} from "../../lib/components/compounds/message-actions";
import {
  MessageInput,
  MessageInputAttachButton,
  MessageInputAttachments,
  MessageInputSubmit,
  MessageInputTextarea,
  MessageInputToolbar,
  MessageInputToolbarLeft,
  MessageInputToolbarRight,
} from "../../lib/components/compounds/message-input";
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "../../lib/components/compounds/message-scroller";
import { MessageTyping } from "../../lib/components/compounds/message-typing";
import {
  Searchbar,
  SearchbarTrigger,
} from "../../lib/components/compounds/searchbar";

// ── Typography ────────────────────────────────────────────────────────────────
import {
  Blockquote,
  Code,
  H1,
  H2,
  H3,
  H4,
  H5,
  H6,
  Lead,
  Link,
  List,
  Muted,
  OrderedList,
  P,
  Small,
  Strong,
} from "../../lib/components/foundations";

// ── Icons ─────────────────────────────────────────────────────────────────────
import {
  Home,
  Settings,
  FileText,
  Shield,
  BarChart3,
  Bell,
  FlaskConical,
  HelpCircle,
  Search,
  Users,
  ArrowUpRight,
  Clock,
  Mail,
  Phone,
} from "lucide-react";

// ─────────────────────────────────────────────────────────────────────────────
// Plain object — safe to iterate with Object.keys / Object.entries in any
// bundler (Turbopack, webpack, etc.)
// ─────────────────────────────────────────────────────────────────────────────
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const componentRegistry: Record<string, React.ComponentType<any>> = {
  // Accordion
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  // Alert
  Alert,
  AlertDescription,
  AlertTitle,
  // AlertDialog
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogPortal,
  AlertDialogOverlay,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogAction,
  AlertDialogCancel,
  // AspectRatio
  AspectRatio,
  // Avatar
  Avatar,
  AvatarFallback,
  AvatarImage,
  // Badge
  Badge,
  // Breadcrumb
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  // Bubble
  Bubble,
  BubbleContent,
  BubbleGroup,
  BubbleReactions,
  // Button
  Button,
  // Calendar
  Calendar,
  CalendarDayButton,
  // Card
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  CardIcon,
  CardMedia,
  // Carousel
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  // Chart
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  // Checkbox
  Checkbox,
  // Collapsible
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  // Command
  Command,
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandShortcut,
  CommandSeparator,
  // ContextMenu
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuCheckboxItem,
  ContextMenuRadioItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuGroup,
  ContextMenuPortal,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuRadioGroup,
  // Dialog
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
  // DropdownMenu
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
  // ErrorSummary
  ErrorSummary,
  ErrorSummaryHeading,
  ErrorSummaryList,
  ErrorSummaryItem,
  ErrorSummaryLink,
  // Fieldset
  Fieldset,
  FieldsetLegend,
  FieldsetDescription,
  FieldsetError,
  // Form
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  // Input
  Input,
  // Label
  Label,
  // Menubar
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarPortal,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
  // NavigationMenu
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
  // Pagination
  Pagination,
  PaginationContent,
  PaginationLink,
  PaginationItem,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
  // Popover
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverAnchor,
  // Progress
  Progress,
  // RadioGroup
  RadioGroup,
  RadioGroupItem,
  // Resizable
  ResizablePanelGroup,
  ResizablePanel,
  ResizableHandle,
  // ScrollArea
  ScrollArea,
  ScrollBar,
  // Select
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
  // Separator
  Separator,
  // Sheet
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  // Sidebar
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  NavItem,
  CollapsibleGroup,
  // Skeleton
  Skeleton,
  // SkipLink
  SkipLink,
  // Slider
  Slider,
  // Sonner
  Toaster,
  // Spinner
  Spinner,
  // Stepper
  Stepper,
  StepperContent,
  StepperFooter,
  StepperHeader,
  // Switch
  Switch,
  // Table
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
  // Tabs
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  // Tag
  Tag,
  // Textarea
  Textarea,
  // Toggle
  Toggle,
  // ToggleGroup
  ToggleGroup,
  ToggleGroupItem,
  // Tooltip
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  // Layout
  Content,
  ContentHeading,
  ContentSubheading,
  ContentBody,
  Footer,
  FooterContent,
  FooterLeft,
  FooterLogo,
  FooterLeftText,
  FooterRight,
  FooterNavHeading,
  FooterNavLink,
  FooterMeta,
  Header,
  HeaderContent,
  HeaderCenter,
  HeaderLeft,
  HeaderRight,
  // Mid-level / Compounds
  Chat,
  ChatFooter,
  ChatHeader,
  ChatMessages,
  CookiesBanner,
  FeedbackForm,
  Message,
  MessageActions,
  MessageAvatar,
  MessageContent,
  MessageCopyButton,
  MessageFooter,
  MessageGroup,
  MessageHeader,
  MessageInput,
  MessageInputAttachButton,
  MessageInputAttachments,
  MessageInputSubmit,
  MessageInputTextarea,
  MessageInputToolbar,
  MessageInputToolbarLeft,
  MessageInputToolbarRight,
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
  MessageTimestamp,
  MessageTyping,
  Searchbar,
  SearchbarTrigger,
  // Typography
  Blockquote,
  Code,
  H1,
  H2,
  H3,
  H4,
  H5,
  H6,
  Lead,
  Link,
  List,
  Muted,
  OrderedList,
  P,
  Small,
  Strong,
  // Icons
  Home,
  Settings,
  FileText,
  Shield,
  BarChart3,
  Bell,
  FlaskConical,
  HelpCircle,
  Search,
  Users,
  ArrowUpRight,
  Clock,
  Mail,
  Phone,
};
