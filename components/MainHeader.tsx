'use client';

function DiagnosisIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M2.80013 1.46584C2.06375 1.46584 1.4668 2.0628 1.4668 2.79918V5.79918C1.4668 6.53555 2.06375 7.13251 2.80013 7.13251H5.80013C6.53651 7.13251 7.13346 6.53555 7.13346 5.79918V2.79918C7.13346 2.0628 6.53651 1.46584 5.80013 1.46584H2.80013ZM2.80013 2.79918H5.80013V5.79918H2.80013V2.79918ZM2.80013 8.86688C2.06375 8.86688 1.4668 9.46384 1.4668 10.2002V13.2002C1.4668 13.9366 2.06375 14.5336 2.80013 14.5336H5.80013C6.53651 14.5336 7.13346 13.9366 7.13346 13.2002V10.2002C7.13346 9.46384 6.53651 8.86688 5.80013 8.86688H2.80013ZM2.80013 10.2002H5.80013V13.2002H2.80013V10.2002ZM10.1999 8.86688C9.46349 8.86688 8.86654 9.46384 8.86654 10.2002V13.2007C8.86654 13.9371 9.46349 14.5341 10.1999 14.5341H13.2004C13.9368 14.5341 14.5337 13.9371 14.5337 13.2007V10.2002C14.5337 9.46384 13.9368 8.86688 13.2004 8.86688H10.1999ZM10.1999 10.2002H13.2004V13.2007H10.1999V10.2002Z" fill="#2962FF"/>
      <path d="M12.2401 1.39923C12.0431 0.866921 11.2902 0.866922 11.0932 1.39923L10.5532 2.85865C10.4913 3.026 10.3593 3.15795 10.192 3.21988L8.73257 3.75991C8.20025 3.95689 8.20026 4.70978 8.73257 4.90675L10.192 5.44679C10.3593 5.50871 10.4913 5.64066 10.5532 5.80802L11.0932 7.26743C11.2902 7.79975 12.0431 7.79975 12.2401 7.26743L12.7801 5.80802C12.842 5.64066 12.974 5.50871 13.1414 5.44679L14.6008 4.90675C15.1331 4.70978 15.1331 3.95688 14.6008 3.75991L13.1414 3.21988C12.974 3.15795 12.842 3.026 12.7801 2.85865L12.2401 1.39923Z" fill="#2962FF"/>
    </svg>
  );
}

const tabs = [
  { id: 'diagnosis', label: '诊断', icon: <DiagnosisIcon /> },
  { id: 'qa', label: '问答', icon: '💬' },
  { id: 'user', label: '用户信息', icon: '👤' },
  { id: 'reviews', label: '近期有差评', icon: '⭐' },
  { id: 'history', label: '历史工单', icon: '📋' },
  { id: 'career', label: '职场信息', icon: '💼' },
];

interface MainHeaderProps {
  activeTab: string;
  onTabChange: (tabId: string) => void;
}

export default function MainHeader({ activeTab, onTabChange }: MainHeaderProps) {

  return (
    <div className="bg-white border-b border-gray-200">
      <div className="px-6 py-4 border-b border-gray-100">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-3">
            <div className="flex items-center gap-2">
              <span className="text-lg">❖</span>
              <h1 className="text-base font-semibold text-gray-900">
                [个人设备申请] 1080P 显示器
              </h1>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                处理中
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
              </svg>
            </button>
            <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            </button>
          </div>
        </div>
        <div className="mt-2 flex items-center gap-4 text-sm text-gray-500">
          <span>APL20260225000298</span>
          <span>|</span>
          <span>资产编码：IT962244</span>
          <span>|</span>
          <span>工单来源：ITAM系统</span>
        </div>
      </div>

      <div className="px-6">
        <nav className="flex items-center gap-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'text-blue-600 border-blue-600'
                  : 'text-gray-500 border-transparent hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <span className="flex items-center gap-1.5">
                <span>{tab.icon}</span>
                {tab.label}
              </span>
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}
