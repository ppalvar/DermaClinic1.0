import { useState } from "react";

interface ExpandableImageProps {
    src: string;
    alt: string;
}

/**
 * Lightweight expandable image for form previews (no zoom/pan).
 * Used in NewVisitForm study attachments.
 */
export default function ExpandableImage({ src, alt }: ExpandableImageProps) {
    const [expanded, setExpanded] = useState(false);

    return (
        <>
            <div
                className="pf-img-thumb"
                onClick={() => setExpanded(true)}
                title="Click to expand"
            >
                <img src={src} alt={alt} />
            </div>
            {expanded && (
                <div
                    className="pf-img-overlay"
                    onClick={() => setExpanded(false)}
                >
                    <img src={src} alt={alt} />
                    <button
                        className="pf-img-overlay__close"
                        onClick={(e) => { e.stopPropagation(); setExpanded(false); }}
                        aria-label="Close"
                    >
                        x
                    </button>
                </div>
            )}
        </>
    );
}