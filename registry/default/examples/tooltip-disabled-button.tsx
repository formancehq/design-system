'use client';

import * as React from 'react';

import { Button } from '@/registry/default/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/registry/default/ui/tooltip';

export default function TooltipDisabledButton() {
  const reasonId = React.useId();

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <span
            tabIndex={0}
            className="inline-flex"
            aria-describedby={reasonId}
          />
        }
      >
        <Button disabled>Disabled</Button>
      </TooltipTrigger>
      <TooltipContent id={reasonId} role="tooltip">
        This action is currently unavailable
      </TooltipContent>
    </Tooltip>
  );
}
