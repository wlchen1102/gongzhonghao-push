export default function Help() {
  return (
    <div className="min-h-screen bg-background-secondary">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-title-lg text-foreground mb-8">帮助文档</h1>
        
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg border border-border p-6 mb-6">
            <h2 className="text-title-md text-foreground mb-4">使用教程</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-title-sm text-foreground mb-2">1. 编写Markdown内容</h3>
                <p className="text-body-lg text-foreground-muted">在左侧编辑器中输入您的Markdown内容，支持标准Markdown语法。</p>
              </div>
              <div>
                <h3 className="text-title-sm text-foreground mb-2">2. 实时预览</h3>
                <p className="text-body-lg text-foreground-muted">右侧预览区域会实时显示转换后的公众号样式效果。</p>
              </div>
              <div>
                <h3 className="text-title-sm text-foreground mb-2">3. 选择样式</h3>
                <p className="text-body-lg text-foreground-muted">在样式管理页面选择合适的样式模板或自定义样式。</p>
              </div>
              <div>
                <h3 className="text-title-sm text-foreground mb-2">4. 一键复制</h3>
                <p className="text-body-lg text-foreground-muted">点击复制按钮，将格式化的内容复制到剪贴板，然后粘贴到公众号编辑器中。</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg border border-border p-6 mb-6">
            <h2 className="text-title-md text-foreground mb-4">Markdown语法说明</h2>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <code className="bg-background-muted px-2 py-1 rounded text-body-md font-mono"># 标题</code>
                <span className="text-body-lg text-foreground-muted">一级标题</span>
              </div>
              <div className="flex items-start space-x-3">
                <code className="bg-background-muted px-2 py-1 rounded text-body-md font-mono">## 标题</code>
                <span className="text-body-lg text-foreground-muted">二级标题</span>
              </div>
              <div className="flex items-start space-x-3">
                <code className="bg-background-muted px-2 py-1 rounded text-body-md font-mono">**粗体**</code>
                <span className="text-body-lg text-foreground-muted">粗体文本</span>
              </div>
              <div className="flex items-start space-x-3">
                <code className="bg-background-muted px-2 py-1 rounded text-body-md font-mono">*斜体*</code>
                <span className="text-body-lg text-foreground-muted">斜体文本</span>
              </div>
              <div className="flex items-start space-x-3">
                <code className="bg-background-muted px-2 py-1 rounded text-body-md font-mono">[链接](URL)</code>
                <span className="text-body-lg text-foreground-muted">超链接</span>
              </div>
              <div className="flex items-start space-x-3">
                <code className="bg-background-muted px-2 py-1 rounded text-body-md font-mono">- 列表项</code>
                <span className="text-body-lg text-foreground-muted">无序列表</span>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg border border-border p-6">
            <h2 className="text-title-md text-foreground mb-4">常见问题</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-title-sm text-foreground mb-2">Q: 复制后在公众号编辑器中样式丢失怎么办？</h3>
                <p className="text-body-lg text-foreground-muted">A: 请确保使用Chrome或Edge浏览器，并且在公众号编辑器中使用Ctrl+V粘贴。</p>
              </div>
              <div>
                <h3 className="text-title-sm text-foreground mb-2">Q: 支持哪些Markdown语法？</h3>
                <p className="text-body-lg text-foreground-muted">A: 支持标准Markdown语法，包括标题、段落、列表、链接、图片、代码块等。</p>
              </div>
              <div>
                <h3 className="text-title-sm text-foreground mb-2">Q: 可以保存自定义样式吗？</h3>
                <p className="text-body-lg text-foreground-muted">A: 是的，自定义样式会自动保存在浏览器本地存储中。</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}