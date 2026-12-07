import * as React from 'react';
import * as TabsPrimitive from '@radix-ui/react-tabs';

import { cn } from '@/lib/utils';

type FolderOrientation = 'horizontal' | 'vertical';

const FolderOrientationContext = React.createContext<FolderOrientation>('horizontal');

/* ------------------------------------------------------------------ */
/* FolderTabs: abas no estilo "pasta de arquivo". A aba ativa encosta   */
/* no painel de conteúdo, assume a cor de fundo dele e recebe a barra   */
/* de destaque na cor accent.                                           */
/* ------------------------------------------------------------------ */

const FolderTabs = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Root>
>(({ className, orientation = 'horizontal', ...props }, ref) => (
  <FolderOrientationContext.Provider value={orientation}>
    <TabsPrimitive.Root
      ref={ref}
      orientation={orientation}
      className={cn(
        'flex',
        orientation === 'horizontal' ? 'flex-col' : 'flex-row',
        className,
      )}
      {...props}
    />
  </FolderOrientationContext.Provider>
));
FolderTabs.displayName = TabsPrimitive.Root.displayName;

const FolderTabsList = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>
>(({ className, ...props }, ref) => {
  const orientation = React.useContext(FolderOrientationContext);

  return (
    <TabsPrimitive.List
      ref={ref}
      className={cn(
        'relative z-10 flex gap-1.5 bg-transparent p-0',
        orientation === 'horizontal'
          ? 'w-full items-end'
          : 'w-44 shrink-0 flex-col items-stretch',
        className,
      )}
      {...props}
    />
  );
});
FolderTabsList.displayName = TabsPrimitive.List.displayName;

const FolderTabsTrigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>
>(({ className, children, ...props }, ref) => {
  const orientation = React.useContext(FolderOrientationContext);

  return (
    <TabsPrimitive.Trigger
      ref={ref}
      className={cn(
        'group relative flex items-center gap-2 border border-border bg-surface-container-high px-4 py-2 text-sm font-medium text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50',
        orientation === 'horizontal'
          ? 'rounded-t-[10px] border-b-0 data-[state=active]:-mb-px'
          : 'justify-start rounded-l-[10px] border-r-0 data-[state=active]:-mr-px',
        'data-[state=active]:bg-card data-[state=active]:text-foreground',
        className,
      )}
      {...props}
    >
      {children}
      {/* A barra de destaque é recortada pelo mesmo raio da aba, para que
          acompanhe a curvatura dos cantos em vez de formar um bloco reto. */}
      <span
        aria-hidden
        className={cn(
          'pointer-events-none absolute overflow-hidden opacity-0 transition-opacity group-data-[state=active]:opacity-100',
          orientation === 'horizontal'
            ? 'inset-x-0 top-0 h-3 rounded-t-[10px]'
            : 'inset-y-0 left-0 w-3 rounded-l-[10px]',
        )}
      >
        <span
          className={cn(
            'absolute bg-accent',
            orientation === 'horizontal'
              ? 'inset-x-0 top-0 h-[3px]'
              : 'inset-y-0 left-0 w-[3px]',
          )}
        />
      </span>
    </TabsPrimitive.Trigger>
  );
});
FolderTabsTrigger.displayName = TabsPrimitive.Trigger.displayName;

const FolderTabsContent = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    className={cn(
      'relative z-0 flex-1 rounded-xl rounded-tl-none border border-border bg-card p-4 outline-none',
      className,
    )}
    {...props}
  />
));
FolderTabsContent.displayName = TabsPrimitive.Content.displayName;

export { FolderTabs, FolderTabsList, FolderTabsTrigger, FolderTabsContent };
