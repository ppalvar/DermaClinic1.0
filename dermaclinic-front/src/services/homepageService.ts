import api from './api';
import type {
    HomepageSection,
    SectionPayload,
    HomepageItem,
    ItemPayload,
    ItemPatchPayload,
} from '../types';

// Public (no auth)
export const getPublicSections = (): Promise<HomepageSection[]> =>
    api.get<HomepageSection[]>('/homepage/public').then((r) => r.data);

// Backoffice (auth)
export const getAllSections = (): Promise<HomepageSection[]> =>
    api.get<HomepageSection[]>('/homepage').then((r) => r.data);

export const createSection = (payload: SectionPayload): Promise<HomepageSection> =>
    api.post<HomepageSection>('/homepage', payload).then((r) => r.data);

export const updateSection = (
    id: number,
    payload: SectionPayload
): Promise<HomepageSection> =>
    api.put<HomepageSection>(`/homepage/${id}`, payload).then((r) => r.data);

export const deleteSection = (id: number): Promise<void> =>
    api.delete(`/homepage/${id}`).then(() => undefined);

export const addItem = (
    sectionId: number,
    payload: ItemPayload
): Promise<HomepageItem> =>
    api.post<HomepageItem>(`/homepage/${sectionId}/items`, payload).then((r) => r.data);

export const toggleItemPublished = (
    sectionId: number,
    itemId: number,
    isPublished: boolean
): Promise<HomepageItem> =>
    api
        .patch<HomepageItem>(`/homepage/${sectionId}/items/${itemId}`, { isPublished } satisfies ItemPatchPayload)
        .then((r) => r.data);

export const deleteItem = (sectionId: number, itemId: number): Promise<void> =>
    api.delete(`/homepage/${sectionId}/items/${itemId}`).then(() => undefined);
export const uploadHomepageImage = (
    base64Data: string,
    fileName: string,
    contentType: string
): Promise<{ url: string }> =>
    api.post<{ url: string }>('/homepage/upload-image', { base64Data, fileName, contentType }).then((r) => r.data);