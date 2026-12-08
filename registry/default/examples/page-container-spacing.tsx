import { PageContainer } from '@/components/ui-fragments/page-container';

const spacings = ['none', 'md', 'lg', 'xl'] as const;

export default function PageContainerSpacing() {
  return (
    <div className="w-full space-y-4">
      {spacings.map((spacing) => (
        <PageContainer
          key={spacing}
          size="small"
          spacing={spacing}
          className="rounded-lg border bg-muted/40"
        >
          <p className="text-sm text-muted-foreground">{`spacing="${spacing}"`}</p>
        </PageContainer>
      ))}
    </div>
  );
}
