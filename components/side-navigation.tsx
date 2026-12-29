'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Fragment } from 'react';

import { docsConfig, groupSidebarItems } from '@/config/docs';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarSectionLabel,
  SidebarSeparator,
} from '@/registry/default/ui/sidebar';

function NavigationItem({
  title,
  href,
  label,
}: {
  title: string;
  href: string;
  label?: string;
}) {
  const pathname = usePathname();

  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        render={<Link href={href} />}
        isActive={pathname === href}
      >
        <span>{title}</span>
      </SidebarMenuButton>
      {label && <SidebarMenuBadge>{label}</SidebarMenuBadge>}
    </SidebarMenuItem>
  );
}

export function SideNavigation() {
  return (
    <SidebarProvider className="min-h-0 h-full">
      <Sidebar collapsible="none" className="w-full">
        <SidebarContent>
          {docsConfig.sidebarNav.map((section, i) => (
            <Fragment key={section.title}>
              {i > 0 && <SidebarSeparator />}
              <SidebarSectionLabel variant="gold">
                {section.title}
              </SidebarSectionLabel>
              {groupSidebarItems(section).map(({ category, items }) => (
                <SidebarGroup key={category}>
                  {category && (
                    <SidebarGroupLabel>{category}</SidebarGroupLabel>
                  )}
                  <SidebarGroupContent>
                    <SidebarMenu>
                      {items.map((item) => (
                        <NavigationItem
                          key={item.href}
                          title={item.title}
                          href={item.href}
                          label={item.label}
                        />
                      ))}
                    </SidebarMenu>
                  </SidebarGroupContent>
                </SidebarGroup>
              ))}
            </Fragment>
          ))}
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}
