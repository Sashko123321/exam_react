import { useMemo } from "react";
import { cn } from "../../../../helpers/cn";

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
    siblingCount?: number;
}

const avarageVal = (a: number, b: number) => Math.floor((a + b) / 2);

const Pagination = ({
                        currentPage,
                        totalPages,
                        onPageChange,
                        siblingCount = 1
                    }: PaginationProps) => {

    const paginationRange = useMemo(() => {
        const totalPageNumbers = siblingCount * 2 + 5;

        if (totalPageNumbers >= totalPages) {
            return Array.from({ length: totalPages }, (_, i) => i + 1);
        }

        const leftSiblingIndex = Math.max(currentPage - siblingCount, 1);
        const rightSiblingIndex = Math.min(currentPage + siblingCount, totalPages);

        const firstPage = 1;
        const lastPage = totalPages;

        const shouldLeftDots = leftSiblingIndex > 2;
        const shouldRightDots = rightSiblingIndex < totalPages - 1;

        if (!shouldLeftDots && shouldRightDots) {
            const leftRange = Array.from(
                { length: 3 + 2 * siblingCount },
                (_, i) => i + 1
            );
            return [
                ...leftRange,
                { isMiddleBtn: true, page: avarageVal(leftRange.length - 1, lastPage) },
                lastPage
            ];
        }

        if (shouldLeftDots && !shouldRightDots) {
            const rightRange = Array.from(
                { length: 3 + 2 * siblingCount },
                (_, i) => totalPages - (3 + 2 * siblingCount) + 1 + i
            );
            return [
                firstPage,
                { isMiddleBtn: true, page: avarageVal(firstPage, rightRange[0]) },
                ...rightRange
            ];
        }

        if (shouldLeftDots && shouldRightDots) {
            const middleRange = Array.from(
                { length: rightSiblingIndex - leftSiblingIndex + 1 },
                (_, i) => leftSiblingIndex + i
            );

            return [
                firstPage,
                { isMiddleBtn: true, page: avarageVal(firstPage, middleRange[0]) },
                ...middleRange,
                {
                    isMiddleBtn: true,
                    page: avarageVal(
                        middleRange[middleRange.length - 1],
                        lastPage
                    )
                },
                lastPage
            ];
        }

        return [];
    }, [currentPage, totalPages, siblingCount]);

    const baseButtonStyle = `
        px-3 py-1 rounded-full text-sm font-medium
        transition-all duration-200
        border border-transparent
        backdrop-blur-md
    `;

    const inactiveStyle = `
        bg-[var(--bg-color)] text-[var(--text-color)]
        hover:bg-[var(--hover-color)]
        shadow-md
    `;

    const activeStyle = `
        bg-blue-500 text-white shadow-lg
    `;

    const arrowStyle = `
        bg-[var(--bg-color)]
        text-[var(--text-color)]
        hover:bg-[var(--hover-color)]
        shadow-md
        disabled:opacity-50 disabled:cursor-not-allowed
    `;

    return (
        <div className="flex items-center justify-center gap-2 mt-10">

            <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className={cn(baseButtonStyle, arrowStyle)}
            >
                ←
            </button>

            {paginationRange.map((page, i) =>
                typeof page !== "number" && page?.isMiddleBtn ? (
                    <button
                        key={i}
                        onClick={() => onPageChange(page.page)}
                        className={cn(baseButtonStyle, inactiveStyle)}
                    >
                        ...
                    </button>
                ) : (
                    <button
                        key={i}
                        onClick={() => onPageChange(page as number)}
                        className={cn(
                            baseButtonStyle,
                            page === currentPage ? activeStyle : inactiveStyle
                        )}
                    >
                        {page as number}
                    </button>
                )
            )}

            <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className={cn(baseButtonStyle, arrowStyle)}
            >
                →
            </button>
        </div>
    );
};

export default Pagination;
