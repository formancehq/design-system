'use client';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const assets = ['USD/2', 'EUR/2', 'BTC/8'];

export default function SelectFont() {
  return (
    <Select defaultValue="USD/2">
      <SelectTrigger font="mono" className="w-full max-w-xs">
        <SelectValue placeholder="Select an asset" />
      </SelectTrigger>
      <SelectContent>
        {assets.map((asset) => (
          <SelectItem key={asset} value={asset} font="mono">
            {asset}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
