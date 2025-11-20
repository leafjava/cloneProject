'use client';

import React from 'react';
import { Link } from '@nextui-org/react';

/**
 * Footer 组件 - 页面底部
 * 包含链接、版权信息等
 */
interface FooterProps {
  links?: Array<{ label: string; href: string }>;
  copyright?: string;
}

export default function Footer({
  links = [
    { label: '关于我们', href: '/about' },
    { label: '联系我们', href: '/contact' },
    { label: '隐私政策', href: '/privacy' },
    { label: '服务条款', href: '/terms' },
  ],
  copyright = `© ${new Date().getFullYear()} Theo. All rights reserved.`,
}: FooterProps) {
  return (
    <footer className="bg-[#090909] border-t border-gray-800 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* 链接组 */}
          <nav className="flex flex-wrap justify-center gap-6">
            {links.map((link, index) => (
              <Link
                key={index}
                href={link.href}
                className="text-gray-400 hover:text-white transition-colors text-sm"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* 版权信息 */}
          <p className="text-gray-500 text-sm text-center md:text-right">
            {copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}

