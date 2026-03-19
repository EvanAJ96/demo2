export default function Step2() {
  return (
    <div>
      <h4 className="text-sm font-medium text-gray-700 mb-3">2. 请添加需要分配的资产</h4>

      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-500">已添加资产：1/1</span>
          <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
            编辑
          </button>
        </div>

        <div className="border border-gray-200 rounded-lg p-4">
          <div className="flex items-start gap-4">
            <div className="w-20 h-16 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden flex-shrink-0">
              <img
                src="https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=200&h=150&fit=crop"
                alt="显示器"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between">
                <div>
                  <h5 className="text-sm font-medium text-gray-900">惠普-Z27K</h5>
                  <p className="text-xs text-gray-500 mt-1">
                    编号：IT7148130 | SN：CN4161LL2
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    规格：27 inch/4K | SPU：4K 显示器
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    标签：<span className="inline-flex items-center px-1.5 py-0.5 rounded text-xs bg-gray-200 text-gray-700">标签1</span>
                  </p>
                </div>
                <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-blue-50 text-blue-700">
                  闲置 (已入库)
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 mb-4">
        <div className="flex items-start gap-2">
          <svg className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          <p className="text-xs text-amber-800">
            已添加的部分资产与用户申请的型号不一致，添加后需补充分配原因
          </p>
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          分配原因 <span className="text-red-500">*</span>
        </label>
        <select className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white">
          <option>原因 A</option>
          <option>原因 B</option>
          <option>原因 C</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          补充说明
        </label>
        <textarea
          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50 resize-none"
          rows={2}
          placeholder="请输入补充说明"
        />
      </div>
    </div>
  );
}
