import { Fragment } from "react";
import { useTranslation } from "react-i18next";
import ItemSubPanel from "./ItemSubPanel";
import type { HomepageSection, HomepageItem, ItemPayload } from "../../../types";

const EMPTY_ITEM: ItemPayload = {
    itemType: "Card", displayOrder: 10, isPublished: true,
    label: { es: "", en: "", pt: "" }, title: { es: "", en: "", pt: "" },
    body: { es: "", en: "", pt: "" }, imageUrl: null,
    imageAlt: { es: "", en: "", pt: "" }, ctaLabel: { es: "", en: "", pt: "" },
    ctaUrl: null, cssVariant: null,
};

interface SectionTableProps {
    sections: HomepageSection[];
    expandedId: number | null;
    deletingId: number | null;
    itemForms: Record<number, ItemPayload>;
    onToggleExpand: (id: number) => void;
    onEdit: (section: HomepageSection) => void;
    onTogglePublish: (section: HomepageSection) => void;
    onDeleteRequest: (id: number) => void;
    onDeleteConfirm: (id: number) => void;
    onDeleteCancel: () => void;
    onItemFieldChange: (sectionId: number, field: keyof ItemPayload, val: string | boolean | number | import("../../../types").MultiLang) => void;
    onAddItem: (section: HomepageSection) => void;
    onToggleItem: (section: HomepageSection, item: HomepageItem) => void;
    onDeleteItem: (section: HomepageSection, itemId: number) => void;
}

export default function SectionTable({
    sections,
    expandedId,
    deletingId,
    itemForms,
    onToggleExpand,
    onEdit,
    onTogglePublish,
    onDeleteRequest,
    onDeleteConfirm,
    onDeleteCancel,
    onItemFieldChange,
    onAddItem,
    onToggleItem,
    onDeleteItem,
}: SectionTableProps) {
    const { t } = useTranslation();

    return (
        <div className="bo-table-wrap">
            <table className="bo-table">
                <thead>
                    <tr>
                        <th>{t("homepage.colOrder")}</th>
                        <th>{t("homepage.colLabel")}</th>
                        <th>{t("homepage.colType")}</th>
                        <th>{t("homepage.colTitle")}</th>
                        <th>{t("homepage.colStatus")}</th>
                        <th>{t("homepage.colItems")}</th>
                        <th>{t("homepage.colActions")}</th>
                    </tr>
                </thead>
                <tbody>
                    {sections.length === 0 ? (
                        <tr>
                            <td colSpan={7}>
                                <div className="bo-empty">{t("homepage.noSections")}</div>
                            </td>
                        </tr>
                    ) : (
                        sections.map((section) => {
                            const titleText = section.title?.es || section.title?.en || "";
                            return (
                                <Fragment key={section.id}>
                                    <tr>
                                        <td>{section.displayOrder}</td>
                                        <td><strong>{section.adminLabel}</strong></td>
                                        <td>{section.sectionType}</td>
                                        <td>{titleText}</td>
                                        <td>
                                            <span className={`bo-badge ${section.isPublished ? "bo-badge--active" : "bo-badge--inactive"}`}>
                                                {section.isPublished ? t("homepage.published") : t("homepage.draft")}
                                            </span>
                                        </td>
                                        <td>{section.items?.length ?? 0}</td>
                                        <td>
                                            <div className="bo-actions">
                                                <button
                                                    className="bo-btn-icon bo-btn-icon--primary"
                                                    title={t("homepage.colItems")}
                                                    onClick={() => onToggleExpand(section.id)}
                                                >
                                                    <i className={`bi bi-${expandedId === section.id ? "dash" : "plus"}`}></i>
                                                </button>
                                                <button
                                                    className="bo-btn-icon bo-btn-icon--primary"
                                                    title={t("homepage.actionEdit")}
                                                    onClick={() => onEdit(section)}
                                                >
                                                    <i className="bi bi-pencil"></i>
                                                </button>
                                                <button
                                                    className="bo-btn-icon"
                                                    title={section.isPublished ? t("homepage.actionHide") : t("homepage.actionShow")}
                                                    onClick={() => onTogglePublish(section)}
                                                >
                                                    <i className={`bi bi-eye${!section.isPublished ? "" : "-slash"}`}></i>
                                                </button>
                                                {deletingId === section.id ? (
                                                    <>
                                                        <button className="bo-btn-icon bo-btn-icon--danger" onClick={() => onDeleteConfirm(section.id)}>
                                                            {t("homepage.confirmYes")}
                                                        </button>
                                                        <button className="bo-btn-icon" onClick={onDeleteCancel}>
                                                            {t("homepage.confirmNo")}
                                                        </button>
                                                    </>
                                                ) : (
                                                    <button className="bo-btn-icon bo-btn-icon--danger" onClick={() => onDeleteRequest(section.id)}>
                                                        <i className="bi bi-trash"></i>
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                    {expandedId === section.id && (
                                        <ItemSubPanel
                                            key={`${section.id}-items`}
                                            section={section}
                                            itemForm={itemForms[section.id] ?? EMPTY_ITEM}
                                            onItemFieldChange={(field, val) => onItemFieldChange(section.id, field, val)}
                                            onAddItem={() => onAddItem(section)}
                                            onToggleItem={(item) => onToggleItem(section, item)}
                                            onDeleteItem={(itemId) => onDeleteItem(section, itemId)}
                                        />
                                    )}
                                </Fragment>
                            );
                        })
                    )}
                </tbody>
            </table>
        </div>
    );
}