import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Clock, Zap, Sparkles, Wind, Minus } from 'lucide-react';
import clsx from 'clsx';

interface StyleSelectorProps {
  templates: Array<{
    id: string;
    name: string;
    description: string;
  }>;
  selectedStyle: string;
  onStyleSelect: (style: string) => void;
}

const styleIcons: Record<string, React.ReactNode> = {
  dynamic: <Zap className="w-6 h-6" />,
  smooth: <Wind className="w-6 h-6" />,
  minimal: <Minus className="w-6 h-6" />,
  memories: <Heart className="w-6 h-6" />,
  nostalgia: <Clock className="w-6 h-6" />,
  classic: <Sparkles className="w-6 h-6" />
};

const styleColors: Record<string, string> = {
  dynamic: 'from-purple-500 to-blue-500',
  smooth: 'from-blue-400 to-cyan-400',
  minimal: 'from-gray-500 to-slate-500',
  memories: 'from-pink-400 to-red-400',
  nostalgia: 'from-amber-400 to-orange-400',
  classic: 'from-gray-400 to-gray-600'
};

export const StyleSelector: React.FC<StyleSelectorProps> = ({
  templates,
  selectedStyle,
  onStyleSelect
}) => {
  return (
    <div className="w-full">
      <h3 className="text-lg font-semibold text-gray-700 mb-4">Choose Your Video Style</h3>
      
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {templates.map((template) => (
          <motion.button
            key={template.id}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onStyleSelect(template.id)}
            className={clsx(
              'relative p-4 rounded-xl transition-all duration-200',
              selectedStyle === template.id
                ? 'ring-2 ring-purple-500 shadow-lg'
                : 'hover:shadow-md'
            )}
          >
            <div className={clsx(
              'absolute inset-0 rounded-xl opacity-10',
              `bg-gradient-to-br ${styleColors[template.id] || styleColors.classic}`
            )} />
            
            <div className="relative space-y-3">
              <div className={clsx(
                'w-12 h-12 mx-auto rounded-full flex items-center justify-center text-white',
                `bg-gradient-to-br ${styleColors[template.id] || styleColors.classic}`
              )}>
                {styleIcons[template.id] || styleIcons.classic}
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-800">{template.name}</h4>
                <p className="text-xs text-gray-600 mt-1 line-clamp-2">
                  {template.description}
                </p>
              </div>

              {selectedStyle === template.id && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-full flex items-center justify-center shadow-lg"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </motion.div>
              )}
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
};