import React, { useState } from 'react';
import { Toolbar } from '../components/Toolbar';
import { MarkdownEditor } from '../components/MarkdownEditor';
import { MarkdownPreview } from '../components/MarkdownPreview';
import { useAppStore } from '../lib/store';
import { PanelLeftOpen, PanelLeftClose } from 'lucide-react';

export default function Home() {
  const { isPreviewMode, isSidebarOpen, setSidebarOpen } = useAppStore();
  const [editorWidth, setEditorWidth] = useState(50); // 编辑器宽度百分比
  const [isResizing, setIsResizing] = useState(false);

  // 处理分割线拖拽
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsResizing(true);
    e.preventDefault();
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isResizing) return;
    
    const container = document.getElementById('editor-container');
    if (!container) return;
    
    const containerRect = container.getBoundingClientRect();
    const newWidth = ((e.clientX - containerRect.left) / containerRect.width) * 100;
    
    // 限制宽度范围
    if (newWidth >= 20 && newWidth <= 80) {
      setEditorWidth(newWidth);
    }
  };

  const handleMouseUp = () => {
    setIsResizing(false);
  };

  React.useEffect(() => {
    if (isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = 'col-resize';
      document.body.style.userSelect = 'none';
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    };
  }, [isResizing]);



  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* 工具栏 */}
      <Toolbar />
      
      {/* 主编辑区域 */}
      <div className="flex-1 flex overflow-hidden">
        {/* 侧边栏切换按钮 */}
        <button
          onClick={() => setSidebarOpen(!isSidebarOpen)}
          className="fixed top-20 left-4 z-10 p-2 bg-white border border-gray-200 rounded-md shadow-sm hover:bg-gray-50 transition-colors"
          title={isSidebarOpen ? '隐藏侧边栏' : '显示侧边栏'}
        >
          {isSidebarOpen ? (
            <PanelLeftClose className="h-4 w-4 text-gray-600" />
          ) : (
            <PanelLeftOpen className="h-4 w-4 text-gray-600" />
          )}
        </button>

        {/* 侧边栏 */}
        {isSidebarOpen && (
          <div className="w-64 bg-white border-r border-gray-200 flex-shrink-0">
            <div className="p-4">
              <h3 className="text-sm font-medium text-gray-900 mb-3">快速操作</h3>
              <div className="space-y-2">
                <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md transition-colors">
                  插入标题
                </button>
                <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md transition-colors">
                  插入列表
                </button>
                <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md transition-colors">
                  插入链接
                </button>
                <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md transition-colors">
                  插入图片
                </button>
                <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md transition-colors">
                  插入代码块
                </button>
                <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md transition-colors">
                  插入表格
                </button>
              </div>
            </div>
            
            <div className="p-4 border-t border-gray-200">
              <h3 className="text-sm font-medium text-gray-900 mb-3">Markdown语法</h3>
              <div className="space-y-2 text-xs text-gray-600">
                <div># 一级标题</div>
                <div>## 二级标题</div>
                <div>**粗体文本**</div>
                <div>*斜体文本*</div>
                <div>[链接](URL)</div>
                <div>![图片](URL)</div>
                <div>`代码`</div>
                <div>&gt; 引用</div>
              </div>
            </div>
          </div>
        )}

        {/* 编辑器和预览区域 */}
        <div 
          id="editor-container"
          className="flex-1 flex overflow-hidden"
        >
          {isPreviewMode ? (
            // 纯预览模式
            <div className="flex-1 bg-white">
              <div className="h-full flex flex-col">
                <div className="px-4 py-2 border-b border-gray-200 bg-gray-50">
                  <h3 className="text-sm font-medium text-gray-700">预览模式</h3>
                </div>
                <div className="flex-1">
                  <MarkdownPreview className="h-full" />
                </div>
              </div>
            </div>
          ) : (
            // 分栏编辑模式
            <>
              {/* 编辑器区域 */}
              <div 
                className="bg-white border-r border-gray-200"
                style={{ width: `${editorWidth}%` }}
              >
                <div className="h-full flex flex-col">
                  <div className="px-4 py-2 border-b border-gray-200 bg-gray-50">
                    <h3 className="text-sm font-medium text-gray-700">Markdown编辑器</h3>
                  </div>
                  <div className="flex-1">
                    <MarkdownEditor className="h-full" />
                  </div>
                </div>
              </div>

              {/* 分割线 */}
              <div
                className="w-1 bg-gray-200 cursor-col-resize hover:bg-gray-300 transition-colors flex-shrink-0"
                onMouseDown={handleMouseDown}
              >
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-0.5 h-8 bg-gray-400 rounded-full" />
                </div>
              </div>

              {/* 预览区域 */}
              <div 
                className="bg-white"
                style={{ width: `${100 - editorWidth}%` }}
              >
                <div className="h-full flex flex-col">
                  <div className="px-4 py-2 border-b border-gray-200 bg-gray-50">
                    <h3 className="text-sm font-medium text-gray-700">实时预览</h3>
                  </div>
                  <div className="flex-1">
                    <MarkdownPreview className="h-full" />
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}