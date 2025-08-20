
import React from 'react';

interface CategoryItemProps {
  icon: React.ReactNode;
  label: string;
  count: string;
}

const CategoryItem = ({ icon, label, count }: CategoryItemProps) => {
  return (
    <div className="flex items-center justify-between py-1.5 px-3 rounded-lg cursor-pointer transition-all duration-200 hover:bg-cebleu-purple-50 group">
      <div className="flex items-center gap-3">
        <div className="w-6 h-6 flex items-center justify-center rounded-full bg-gradient-to-br from-cebleu-purple-50 to-white shadow-sm border border-cebleu-purple-100 group-hover:bg-cebleu-purple-100 group-hover:text-cebleu-purple transition-colors">
          {icon}
        </div>
        <span className="text-xs font-medium text-cebleu-purple-800 group-hover:text-cebleu-purple-900">{label}</span>
      </div>
      <span className="text-[10px] font-medium text-cebleu-purple-400 group-hover:text-cebleu-purple-500">
        {count}
      </span>
    </div>
  );
};

export default CategoryItem;
