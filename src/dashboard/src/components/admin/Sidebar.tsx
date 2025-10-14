import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Database, Home } from 'lucide-react';
import { COLLECTIONS } from '../../types/collections';

export function Sidebar() {
  const { collection } = useParams();

  return (
    <div className="w-64 h-screen bg-gray-900 text-white flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-gray-800">
        <div className="flex items-center gap-3">
          <Database className="w-8 h-8 text-blue-500" />
          <div>
            <h1 className="text-lg font-bold">CiaPrime Admin</h1>
            <p className="text-xs text-gray-400">Sistema CRUD</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-4 space-y-1">
        <Link
          to="/"
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-300 hover:bg-gray-800 hover:text-white transition-colors"
        >
          <Home className="w-5 h-5" />
          <span className="text-sm font-medium">Início</span>
        </Link>

        <div className="pt-4 pb-2 px-3">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
            Collections ({COLLECTIONS.length})
          </p>
        </div>

        {COLLECTIONS.map((col) => {
          const isActive = collection === col.name;
          // Use Database icon as fallback for all collections
          const Icon = Database;

          return (
            <Link
              key={col.name}
              to={`/admin/${col.name}`}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                isActive
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-300 hover:bg-gray-800 hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{col.label}</p>
                <p className="text-xs text-gray-400 truncate">{col.description}</p>
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-800">
        <p className="text-xs text-gray-500 text-center">
          MongoDB Sandbox
          <br />
          1.900 documentos
        </p>
      </div>
    </div>
  );
}
