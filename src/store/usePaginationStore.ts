import { create } from "zustand";

interface PaginationState {
    currentPage: number;
    pageSize: number;
    setPage: (page: number) => void;
    nextPage: () => void;
    prevPage: () => void;
    setPageSize: (size: number) => void;
    reset: () => void;
}

export const usePaginationStore = create<PaginationState>((set) => ({
    currentPage: 1,
    pageSize: 20,

    setPage: (page) =>
        set(() => ({
            currentPage: page,
        })),

    nextPage: () =>
        set((state) => ({
            currentPage: state.currentPage + 1,
        })),

    prevPage: () =>
        set((state) => ({
            currentPage: Math.max(1, state.currentPage - 1),
        })),

    setPageSize: (size) =>
        set(() => ({
            pageSize: size,
            currentPage: 1, // при зміні pageSize скидаємо на першу сторінку
        })),

    reset: () =>
        set(() => ({
            currentPage: 1,
        })),
}));