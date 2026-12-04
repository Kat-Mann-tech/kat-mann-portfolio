import { useEffect, useRef } from "react";
import {
  FiX,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

import "./ScreenshotLightbox.css";

function ScreenshotLightbox({
  selectedImage,
  onClose,
  images = [],
  onImageChange,
}) {
  const dialogRef = useRef(null);

  const currentIndex = images.findIndex(
    (item) => item.image === selectedImage?.image
  );

  const hasGallery =
    images.length > 1 &&
    currentIndex !== -1 &&
    typeof onImageChange === "function";

  useEffect(() => {
    const dialog = dialogRef.current;

    if (selectedImage && dialog && !dialog.open) {
      dialog.showModal();
    }
  }, [selectedImage]);

  const closeImage = () => {
    dialogRef.current?.close();
  };

  const changeImage = (direction) => {
    if (!hasGallery) return;

    const nextIndex =
      (currentIndex + direction + images.length) %
      images.length;

    onImageChange(images[nextIndex]);
  };

  return (
    <dialog
      ref={dialogRef}
      className="screenshot-dialog"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          closeImage();
        }
      }}
      onKeyDown={(event) => {
        if (!hasGallery) return;

        if (event.key === "ArrowLeft") {
          event.preventDefault();
          changeImage(-1);
        }

        if (event.key === "ArrowRight") {
          event.preventDefault();
          changeImage(1);
        }
      }}
      aria-label="Enlarged project image"
    >
      {selectedImage && (
        <>
          <button
            type="button"
            className="screenshot-dialog-close"
            onClick={closeImage}
            aria-label="Close enlarged image"
            autoFocus
          >
            <FiX aria-hidden="true" />
          </button>

          {hasGallery && (
            <>
              <button
                type="button"
                className="screenshot-gallery-arrow screenshot-gallery-prev"
                onClick={() => changeImage(-1)}
                aria-label="Previous image"
              >
                <FiChevronLeft aria-hidden="true" />
              </button>

              <button
                type="button"
                className="screenshot-gallery-arrow screenshot-gallery-next"
                onClick={() => changeImage(1)}
                aria-label="Next image"
              >
                <FiChevronRight aria-hidden="true" />
              </button>
            </>
          )}

          <figure className="screenshot-dialog-content">
            <img
              src={selectedImage.image}
              alt={selectedImage.alt || selectedImage.caption}
            />

            <figcaption aria-live="polite">
              {selectedImage.caption}
            </figcaption>
          </figure>
        </>
      )}
    </dialog>
  );
}

export default ScreenshotLightbox;