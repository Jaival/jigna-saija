'use client';

import Image from 'next/image';
import {
  Fragment,
  useCallback,
  useEffect,
  useRef,
  useState,
  ViewTransition,
} from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';

type ImageGalleryProps = {
  title: string;
  imageUrls: string[];
  /** Names the cover tile so it morphs from the project card. */
  coverName: string;
};

const circleButton =
  'inline-flex size-11 items-center justify-center rounded-full border border-line bg-bg text-ink press hover:border-ink';

export default function ImageGallery({
  title,
  imageUrls,
  coverName,
}: ImageGalleryProps) {
  const [index, setIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const total = imageUrls.length;
  const current = index === null ? undefined : imageUrls[index];

  const step = useCallback(
    (delta: number) =>
      setIndex((i) => (i === null ? i : (i + delta + total) % total)),
    [total],
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, step]);

  return (
    <>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
        {imageUrls.map((src, i) => {
          const tile = (
            <button
              type="button"
              aria-label={`Open photo ${i + 1} of ${total}`}
              onClick={() => setIndex(i)}
              className={`bg-ph relative block w-full cursor-zoom-in overflow-hidden ${
                i === 0 ? 'aspect-[3/2] md:col-span-2' : 'aspect-[4/3]'
              }`}
            >
              <Image
                src={src}
                alt={`${title}, photo ${i + 1}`}
                fill
                sizes={
                  i === 0
                    ? '(min-width: 1280px) 1216px, 90vw'
                    : '(min-width: 1280px) 596px, (min-width: 768px) 45vw, 90vw'
                }
                quality={i === 0 ? 80 : 75}
                priority={i === 0}
                className="object-cover"
              />
            </button>
          );
          return i === 0 ? (
            <ViewTransition
              key={src}
              name={coverName}
              share="morph"
              default="none"
            >
              {tile}
            </ViewTransition>
          ) : (
            <Fragment key={src}>{tile}</Fragment>
          );
        })}
      </div>

      <Dialog
        open={index !== null}
        onOpenChange={(open) => !open && setIndex(null)}
      >
        <DialogContent
          className="bg-bg fixed inset-0 h-dvh w-screen max-w-none sm:max-w-none translate-x-0 translate-y-0 border-0 p-0"
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const dx =
              (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
            if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
            touchStartX.current = null;
          }}
        >
          <DialogTitle className="sr-only">{title}</DialogTitle>
          {index !== null && current && (
            <>
              <div
                data-slot="lightbox-photo"
                className="absolute inset-x-0 top-0 bottom-20 md:inset-x-24"
              >
                <Image
                  key={current}
                  src={current}
                  alt={`${title}, photo ${index + 1}`}
                  fill
                  sizes="(min-width: 768px) calc(100vw - 12rem), 100vw"
                  quality={80}
                  className="object-contain"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 flex h-20 items-center justify-center gap-4">
                <button
                  type="button"
                  aria-label="Previous photo"
                  onClick={() => step(-1)}
                  className={circleButton}
                >
                  <ChevronLeft aria-hidden className="size-5" />
                </button>
                <span className="meta min-w-16 text-center">
                  {index + 1} / {total}
                </span>
                <button
                  type="button"
                  aria-label="Next photo"
                  onClick={() => step(1)}
                  className={circleButton}
                >
                  <ChevronRight aria-hidden className="size-5" />
                </button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
