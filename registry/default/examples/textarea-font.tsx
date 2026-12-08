import { Textarea } from '@/registry/default/ui/textarea';

export default function TextareaFont() {
  return (
    <div className="grid w-full max-w-sm gap-4">
      <Textarea font="sans" placeholder="A note about this transaction" />
      <Textarea font="mono" placeholder='{ "reference": "tx-001" }' />
    </div>
  );
}
