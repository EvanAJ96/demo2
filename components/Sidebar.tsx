'use client';

import { useState } from 'react';

interface User {
  id: number;
  name: string;
  avatar: string;
  tickets: number;
  time: string;
}

const users: User[] = [
  { id: 1, name: '孙思达', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop', tickets: 2, time: '15:32' },
  { id: 2, name: '郑文强', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', tickets: 2, time: '15:32' },
  { id: 3, name: '李琳莉', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', tickets: 1, time: '15:32' },
  { id: 4, name: '孙婉茹', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', tickets: 2, time: '15:32' },
  { id: 5, name: '郑盈', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop', tickets: 1, time: '15:32' },
  { id: 6, name: '郑婷雅', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop', tickets: 0, time: '15:32' },
  { id: 7, name: '闫小艺', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop', tickets: 1, time: '15:32' },
  { id: 8, name: '李豫卓', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop', tickets: 2, time: '15:32' },
];

export default function Sidebar() {
  const [selectedUserId, setSelectedUserId] = useState<number>(1);

  return (
    <div className="w-72 bg-white border-r border-gray-200 flex flex-col h-screen">
      <div className="p-4 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <path d="M16 2L4 9v14l12 7 12-7V9L16 2z" fill="#3B82F6" />
            <path d="M16 8l-8 4.5v9l8 4.5 8-4.5v-9L16 8z" fill="#60A5FA" />
          </svg>
          <span className="text-lg font-semibold text-gray-900">我的工作台</span>
        </div>
      </div>

      <div className="p-3">
        <div className="relative">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="搜索"
            className="w-full pl-9 pr-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {users.map((user) => (
          <div
            key={user.id}
            onClick={() => setSelectedUserId(user.id)}
            className={`p-3 cursor-pointer transition-colors ${selectedUserId === user.id ? 'bg-blue-50 border-l-2 border-blue-500' : 'hover:bg-gray-50'}`}
          >
            <div className="flex items-start gap-3">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className={`text-sm font-medium ${selectedUserId === user.id ? 'text-blue-700' : 'text-gray-900'}`}>
                    {user.name}
                  </span>
                  <span className="text-xs text-gray-400">{user.time}</span>
                </div>
                <p className="text-xs text-gray-500 mt-0.5">
                  {user.tickets} 张在途工单
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-gray-100 p-3">
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-center p-2 rounded-lg bg-blue-50 text-blue-600">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <div className="flex items-center justify-center p-2 rounded-lg text-gray-400 hover:bg-gray-50">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </div>
          <div className="flex items-center justify-center p-2 rounded-lg text-gray-400 hover:bg-gray-50">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-xs font-medium">
              用
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
