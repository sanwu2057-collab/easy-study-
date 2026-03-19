import React from 'react';
import { Course } from '../data/courses';
import { ExternalLink, Clock, BookOpen } from 'lucide-react';

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  return (
    <div className="group flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-slate-100">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={course.image} 
          alt={course.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-xs font-medium text-slate-800 rounded-full shadow-sm">
            {course.category}
          </span>
        </div>
      </div>
      
      <div className="flex flex-col flex-grow p-6">
        <div className="flex items-center justify-between mb-3 text-xs font-medium text-slate-500 uppercase tracking-wider">
          <span>{course.provider}</span>
          <span className="flex items-center gap-1">
            <BookOpen size={14} />
            {course.level}
          </span>
        </div>
        
        <h3 className="text-xl font-semibold text-slate-900 mb-2 leading-tight">
          {course.title}
        </h3>
        
        <p className="text-slate-600 text-sm mb-6 flex-grow line-clamp-3">
          {course.description}
        </p>
        
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
          <div className="flex items-center text-slate-500 text-sm gap-1">
            <Clock size={16} />
            <span>{course.duration}</span>
          </div>
          
          <a 
            href={course.url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-indigo-600 font-medium text-sm hover:text-indigo-700 transition-colors"
          >
            Enroll Free
            <ExternalLink size={16} />
          </a>
        </div>
      </div>
    </div>
  );
}
