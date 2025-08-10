import { marked } from 'marked';
import hljs from 'highlight.js';
import 'highlight.js/styles/github.css';
import type { StyleConfig } from './store';

// 配置marked选项
marked.setOptions({
  breaks: true, // 支持GitHub风格的换行
  gfm: true, // 启用GitHub风格的Markdown
});

// 自定义渲染器
const renderer = new marked.Renderer();

// 自定义标题渲染
renderer.heading = function ({ tokens, depth }) {
  const text = this.parser.parseInline(tokens);
  const escapedText = text.toLowerCase().replace(/[^\w]+/g, '-');
  return `<h${depth} id="${escapedText}">${text}</h${depth}>`;
};

// 自定义链接渲染
renderer.link = function ({ href, title, tokens }) {
  const text = this.parser.parseInline(tokens);
  const titleAttr = title ? ` title="${title}"` : '';
  return `<a href="${href}"${titleAttr} target="_blank" rel="noopener noreferrer">${text}</a>`;
};

// 自定义图片渲染
renderer.image = function ({ href, title, text }) {
  const titleAttr = title ? ` title="${title}"` : '';
  const altAttr = text ? ` alt="${text}"` : '';
  return `<img src="${href}"${altAttr}${titleAttr} style="max-width: 100%; height: auto; display: block; margin: 16px auto;" />`;
};

// 自定义代码块渲染
renderer.code = function ({ text, lang }) {
  const validLanguage = lang && hljs.getLanguage(lang) ? lang : 'plaintext';
  const highlighted = hljs.highlight(text, { language: validLanguage }).value;
  
  return `
    <div class="code-block-wrapper">
      <div class="code-block-header">
        <span class="code-language">${validLanguage}</span>
        <button class="copy-code-btn" onclick="copyCode(this)" title="复制代码">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
          </svg>
        </button>
      </div>
      <pre><code class="hljs language-${validLanguage}">${highlighted}</code></pre>
    </div>
  `;
};

// 自定义行内代码渲染
renderer.codespan = function ({ text }) {
  return `<code class="inline-code">${text}</code>`;
};

// 自定义表格渲染
renderer.table = function (token) {
  const header = token.header.map(cell => `<th>${this.parser.parseInline(cell.tokens)}</th>`).join('');
  const body = token.rows.map(row => 
    `<tr>${row.map(cell => `<td>${this.parser.parseInline(cell.tokens)}</td>`).join('')}</tr>`
  ).join('');
  
  return `
    <div class="table-wrapper">
      <table class="markdown-table">
        <thead><tr>${header}</tr></thead>
        <tbody>${body}</tbody>
      </table>
    </div>
  `;
};

// 自定义引用渲染
renderer.blockquote = function ({ tokens }) {
  const body = this.parser.parse(tokens);
  return `<blockquote class="markdown-blockquote">${body}</blockquote>`;
}

// 设置自定义渲染器
marked.use({ renderer });

/**
 * 将Markdown转换为HTML
 * @param markdown Markdown文本
 * @returns HTML字符串
 */
export function markdownToHtml(markdown: string): string {
  try {
    return marked.parse(markdown) as string;
  } catch (error) {
    console.error('Markdown解析失败:', error);
    return `<p>解析失败: ${error}</p>`;
  }
}

/**
 * 将HTML内容与样式结合，生成完整的HTML
 * @param html HTML内容
 * @param style 样式配置
 * @returns 完整的HTML字符串
 */
export function combineHtmlWithStyle(html: string, style: StyleConfig): string {
  // 基础样式，包含代码高亮和表格样式
  const baseStyles = `
    <style>
      /* 代码块样式 */
      .code-block-wrapper {
        margin: 16px 0;
        border-radius: 8px;
        overflow: hidden;
        border: 1px solid #e1e4e8;
      }
      
      .code-block-header {
        background: #f6f8fa;
        padding: 8px 12px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 12px;
        color: #586069;
        border-bottom: 1px solid #e1e4e8;
      }
      
      .code-language {
        font-weight: 600;
        text-transform: uppercase;
      }
      
      .copy-code-btn {
        background: none;
        border: none;
        cursor: pointer;
        padding: 4px;
        border-radius: 4px;
        color: #586069;
        transition: all 0.2s;
      }
      
      .copy-code-btn:hover {
        background: #e1e4e8;
        color: #24292e;
      }
      
      .code-block-wrapper pre {
        margin: 0;
        padding: 16px;
        background: #f6f8fa;
        overflow-x: auto;
        font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace;
        font-size: 14px;
        line-height: 1.45;
      }
      
      .inline-code {
        background: #f3f4f6;
        padding: 2px 6px;
        border-radius: 4px;
        font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace;
        font-size: 0.9em;
        color: #d73a49;
      }
      
      /* 表格样式 */
      .table-wrapper {
        overflow-x: auto;
        margin: 16px 0;
      }
      
      .markdown-table {
        width: 100%;
        border-collapse: collapse;
        border: 1px solid #e1e4e8;
        border-radius: 6px;
        overflow: hidden;
      }
      
      .markdown-table th,
      .markdown-table td {
        padding: 12px 16px;
        text-align: left;
        border-bottom: 1px solid #e1e4e8;
      }
      
      .markdown-table th {
        background: #f6f8fa;
        font-weight: 600;
        color: #24292e;
      }
      
      .markdown-table tr:last-child td {
        border-bottom: none;
      }
      
      .markdown-table tr:nth-child(even) {
        background: #f6f8fa;
      }
      
      /* 引用样式 */
      .markdown-blockquote {
        margin: 16px 0;
        padding: 0 16px;
        color: #6a737d;
        border-left: 4px solid #dfe2e5;
        background: #f6f8fa;
        border-radius: 0 6px 6px 0;
      }
      
      .markdown-blockquote p {
        margin: 16px 0;
      }
      
      /* 响应式样式 */
      @media (max-width: 768px) {
        .code-block-wrapper pre {
          padding: 12px;
          font-size: 13px;
        }
        
        .markdown-table th,
        .markdown-table td {
          padding: 8px 12px;
        }
      }
    </style>
  `;

  // 复制代码功能的JavaScript
  const copyScript = `
    <script>
      function copyCode(button) {
        const codeBlock = button.closest('.code-block-wrapper').querySelector('code');
        const text = codeBlock.textContent || codeBlock.innerText;
        
        if (navigator.clipboard) {
          navigator.clipboard.writeText(text).then(() => {
            button.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20,6 9,17 4,12"></polyline></svg>';
            setTimeout(() => {
              button.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>';
            }, 2000);
          }).catch(err => {
            console.error('复制失败:', err);
          });
        }
      }
    </script>
  `;

  return `
    <!DOCTYPE html>
    <html lang="zh-CN">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>微信公众号内容预览</title>
      ${baseStyles}
      <style>
        ${style.css}
      </style>
    </head>
    <body>
      <div class="wechat-content">
        ${html}
      </div>
      ${copyScript}
    </body>
    </html>
  `;
}

/**
 * 生成用于复制到公众号编辑器的HTML内容
 * @param markdown Markdown文本
 * @param style 样式配置
 * @returns 内联样式的HTML字符串
 */
export function generateCopyableHtml(markdown: string, style: StyleConfig): string {
  const html = markdownToHtml(markdown);
  
  // 这里需要实现样式内联化的逻辑
  // 将CSS样式转换为内联样式，以便在公众号编辑器中正确显示
  // 暂时返回基础的HTML内容
  return `<div class="wechat-content">${html}</div>`;
}

/**
 * 提取文本内容（用于搜索等功能）
 * @param markdown Markdown文本
 * @returns 纯文本内容
 */
export function extractTextContent(markdown: string): string {
  const html = markdownToHtml(markdown);
  // 移除HTML标签，保留纯文本
  return html.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
}

/**
 * 统计中文字符数（更准确的字数统计）
 * @param text 文本内容
 * @returns 字符统计信息
 */
function getTextStats(text: string) {
  // 移除多余的空白字符
  const cleanText = text.replace(/\s+/g, ' ').trim();
  
  // 中文字符正则（包括中文标点符号）
  const chineseRegex = /[\u4e00-\u9fff\u3400-\u4dbf\uf900-\ufaff\u3040-\u309f\u30a0-\u30ff]/g;
  
  // 英文单词正则
  const englishWordRegex = /[a-zA-Z]+/g;
  
  // 统计中文字符
  const chineseChars = cleanText.match(chineseRegex) || [];
  
  // 统计英文单词
  const englishWords = cleanText.match(englishWordRegex) || [];
  
  // 总字数 = 中文字符数 + 英文单词数
  const totalWords = chineseChars.length + englishWords.length;
  
  return {
    totalWords,
    chineseChars: chineseChars.length,
    englishWords: englishWords.length,
    characters: cleanText.length,
    charactersNoSpaces: cleanText.replace(/\s/g, '').length
  };
}

/**
 * 获取文档统计信息
 * @param markdown Markdown文本
 * @returns 统计信息
 */
export function getDocumentStats(markdown: string) {
  const text = extractTextContent(markdown);
  const textStats = getTextStats(text);
  const lines = markdown.split('\n').length;
  const paragraphs = markdown.split(/\n\s*\n/).filter(p => p.trim().length > 0).length;
  
  return {
    words: textStats.totalWords,
    characters: textStats.characters,
    charactersNoSpaces: textStats.charactersNoSpaces,
    lines,
    paragraphs,
    readingTime: Math.ceil(textStats.totalWords / 200), // 假设每分钟阅读200字
  };
}