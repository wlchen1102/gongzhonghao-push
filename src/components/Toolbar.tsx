import React, { useState } from 'react';
import { 
  Copy, 
  Palette, 
  RotateCcw, 
  FileText,
  Settings,
  Check,
  X
} from 'lucide-react';
import { useAppStore, useCurrentStyle, useAllStyles } from '../lib/store';
import { generateCopyableHtml, getDocumentStats } from '../lib/markdown';

interface ToolbarProps {
  className?: string;
}

export const Toolbar: React.FC<ToolbarProps> = ({ className = '' }) => {
  const {
    markdown,
    selectedStyleId,
    isPreviewMode,
    selectStyle,
    setPreviewMode,
    resetEditor,
    copyToClipboard,
  } = useAppStore();
  
  const currentStyle = useCurrentStyle();
  const allStyles = useAllStyles();
  const [showStyleMenu, setShowStyleMenu] = useState(false);
  const [showStatsModal, setShowStatsModal] = useState(false);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copying' | 'success' | 'error'>('idle');

  // 处理复制功能
  const handleCopy = async () => {
    if (!currentStyle) return;
    
    setCopyStatus('copying');
    try {
      const copyableHtml = generateCopyableHtml(markdown, currentStyle);
      await navigator.clipboard.writeText(copyableHtml);
      setCopyStatus('success');
      setTimeout(() => setCopyStatus('idle'), 2000);
    } catch (error) {
      console.error('复制失败:', error);
      setCopyStatus('error');
      setTimeout(() => setCopyStatus('idle'), 2000);
    }
  };



  // 获取文档统计信息
  const stats = getDocumentStats(markdown);

  // 复制按钮图标
  const getCopyIcon = () => {
    switch (copyStatus) {
      case 'copying':
        return <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current" />;
      case 'success':
        return <Check className="h-4 w-4" />;
      case 'error':
        return <X className="h-4 w-4" />;
      default:
        return <Copy className="h-4 w-4" />;
    }
  };

  // 复制按钮文本
  const getCopyText = () => {
    switch (copyStatus) {
      case 'copying':
        return '复制中...';
      case 'success':
        return '复制成功';
      case 'error':
        return '复制失败';
      default:
        return '一键复制';
    }
  };

  return (
    <>
      <div className={`flex items-center justify-between bg-white border-b border-gray-200 px-4 py-2 ${className}`}>
        {/* 左侧工具组 */}
        <div className="flex items-center space-x-2">

          {/* 样式选择 */}
          <div className="relative">
            <button
              onClick={() => setShowStyleMenu(!showStyleMenu)}
              className="flex items-center space-x-1 px-3 py-1.5 rounded-md text-sm font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
              title="选择样式"
            >
              <Palette className="h-4 w-4" />
              <span>{currentStyle?.name || '选择样式'}</span>
            </button>
            
            {showStyleMenu && (
              <div className="absolute top-full left-0 mt-1 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-50">
                <div className="py-1">
                  {allStyles.map((style) => (
                    <button
                      key={style.id}
                      onClick={() => {
                        selectStyle(style.id);
                        setShowStyleMenu(false);
                      }}
                      className={`w-full text-left px-3 py-2 text-sm hover:bg-gray-100 transition-colors ${
                        selectedStyleId === style.id ? 'bg-wechat-light text-wechat-primary font-medium' : 'text-gray-700'
                      }`}
                    >
                      <div className="font-medium">{style.name}</div>
                      {style.description && (
                        <div className="text-xs text-gray-500 mt-0.5">{style.description}</div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 右侧工具组 */}
        <div className="flex items-center space-x-2">
          {/* 文档统计 */}
          <button
            onClick={() => setShowStatsModal(true)}
            className="flex items-center space-x-1 px-3 py-1.5 rounded-md text-sm font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
            title="文档统计"
          >
            <FileText className="h-4 w-4" />
            <span>{stats.words}字</span>
          </button>



          {/* 重置 */}
          <button
            onClick={resetEditor}
            className="flex items-center space-x-1 px-3 py-1.5 rounded-md text-sm font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
            title="重置编辑器"
          >
            <RotateCcw className="h-4 w-4" />
            <span>重置</span>
          </button>

          {/* 一键复制 */}
          <button
            onClick={handleCopy}
            className={`px-3 py-1.5 rounded text-sm font-medium transition-all duration-200 flex items-center gap-1.5 ${
              copyStatus === 'success'
                ? 'bg-green-500 text-white'
                : copyStatus === 'error'
                ? 'bg-red-500 text-white'
                : copyStatus === 'copying'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
            disabled={copyStatus === 'copying'}
          >
            {getCopyIcon()}
            <span>{getCopyText()}</span>
          </button>
        </div>
      </div>

      {/* 点击外部关闭样式菜单 */}
      {showStyleMenu && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowStyleMenu(false)}
        />
      )}

      {/* 文档统计模态框 */}
      {showStatsModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-80 max-w-90vw">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">文档统计</h3>
              <button
                onClick={() => setShowStatsModal(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">字数：</span>
                <span className="font-medium">{stats.words}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">字符数：</span>
                <span className="font-medium">{stats.characters}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">字符数（不含空格）：</span>
                <span className="font-medium">{stats.charactersNoSpaces}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">行数：</span>
                <span className="font-medium">{stats.lines}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">段落数：</span>
                <span className="font-medium">{stats.paragraphs}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">预计阅读时间：</span>
                <span className="font-medium">{stats.readingTime}分钟</span>
              </div>
            </div>
            
            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setShowStatsModal(false)}
                className="px-4 py-2 bg-wechat-primary text-white rounded-md hover:bg-wechat-dark transition-colors"
              >
                关闭
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Toolbar;