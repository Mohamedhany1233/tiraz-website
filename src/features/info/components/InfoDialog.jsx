import { useOverlay } from '@/shared/overlay';
import { Button, Eyebrow, OverlayShell } from '@/shared/ui';
import { INFO_PAGES } from '../data/info-pages';

export function InfoDialog() {
  const { type, infoKey, close } = useOverlay();
  const page = INFO_PAGES[infoKey] ?? INFO_PAGES.shipping;

  return (
    <OverlayShell open={type === 'info'} onClose={close} variant="center" labelledBy="info-title">
      <Eyebrow>Placeholder</Eyebrow>
      <h2 id="info-title" className="font-serif text-3xl font-normal">
        {page.title}
      </h2>
      <p className="leading-relaxed text-cream/75">{page.body}</p>
      <div>
        <Button variant="outline" onClick={close} data-autofocus>
          Close
        </Button>
      </div>
    </OverlayShell>
  );
}
