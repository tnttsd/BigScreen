# 🛡️ 风险预警平台

<div align="center">

![Vue](https://img.shields.io/badge/Vue-3.5.13-4FC08D?style=for-the-badge&logo=vue.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7.2-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6.1.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![ECharts](https://img.shields.io/badge/ECharts-5.6.0-AA344D?style=for-the-badge&logo=apache-echarts&logoColor=white)

**� 智能预警，数据驱动，守护安全**

[项目介绍](#项目介绍) • [功能特色](#功能特色) • [技术栈](#技术栈) • [快速开始](#快速开始)

</div>

---

## � 项目介绍

风险预警平台是一个基于 Vue 3 + TypeScript + ECharts + Earth-Flyline 构建的智能数据可视化大屏系统。平台通过3D地球飞线动画、实时数据图表和智能预警机制，为用户提供全面的风险监控和数据分析能力。

### 核心特性

- **3D地球可视化**：基于 WebGL 的3D地球展示，支持飞线动画和交互
- **实时数据监控**：多维度数据展示，实时更新预警信息
- **智能预警系统**：自动识别风险点，及时推送预警通知
- **大屏自适应**：自动适配不同分辨率，保证展示效果

---

## ✨ 功能特色

### 🌍 3D地球飞线展示

- **3D地球渲染**：基于 earth-flyline 的高性能3D地球
- **飞线动画**：动态飞线展示数据流向和连接关系
- **交互控制**：支持鼠标拖拽、缩放、旋转等交互操作
- **自动旋转**：地球自动旋转展示，增强视觉效果

### 📈 数据可视化组件

#### 左侧面板

- **发送途径分析**：饼图展示不同发送渠道的占比分布
  - 钉钉、微信、邮件、其他渠道数据对比
  - 彩色饼图，清晰直观

- **发送对象分析**：饼图展示不同接收对象的占比分布
  - 内部系统、内部人员、外部系统、外部人员分类
  - 实时数据更新

#### 右侧面板

- **各行业收入**：柱状图展示不同行业的收入情况
  - 渐变色柱状图设计
  - 循环高亮效果

- **接待游客TOP5**：特殊形状柱状图展示排名
  - 数值标签显示
  - 动态排序更新

### 🎨 界面特色

- **深色科技主题**：专业的深色背景，科技感十足
- **动态效果**：流畅的动画和过渡效果
- **响应式设计**：适配不同屏幕尺寸
- **自定义字体**：LED数字字体，增强视觉冲击力

---

## 🛠️ 技术栈

| 技术                     | 版本   | 用途           |
| ------------------------ | ------ | -------------- |
| **Vue**                  | 3.5.13 | 前端框架       |
| **TypeScript**           | 5.7.2  | 类型安全       |
| **Vite**                 | 6.1.0  | 构建工具       |
| **ECharts**              | 5.6.0  | 数据可视化     |
| **Earth-Flyline**        | 1.5.9  | 3D地球飞线     |
| **Element Plus**         | 2.10.5 | UI组件库       |
| **Sass**                 | 1.89.2 | CSS预处理器    |
| **Vue3-scroll-seamless** | 1.0.6  | 无缝滚动       |
| **autofit.js**           | 3.2.8  | 大屏自适应缩放 |
| **vue3-odometer**        | 0.1.3  | 数字翻牌效果   |

### 🎯 核心技术特性

- **Vue 3 Composition API**：现代化的组件开发方式
- **TypeScript**：完整的类型定义和类型安全
- **ECharts 5**：强大的数据可视化能力
- **Earth-Flyline**：高性能3D地球渲染
- **autofit.js**：大屏自适应缩放，自动适配不同分辨率
- **Element Plus**：丰富的UI组件库

---

## 🚀 快速开始

### 环境要求

- Node.js >= 16.0.0
- pnpm >= 7.0.0

### 安装依赖

```bash
# 克隆项目
git clone https://github.com/tnttsd/BigScreen.git

# 进入项目目录
cd BigScreen

# 安装依赖
pnpm install
```

### 开发运行

```bash
# 启动开发服务器
pnpm dev

# 构建生产版本
pnpm build

# 预览生产版本
pnpm preview
```

### 大屏自适应说明

本项目已集成 [autofit.js](https://github.com/xiaokaike/autofit.js) 插件，自动适配各种分辨率，开箱即用，无需手动调整。默认基准分辨率为 1920×1080，适合主流大屏场景。

### 项目结构

```
BigScreen/
├── src/
│   ├── components/          # 组件目录
│   │   ├── common/         # 通用组件
│   │   │   ├── CEcharts.vue    # ECharts图表组件
│   │   │   ├── CPanel.vue      # 面板容器组件
│   │   │   └── CElementTable.vue # 表格组件
│   │   ├── leftPanel/      # 左侧面板组件
│   │   │   ├── rankingOfScenicSpots.vue # 发送途径
│   │   │   └── ageDistribution.vue      # 发送对象
│   │   ├── rightPanel/     # 右侧面板组件
│   │   │   ├── industryRevenue.vue      # 各行业收入
│   │   │   └── top5Tourists.vue         # 接待游客TOP5
│   │   ├── CHeader.vue     # 顶部标题组件
│   │   ├── CMap.vue        # 3D地球地图组件
│   │   ├── CFooter.vue     # 底部组件
│   │   └── CDialog.vue     # 弹窗组件
│   ├── assets/             # 静态资源
│   │   ├── flyLine.ts      # 飞线数据
│   │   ├── world.json      # 世界地图数据
│   │   └── images/         # 图片资源
│   ├── page/               # 页面
│   │   └── index.vue       # 主页面
│   ├── styles/             # 样式文件
│   │   └── index.scss      # 全局样式
│   ├── types/              # 类型定义
│   │   └── index.d.ts      # 全局类型声明
│   ├── main.ts             # 入口文件
│   └── vite-env.d.ts       # Vite类型声明
├── public/                 # 公共资源
│   ├── font/              # 字体文件
│   └── doc/               # 文档资源
├── index.html             # HTML模板
├── package.json           # 项目配置
├── tsconfig.json          # TypeScript配置
├── vite.config.ts         # Vite配置
└── eslint.config.ts       # ESLint配置
```

---

## 🎨 设计亮点

### 🔧 交互体验

- **3D地球交互**：支持鼠标拖拽、缩放、旋转
- **飞线动画**：动态展示数据流向
- **无缝滚动**：流畅的列表滚动效果
- **响应式布局**：适配不同设备屏幕
- **实时更新**：动态数据更新和展示

### 🎯 性能优化

- **按需加载**：组件和资源按需加载
- **代码分割**：Vite自动代码分割
- **缓存策略**：合理的缓存配置
- **懒加载**：图片和组件懒加载

---

## 🤝 贡献

欢迎提交 Issue 和 Pull Request 改进项目。

### 开发规范

- 使用 TypeScript 进行类型安全开发
- 遵循 Vue 3 Composition API 最佳实践
- 保持代码风格一致，使用 ESLint + Prettier
- 添加适当的注释和文档

### 提交规范

```bash
feat: 添加新功能
fix: 修复bug
docs: 更新文档
style: 代码格式调整
refactor: 代码重构
test: 添加测试
chore: 构建过程或辅助工具的变动
```

---

## 📄 许可证

本项目采用 [MIT License](LICENSE) 开源许可证。

---

## 🙏 致谢

感谢以下开源项目和技术社区的支持：

- [Vue.js](https://vuejs.org/) - 渐进式JavaScript框架
- [ECharts](https://echarts.apache.org/) - 数据可视化图表库
- [Earth-Flyline](https://github.com/earth-flyline/earth-flyline) - 3D地球飞线库
- [Vite](https://vitejs.dev/) - 下一代前端构建工具
- [TypeScript](https://www.typescriptlang.org/) - JavaScript的超集
- [Element Plus](https://element-plus.org/) - Vue 3 组件库

---

<div align="center">

**🌟 如果这个项目对您有帮助，请给它一个 Star！**

Made with ❤️ for Risk Warning Platform

</div>
