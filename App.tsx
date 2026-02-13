import React, { useState, useEffect, useCallback } from 'react';
import { SlideFrame } from './components/SlideFrame';
import { CoverSlide } from './components/slides/CoverSlide';
import { BackgroundSlide } from './components/slides/BackgroundSlide';
import { GoalsSlide } from './components/slides/GoalsSlide';
import { SolutionSlide } from './components/slides/SolutionSlide';
import { DesignPointsSlide } from './components/slides/DesignPointsSlide';
import { FeatureHomeSlide } from './components/slides/FeatureHomeSlide';
import { FeatureOrganizeSlide } from './components/slides/FeatureOrganizeSlide';
import { FeatureRecordSlide } from './components/slides/FeatureRecordSlide';
import { FeatureShareSlide } from './components/slides/FeatureShareSlide';
import { DataSlide } from './components/slides/DataSlide';
import { BackendSlide } from './components/slides/BackendSlide';
import { WorkflowSlide } from './components/slides/WorkflowSlide';
import { NextStepsSlide } from './components/slides/NextStepsSlide';
import { DemoSlide } from './components/slides/DemoSlide';

const SLIDES = [
  CoverSlide,
  BackgroundSlide,
  GoalsSlide,
  SolutionSlide,
  DesignPointsSlide,
  FeatureHomeSlide,
  FeatureOrganizeSlide,
  FeatureRecordSlide,
  FeatureShareSlide,
  DataSlide,
  BackendSlide,
  WorkflowSlide,
  NextStepsSlide,
  DemoSlide
];

const App: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide(prev => Math.min(prev + 1, SLIDES.length - 1));
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide(prev => Math.max(prev - 1, 0));
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  return (
    <SlideFrame 
      currentSlide={currentSlide} 
      totalSlides={SLIDES.length} 
      onNext={nextSlide} 
      onPrev={prevSlide}
    >
      {SLIDES.map((SlideComponent, index) => (
        <div 
          key={index} 
          className={`absolute inset-0 transition-transform duration-500 ease-in-out bg-white`}
          style={{ 
            transform: `translateX(${(index - currentSlide) * 100}%)`,
            zIndex: index === currentSlide ? 10 : 0
          }}
        >
          {/* Only render active or adjacent slides for performance/animations re-triggering */}
          {Math.abs(currentSlide - index) <= 1 && (
            <SlideComponent isActive={index === currentSlide} />
          )}
        </div>
      ))}
    </SlideFrame>
  );
};

export default App;