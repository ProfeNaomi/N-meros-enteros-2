import React from 'react';
import { theorySections } from '../data/content';

interface TheoryProps {
  sectionId: string;
}

export function Theory({ sectionId }: TheoryProps) {
  const section = theorySections.find(s => s.id === sectionId);

  if (!section) return <div>Contenido no encontrado</div>;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white p-6 sm:p-8 rounded-3xl border-2 border-slate-200 shadow-sm">
        <h1 className="text-2xl sm:text-3xl font-black text-indigo-900 mb-8 pb-4 border-b-2 border-slate-100 tracking-tight">
          {section.title}
        </h1>
        <div className="text-slate-700 text-base leading-relaxed max-w-none">
          {section.content}
        </div>
      </div>
    </div>
  );
}
