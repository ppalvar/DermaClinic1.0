import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
    getAllSections, createSection, updateSection, deleteSection,
    addItem, toggleItemPublished, deleteItem,
} from "../../services/homepageService";
import LoadingSpinner from "../../components/shared/LoadingSpinner";
import SectionForm from "../../components/backoffice/homepage/SectionForm";
import SectionTable from "../../components/backoffice/homepage/SectionTable";
import { usePageTitle } from "../../components/layout/BackofficeLayout";
import type {
    HomepageSection,
    SectionPayload,
    ItemPayload,
    MultiLang,
    HomepageItem,
} from "../../types";

const EMPTY_ML: MultiLang = { es: "", en: "", pt: "" };

const EMPTY_SECTION: SectionPayload = {
    adminLabel: "", sectionType: "Content", displayOrder: 10, isPublished: true,
    eyebrow: { ...EMPTY_ML }, title: { ...EMPTY_ML }, body: { ...EMPTY_ML },
    secondaryBody: { ...EMPTY_ML }, imageUrl: null, imageAlt: { ...EMPTY_ML },
    primaryLabel: { ...EMPTY_ML }, primaryUrl: null,
    secondaryLabel: { ...EMPTY_ML }, secondaryUrl: null, cssVariant: null,
};

const EMPTY_ITEM: ItemPayload = {
    itemType: "Card", displayOrder: 10, isPublished: true,
    label: { ...EMPTY_ML }, title: { ...EMPTY_ML }, body: { ...EMPTY_ML },
    imageUrl: null, imageAlt: { ...EMPTY_ML },
    ctaLabel: { ...EMPTY_ML }, ctaUrl: null, cssVariant: null,
};

type SectionFormSetter = (field: keyof SectionPayload) => (val: string | boolean | MultiLang) => void;

export default function HomepagePage() {
    const { t } = useTranslation();
    usePageTitle(t("homepage.pageTitle"), t("homepage.pageSubtitle"));

    const [loading, setLoading] = useState<boolean>(true);
    const [sections, setSections] = useState<HomepageSection[]>([]);
    const [showForm, setShowForm] = useState<boolean>(false);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [form, setForm] = useState<SectionPayload>(EMPTY_SECTION);
    const [itemForms, setItemForms] = useState<Record<number, ItemPayload>>({});
    const [expandedId, setExpandedId] = useState<number | null>(null);
    const [deletingId, setDeletingId] = useState<number | null>(null);
    const [saving, setSaving] = useState<boolean>(false);
    const [formError, setFormError] = useState<string | null>(null);

    const load = (): void => {
        setLoading(true);
        getAllSections().then(setSections).finally(() => setLoading(false));
    };
    useEffect(load, []);

    const setF: SectionFormSetter = (field) => (val) =>
        setForm((f) => ({ ...f, [field]: val }));

    const openAdd = (): void => {
        const maxOrder = sections.length ? Math.max(...sections.map((s) => s.displayOrder)) + 10 : 10;
        setForm({ ...EMPTY_SECTION, displayOrder: maxOrder });
        setEditingId(null);
        setFormError(null);
        setShowForm(true);
    };

    const openEdit = (section: HomepageSection): void => {
        setForm({
            adminLabel: section.adminLabel,
            sectionType: section.sectionType,
            displayOrder: section.displayOrder,
            isPublished: section.isPublished,
            eyebrow: section.eyebrow ?? { ...EMPTY_ML },
            title: section.title ?? { ...EMPTY_ML },
            body: section.body ?? { ...EMPTY_ML },
            secondaryBody: section.secondaryBody ?? { ...EMPTY_ML },
            imageUrl: section.imageUrl,
            imageAlt: section.imageAlt ?? { ...EMPTY_ML },
            primaryLabel: section.primaryLabel ?? { ...EMPTY_ML },
            primaryUrl: section.primaryUrl,
            secondaryLabel: section.secondaryLabel ?? { ...EMPTY_ML },
            secondaryUrl: section.secondaryUrl,
            cssVariant: section.cssVariant,
        });
        setEditingId(section.id);
        setFormError(null);
        setShowForm(true);
    };

    const saveSection = async (): Promise<void> => {
        if (!form.adminLabel || !form.sectionType) {
            setFormError(t("homepage.errorRequired"));
            return;
        }
        setSaving(true);
        try {
            if (editingId !== null) {
                await updateSection(editingId, form);
            } else {
                await createSection(form);
            }
            setShowForm(false);
            setEditingId(null);
            load();
        } catch (e) {
            setFormError(`${t("homepage.errorSave")}${(e as Error).message}`);
        } finally {
            setSaving(false);
        }
    };

    const togglePublish = async (section: HomepageSection): Promise<void> => {
        const { id, items, ...rest } = section;
        await updateSection(id, { ...rest, isPublished: !section.isPublished });
        load();
    };

    const confirmDeleteSection = async (id: number): Promise<void> => {
        await deleteSection(id);
        setDeletingId(null);
        setExpandedId(null);
        load();
    };

    const handleItemFieldChange = (
        sectionId: number,
        field: keyof ItemPayload,
        val: string | boolean | number | MultiLang
    ): void => {
        setItemForms((f) => ({
            ...f,
            [sectionId]: { ...(f[sectionId] ?? EMPTY_ITEM), [field]: val },
        }));
    };

    const handleAddItem = async (section: HomepageSection): Promise<void> => {
        const itemForm = itemForms[section.id] ?? { ...EMPTY_ITEM };
        await addItem(section.id, itemForm);
        setItemForms((f) => ({ ...f, [section.id]: { ...EMPTY_ITEM } }));
        load();
        setExpandedId(section.id);
    };

    const handleToggleItem = async (section: HomepageSection, item: HomepageItem): Promise<void> => {
        await toggleItemPublished(section.id, item.id, !item.isPublished);
        load();
        setExpandedId(section.id);
    };

    const handleDeleteItem = async (section: HomepageSection, itemId: number): Promise<void> => {
        await deleteItem(section.id, itemId);
        load();
        setExpandedId(section.id);
    };

    if (loading) return <LoadingSpinner message={t("homepage.loading")} />;

    return (
        <div className="bo-card">
            <div className="bo-card__header">
                <h2 className="bo-card__title">{t("homepage.cardTitle")}</h2>
                <button
                    className="btn btn--primary"
                    style={{ fontSize: "var(--text-xs)", padding: "0.45rem 1.1rem" }}
                    onClick={openAdd}
                >
                    {t("homepage.addSection")}
                </button>
            </div>

            {showForm && (
                <SectionForm
                    form={form}
                    setF={setF}
                    editingId={editingId}
                    saving={saving}
                    formError={formError}
                    onSave={saveSection}
                    onCancel={() => setShowForm(false)}
                />
            )}

            <SectionTable
                sections={sections}
                expandedId={expandedId}
                deletingId={deletingId}
                itemForms={itemForms}
                onToggleExpand={(id) => setExpandedId(expandedId === id ? null : id)}
                onEdit={openEdit}
                onTogglePublish={togglePublish}
                onDeleteRequest={(id) => setDeletingId(id)}
                onDeleteConfirm={confirmDeleteSection}
                onDeleteCancel={() => setDeletingId(null)}
                onItemFieldChange={handleItemFieldChange}
                onAddItem={handleAddItem}
                onToggleItem={handleToggleItem}
                onDeleteItem={handleDeleteItem}
            />
        </div>
    );
}