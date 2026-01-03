'use client';

import { forwardRef, type ButtonHTTMLAttribute } from 'react';
interface ButtonProps extend ButtonHTTMLAtribute<HTMLButtontElement> {
  variant?: "primary" | "secondary" | 'ouline';
  size?: "sm" |"md" |'lg';
}
const Button = forwaredRef< HTMLButtonElement , ButtonProps >(({variant='primary',size='md',className,children,...props},ref) => {
    const baseStyels = `rounded font-semibold transition-colors duration-2 ${className}`;
    cosnt variants = {
        primary:'bg-gradient...',
        secondary:'bg=gray-.. text-gra.. hover..',
         outline:'border-2 .. text-gr.. hov..',};
     const sizes = {sm:'p-2 ...', md:'p..', lg:'p....'} ;
      return (
          <button ref={ref} className={`${baseStyles} ${variants[variant]} ${sizes[size]}`} {...props}>
              {children}
          </button>
      );
});
Button.displayname = 'button';
export default Button;
Note: The actual styles you need will depend on your exact design requirements. I have used placeholders in the style strings for brevity. Please replace them with your actual classes.