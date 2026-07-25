
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  SidebarProvider,
  Sidebar,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarHeader,
  SidebarTrigger,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
} from "@/components/ui/sidebar";
import { Component, Layout, MessageSquare, Square, Table } from "lucide-react";
import { components } from "@/lib/data";

const categories = [
  { name: "Layout", icon: <Layout /> },
  { name: "Forms", icon: <Table /> },
  { name: "Feedback", icon: <MessageSquare /> },
  { name: "Overlay", icon: <Square /> },
  { name: "Data Display", icon: <Component /> },
];

export default function ComponentsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const allComponents = components;

  return (
    <SidebarProvider>
      <div className="container flex">
        <Sidebar>
          <SidebarHeader>
            <SidebarTrigger />
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Categories</SidebarGroupLabel>
              <SidebarMenu>
                {categories.map((category) => (
                  <SidebarMenuItem key={category.name}>
                    <SidebarMenuButton
                      asChild
                      isActive={pathname === `/components?category=${category.name}`}
                    >
                      <Link href={`/components?category=${category.name}`}>
                        {category.icon}
                        <span>{category.name}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroup>
             <SidebarGroup>
                <SidebarGroupLabel>All Components</SidebarGroupLabel>
                <SidebarMenu>
                    {allComponents.map(component => (
                         <SidebarMenuItem key={component.id}>
                            <SidebarMenuButton asChild isActive={pathname === `/components/${component.id}`}>
                                <Link href={`/components/${component.id}`}>
                                    <span>{component.name}</span>
                                </Link>
                            </SidebarMenuButton>
                         </SidebarMenuItem>
                    ))}
                </SidebarMenu>
             </SidebarGroup>
          </SidebarContent>
        </Sidebar>
        <SidebarInset className="min-h-0">
            <div className="p-4 sm:p-6 lg:p-8">
             {children}
            </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
