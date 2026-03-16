import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { Eye, EyeOff } from 'lucide-react';

import { Input } from '@/shared/components/ui/input';
import { cn } from '@/shared/lib/utils';

export type InputPasswordProps = React.ComponentProps<'input'>;

export const InputPassword = React.forwardRef<
  HTMLInputElement,
  InputPasswordProps
>(({ className, ...props }, ref) => {
  const { t } = useTranslation(['auth', 'common']);
  const [visible, setVisible] = React.useState(false);

  const toggleVisibility = () => {
    setVisible((prev) => !prev);
  };

  return (
    <div className="relative w-full">
      <Input
        ref={ref}
        type={visible ? 'text' : 'password'}
        className={cn('pr-10', className)}
        {...props}
      />
      <button
        type="button"
        tabIndex={-1}
        onClick={toggleVisibility}
        aria-label={
          visible
            ? t('auth:actions.hidePassword')
            : t('auth:actions.showPassword')
        }
        className="absolute inset-y-0 right-2 flex items-center justify-center text-muted-foreground hover:text-foreground"
      >
        {visible ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
      </button>
    </div>
  );
});

InputPassword.displayName = 'InputPassword';
