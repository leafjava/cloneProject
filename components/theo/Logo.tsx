'use client';

import React from 'react';

/**
 * Logo 组件 - 网站 Logo
 * 支持图片和文字两种模式
 */
interface LogoProps {
  src?: string;
  alt?: string;
  text?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function Logo({
  src,
  alt = 'Theo Logo',
  text = 'Theo',
  size = 'md',
  className = '',
}: LogoProps) {
  const sizeClasses = {
    sm: 'h-8 w-8 text-lg',
    md: 'h-12 w-12 text-2xl',
    lg: 'h-16 w-16 text-4xl',
  };

  if (src) {
    return (
      <div className={`relative ${sizeClasses[size]} ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-contain"
        />
      </div>
    );
  }

  return (
    <div className={`flex items-center justify-center font-bold bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent ${sizeClasses[size]} ${className}`}>
      {text}
    </div>
  );
}

