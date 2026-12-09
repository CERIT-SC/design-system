import type { Metadata } from "next";
import "./globals.css";
import {
  Atkinson_Hyperlegible_Mono,
  Atkinson_Hyperlegible_Next,
  Montserrat,
  Roboto,
  Source_Sans_3,
} from "next/font/google";
import Image from "next/image";
import {
  Header,
  HeaderContent,
  HeaderLeft,
  HeaderRight,
} from "../../lib/components/layout/header";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "../../lib/components/primitives/navigation-menu";
import {
  Footer,
  FooterContent,
  FooterLeft,
  FooterLeftText,
  FooterLogo,
  FooterMeta,
  FooterNavHeading,
  FooterNavLink,
  FooterRight,
} from "../../lib/components/layout/footer";
import EinfraLogoLight from "../../public/einfra-logo.svg";
import EinfraLogoDark from "../../public/e-INFRA_logo_RGB_bila.svg";
import type { StaticImageData } from "next/image";
import Link from "next/link";
import { ThemeSelector } from "../components/ThemeSelector";
import { MobileNav, type MobileNavItem } from "../components/MobileNav";
import { SearchTrigger } from "../components/search/SearchTrigger";
import { Button } from "../../lib/components/primitives/button";
import { Package } from "lucide-react";

// e-INFRA (default theme) fonts
const atkinsonNext = Atkinson_Hyperlegible_Next({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  adjustFontFallback: false,
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
  variable: "--font-atkinson-hyperlegible-next",
});
const sourceSans = Source_Sans_3({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-source-sans-3",
});
const atkinsonMono = Atkinson_Hyperlegible_Mono({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  adjustFontFallback: false,
  fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
  variable: "--font-atkinson-hyperlegible-mono",
});

// Branding theme fonts.
const roboto = Roboto({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-roboto",
});
const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: "Design System e-INFRA CZ",
  description: "Design system showcase web for e-INFRA CZ",
};

const NAV_ITEMS: MobileNavItem[] = [
  { href: "/", label: "Home" },
  { href: "/docs/foundations", label: "Foundations" },
  { href: "/docs/components", label: "Components" },
  { href: "/docs/foundations/theme-generator", label: "Theme Generator" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${atkinsonNext.variable} ${sourceSans.variable} ${atkinsonMono.variable} ${roboto.variable} ${montserrat.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                var urlParams = new URLSearchParams(window.location.search);
                var urlTheme = urlParams.get('theme');
                var urlMode = urlParams.get('mode');

                var VALID_BRANDING_THEMES = ['default', 'eosc', 'elter'];
                var VALID_COLOR_MODES = ['light', 'dark'];

                function readStored(key) {
                  try {
                    return localStorage.getItem(key);
                  } catch (e) {
                    return null;
                  }
                }
                function writeStored(key, value) {
                  try {
                    localStorage.setItem(key, value);
                  } catch (e) {}
                }

                var branding;
                if (urlTheme && VALID_BRANDING_THEMES.indexOf(urlTheme) !== -1) {
                  branding = urlTheme;
                } else {
                  branding = readStored('theme-branding');
                  if (!branding || VALID_BRANDING_THEMES.indexOf(branding) === -1) {
                    branding = 'default';
                  }
                }
                writeStored('theme-branding', branding);

                var colorMode;
                if (urlMode && VALID_COLOR_MODES.indexOf(urlMode) !== -1) {
                  colorMode = urlMode;
                } else {
                  colorMode = readStored('theme-color-mode');
                  if (!colorMode || VALID_COLOR_MODES.indexOf(colorMode) === -1) {
                    colorMode = 'light';
                  }
                }
                writeStored('theme-color-mode', colorMode);

                if (branding === 'eosc') {
                  document.documentElement.setAttribute('data-theme', 'eosc');
                } else if (branding === 'elter') {
                  document.documentElement.setAttribute('data-theme', 'elter');
                } else {
                  document.documentElement.removeAttribute('data-theme');
                }

                if (colorMode === 'dark') {
                  document.documentElement.classList.add('dark');
                } else if (colorMode === 'light') {
                  document.documentElement.classList.remove('dark');
                }
              })();
            `,
          }}
        />
      </head>
      <body suppressHydrationWarning>
        <Header>
          <HeaderContent container={false} className="w-full mx-4">
            <HeaderLeft>
              <Link href="/" className="flex items-center gap-2">
                <Image
                  src={EinfraLogoLight as StaticImageData}
                  alt="e-INFRA Logo (light mode)"
                  width={120}
                  height={16}
                  className="h-12 w-auto dark:hidden"
                />
                <Image
                  src={EinfraLogoDark as StaticImageData}
                  alt="e-INFRA Logo (dark mode)"
                  width={120}
                  height={16}
                  className="hidden h-20 w-auto dark:block"
                />
              </Link>
              <NavigationMenu className="hidden lg:flex">
                <NavigationMenuList>
                  {NAV_ITEMS.map((item) => (
                    <NavigationMenuItem key={item.href}>
                      <NavigationMenuLink asChild>
                        <Link href={item.href}>{item.label}</Link>
                      </NavigationMenuLink>
                    </NavigationMenuItem>
                  ))}
                </NavigationMenuList>
              </NavigationMenu>
            </HeaderLeft>
            <HeaderRight>
              <div className="hidden items-center gap-2 lg:flex">
                <Button
                  variant="ghost"
                  size="sm"
                  className="gap-2 text-sm"
                  asChild
                >
                  <Link
                    href="https://github.com/CERIT-SC/design-system"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <svg
                      className="w-5 h-5"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                    GitHub
                  </Link>
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="gap-2 text-sm"
                  asChild
                >
                  <Link
                    href="https://www.npmjs.com/package/@e-infra/design-system"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Package className="w-5 h-5" />
                    NPM package
                  </Link>
                </Button>
                <SearchTrigger />
                <ThemeSelector />
              </div>
              <MobileNav items={NAV_ITEMS} className="lg:hidden" />
            </HeaderRight>
          </HeaderContent>
        </Header>
        {children}
        <Footer>
          <FooterContent>
            <FooterLeft>
              <FooterLogo>
                <Image
                  src={EinfraLogoLight as StaticImageData}
                  alt="e-INFRA Logo (light mode)"
                  width={120}
                  height={16}
                  className="h-16 w-auto dark:hidden"
                />
                <Image
                  src={EinfraLogoDark as StaticImageData}
                  alt="e-INFRA Logo (dark mode)"
                  width={120}
                  height={16}
                  className="hidden h-16 w-auto dark:block"
                />
              </FooterLogo>

              <FooterLeftText className="text-sm text-text-muted">
                The national Czech e-infrastructure for research and
                development. <br></br>Design system operated by CERIT-SC, ICS
                MUNI.
              </FooterLeftText>
            </FooterLeft>
            <FooterRight>
              <nav className="flex flex-col gap-2">
                <FooterNavHeading>Resources</FooterNavHeading>
                <FooterNavLink
                  href="https://docs.e-infra.cz/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  e-INFRA Docs
                </FooterNavLink>
                <FooterNavLink
                  href="https://blog.e-infra.cz/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  e-INFRA Blog
                </FooterNavLink>
              </nav>
              <nav className="flex flex-col gap-2">
                <FooterNavHeading>Legal</FooterNavHeading>
                <FooterNavLink
                  href="https://www.e-infra.cz/en/personal-data-processing"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Privacy Policy
                </FooterNavLink>
              </nav>
            </FooterRight>
          </FooterContent>
          <FooterMeta
            copyright={`Copyright © ${new Date().getFullYear().toString()} e-INFRA CZ`}
          />
        </Footer>
      </body>
    </html>
  );
}
