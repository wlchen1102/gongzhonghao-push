# 公众号编辑器技术架构文档

## 1. Architecture design

```mermaid
graph TD
  A[用户浏览器] --> B[React前端应用]
  B --> C[本地存储 LocalStorage]
  B --> D[剪贴板API]
  B --> E[Markdown解析器]
  B --> F[CSS样式引擎]

  subgraph "前端层"
    B
    E
    F
  end

  subgraph "浏览器API层"
    C
    D
  end
```

## 2. Technology Description

* Frontend: React\@18 + TypeScript + Vite + TailwindCSS + Monaco Editor

* Markdown解析: marked\@5 + highlight.js

* 样式处理: PostCSS + CSS Modules

* 状态管理: Zustand

* Backend: None（纯前端应用）

## 3. Route definitions

| Route   | Purpose                    |
| ------- | -------------------------- |
| /       | 编辑器主页，包含Markdown编辑器和实时预览功能 |
| /styles | 样式管理页面，用户可选择和自定义样式模板       |
| /help   | 帮助文档页面，提供使用教程和语法说明         |

## 4. API definitions

由于本项目为纯前端应用，不涉及后端API。主要的数据交互通过以下方式实现：

### 4.1 本地存储API

**保存编辑内容**

```typescript
interface EditorContent {
  markdown: string;
  selectedStyle: string;
  lastModified: number;
}

// 保存到LocalStorage
localStorage.setItem('editor-content', JSON.stringify(content));
```

**样式配置**

```typescript
interface StyleConfig {
  id: string;
  name: string;
  css: string;
  isCustom: boolean;
}

// 保存自定义样式
localStorage.setItem('custom-styles', JSON.stringify(styles));
```

### 4.2 剪贴板API

**复制HTML内容**

```typescript
interface CopyResult {
  success: boolean;
  message: string;
}

// 复制渲染后的HTML
navigator.clipboard.writeText(htmlContent);
```

## 5. 数据流程图

```mermaid
graph TD
  A[用户输入Markdown] --> B[Markdown解析器]
  B --> C[HTML生成]
  C --> D[样式应用]
  D --> E[预览渲染]
  E --> F[一键复制]
  F --> G[剪贴板]
  G --> H[公众号编辑器]

  I[样式选择] --> D
  J[本地存储] --> A
  A --> J
  I --> K[样式配置]
  K --> J
```

## 6. 核心组件架构

### 6.1 组件层次结构

```mermaid
graph TD
  A[App] --> B[Router]
  B --> C[EditorPage]
  B --> D[StylesPage]
  B --> E[HelpPage]
  
  C --> F[EditorLayout]
  F --> G[MarkdownEditor]
  F --> H[PreviewPanel]
  F --> I[Toolbar]
  
  D --> J[StyleLibrary]
  D --> K[CustomStylePanel]
  
  E --> L[DocumentContent]
```

### 6.2 状态管理

```typescript
interface AppState {
  // 编辑器状态
  markdown: string;
  selectedStyleId: string;
  
  // 样式管理
  availableStyles: StyleConfig[];
  customStyles: StyleConfig[];
  
  // UI状态
  isPreviewMode: boolean;
  isSidebarOpen: boolean;
  
  // 操作方法
  updateMarkdown: (content: string) => void;
  selectStyle: (styleId: string) => void;
  copyToClipboard: () => Promise<boolean>;
}
```

## 7. 关键技术实现

### 7.1 Markdown到公众号样式转换

1. **Markdown解析**：使用marked库解析Markdown语法
2. **HTML生成**：生成语义化的HTML结构
3. **样式注入**：将公众号适配的CSS样式内联到HTML中
4. **兼容性处理**：确保在微信公众号编辑器中的样式兼容性

### 7.2 实时预览同步

1. **防抖处理**：用户输入时使用防抖避免频繁渲染
2. **滚动同步**：编辑器和预览区域的滚动位置同步
3. **性能优化**：使用虚拟滚动处理大文档

### 7.3 一键复制功能

1. **HTML处理**：将CSS样式内联到HTML元素中
2. **剪贴板API**：使用现代浏览器的Clipboard API
3. **兼容性方案**：为不支持的浏览器提供降级方案
4. **格式验证**：确保复制的内容在公众号编辑器中正确显示

### 7.4 样式系统

1. **模板样式**：预设多种公众号风格的CSS模板
2. **自定义样式**：提供可视化的样式编辑器
3. **样式预览**：实时预览样式效果
4. **样式导入导出**：支持样式配置的分享和备份

