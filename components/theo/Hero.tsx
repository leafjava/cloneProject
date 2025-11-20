'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@nextui-org/react';

/**
 * Hero 组件 - 页面主视觉区域
 * 包含标题、描述和行动按钮
 */
interface HeroProps {
  title?: string;
  subtitle?: string;
  description?: string;
  primaryButtonText?: string;
  secondaryButtonText?: string;
  onPrimaryClick?: () => void;
  onSecondaryClick?: () => void;
}

export default function Hero({
  title = 'Theo',
  subtitle = '',
  description = 'Theo is a full-stack platform connecting onchain capital to global financial markets.',
  primaryButtonText = '开始使用',
  secondaryButtonText = '了解更多',
  onPrimaryClick,
  onSecondaryClick,
}: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-[#090909] text-white overflow-hidden">
      {/* 背景装饰 */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
      </div>

      {/* 主要内容 */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, type: 'spring', bounce: 0.1 }}
        >
          {/* 副标题 */}
          {subtitle && (
            <motion.p
              initial={{ opacity: 0.001, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 1, type: 'spring', bounce: 0.2 }}
              className="text-lg sm:text-xl text-gray-400 mb-4"
            >
              {subtitle}
            </motion.p>
          )}

          {/* 主标题 */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            {title}
          </h1>

          {/* 描述 */}
          <motion.p
            initial={{ opacity: 0.001, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1, type: 'spring', bounce: 0.2 }}
            className="text-xl sm:text-2xl text-gray-300 max-w-3xl mx-auto mb-12"
          >
            {description}
          </motion.p>

          {/* 按钮组 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            {primaryButtonText && (
              <Button
                size="lg"
                color="primary"
                variant="solid"
                className="min-w-[200px] h-14 text-lg font-semibold"
                onPress={onPrimaryClick}
              >
                {primaryButtonText}
              </Button>
            )}
            {secondaryButtonText && (
              <Button
                size="lg"
                variant="bordered"
                className="min-w-[200px] h-14 text-lg font-semibold border-2"
                onPress={onSecondaryClick}
              >
                {secondaryButtonText}
              </Button>
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

