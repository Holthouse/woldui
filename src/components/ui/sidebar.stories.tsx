import type { Meta, StoryObj } from "@storybook/react-vite"
import { Layers, Settings, Sparkles } from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarProvider,
  SidebarTrigger,
} from "./sidebar"

const meta = {
  title: "Components/Sidebar",
  component: Sidebar,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof Sidebar>

export default meta
type Story = StoryObj<typeof meta>

function Frame({
  variant = "sidebar",
  collapsible = "icon",
  defaultOpen = true,
  loading = false,
}: {
  variant?: "sidebar" | "floating" | "inset"
  collapsible?: "offcanvas" | "icon" | "none"
  defaultOpen?: boolean
  loading?: boolean
}) {
  return (
    <div className="h-[32rem]">
      <SidebarProvider defaultOpen={defaultOpen}>
        <Sidebar variant={variant} collapsible={collapsible}>
          <SidebarHeader>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton size="lg">
                  <Sparkles />
                  <span>WoldUI</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Components</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton isActive>
                      <Layers />
                      <span>Accordion</span>
                    </SidebarMenuButton>
                    <SidebarMenuBadge>3</SidebarMenuBadge>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton>
                      <Layers />
                      <span>Pagination</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
            <SidebarGroup>
              <SidebarGroupLabel>Loading</SidebarGroupLabel>
              <SidebarGroupContent>
                {loading ? (
                  <SidebarMenu>
                    <SidebarMenuItem><SidebarMenuSkeleton showIcon /></SidebarMenuItem>
                    <SidebarMenuItem><SidebarMenuSkeleton showIcon /></SidebarMenuItem>
                    <SidebarMenuItem><SidebarMenuSkeleton showIcon /></SidebarMenuItem>
                  </SidebarMenu>
                ) : (
                  <SidebarMenu>
                    <SidebarMenuItem>
                      <SidebarMenuButton>
                        <span>Nothing else to load</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  </SidebarMenu>
                )}
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <Settings />
                  <span>Settings</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset>
          <header className="flex h-12 items-center gap-2 px-4">
            <SidebarTrigger />
            <span className="text-sm text-muted-foreground">Content</span>
          </header>
        </SidebarInset>
      </SidebarProvider>
    </div>
  )
}

export const Default: Story = {
  render: () => <Frame />,
}

export const Floating: Story = {
  render: () => <Frame variant="floating" />,
}

/** Collapsed to its icons, as on a narrow desktop window. */
export const Collapsed: Story = {
  render: () => <Frame defaultOpen={false} />,
}

export const Loading: Story = {
  render: () => <Frame loading />,
}
