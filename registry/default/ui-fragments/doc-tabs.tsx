import {
  Children,
  Fragment,
  isValidElement,
  type ComponentProps,
  type ReactNode,
} from 'react';

import { DocBody } from '@/registry/default/ui-fragments/doc-body';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/registry/default/ui/tabs';

export type TDocTabProps = {
  label: string;
  children: ReactNode;
};

export function DocTab({ children }: TDocTabProps) {
  return children;
}

function getTabs(children: ReactNode): TDocTabProps[] {
  return Children.toArray(children).flatMap((child) => {
    if (!isValidElement<TDocTabProps>(child)) return [];
    if (child.type === Fragment) return getTabs(child.props.children);

    return child.type === DocTab ? [child.props] : [];
  });
}

export type TDocTabsProps = Omit<ComponentProps<'div'>, 'defaultValue'> & {
  /** The label of the tab that is open first. The default is the first tab. */
  defaultTab?: string;
};

export function DocTabs({ defaultTab, children, ...props }: TDocTabsProps) {
  const tabs = getTabs(children);
  const defaultIndex = tabs.findIndex(({ label }) => label === defaultTab);

  return (
    <Tabs
      data-slot="doc-tabs"
      defaultValue={Math.max(defaultIndex, 0)}
      {...props}
    >
      <TabsList activateOnFocus variant="line" scroll>
        {tabs.map(({ label }, index) => (
          <TabsTrigger key={index} value={index}>
            {label}
          </TabsTrigger>
        ))}
      </TabsList>
      {tabs.map((tab, index) => (
        <TabsContent key={index} value={index} className="min-w-0">
          <DocBody>{tab.children}</DocBody>
        </TabsContent>
      ))}
    </Tabs>
  );
}
