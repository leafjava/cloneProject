'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * InfiniteScroll 组件 - 无限滚动动画组件
 * 实现水平无限滚动效果，用于展示品牌、合作伙伴等列表
 */
interface InfiniteScrollProps {
  items: React.ReactNode[];
  speed?: number; // 滚动速度 (px per frame)
  gap?: number; // 项目之间的间距
  direction?: 'left' | 'right';
  className?: string;
}

export default function InfiniteScroll({
  items,
  speed = 0.5,
  gap = 80,
  direction = 'left',
  className = '',
}: InfiniteScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const ulRef = useRef<HTMLUListElement>(null);
  const [itemWidths, setItemWidths] = useState<number[]>([]);
  const animationFrameRef = useRef<number | null>(null);
  const positionRef = useRef(0);

  // 计算每个项目的宽度
  useEffect(() => {
    if (!ulRef.current) return;

    const calculateWidths = () => {
      const widths: number[] = [];
      const listItems = ulRef.current?.querySelectorAll('li:not([data-cloned])');
      
      listItems?.forEach((item) => {
        const rect = item.getBoundingClientRect();
        widths.push(rect.width);
      });

      setItemWidths(widths);
    };

    // 延迟计算以确保 DOM 已渲染
    const timer = setTimeout(calculateWidths, 100);
    window.addEventListener('resize', calculateWidths);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', calculateWidths);
    };
  }, [items]);

  // 无限滚动动画
  useEffect(() => {
    if (!ulRef.current || itemWidths.length === 0) return;

    // 计算总宽度
    const totalWidth = itemWidths.reduce((sum, width, index) => {
      return sum + width + (index < itemWidths.length - 1 ? gap : 0);
    }, 0);

    if (totalWidth === 0) return;

    // 动画函数
    const animate = () => {
      if (!ulRef.current) return;

      // 根据方向更新位置
      if (direction === 'left') {
        positionRef.current -= speed;
        // 当滚动到原始内容宽度时，重置位置以实现无缝循环
        if (Math.abs(positionRef.current) >= totalWidth) {
          positionRef.current = 0;
        }
      } else {
        positionRef.current += speed;
        if (positionRef.current >= totalWidth) {
          positionRef.current = 0;
        }
      }

      // 应用变换
      ulRef.current.style.transform = `translateX(${positionRef.current}px)`;

      // 继续动画
      animationFrameRef.current = requestAnimationFrame(animate);
    };

    // 启动动画
    animationFrameRef.current = requestAnimationFrame(animate);

    // 处理页面可见性变化（暂停/恢复动画）
    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current);
          animationFrameRef.current = null;
        }
      } else {
        if (!animationFrameRef.current) {
          animationFrameRef.current = requestAnimationFrame(animate);
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [itemWidths, speed, gap, direction]);

  // 如果没有项目，不渲染
  if (items.length === 0) return null;

  // 克隆项目以实现无缝循环（至少需要两组）
  const duplicatedItems = [...items, ...items, ...items];

  return (
    <div
      ref={containerRef}
      className={`overflow-hidden ${className}`}
      style={{ maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)' }}
    >
      <motion.ul
        ref={ulRef}
        className="flex items-center list-none m-0 p-0"
        style={{ willChange: 'transform' }}
      >
        {duplicatedItems.map((item, index) => (
          <li
            key={index}
            data-cloned={index >= items.length}
            className="flex-shrink-0"
            style={{ marginRight: index < duplicatedItems.length - 1 ? `${gap}px` : '0' }}
          >
            {item}
          </li>
        ))}
      </motion.ul>
    </div>
  );
}

