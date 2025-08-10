export default function Styles() {
  return (
    <div className="min-h-screen bg-background-secondary">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-title-lg text-foreground mb-8">样式管理</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 预设样式库 */}
          <div className="lg:col-span-2">
            <h2 className="text-title-md text-foreground mb-4">预设样式库</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* 样式卡片占位 */}
              <div className="bg-white rounded-lg border border-border p-4 hover:shadow-md transition-shadow">
                <h3 className="text-title-sm text-foreground mb-2">商务风格</h3>
                <p className="text-body-md text-foreground-muted">适合商务场景的专业样式</p>
              </div>
              <div className="bg-white rounded-lg border border-border p-4 hover:shadow-md transition-shadow">
                <h3 className="text-title-sm text-foreground mb-2">文艺风格</h3>
                <p className="text-body-md text-foreground-muted">清新文艺的排版样式</p>
              </div>
              <div className="bg-white rounded-lg border border-border p-4 hover:shadow-md transition-shadow">
                <h3 className="text-title-sm text-foreground mb-2">科技风格</h3>
                <p className="text-body-md text-foreground-muted">现代科技感的设计风格</p>
              </div>
              <div className="bg-white rounded-lg border border-border p-4 hover:shadow-md transition-shadow">
                <h3 className="text-title-sm text-foreground mb-2">简约风格</h3>
                <p className="text-body-md text-foreground-muted">简洁明了的排版样式</p>
              </div>
            </div>
          </div>
          
          {/* 自定义样式面板 */}
          <div>
            <h2 className="text-title-md text-foreground mb-4">自定义样式</h2>
            <div className="bg-white rounded-lg border border-border p-4">
              <p className="text-body-md text-foreground-muted">自定义样式配置面板</p>
              <p className="text-body-sm text-foreground-light mt-2">功能开发中...</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}