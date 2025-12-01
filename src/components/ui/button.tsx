import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";
import useSound from "@/hooks/useSound";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-pixel hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all font-game font-bold uppercase",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90 shadow-pixel hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all font-game font-bold",
        outline: "border-4 border-primary bg-transparent text-primary hover:bg-primary hover:text-primary-foreground shadow-pixel hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all font-game font-bold uppercase",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80 shadow-pixel hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all font-game font-bold uppercase",
        ghost: "hover:bg-accent hover:text-accent-foreground font-game font-semibold",
        link: "text-primary underline-offset-4 hover:underline font-game",
        hero: "bg-gradient-hero text-white hover:shadow-glow shadow-pixel font-pixel text-xs sm:text-sm uppercase transition-bounce hover:scale-105 px-6 py-4",
        accent: "bg-accent text-accent-foreground hover:bg-accent/90 shadow-pixel hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all font-game font-bold uppercase",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, onClick, onMouseEnter, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    const { playSound } = useSound();

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      playSound('click');
      onClick?.(e);
    };

    const handleMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
      playSound('hover');
      onMouseEnter?.(e);
    };

    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        onClick={handleClick}
        onMouseEnter={handleMouseEnter}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
