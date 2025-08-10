import React, { useMemo, useEffect, useRef } from 'react';
import { useAppStore, useCurrentStyle } from '../lib/store';
import { markdownToHtml, combineHtmlWithStyle } from '../lib/markdown';

interface MarkdownPreviewProps {
  className?: string;
}

export const MarkdownPreview: React.FC<MarkdownPreviewProps> = ({ className = '' }) => {
  const { markdown } = useAppStore();
  const currentStyle = useCurrentStyle();
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // 生成预览HTML内容
  const previewHtml = useMemo(() => {
    if (!currentStyle) {
      return '<div>样式加载中...</div>';
    }

    const html = markdownToHtml(markdown);
    return combineHtmlWithStyle(html, currentStyle);
  }, [markdown, currentStyle]);

  // 更新iframe内容
  useEffect(() => {
    if (iframeRef.current && previewHtml) {
      const iframe = iframeRef.current;
      const doc = iframe.contentDocument || iframe.contentWindow?.document;
      
      if (doc) {
        doc.open();
        doc.write(previewHtml);
        doc.close();
      }
    }
  }, [previewHtml]);

  if (!currentStyle) {
    return (
      <div className={`flex items-center justify-center h-full ${className}`}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-wechat-primary mx-auto mb-4"></div>
          <p className="text-gray-500">样式加载中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`h-full overflow-auto ${className}`}>
      <iframe
        ref={iframeRef}
        className="w-full border-0 bg-white"
        style={{ height: '100%', minHeight: '100vh' }}
        title="Markdown预览"
        sandbox="allow-scripts allow-same-origin"
        loading="lazy"
      />
    </div>
  );
};

// 简化版预览组件（不使用iframe）
export const SimpleMarkdownPreview: React.FC<MarkdownPreviewProps> = ({ className = '' }) => {
  const { markdown } = useAppStore();
  const currentStyle = useCurrentStyle();

  const htmlContent = useMemo(() => {
    if (!currentStyle) return '';
    return markdownToHtml(markdown);
  }, [markdown, currentStyle]);

  if (!currentStyle) {
    return (
      <div className={`flex items-center justify-center h-full ${className}`}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-wechat-primary mx-auto mb-4"></div>
          <p className="text-gray-500">样式加载中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`h-full overflow-auto ${className}`}>
      <style dangerouslySetInnerHTML={{ __html: currentStyle.css }} />
      <div 
        className="wechat-content p-4"
        dangerouslySetInnerHTML={{ __html: htmlContent }}
      />
    </div>
  );
};

export default MarkdownPreview;