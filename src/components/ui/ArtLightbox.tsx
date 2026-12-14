"use client";

import Lightbox from "yet-another-react-lightbox";
import Captions from "yet-another-react-lightbox/plugins/captions";
import Counter from "yet-another-react-lightbox/plugins/counter";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/captions.css";
import "yet-another-react-lightbox/plugins/counter.css";
import type { Artwork } from "@/data/art";
import { getLenis } from "@/lib/scroll";

type Props = {
  artworks: Artwork[];
  index: number;
  onClose: () => void;
  calm: boolean;
  /** Scroll position to hold while the viewer is open and return to after. */
  returnTo: React.RefObject<number>;
};

function holdScroll(y: number) {
  window.scrollTo({ top: y, behavior: "instant" });
  getLenis()?.scrollTo(y, { immediate: true, force: true });
}

/** Full-screen viewer: swipe/arrow keys, pinch or scroll to zoom, Esc to close. */
export default function ArtLightbox({ artworks, index, onClose, calm, returnTo }: Props) {
  return (
    <Lightbox
      open={index >= 0}
      index={Math.max(0, index)}
      close={onClose}
      on={{
        entering: () => {
          holdScroll(returnTo.current);
          getLenis()?.stop();
        },
        entered: () => holdScroll(returnTo.current),
        exited: () => {
          getLenis()?.start();
          holdScroll(returnTo.current);
        },
      }}
      plugins={[Captions, Counter, Zoom]}
      slides={artworks.map((a) => ({
        src: a.src,
        width: a.width,
        height: a.height,
        alt: [a.title, a.medium, a.year].filter(Boolean).join(", "),
        title: a.title,
        description: [a.medium, a.year].filter(Boolean).join(" · "),
      }))}
      captions={{ descriptionTextAlign: "start", descriptionMaxLines: 2 }}
      counter={{ container: { style: { top: "unset", bottom: 0 } } }}
      zoom={{ maxZoomPixelRatio: 2.5, scrollToZoom: true }}
      animation={calm ? { fade: 0, swipe: 0 } : { fade: 350, swipe: 450 }}
      carousel={{ padding: "24px" }}
      controller={{ closeOnBackdropClick: true }}
      className="art-lightbox"
    />
  );
}
