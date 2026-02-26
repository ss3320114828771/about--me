// src/components/ui/Container.tsx
'use client';

import React from 'react';

export interface ContainerProps {
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  className?: string;
  as?: React.ElementType; // Changed from 'keyof JSX.IntrinsicElements'
  id?: string;
  noPadding?: boolean;
  centered?: boolean;
  bgColor?: string;
  bgImage?: string;
  bgGradient?: boolean;
  border?: boolean;
  rgbBorder?: boolean;
  glass?: boolean;
  animate?: boolean;
}

export default function Container({
  children,
  size = 'lg',
  className = '',
  as: Component = 'div',
  id,
  noPadding = false,
  centered = true,
  bgColor,
  bgImage,
  bgGradient = false,
  border = false,
  rgbBorder = false,
  glass = false,
  animate = false,
}: ContainerProps) {
  
  // Size classes mapping
  const sizeClasses = {
    sm: 'max-w-3xl',
    md: 'max-w-5xl',
    lg: 'max-w-7xl',
    xl: 'max-w-[90rem]',
    full: 'max-w-full',
  };

  // Base classes
  const baseClasses = `
    w-full mx-auto px-4 
    ${noPadding ? 'sm:px-0' : 'sm:px-6 lg:px-8'}
    ${centered ? 'mx-auto' : 'mx-0'}
    ${sizeClasses[size]}
  `;

  // Style classes
  const styleClasses = `
    ${bgColor || ''}
    ${bgGradient ? 'bg-gradient-to-br from-red-500/10 via-green-500/10 to-blue-500/10' : ''}
    ${border ? 'border border-white/10' : ''}
    ${rgbBorder ? 'rgb-border' : ''}
    ${glass ? 'backdrop-blur-md bg-white/5' : ''}
    ${animate ? 'transition-all duration-300 hover:scale-[1.02]' : ''}
  `;

  // Inline styles for background image
  const inlineStyle = bgImage ? {
    backgroundImage: `url(${bgImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
  } : {};

  return (
    <Component
      id={id}
      className={`${baseClasses} ${styleClasses} ${className}`.replace(/\s+/g, ' ').trim()}
      style={inlineStyle}
    >
      {children}
    </Component>
  );
}

// Specialized container variants
export const NarrowContainer = (props: Omit<ContainerProps, 'size'>) => (
  <Container size="sm" {...props} />
);

export const WideContainer = (props: Omit<ContainerProps, 'size'>) => (
  <Container size="xl" {...props} />
);

export const GlassContainer = (props: Omit<ContainerProps, 'glass'>) => (
  <Container glass {...props} />
);

export const GradientContainer = (props: Omit<ContainerProps, 'bgGradient'>) => (
  <Container bgGradient {...props} />
);

export const RGBContainer = (props: Omit<ContainerProps, 'rgbBorder'>) => (
  <Container rgbBorder {...props} />
);

export const AnimatedContainer = (props: Omit<ContainerProps, 'animate'>) => (
  <Container animate {...props} />
);

// Section container with semantic HTML
export const Section = ({ 
  children, 
  ...props 
}: ContainerProps) => (
  <Container as="section" {...props}>
    {children}
  </Container>
);

// Article container for content
export const Article = ({ 
  children, 
  ...props 
}: ContainerProps) => (
  <Container as="article" {...props}>
    {children}
  </Container>
);

// Hero container with special styling
export const HeroContainer = ({ 
  children, 
  ...props 
}: ContainerProps) => (
  <Container 
    as="section" 
    size="full"
    className="min-h-screen flex items-center justify-center relative overflow-hidden"
    {...props}
  >
    {children}
  </Container>
);

// Card container with default styling
export const Card = ({ 
  children, 
  ...props 
}: ContainerProps) => (
  <Container 
    className="rounded-2xl border border-white/10 bg-black/40 backdrop-blur-sm"
    {...props}
  >
    {children}
  </Container>
);

// Grid container for layouts
export const Grid = ({ 
  children, 
  cols = 3,
  gap = 6,
  ...props 
}: ContainerProps & { cols?: number; gap?: number }) => (
  <Container {...props}>
    <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-${cols} gap-${gap}`}>
      {children}
    </div>
  </Container>
);

// Flex container
export const Flex = ({ 
  children, 
  direction = 'row',
  justify = 'start',
  align = 'start',
  wrap = false,
  gap = 4,
  ...props 
}: ContainerProps & { 
  direction?: 'row' | 'col' | 'row-reverse' | 'col-reverse';
  justify?: 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';
  align?: 'start' | 'center' | 'end' | 'stretch';
  wrap?: boolean;
  gap?: number;
}) => {
  // Map justify values to Tailwind classes
  const justifyMap = {
    start: 'justify-start',
    center: 'justify-center',
    end: 'justify-end',
    between: 'justify-between',
    around: 'justify-around',
    evenly: 'justify-evenly'
  };

  // Map align values to Tailwind classes
  const alignMap = {
    start: 'items-start',
    center: 'items-center',
    end: 'items-end',
    stretch: 'items-stretch'
  };

  // Map direction to Tailwind classes
  const directionMap = {
    row: 'flex-row',
    col: 'flex-col',
    'row-reverse': 'flex-row-reverse',
    'col-reverse': 'flex-col-reverse'
  };

  return (
    <Container {...props}>
      <div className={`
        flex
        ${directionMap[direction]}
        ${justifyMap[justify]}
        ${alignMap[align]}
        ${wrap ? 'flex-wrap' : 'flex-nowrap'}
        gap-${gap}
      `}>
        {children}
      </div>
    </Container>
  );
};