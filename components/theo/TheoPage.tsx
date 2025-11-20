'use client';

import React from 'react';
import { Navigation, Hero, Banner, InfiniteScroll, Footer } from './index';
import { Card, CardBody } from '@nextui-org/react';

/**
 * TheoPage 组件 - Theo 网站主页面
 * 整合所有子组件，构成完整的页面布局
 */
export default function TheoPage() {
  // 无限滚动中的品牌/合作伙伴 Logo 数据
  const brandItems = [
    <Card key="brand-1" className="w-48 h-20 bg-gray-900/50 border border-gray-800">
      <CardBody className="flex items-center justify-center">
        <span className="text-white font-semibold">品牌 1</span>
      </CardBody>
    </Card>,
    <Card key="brand-2" className="w-48 h-20 bg-gray-900/50 border border-gray-800">
      <CardBody className="flex items-center justify-center">
        <span className="text-white font-semibold">品牌 2</span>
      </CardBody>
    </Card>,
    <Card key="brand-3" className="w-48 h-20 bg-gray-900/50 border border-gray-800">
      <CardBody className="flex items-center justify-center">
        <span className="text-white font-semibold">品牌 3</span>
      </CardBody>
    </Card>,
    <Card key="brand-4" className="w-48 h-20 bg-gray-900/50 border border-gray-800">
      <CardBody className="flex items-center justify-center">
        <span className="text-white font-semibold">品牌 4</span>
      </CardBody>
    </Card>,
    <Card key="brand-5" className="w-48 h-20 bg-gray-900/50 border border-gray-800">
      <CardBody className="flex items-center justify-center">
        <span className="text-white font-semibold">品牌 5</span>
      </CardBody>
    </Card>,
  ];

  return (
    <div className="min-h-screen bg-[#090909] text-white">
      {/* 导航栏 */}
      <Navigation
        menuItems={[
          { label: '首页', href: '/' },
          { label: '产品', href: '/products' },
          { label: '关于', href: '/about' },
          { label: '联系', href: '/contact' },
        ]}
        ctaButton={{
          text: '开始使用',
          onClick: () => console.log('开始使用'),
        }}
      />

      {/* 横幅通知 */}
      <div className="px-4 sm:px-6 lg:px-8 pt-4">
        <Banner
          message="Stay up to date with insights and updates from the Theo team."
          variant="info"
        />
      </div>

      {/* 主视觉区域 */}
      <Hero
        title="Theo"
        subtitle=""
        description="Theo is a full-stack platform connecting onchain capital to global financial markets."
        primaryButtonText=""
        secondaryButtonText=""
        onPrimaryClick={() => console.log('开始使用')}
        onSecondaryClick={() => console.log('了解更多')}
      />

      {/* 无限滚动品牌展示区域 */}
      <section className="py-20 bg-[#090909]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            我们的合作伙伴
          </h2>
          <InfiniteScroll
            items={brandItems}
            speed={0.5}
            gap={80}
            direction="left"
            className="py-8"
          />
        </div>
      </section>

      {/* 页脚 */}
      <Footer
        links={[
          { label: '关于我们', href: '/about' },
          { label: '联系我们', href: '/contact' },
          { label: '隐私政策', href: '/privacy' },
          { label: '服务条款', href: '/terms' },
        ]}
      />
    </div>
  );
}

