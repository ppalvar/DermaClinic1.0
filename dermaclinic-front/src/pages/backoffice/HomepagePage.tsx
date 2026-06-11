import { useEffect, useState } from 'react';
import {
    getAllSections, createSection, updateSection, deleteSection,
    addItem, toggleItemPublished, deleteItem,
} from '../../services/homepageService';
import LoadingSpinner from '../../components/shared/LoadingSpinner';
import MultiLangInput from '../../components/shared/MultiLangInput';
import { usePageTitle } from '../../components/layout/BackofficeLayout';
import type {
    HomepageSection,
    SectionPayload,
    ItemPayload,
    SectionType,
    ItemType,
    MultiLang,
    HomepageItem,
} from '../../types';

// ---------------------------------------------------------------------------
// Default form states
// ---------------------------------------------------------------------------

const EMPTY_ML: MultiLang = { es: '', en: '', pt: '' };

const EMPTY_SECTION: SectionPayload = {
    adminLabel: '', sectionType: 'Content', displayOrder: 10, isPublished: true,
    eyebrow: { ...EMPTY_ML }, title: { ...EMPTY_ML }, body: { ...EMPTY_ML },
    secondaryBody: { ...EMPTY_ML }, imageUrl: null, imageAlt: { ...EMPTY_ML },
    primaryLabel: { ...EMPTY_ML }, primaryUrl: null,
    secondaryLabel: { ...EMPTY_ML }, secondaryUrl: null, cssVariant: null,
};

const EMPTY_ITEM: ItemPayload = {
    itemType: 'Card', displayOrder: 10, isPublished: true,
    label: { ...EMPTY_ML }, title: { ...EMPTY_ML }, body: { ...EMPTY_ML },
    imageUrl: null, imageAlt: { ...EMPTY_ML },
    ctaLabel: { ...EMPTY_ML }, ctaUrl: null, cssVariant: null,
};

// ---------------------------------------------------------------------------
// Helpers for form field setters
// ---------------------------------------------------------------------------

type SectionFormSetter = (
    field: keyof SectionPayload
) => (val: string | boolean | MultiLang) => void;

type ItemFormSetter = (
    sectionId: number,
    field: keyof ItemPayload
) => (val: string | boolean | number | MultiLang) => void;

export default function HomepagePage() {
    usePageTitle('Homepage', 'Create, edit, order and publish homepage sections');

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
        const maxOrder = sections.length
            ? Math.max(...sections.map((s) => s.displayOrder)) + 10
            : 10;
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
            setFormError('Admin label and section type are required.');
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
            setFormError(`Could not save: ${(e as Error).message}`);
        } finally {
            setSaving(false);
        }
    };

    const togglePublish = async (section: HomepageSection): Promise<void> => {
        // Build a full SectionPayload from the existing section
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

    // ---------------------------------------------------------------------------
    // Item helpers
    // ---------------------------------------------------------------------------

    const getItemForm = (sectionId: number): ItemPayload =>
        itemForms[sectionId] ?? { ...EMPTY_ITEM };

    const setItemField: ItemFormSetter = (sectionId, field) => (val) =>
        setItemForms((f) => ({
            ...f,
            [sectionId]: { ...(f[sectionId] ?? EMPTY_ITEM), [field]: val },
        }));

    const handleAddItem = async (section: HomepageSection): Promise<void> => {
        const itemForm = getItemForm(section.id);
        await addItem(section.id, itemForm);
        setItemForms((f) => ({ ...f, [section.id]: { ...EMPTY_ITEM } }));
        load();
        setExpandedId(section.id);
    };

    const handleToggleItem = async (
        section: HomepageSection,
        item: HomepageItem
    ): Promise<void> => {
        await toggleItemPublished(section.id, item.id, !item.isPublished);
        load();
        setExpandedId(section.id);
    };

    const handleDeleteItem = async (
        section: HomepageSection,
        itemId: number
    ): Promise<void> => {
        await deleteItem(section.id, itemId);
        load();
        setExpandedId(section.id);
    };

    if (loading) return <LoadingSpinner message="Loading homepage sections…" />;

    const sectionTypes: SectionType[] = ['Hero', 'Welcome', 'Cards', 'Content'];
    const itemTypes: ItemType[] = ['Card', 'Stat', 'Feature'];

    return (
        <div className="bo-card">
            <div className="bo-card__header">
                <h2 className="bo-card__title">Homepage Sections</h2>
                <button
                    className="btn btn--primary"
                    style={{ fontSize: 'var(--text-xs)', padding: '0.45rem 1.1rem' }}
                    onClick={openAdd}
                >
                    + Add Section
                </button>
            </div>

            {/* Section form */}
            {showForm && (
                <div className="bo-form-panel">
                    <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-base)', color: 'var(--color-primary)', margin: 0 }}>
                        {editingId !== null ? 'Edit Section' : 'New Section'}
                    </h3>
                    {formError && <p className="modal-box__error" role="alert">{formError}</p>}

                    <div className="bo-form-row">
                        <div className="form-group">
                            <label className="form-label">Admin Label *</label>
                            <input
                                className={`form-input${!form.adminLabel ? ' form-input--error' : ''}`}
                                value={form.adminLabel}
                                onChange={(e) => setF('adminLabel')(e.target.value)}
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Section Type *</label>
                            <select
                                className="form-select"
                                value={form.sectionType}
                                onChange={(e) => setF('sectionType')(e.target.value as SectionType)}
                            >
                                {sectionTypes.map((t) => <option key={t}>{t}</option>)}
                            </select>
                        </div>
                    </div>

                    <div className="bo-form-row">
                        <MultiLangInput label="Eyebrow" value={form.eyebrow} onChange={(v) => setF('eyebrow')(v)} />
                        <MultiLangInput label="Title" value={form.title} onChange={(v) => setF('title')(v)} />
                    </div>
                    <div className="bo-form-row">
                        <MultiLangInput label="Body" value={form.body} onChange={(v) => setF('body')(v)} textarea />
                        <MultiLangInput label="Secondary Body" value={form.secondaryBody} onChange={(v) => setF('secondaryBody')(v)} textarea />
                    </div>
                    <div className="bo-form-row">
                        <div className="form-group">
                            <label className="form-label">Image URL</label>
                            <input
                                className="form-input"
                                value={form.imageUrl ?? ''}
                                onChange={(e) => setF('imageUrl')(e.target.value)}
                            />
                        </div>
                        <MultiLangInput label="Image Alt" value={form.imageAlt} onChange={(v) => setF('imageAlt')(v)} />
                    </div>
                    <div className="bo-form-row">
                        <MultiLangInput label="Primary Label" value={form.primaryLabel} onChange={(v) => setF('primaryLabel')(v)} />
                        <div className="form-group">
                            <label className="form-label">Primary URL</label>
                            <input
                                className="form-input"
                                value={form.primaryUrl ?? ''}
                                onChange={(e) => setF('primaryUrl')(e.target.value)}
                            />
                        </div>
                    </div>
                    <div className="bo-form-row">
                        <MultiLangInput label="Secondary Label" value={form.secondaryLabel} onChange={(v) => setF('secondaryLabel')(v)} />
                        <div className="form-group">
                            <label className="form-label">Secondary URL</label>
                            <input
                                className="form-input"
                                value={form.secondaryUrl ?? ''}
                                onChange={(e) => setF('secondaryUrl')(e.target.value)}
                            />
                        </div>
                    </div>
                    <div className="bo-form-row">
                        <div className="form-group">
                            <label className="form-label">Display Order</label>
                            <input
                                type="number"
                                className="form-input"
                                value={form.displayOrder}
                                onChange={(e) => setF('displayOrder')(e.target.value)}
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">CSS Variant</label>
                            <input
                                className="form-input"
                                value={form.cssVariant ?? ''}
                                onChange={(e) => setF('cssVariant')(e.target.value)}
                            />
                        </div>
                    </div>
                    <label style={{ fontFamily: 'var(--font-ui)', fontSize: 'var(--text-xs)', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                        <input
                            type="checkbox"
                            checked={form.isPublished}
                            onChange={(e) => setF('isPublished')(e.target.checked)}
                        />
                        Published
                    </label>
                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-xs)' }}>
                        <button
                            className="btn btn--primary"
                            onClick={saveSection}
                            disabled={saving}
                            style={{ fontSize: 'var(--text-xs)' }}
                        >
                            {editingId !== null ? 'Save Changes' : 'Create'}
                        </button>
                        <button
                            className="btn btn--outline"
                            onClick={() => setShowForm(false)}
                            style={{ fontSize: 'var(--text-xs)' }}
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            )}

            {/* Sections table */}
            <div className="bo-table-wrap">
                <table className="bo-table">
                    <thead>
                        <tr>
                            <th>Order</th><th>Label</th><th>Type</th><th>Title</th>
                            <th>Status</th><th>Items</th><th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {sections.length === 0 ? (
                            <tr>
                                <td colSpan={7}>
                                    <div className="bo-empty">No homepage sections found.</div>
                                </td>
                            </tr>
                        ) : sections.map((section) => {
                            const titleText = section.title?.es || section.title?.en || '';
                            return (
                                <>
                                    <tr key={section.id}>
                                        <td>{section.displayOrder}</td>
                                        <td><strong>{section.adminLabel}</strong></td>
                                        <td>{section.sectionType}</td>
                                        <td>{titleText}</td>
                                        <td>
                                            <span className={`bo-badge ${section.isPublished ? 'bo-badge--active' : 'bo-badge--inactive'}`}>
                                                {section.isPublished ? 'Published' : 'Draft'}
                                            </span>
                                        </td>
                                        <td>{section.items?.length ?? 0}</td>
                                        <td>
                                            <div className="bo-actions">
                                                <button
                                                    className="bo-btn-icon bo-btn-icon--primary"
                                                    title="Items"
                                                    onClick={() => setExpandedId(expandedId === section.id ? null : section.id)}
                                                >
                                                    {expandedId === section.id ? '−' : '+'}
                                                </button>
                                                <button
                                                    className="bo-btn-icon bo-btn-icon--primary"
                                                    title="Edit"
                                                    onClick={() => openEdit(section)}
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    className="bo-btn-icon"
                                                    title="Toggle publish"
                                                    onClick={() => togglePublish(section)}
                                                >
                                                    {section.isPublished ? 'Hide' : 'Show'}
                                                </button>
                                                {deletingId === section.id ? (
                                                    <>
                                                        <button className="bo-btn-icon bo-btn-icon--danger" onClick={() => confirmDeleteSection(section.id)}>Yes</button>
                                                        <button className="bo-btn-icon" onClick={() => setDeletingId(null)}>No</button>
                                                    </>
                                                ) : (
                                                    <button className="bo-btn-icon bo-btn-icon--danger" onClick={() => setDeletingId(section.id)}>Del</button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>

                                    {/* Items sub-panel */}
                                    {expandedId === section.id && (
                                        <tr key={`${section.id}-items`} className="bo-detail-row">
                                            <td colSpan={7}>
                                                {/* Add item form */}
                                                <div className="bo-detail-grid">
                                                    <div className="form-group">
                                                        <label className="form-label">Item Type</label>
                                                        <select
                                                            className="form-select"
                                                            value={getItemForm(section.id).itemType}
                                                            onChange={(e) =>
                                                                setItemField(section.id, 'itemType')(e.target.value as ItemType)
                                                            }
                                                        >
                                                            {itemTypes.map((o) => <option key={o}>{o}</option>)}
                                                        </select>
                                                    </div>
                                                    <div className="form-group">
                                                        <label className="form-label">Order</label>
                                                        <input
                                                            type="number"
                                                            className="form-input"
                                                            value={getItemForm(section.id).displayOrder}
                                                            onChange={(e) =>
                                                                setItemField(section.id, 'displayOrder')(Number(e.target.value))
                                                            }
                                                        />
                                                    </div>
                                                    <MultiLangInput
                                                        label="Label"
                                                        value={getItemForm(section.id).label}
                                                        onChange={(v) => setItemField(section.id, 'label')(v)}
                                                    />
                                                    <MultiLangInput
                                                        label="Title"
                                                        value={getItemForm(section.id).title}
                                                        onChange={(v) => setItemField(section.id, 'title')(v)}
                                                    />
                                                    <MultiLangInput
                                                        label="Body"
                                                        value={getItemForm(section.id).body}
                                                        onChange={(v) => setItemField(section.id, 'body')(v)}
                                                        textarea
                                                        rows={2}
                                                    />
                                                    <div className="form-group">
                                                        <label className="form-label">Image URL</label>
                                                        <input
                                                            className="form-input"
                                                            value={getItemForm(section.id).imageUrl ?? ''}
                                                            onChange={(e) =>
                                                                setItemField(section.id, 'imageUrl')(e.target.value)
                                                            }
                                                        />
                                                    </div>
                                                    <div className="form-group" style={{ justifyContent: 'flex-end' }}>
                                                        <button
                                                            className="btn btn--primary"
                                                            style={{ fontSize: 'var(--text-xs)' }}
                                                            onClick={() => handleAddItem(section)}
                                                        >
                                                            Add Item
                                                        </button>
                                                    </div>
                                                </div>

                                                {/* Existing items */}
                                                <table className="bo-table" style={{ marginTop: 'var(--space-sm)' }}>
                                                    <thead>
                                                        <tr>
                                                            <th>Order</th><th>Type</th><th>Label</th>
                                                            <th>Title</th><th>Status</th><th>Actions</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {[...(section.items ?? [])]
                                                            .sort((a, b) => a.displayOrder - b.displayOrder)
                                                            .map((item) => (
                                                                <tr key={item.id}>
                                                                    <td>{item.displayOrder}</td>
                                                                    <td>{item.itemType}</td>
                                                                    <td>{item.label?.es ?? ''}</td>
                                                                    <td>{item.title?.es ?? ''}</td>
                                                                    <td>{item.isPublished ? 'Published' : 'Draft'}</td>
                                                                    <td>
                                                                        <button
                                                                            className="bo-btn-icon"
                                                                            title="Toggle publish"
                                                                            onClick={() => handleToggleItem(section, item)}
                                                                        >
                                                                            {item.isPublished ? 'Hide' : 'Show'}
                                                                        </button>
                                                                        <button
                                                                            className="bo-btn-icon bo-btn-icon--danger"
                                                                            title="Delete"
                                                                            onClick={() => handleDeleteItem(section, item.id)}
                                                                        >
                                                                            Del
                                                                        </button>
                                                                    </td>
                                                                </tr>
                                                            ))}
                                                    </tbody>
                                                </table>
                                            </td>
                                        </tr>
                                    )}
                                </>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}