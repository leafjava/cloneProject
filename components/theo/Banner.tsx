'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardBody } from '@nextui-org/react';

/**
 * Banner 组件 - 顶部横幅通知区域
 * 用于显示重要信息或通知
 */
interface BannerProps {
  message?: string;
  variant?: 'info' | 'success' | 'warning' | 'error';
  showCloseButton?: boolean;
  onClose?: () => void;
}

export default function Banner({
  message = 'Stay up to date with insights and updates from the Theo team.',
  variant = 'info',
  showCloseButton = false,
  onClose,
}: BannerProps) {
  const variantStyles = {
    info: 'bg-blue-500/10 border-blue-500/20 text-blue-300',
    success: 'bg-green-500/10 border-green-500/20 text-green-300',
    warning: 'bg-yellow-500/10 border-yellow-500/20 text-yellow-300',
    error: 'bg-red-500/10 border-red-500/20 text-red-300',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full"
    >
      <Card className={`${variantStyles[variant]} border backdrop-blur-sm`}>
        <CardBody>
          <div className="flex items-center justify-between">
            <p className="text-sm sm:text-base text-center flex-1">{message}</p>
            {showCloseButton && (
              <button
                onClick={onClose}
                className="ml-4 text-current opacity-70 hover:opacity-100 transition-opacity"
                aria-label="关闭横幅"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        </CardBody>
      </Card>
    </motion.div>
  );
}

