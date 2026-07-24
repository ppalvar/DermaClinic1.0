import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import MultiLangInput from "../../shared/MultiLangInput";
import { uploadHomepageImage } from "../../../services/homepageService";
import type { SectionPayload, SectionType, MultiLang } from "../../../types";

const SECTION_TYPES: SectionType[] = ["Hero", "Welcome", "Cards", "Content"];

type SectionFormSetter = (field: keyof SectionPayload) => (val: string | boolean | MultiLang) => void;

interface SectionFormProps {
    form: SectionPayload;
    setF: SectionFormSetter;
    editingId: number | null;
    saving: boolean;
    formError: string | null;
    onSave: () => void;
    onCancel: () => void;
}

export default function SectionForm({
    form, setF, editingId, saving, formError, onSave, onCancel,
}: SectionFormProps) {
    const { t } = useTranslation();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [uploading, setUploading] = useState(false);
    const [uploadError, setUploadError] = useState<string | null>(null);

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setUploading(true);
        setUploadError(null);
        try {
            const base64 = await new Promise<string>((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = () => resolve((reader.result as string).split(",")[1] ?? "");
                reader.onerror = reject;
                reader.readAsDataURL(file);
            });
            const result = await uploadHomepageImage(base64, file.name, file.type);
            setF("imageUrl")(result.url);
        } catch {
            setUploadError(t("homepage.uploadError"));
        } finally {
            setUploading(false);
            if (fileInputRef.current) fileInputRef.current.value = "";
        }
    };

    return (
        <div className="bo-form-panel">
            <h3 className="bo-form-panel__title">
                {editingId !== null ? t("homepage.editSection") : t("homepage.newSection")}
            </h3>
            {formError && <p className="modal-box__error" role="alert">{formError}</p>}

            <div className="bo-form-row">
                <div className="form-group">
                    <label className="form-label">{t("homepage.fieldAdminLabel")} *</label>
                    <input
                        className={`form-input ${!form.adminLabel ? " form-input--error" : ""}`}
                        value={form.adminLabel}
                        onChange={(e) => setF("adminLabel")(e.target.value)}
                    />
                </div>
                <div className="form-group">
                    <label className="form-label">{t("homepage.fieldSectionType")} *</label>
                    <select
                        className="form-select"
                        value={form.sectionType}
                        onChange={(e) => setF("sectionType")(e.target.value as SectionType)}
                    >
                        {SECTION_TYPES.map((t2) => <option key={t2}>{t2}</option>)}
                    </select>
                </div>
            </div>

            <div className="bo-form-row">
                <MultiLangInput label={t("homepage.fieldEyebrow")} value={form.eyebrow} onChange={(v) => setF("eyebrow")(v)} />
                <MultiLangInput label={t("homepage.fieldTitle")} value={form.title} onChange={(v) => setF("title")(v)} />
            </div>
            <div className="bo-form-row">
                <MultiLangInput label={t("homepage.fieldBody")} value={form.body} onChange={(v) => setF("body")(v)} textarea />
                <MultiLangInput label={t("homepage.fieldSecondaryBody")} value={form.secondaryBody} onChange={(v) => setF("secondaryBody")(v)} textarea />
            </div>

            <div className="bo-form-row">
                <div className="form-group">
                    <label className="form-label">{t("homepage.fieldImageUrl")}</label>
                    <input
                        className="form-input"
                        value={form.imageUrl ?? ""}
                        onChange={(e) => setF("imageUrl")(e.target.value)}
                        placeholder={t("homepage.imageUrlPlaceholder")}
                    />
                    <div className="sf-image-upload-row">
                        <span className="sf-image-upload-or">{t("homepage.imageOrUpload")}</span>
                        <button
                            type="button"
                            className="btn btn--outline sf-image-upload-btn"
                            onClick={() => fileInputRef.current?.click()}
                            disabled={uploading}
                        >
                            {uploading ? t("homepage.imageUploading") : t("homepage.imageUploadBtn")}
                        </button>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            style={{ display: "none" }}
                            onChange={handleFileChange}
                        />
                    </div>
                    {uploadError && <p className="modal-box__error" role="alert">{uploadError}</p>}
                    {form.imageUrl && (
                        <img
                            src={form.imageUrl}
                            alt=""
                            className="sf-image-preview"
                            onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                        />
                    )}
                </div>
                <MultiLangInput label={t("homepage.fieldImageAlt")} value={form.imageAlt} onChange={(v) => setF("imageAlt")(v)} />
            </div>

            <div className="bo-form-row">
                <MultiLangInput label={t("homepage.fieldPrimaryLabel")} value={form.primaryLabel} onChange={(v) => setF("primaryLabel")(v)} />
                <div className="form-group">
                    <label className="form-label">{t("homepage.fieldPrimaryUrl")}</label>
                    <input
                        className="form-input"
                        value={form.primaryUrl ?? ""}
                        onChange={(e) => setF("primaryUrl")(e.target.value)}
                    />
                </div>
            </div>
            <div className="bo-form-row">
                <MultiLangInput label={t("homepage.fieldSecondaryLabel")} value={form.secondaryLabel} onChange={(v) => setF("secondaryLabel")(v)} />
                <div className="form-group">
                    <label className="form-label">{t("homepage.fieldSecondaryUrl")}</label>
                    <input
                        className="form-input"
                        value={form.secondaryUrl ?? ""}
                        onChange={(e) => setF("secondaryUrl")(e.target.value)}
                    />
                </div>
            </div>
            <div className="bo-form-row">
                <div className="form-group">
                    <label className="form-label">{t("homepage.fieldDisplayOrder")}</label>
                    <input
                        type="number"
                        className="form-input"
                        value={form.displayOrder}
                        onChange={(e) => setF("displayOrder")(e.target.value)}
                    />
                </div>
                <div className="form-group">
                    <label className="form-label">{t("homepage.fieldCssVariant")}</label>
                    <input
                        className="form-input"
                        value={form.cssVariant ?? ""}
                        onChange={(e) => setF("cssVariant")(e.target.value)}
                    />
                </div>
            </div>
            <label className="bo-form-panel__published-label">
                <input
                    type="checkbox"
                    checked={form.isPublished}
                    onChange={(e) => setF("isPublished")(e.target.checked)}
                />
                {t("homepage.fieldPublished")}
            </label>
            <div className="bo-form-panel__actions">
                <button className="btn btn--primary bo-form-panel__btn" onClick={onSave} disabled={saving || uploading}>
                    {editingId !== null ? t("homepage.saveChanges") : t("homepage.create")}
                </button>
                <button className="btn btn--outline bo-form-panel__btn" onClick={onCancel}>
                    {t("homepage.cancel")}
                </button>
            </div>
        </div>
    );
}