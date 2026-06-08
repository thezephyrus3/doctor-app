// The wrapper Laravel sends when you use paginate()
export type PaginatedResponse<T> = {
    data: T[];
    meta: {
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
        from: number;
        to: number;
        path: string;
        links: {
            url: string | null;
            label: string;
            page: number | null;
            active: boolean;
        }[];
    };
    links: {
        first: string | null;
        last: string | null;
        prev: string | null;
        next: string | null;
    };
};