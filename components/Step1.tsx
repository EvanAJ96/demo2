export default function Step1() {
  const applicationDetails = [
    { label: '申请类型', value: '个人设备申请' },
    { label: '资产型号', value: '4K 显示器 (SPU)' },
    { label: '申请数量', value: '1' },
    { label: '申请原因', value: 'balabala' },
    { label: '附加说明', value: '期望是 Dell 的设备' },
    { label: '工单标记', value: '跨境派单', isTag: true },
  ];

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs font-medium">
            1
          </div>
          <h3 className="text-sm font-medium text-gray-900">分配资产（仅示意效果）</h3>
        </div>
        <button className="p-1 text-gray-400 hover:text-gray-600">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
          </svg>
        </button>
      </div>

      <p className="text-sm text-gray-600 mb-4">
        我将根据工单信息，协助你完成资产分配。
      </p>

      <div className="mb-4">
        <h4 className="text-sm font-medium text-gray-700 mb-3">1. 确认用户申请的资产</h4>
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="space-y-3">
            {applicationDetails.map((detail, index) => (
              <div key={index} className="flex items-start">
                <span className="text-sm text-gray-500 w-24 flex-shrink-0">{detail.label}</span>
                {detail.isTag ? (
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-purple-100 text-purple-700">
                    {detail.value}
                  </span>
                ) : (
                  <span className="text-sm text-gray-900">{detail.value}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
