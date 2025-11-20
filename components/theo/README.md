# Theo 组件库

这是从 `cloneHtml/theo_clone` 重构而来的 React + NextUI 组件库。

## 组件说明

### Hero 组件
主视觉区域组件，包含标题、描述和行动按钮。

**Props:**
- `title`: 主标题（默认: 'Theo'）
- `subtitle`: 副标题
- `description`: 描述文字
- `primaryButtonText`: 主要按钮文字
- `secondaryButtonText`: 次要按钮文字
- `onPrimaryClick`: 主要按钮点击事件
- `onSecondaryClick`: 次要按钮点击事件

**使用示例:**
```tsx
<Hero
  title="Theo"
  subtitle="欢迎来到 Theo"
  description="Stay up to date with insights and updates from the Theo team."
  primaryButtonText="开始使用"
  secondaryButtonText="了解更多"
/>
```

### Banner 组件
顶部横幅通知组件，用于显示重要信息。

**Props:**
- `message`: 通知消息
- `variant`: 样式变体 ('info' | 'success' | 'warning' | 'error')
- `showCloseButton`: 是否显示关闭按钮
- `onClose`: 关闭事件回调

**使用示例:**
```tsx
<Banner
  message="Stay up to date with insights and updates from the Theo team."
  variant="info"
  showCloseButton={true}
/>
```

### InfiniteScroll 组件
无限滚动动画组件，实现水平无限滚动效果。

**Props:**
- `items`: React 节点数组，要滚动的项目
- `speed`: 滚动速度 (px per frame，默认: 0.5)
- `gap`: 项目之间的间距 (px，默认: 80)
- `direction`: 滚动方向 ('left' | 'right'，默认: 'left')
- `className`: 自定义样式类名

**使用示例:**
```tsx
<InfiniteScroll
  items={[
    <Card key="1">品牌 1</Card>,
    <Card key="2">品牌 2</Card>,
  ]}
  speed={0.5}
  gap={80}
  direction="left"
/>
```

### Footer 组件
页面底部组件，包含链接和版权信息。

**Props:**
- `links`: 链接数组，格式: `{ label: string, href: string }[]`
- `copyright`: 版权信息文字

**使用示例:**
```tsx
<Footer
  links={[
    { label: '关于我们', href: '/about' },
    { label: '联系我们', href: '/contact' },
  ]}
  copyright="© 2024 Theo. All rights reserved."
/>
```

### Logo 组件
网站 Logo 组件，支持图片和文字两种模式。

**Props:**
- `src`: Logo 图片路径
- `alt`: 图片替代文字
- `text`: 文字 Logo 内容（当没有 src 时使用）
- `size`: 尺寸 ('sm' | 'md' | 'lg')
- `className`: 自定义样式类名

**使用示例:**
```tsx
<Logo text="Theo" size="md" />
<Logo src="/logo.png" alt="Theo Logo" size="lg" />
```

### Navigation 组件
响应式导航栏组件，支持移动端菜单。

**Props:**
- `logo`: Logo 组件（可选）
- `menuItems`: 菜单项数组，格式: `{ label: string, href: string }[]`
- `ctaButton`: 行动按钮配置，格式: `{ text: string, onClick?: () => void }`

**使用示例:**
```tsx
<Navigation
  menuItems={[
    { label: '首页', href: '/' },
    { label: '产品', href: '/products' },
  ]}
  ctaButton={{
    text: '开始使用',
    onClick: () => console.log('开始使用'),
  }}
/>
```

### TheoPage 组件
完整的 Theo 页面组件，整合了所有子组件。

**使用示例:**
```tsx
import TheoPage from '@/components/theo/TheoPage';

export default function Page() {
  return <TheoPage />;
}
```

## 技术栈

- **React 18**: UI 框架
- **Next.js 14**: 全栈框架
- **NextUI**: UI 组件库
- **Framer Motion**: 动画库
- **TypeScript**: 类型安全
- **Tailwind CSS**: 样式框架

## 样式说明

所有组件使用深色主题，背景色为 `#090909`。组件支持响应式设计，适配移动端和桌面端。

## 自定义配置

可以通过修改各个组件的 Props 来自定义内容和样式。所有组件都支持通过 `className` 属性添加自定义样式。

