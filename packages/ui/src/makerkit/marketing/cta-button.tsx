import { cn } from '../../lib/utils';
import { Button } from '../../shadcn/button';

export const CtaButton: React.FC<React.ComponentProps<typeof Button>> =
  function CtaButtonComponent({ className, children, render, ...props }) {
    const hasCustomRender = render !== undefined;
    const { nativeButton, ...rest } = props;
    const resolvedNativeButton = hasCustomRender ? false : nativeButton;

    return (
      <Button
        size="lg"
        className={cn(className, {
          ['dark:shadow-primary/30 transition-all hover:shadow-xl']:
            rest.variant === 'default' || !rest.variant,
        })}
        render={render}
        nativeButton={resolvedNativeButton}
        {...rest}
      >
        {children}
      </Button>
    );
  };
