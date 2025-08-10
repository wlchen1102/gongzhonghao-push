# 猫来公众号编辑器是什么？

我们可以将 Markdown 文档转换为精美的知识卡片，支持多种风格。

## Markdown 基础语法说明

### 1. 标题：让你的内容层次分明

用 `#` 号来创建标题。标题从 `#` 开始，`#` 的数量表示标题的级别。

```markdown
# 一级标题

## 二级标题

### 三级标题
```

---

以上代码将渲染出一组层次分明的标题，使你的内容井井有条。

### 2. 段落与换行：自然流畅

Markdown 中的段落就是一行接一行的文本。要创建新段落，只^需在两行文本之间空一行^。

### 3. 字体样式：强调你的文字

- **粗体**：用两个星号或下划线包裹文字，如 `**粗体**` 或 `__粗体__`。
- _斜体_：用一个星号或下划线包裹文字，如 `*斜体*` 或 `_斜体_`。
- ~~删除线~~：用两个波浪线包裹文字，如 `~~删除线~~`。

---

### 4. 列表：整洁有序

- **无序列表**：用 `-` 或 `+` 加空格开始一行。
- **有序列表**：使用数字加点号（`1.`）开始一行。

在列表中嵌套其他内容？只需缩进即可实现嵌套效果。

**有序列表**

1. 有序列表项 1
2. 有序列表项 2
3. 有序列表项 3

---

### 5. 图片：丰富内容

- **图片**：和链接类似，只需在前面加上 `!`，如 `![描述文本](图片链接)`。
![](https://tc-cdn.flowus.cn/oss/1ad44041-cc09-42fa-824f-55445d3e99cb/d40f7c9cf132442cb908bda30a46239a~tplv-a9rns2rl98-web-preview-watermark.png?time=1754800200&token=0445adea48ebff85abd3240f1266c836b80b166281fc6d8a998c1defb6b8dbd5&role=free)

轻松实现富媒体内容展示！

---

### 6. 引用：引用名言或引人深思的句子

使用 `>` 来创建引用，只需在文本前面加上它。多层引用？在前一层 `>` 后再加一个就行。

> 这是一个引用
>
> > 这是一个嵌套引用

这让你的引用更加富有层次感。如果想要突出关键词，可以使用==双等号==，让人记住重点内容。

---

### 7. 代码块：展示你的代码

- **行内代码**：用反引号包裹，如 `code`。
- **代码块**：用三个反引号包裹，并指定语言，如`js`：

```javascript
console.log("Hello, md2card!");
```

语法高亮让你的代码更易读。提示词也可以使用代码块

```markdown
```md
给ai的提示词，需要指定语言为 md，才会换行。
```

```

---

### 8. 卡片拆分

^我们可以直接粘贴 ai 的回答到 md2card^，选择自动拆分模式，选择小红书贴子，卡片就会自动拆分，如果觉得内容不合适，可以^选择横线拆分^，也就是 markdown 中的三横线。

```markdown
---
```

导出后可以直接发布到小红书等社交媒体。

---

### 9. 表格：清晰展示数据

Markdown 支持简单的表格，用 `|` 和 `-` 分隔单元格和表头。

|项目人员|年龄|微信号|
|--|--|--|
| `https://github.com/yanglbme` |18|YLB0109|
| `https://github.com/YangFong` |20|yq2419731931|
| `https://github.com/thinkasany` |22|thinkasany|

这样的表格让数据展示更为清爽！

---

## Markdown 进阶技巧

### 1. LaTeX 公式：完美展示数学表达式

Markdown 允许嵌入 LaTeX 语法展示数学公式：

- **行内公式**：用 `$` 包裹公式，如 $E = mc^2$。
- **块级公式**：用 `$$` 包裹公式，如：

```markdown
$$
\sum_{i=1}^n i = \frac{n(n+1)}{2}
$$
```

效果：
$$
\sum_{i=1}^n i = \frac{n(n+1)}{2}
$$

---

### 2. Mermaid 流程图：可视化流程

Mermaid 是强大的可视化工具，可以在 Markdown 中创建流程图、时序图等。

**流程图**

```mermaid
graph LR
  A[GraphCommand] --> B[update]
  A --> C[goto]
  A --> D[send]
  
  B --> B1[更新状态]
  C --> C1[流程控制]
  D --> D1[消息传递]
```

---

**饼状图**

```mermaid
pie title Pets adopted by volunteers
    "Dogs" : 386
    "Cats" : 85
    "Rats" : 15
```

> 更多用法，参见： `https://mermaid.js.org/intro/getting-started.html` 。

---

## 结语

md2card 兼容了全量的markdown语法，可以直接复制 deepseek 等ai大模型的回答，直接转成美观的知识卡片。

### 推荐阅读

- `https://mp.weixin.qq.com/s/RNKDCK2KoyeuMeEs6GUrow`
- `https://mp.weixin.qq.com/s/kalGv5T8AZGxTnLHr2wDsA`
- `https://mp.weixin.qq.com/s/_q812aGD1b9QvZ2WFI0Qgw`