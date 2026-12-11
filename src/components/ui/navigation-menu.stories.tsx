import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "./navigation-menu"

const meta = {
  title: "Components/NavigationMenu",
  component: NavigationMenu,
} satisfies Meta<typeof NavigationMenu>

export default meta
type Story = StoryObj<typeof meta>

function Menu({ activeLink = "Docs", disabledTrigger = false, viewport = true }: { activeLink?: string; disabledTrigger?: boolean; viewport?: boolean }) {
  return (
    <NavigationMenu viewport={viewport} aria-label="Main">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuLink href="#" active={activeLink === "Home"}>
            Home
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger disabled={disabledTrigger}>Components</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[24rem] gap-1">
              <li>
                <NavigationMenuLink href="#">
                  <span className="font-medium">Accordion</span>
                </NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink href="#">
                  <span className="font-medium">Pagination</span>
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#" active={activeLink === "Docs"}>
            Docs
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}

export const Default: Story = {
  render: () => <Menu />,
}

export const ActiveLink: Story = {
  render: () => <Menu activeLink="Home" />,
}

export const DisabledTrigger: Story = {
  render: () => <Menu disabledTrigger />,
}

/** Without the shared viewport, the panel opens beside its trigger. */
export const WithoutViewport: Story = {
  render: () => <Menu viewport={false} />,
}
