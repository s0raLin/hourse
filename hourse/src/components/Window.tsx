import type React from "react";

interface WindowProps {
  width?: string;
  height?: string;
  children?: React.ReactNode;
  navbar?: React.ReactNode;
  context?: React.ReactNode;
}

export default function Window({
  width = "w-full",
  height = "h-[calc(100vh-12rem)]",
  children,
  navbar,
  context,
}: WindowProps) {
  return (
    // 窗口在页面上部，确保眼睛直接可见
    <div className="flex items-start justify-center min-h-screen pt-24 px-8 w-full">
      {/* 设置 Window 宽高：使用响应式尺寸 */}
      <div
        className={`mockup-window border border-base-300 ${width} ${height} max-w-[800px]`}
      >
        <div className="flex flex-col border-t border-base-300 h-full w-full p-4 gap-6 overflow-auto">
          {/* 导航栏在内容区域顶部 */}
          {/* {navbar && <div className="border-b border-base-300">{navbar}</div>} */}
          {navbar}
          <div className="place-content-center flex-grow w-full rounded-lg">
            {context || children}
          </div>
        </div>
      </div>
    </div>
  );
}
