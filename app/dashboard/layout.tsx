import { AppSidebar } from "@/components/app-sidebar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
} from "@/components/ui/breadcrumb";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { SignInButton, SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import { requireAdmin } from "@/lib/auth";
import ThemeControl from "@/components/theme-control";
import ThemeProvider from "@/providers/theme-provider";
import { ClerkProvider } from "@clerk/nextjs";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  await requireAdmin();

  return (
    <ClerkProvider
      appearance={{
        elements: {
          footer: "hidden",
        },
      }}
    >
      <SidebarProvider>
        <div className="print:hidden contents"><AppSidebar /></div>
        <SidebarInset>
          <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12 print:hidden">
            <div className="w-full flex items-center justify-between gap-2 px-4 ">
              <SidebarTrigger className="-ml-1 flex-none" />

              <Breadcrumb className="flex-auto">
                <BreadcrumbList>
                  <BreadcrumbItem className="hidden md:block">
                    <BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>

              <SignedOut>
                <SignInButton mode="modal">
                  <button>Login</button>
                </SignInButton>
              </SignedOut>
              <SignedIn>
                <UserButton />
              </SignedIn>
            </div>
          </header>
          <ThemeProvider>
            <div className="m-4 print:m-0">{children}</div>
            <ThemeControl />
          </ThemeProvider>
        </SidebarInset>
      </SidebarProvider>
    </ClerkProvider>
  );
}
