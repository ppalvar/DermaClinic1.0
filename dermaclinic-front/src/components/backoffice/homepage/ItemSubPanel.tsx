import { useTranslation } from "react-i18next";
import MultiLangInput from "../../shared/MultiLangInput";
import type { HomepageSection, HomepageItem, ItemPayload, ItemType } from "../../../types";

const ITEM_TYPES: ItemType[] = ["Card", "Stat", "Feature"];

interface ItemSubPanelProps {
    section: HomepageSection;
    itemForm: ItemPayload;
    onItemFieldChange: (field: keyof ItemPayload, val: string | boolean | number | import("../../../types").MultiLang) => void;
    onAddItem: () => void;
    onToggleItem: (item: HomepageItem) => void;
    onDeleteItem: (itemId: number) => void;
}

export default function ItemSubPanel({
    section,
    itemForm,
    onItemFieldChange,
    onAddItem,
    onToggleItem,
    onDeleteItem,
}: ItemSubPanelProps) {
    const { t } = useTranslation();

    return (
        <tr className="bo-detail-row">
            <td colSpan={7}>
                <div className="bo-detail-grid">
                    <div className="form-group">
                        <label className="form-label">{t("homepage.itemFieldType")}</label>
                        <select
                            className="form-select"
                            value={itemForm.itemType}
                            onChange={(e) => onItemFieldChange("itemType", e.target.value as ItemType)}
                        >
                            {ITEM_TYPES.map((o) => <option key={o}>{o}</option>)}
                        </select>
                    </div>
                    <div className="form-group">
                        <label className="form-label">{t("homepage.itemFieldOrder")}</label>
                        <input
                            type="number"
                            className="form-input"
                            value={itemForm.displayOrder}
                            onChange={(e) => onItemFieldChange("displayOrder", Number(e.target.value))}
                        />
                    </div>
                    <MultiLangInput
                        label={t("homepage.itemFieldLabel")}
                        value={itemForm.label}
                        onChange={(v) => onItemFieldChange("label", v)}
                    />
                    <MultiLangInput
                        label={t("homepage.itemFieldTitle")}
                        value={itemForm.title}
                        onChange={(v) => onItemFieldChange("title", v)}
                    />
                    <MultiLangInput
                        label={t("homepage.itemFieldBody")}
                        value={itemForm.body}
                        onChange={(v) => onItemFieldChange("body", v)}
                        textarea
                        rows={2}
                    />
                    <div className="form-group">
                        <label className="form-label">{t("homepage.itemFieldImageUrl")}</label>
                        <input
                            className="form-input"
                            value={itemForm.imageUrl ?? ""}
                            onChange={(e) => onItemFieldChange("imageUrl", e.target.value)}
                        />
                    </div>
                    <div className="form-group" style={{ justifyContent: "flex-end" }}>
                        <button
                            className="btn btn--primary"
                            style={{ fontSize: "var(--text-xs)" }}
                            onClick={onAddItem}
                        >
                            {t("homepage.addItem")}
                        </button>
                    </div>
                </div>

                <table className="bo-table" style={{ marginTop: "var(--space-sm)" }}>
                    <thead>
                        <tr>
                            <th>{t("homepage.itemColOrder")}</th>
                            <th>{t("homepage.itemColType")}</th>
                            <th>{t("homepage.itemColLabel")}</th>
                            <th>{t("homepage.itemColTitle")}</th>
                            <th>{t("homepage.itemColStatus")}</th>
                            <th>{t("homepage.itemColActions")}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {[...(section.items ?? [])]
                            .sort((a, b) => a.displayOrder - b.displayOrder)
                            .map((item) => (
                                <tr key={item.id}>
                                    <td>{item.displayOrder}</td>
                                    <td>{item.itemType}</td>
                                    <td>{item.label?.es ?? ""}</td>
                                    <td>{item.title?.es ?? ""}</td>
                                    <td>{item.isPublished ? t("homepage.published") : t("homepage.draft")}</td>
                                    <td>
                                        <button
                                            className="bo-btn-icon"
                                            title={item.isPublished ? t("homepage.itemActionHide") : t("homepage.itemActionShow")}
                                            onClick={() => onToggleItem(item)}
                                        >
                                            {item.isPublished ? t("homepage.itemActionHide") : t("homepage.itemActionShow")}
                                        </button>
                                        <button
                                            className="bo-btn-icon bo-btn-icon--danger"
                                            title={t("homepage.itemActionDel")}
                                            onClick={() => onDeleteItem(item.id)}
                                        >
                                            {t("homepage.itemActionDel")}
                                        </button>
                                    </td>
                                </tr>
                            ))}
                    </tbody>
                </table>
            </td>
        </tr>
    );
}