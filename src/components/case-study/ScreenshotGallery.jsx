import { useEffect, useRef, useState } from 'react';
import { Expand, X } from 'lucide-react';
import CaseSection from './CaseSection';

function ImageViewer({ screenshot, onClose }) {
  const dialog = useRef(null);

  useEffect(() => {
    const element = dialog.current;
    const previousOverflow = document.body.style.overflow;
    element.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      element.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-label="Enlarged project screenshot"
      onCancel={onClose}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
      className="max-h-[calc(100dvh-1rem)] w-[min(94rem,calc(100vw-1rem))] overscroll-contain rounded border border-control bg-paper p-0 text-ink backdrop:bg-black/80"
    >
      <div className="sticky top-0 flex items-center justify-between gap-4 bg-paper px-4 py-2">
        <p className="text-sm">{screenshot.caption}</p>
        <button type="button" autoFocus className="icon-button shrink-0" onClick={onClose} aria-label="Close enlarged screenshot">
          <X size={22} aria-hidden="true" />
        </button>
      </div>
      {/* On small screens the capture keeps a readable width and scrolls sideways. */}
      <div className="overflow-x-auto" tabIndex={0} role="group" aria-label="Screenshot, scrollable">
        <img src={screenshot.src} alt={screenshot.caption} className="h-auto w-full min-w-[56rem] md:min-w-0" />
      </div>
    </dialog>
  );
}

export default function ScreenshotGallery({ screenshots }) {
  const [active, setActive] = useState(0);
  const [enlarged, setEnlarged] = useState(false);
  const opener = useRef(null);
  const screenshot = screenshots[active];

  const closeViewer = () => {
    setEnlarged(false);
    requestAnimationFrame(() => opener.current?.focus());
  };

  return (
    <CaseSection id="screens" title="Screens">
      <div role="group" aria-label="Choose a screenshot" className={screenshots.length > 1 ? 'flex flex-wrap gap-2' : 'hidden'}>
        {screenshots.map((item, index) => (
          <button
            key={item.src}
            type="button"
            aria-pressed={active === index}
            onClick={() => setActive(index)}
            className="button button-secondary aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-accent-ink"
          >
            {item.caption.split('—')[0].trim()}
          </button>
        ))}
      </div>
      <figure className="mt-4">
        <button
          ref={opener}
          type="button"
          onClick={() => setEnlarged(true)}
          aria-label={`Enlarge ${screenshot.caption}`}
          className="block w-full rounded border border-line bg-wash p-1.5"
        >
          <img src={screenshot.src} alt={screenshot.caption} loading="lazy" className="h-auto w-full rounded" />
          <span className="flex items-center justify-end gap-2 px-2 py-2 text-sm text-muted">
            <Expand size={16} aria-hidden="true" /> Enlarge
          </span>
        </button>
        <figcaption aria-live="polite" className="mt-2 text-sm text-muted">{screenshot.caption}</figcaption>
      </figure>
      {enlarged && <ImageViewer screenshot={screenshot} onClose={closeViewer} />}
    </CaseSection>
  );
}
