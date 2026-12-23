import { buttonVariants } from '@/registry/default/ui/button';
import { cn } from '@/lib/utils';
import { FormanceLogo } from '@/registry/default/ui/formance-logo';
import { Separator } from '@/registry/default/ui/separator';

export function Footer() {
  return (
    <footer className="w-full border-x bg-background">
      <Separator />
      <div className="flex items-center justify-between px-6 py-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <span>Powered by</span>
          <a
            href="https://formance.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground"
          >
            <FormanceLogo className="min-w-24 max-w-28" />
          </a>
        </div>
        <div className="flex items-center">
          <a
            href="https://github.com/formancehq/design-system"
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ variant: 'bracketed', size: 'sm' }))}
          >
            GitHub
          </a>
          <a
            href="https://www.formance.com"
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ variant: 'bracketed', size: 'sm' }))}
          >
            Website
          </a>
        </div>
      </div>
    </footer>
  );
}
