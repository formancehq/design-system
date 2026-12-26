'use client';

import { ArrowUpRight, Check, Clock, Info, TriangleAlert } from 'lucide-react';

import { Badge } from '@/registry/default/ui/badge';

export default function BadgeWithIcon() {
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <Badge variant="outline">
          <Check />
          Badge
        </Badge>
        <Badge variant="valid">
          <Check />
          Valid
        </Badge>
        <Badge variant="info">
          <Info />
          Info
        </Badge>
        <Badge variant="warning">
          <TriangleAlert />
          Warning
        </Badge>
        <Badge variant="secondary">
          Open
          <ArrowUpRight />
        </Badge>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Badge variant="outline" size="sm">
          <Clock />
          Small
        </Badge>
        <Badge variant="outline" size="md">
          <Clock />
          Medium
        </Badge>
        <Badge variant="outline" size="lg">
          <Clock />
          Large
        </Badge>
      </div>
    </div>
  );
}
