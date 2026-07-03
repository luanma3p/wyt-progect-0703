# Christmas Tree — 3D Luxury Particle Web Project — 实施计划

## Context

从零搭建一个奢华风格的3D粒子圣诞树Web项目，使用 React v19 + TypeScript + React Three Fiber 技术栈。项目需要实现双状态粒子系统（SCATTERED 散落态 / TREE_SHAPE 树形态），以及平滑过渡动画、金属质感粒子、辉光后处理等高级视觉效果。

---

## 0. 版本兼容性（关键）

`@react-three/postprocessing@3.0.4` 与 three.js > 0.175.0 不兼容（`LuminanceFormat` 被移除），因此**锁定以下版本**：

| 包 | 版本 |
|---|---|
| three | **0.175.0**（锁定） |
| @react-three/fiber | ^9.6.1 |
| @react-three/drei | ^10.7.7 |
| @react-three/postprocessing | ^3.0.4 |
| react / react-dom | ^19.0.0 |
| @types/three | ^0.175.0 |
| zustand | ^5.0.0 |

---

## 1. 文件目录结构

```
src/
├── main.tsx                          # 入口，创建 React 根节点
├── App.tsx                           # 根组件，布局 + Canvas
├── App.css                           # 全局样式 + UI 样式
├── vite-env.d.ts                     # Vite 类型声明
│
├── types/
│   └── index.ts                      # 共享 TypeScript 类型/枚举
│
├── constants/
│   └── index.ts                      # 颜色、粒子数量、尺寸常量
│
├── utils/
│   ├── geometry.ts                   # 位置生成（树形 + 散落）
│   ├── easing.ts                     # 缓动函数
│   └── colors.ts                     # 颜色插值工具
│
├── shaders/
│   ├── particle.vert                 # 粒子顶点着色器
│   └── particle.frag                 # 粒子片元着色器
│
├── hooks/
│   └── useAppState.ts               # 应用级状态（Zustand store）
│
├── components/
│   ├── Scene/
│   │   ├── ChristmasTreeScene.tsx    # 主3D场景编排器
│   │   ├── Particles.tsx             # 粒子系统
│   │   ├── Star.tsx                  # 顶部星星
│   │   ├── Lighting.tsx              # 场景光照
│   │   ├── Environment.tsx           # 背景、雾效
│   │   └── PostProcessing.tsx        # Bloom 后期效果
│   │
│   └── UI/
│       ├── Controls.tsx              # UI 覆盖层容器
│       ├── ToggleButton.tsx          # 状态切换按钮
│       └── ParamSliders.tsx          # 参数调节面板
```

---

## 2. 组件树与数据流

```
<App>
  ├── <Controls />              ← React DOM 层，读写 useAppState
  │   ├── <ToggleButton />
  │   └── <ParamSliders />
  │
  └── <Canvas>                  ← R3F Canvas，独立 React reconciler
      └── <ChristmasTreeScene>
          ├── <Environment />   ← 背景色 + 雾效
          ├── <Lighting />      ← 环境光 + 点光源
          ├── <Particles />     ← 4000粒子，订阅 mode
          ├── <Star />          ← 顶部星星
          └── <PostProcessing />← Bloom 效果
```

**状态管理选择 Zustand**：UI 层（React DOM）与 R3F 层（Canvas reconciler）是独立的 React 树，Zustand 可跨 reconciler 共享状态，无需 prop drilling。

---

## 3. 粒子系统架构

### 3.1 双位置系统

初始化时预计算两组 `Float32Array`：

- **scatterPositions**: 球形空间内随机分布（半径 10.0）
- **treePositions**: 圆锥体分布（高度 8.0，底部半径 3.5）

**树形位置算法**：
1. 按加权分布采样高度 h（底部密度更大）
2. 计算当前高度半径：`r = BASE_RADIUS * (1 - h/TREE_HEIGHT)`
3. 采样角度 θ（含螺旋因子）
4. 转换到笛卡尔坐标 + 添加噪声

**每帧动画**：在 `useFrame` 中 JS 循环 lerp 两组位置，更新 `BufferGeometry.attributes.position`。4000 × 3 次浮点运算/帧，性能完全可接受。

### 3.2 粒子颜色

- 70% 祖母绿（#006B3C）带金色调变体
- 20% 金属金（#D4AF37）带暖白变体
- 10% 暖白（#FFF8E7）高光点缀

### 3.3 着色器材质

- **顶点着色器**：距离衰减粒子大小，时间驱动的微光效果
- **片元着色器**：圆形软边粒子，中心亮边缘暗
- **混合模式**：`AdditiveBlending`（叠加粒子更亮，增强辉光）

---

## 4. 动画系统

### 4.1 状态过渡

- 过渡时长：2.0秒
- 缓动函数：`easeInOutCubic`（先加速后减速）
- 使用 `useFrame` 每帧更新过渡进度并 lerp 所有粒子位置

### 4.2 附加动画

- 整个树组 Y 轴缓慢旋转
- 星星脉动缩放
- 粒子着色器时间驱动微光

---

## 5. 后期处理与光照

### 5.1 Bloom（辉光）

- `@react-three/postprocessing` 的 `Bloom` 效果
- `luminanceThreshold: 0.2`（明亮像素触发辉光）
- `intensity: 1.5`（可调）
- `mipmapBlur`（更柔和电影级辉光）

### 5.2 光照

- 环境光：暖暗绿 (#2a4a3a)，强度 0.3
- 金色点光源：树中心，强度 1.5
- 祖母绿补光：下方，强度 0.5
- 星空自带点光源

### 5.3 环境

- 近黑背景 (#0a0a0f)
- 远距离雾效增加深度感

---

## 6. UI 设计

- 金色主题按钮（渐变 #D4AF37 → #B8960F）
- 状态切换：SCATTERED（✨散落）↔ TREE_SHAPE（🎄聚树）
- 可展开参数面板：粒子大小、旋转速度、辉光强度
- 响应式：桌面端右下角，移动端底部居中

---

## 7. 实施步骤（共13步）

| 步骤 | 内容 | 涉及文件 |
|------|------|----------|
| 1 | 项目脚手架 | package.json, tsconfig.json, vite.config.ts, index.html |
| 2 | 类型与常量 | types/index.ts, constants/index.ts |
| 3 | 工具函数 | utils/easing.ts, utils/colors.ts, utils/geometry.ts |
| 4 | 状态管理 | hooks/useAppState.ts |
| 5 | GLSL 着色器 | shaders/particle.vert, shaders/particle.frag |
| 6 | 环境与光照 | Scene/Environment.tsx, Scene/Lighting.tsx |
| 7 | 星星组件 | Scene/Star.tsx |
| 8 | 粒子系统 | Scene/Particles.tsx |
| 9 | 后期处理 | Scene/PostProcessing.tsx |
| 10 | 场景编排 | Scene/ChristmasTreeScene.tsx |
| 11 | UI 组件 | UI/ToggleButton.tsx, UI/ParamSliders.tsx, UI/Controls.tsx |
| 12 | 入口与样式 | App.tsx, main.tsx, App.css |
| 13 | 打磨优化 | 响应式调整、性能调优 |

---

## 8. 性能策略

- 粒子数量：桌面 4000，移动端 2500
- `dpr={[1, 2]}` 限制像素比
- 仅在过渡进行中更新 BufferGeometry（非过渡期跳过 lerp 循环）
- 着色器材质使用 `useMemo` 避免重建

---

## 9. 验证方式

1. `npm run dev` 启动开发服务器
2. 验证 SCATTERED 初始状态：粒子在球形空间内漂浮
3. 点击切换按钮，验证平滑过渡到 TREE_SHAPE
4. 再次点击，验证平滑过渡回 SCATTERED
5. 调整参数滑块，验证粒子大小/旋转速度/辉光强度实时变化
6. 在不同屏幕尺寸下验证响应式布局
7. 在移动端浏览器测试性能