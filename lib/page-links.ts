import { navigationItems } from "@/content/navigation";

export function getPageLink(href: string) {
  return navigationItems.find((item) => item.href === href);
}
