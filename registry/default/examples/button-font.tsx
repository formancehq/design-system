import { Button } from '@/registry/default/ui/button';

export default function ButtonFont() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="outline">Mono</Button>
      <Button variant="outline" font="sans">
        Sans
      </Button>
      <Button variant="outline" font="sans" caseSensitive>
        Sans, case sensitive
      </Button>
    </div>
  );
}
