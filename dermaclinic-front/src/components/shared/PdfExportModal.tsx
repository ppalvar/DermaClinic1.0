import { useEffect } from "react";
import { useTranslation } from "react-i18next";

interface PdfExportModalProps {
    open: boolean;
    code: string;
    loading: boolean;
    error: string | null;
    onCodeChange: (value: string) => void;
    onDownload: () => void;
    onClose: () => void;
}

export default function PdfExportModal({
    open,
    code,
    loading,
    error,
    onCodeChange,
    onDownload,
    onClose
}: PdfExportModalProps) {
    const { t } = useTranslation();

    useEffect(() => {
        if (!open) return;

        const handler = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                onClose();
            }
        };

        document.addEventListener("keydown", handler);

        return () => {
            document.removeEventListener("keydown", handler);
        };
    }, [open, onClose]);

    if (!open) return null;

    return (
        <div className="pdf-modal-backdrop" onClick={onClose}>
            <div
                className="pdf-modal"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    className="pdf-modal__close"
                    onClick={onClose}
                >
                    ✕
                </button>

                <div className="pdf-modal__icon">
                    <i className="bi bi-file-earmark-text"></i>
                </div>

                <h2 className="pdf-modal__title">
                    {t("nav.myClinicalHistory")}
                </h2>

                <p className="pdf-modal__subtitle">
                    {t("nav.pdfPanelLabel")}
                </p>

                <input
                    className="pdf-modal__input"
                    type="text"
                    placeholder={t("nav.pdfCodePlaceholder")}
                    value={code}
                    onChange={(e) => onCodeChange(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            onDownload();
                        }
                    }}
                    autoFocus
                />

                {error && (
                    <p className="pdf-modal__error">
                        {error}
                    </p>
                )}

                <div className="pdf-modal__actions">
                    <button
                        className="btn btn--outline"
                        onClick={onClose}
                    >
                        {t("nav.pdfCancel")}
                    </button>

                    <button
                        className="btn btn--primary"
                        onClick={onDownload}
                        disabled={loading}
                    >
                        {loading
                            ? t("nav.pdfDownloading")
                            : t("nav.pdfDownload")}
                    </button>
                </div>
            </div>
        </div>
    );
}