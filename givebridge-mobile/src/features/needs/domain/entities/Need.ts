export type NeedCategory =
    | "FOOD"
    | "EDUCATION"
    | "HEALTHCARE"
    | "CLOTHING"
    | "SHELTER"
    | "TRANSPORTATION"
    | "VOLUNTEERING"
    | "TECHNOLOGY"
    | "OTHER";

export type NeedUrgency =
    | "LOW"
    | "MEDIUM"
    | "HIGH"
    | "CRITICAL";

export type NeedStatus =
    | "DRAFT"
    | "PUBLISHED"
    | "PARTIALLY_FULFILLED"
    | "FULFILLED"
    | "CANCELLED";

export type NeedItem = {
    id: string;
    name: string;
    quantityNeeded: number;
    quantityFulfilled: number;
    unit: string | null;
};

export type Need = {
    id: string;
    title: string;
    description: string;
    category: NeedCategory;
    urgency: NeedUrgency;
    status: NeedStatus;
    createdByUserId: string;
    items: NeedItem[];
    locationName: string | null;
    latitude: number | null;
    longitude: number | null;
    createdAt: string;
    updatedAt: string;
};