'use client';

import React, { useState } from 'react';
import { Navbar, NavbarBrand, NavbarContent, NavbarItem, NavbarMenuToggle, NavbarMenu, NavbarMenuItem, Link, Button } from '@nextui-org/react';
import Logo from './Logo';

/**
 * Navigation 组件 - 导航栏
 * 响应式导航栏，支持移动端菜单
 */
interface NavigationProps {
  logo?: React.ReactNode;
  menuItems?: Array<{ label: string; href: string }>;
  ctaButton?: { text: string; onClick?: () => void };
}

export default function Navigation({
  logo,
  menuItems = [
    { label: '首页', href: '/' },
    { label: '产品', href: '/products' },
    { label: '关于', href: '/about' },
    { label: '联系', href: '/contact' },
  ],
  ctaButton,
}: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <Navbar
      onMenuOpenChange={setIsMenuOpen}
      className="bg-[#090909]/80 backdrop-blur-md border-b border-gray-800"
      maxWidth="full"
      height="80px"
    >
      <NavbarContent>
        <NavbarMenuToggle
          aria-label={isMenuOpen ? '关闭菜单' : '打开菜单'}
          className="sm:hidden"
        />
        <NavbarBrand>
          {logo || <Logo size="md" />}
        </NavbarBrand>
      </NavbarContent>

      <NavbarContent className="hidden sm:flex gap-8" justify="center">
        {menuItems.map((item, index) => (
          <NavbarItem key={index}>
            <Link
              color="foreground"
              href={item.href}
              className="text-gray-300 hover:text-white transition-colors"
            >
              {item.label}
            </Link>
          </NavbarItem>
        ))}
      </NavbarContent>

      <NavbarContent justify="end">
        {ctaButton && (
          <NavbarItem className="hidden sm:flex">
            <Button
              color="primary"
              variant="solid"
              onPress={ctaButton.onClick}
            >
              {ctaButton.text}
            </Button>
          </NavbarItem>
        )}
      </NavbarContent>

      <NavbarMenu className="bg-[#090909]">
        {menuItems.map((item, index) => (
          <NavbarMenuItem key={`${item.label}-${index}`}>
            <Link
              color="foreground"
              href={item.href}
              className="w-full text-gray-300 hover:text-white"
              size="lg"
            >
              {item.label}
            </Link>
          </NavbarMenuItem>
        ))}
        {ctaButton && (
          <NavbarMenuItem>
            <Button
              color="primary"
              variant="solid"
              className="w-full"
              onPress={ctaButton.onClick}
            >
              {ctaButton.text}
            </Button>
          </NavbarMenuItem>
        )}
      </NavbarMenu>
    </Navbar>
  );
}

