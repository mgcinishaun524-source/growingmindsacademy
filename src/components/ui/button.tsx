import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[18px] text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-48 cursor-pointer',
  {
    variants: {
      variant: {
        default: 'gma-btn-navy',
        destructive:
          'bg-gradient-to-b from-[#9E2D3D] to-[#822130] text-[#FAFAF7] border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_10px_24px_-8px_rgba(130,33,48,0.4)] hover:brightness-105 hover:-translate-y-0.5 active:translate-y-0.5 active:scale-[0.975]',
        outline: 'gma-btn-white gma-btn-secondary',
        secondary: 'gma-btn-gold',
        glass: 'gma-btn-glass-light gma-btn-secondary',
        ghost:
          'rounded-[14px] text-[#14264A] hover:bg-[#14264A]/6 active:scale-[0.98]',
        link: 'text-[#14264A] underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-11 px-5 py-2.5',
        sm: 'h-9 px-3.5 gma-btn-compact text-xs',
        lg: 'h-12 px-8 text-sm',
        icon: 'h-10 w-10 gma-btn-compact',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
