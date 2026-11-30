import { useCallback, useEffect, useMemo, useState } from 'react';
import { getBook, priceFor } from '../data/books';
const STORAGE_KEY = 'folio-cart-v1';
const FREE_SHIPPING_AT = 40;
const SHIPPING_FEE = 4.95;
function loadLines() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw)
            return [];
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed))
            return [];
        return parsed.filter((line) => typeof line === 'object' &&
            line !== null &&
            typeof line.bookId === 'string' &&
            typeof line.qty === 'number' &&
            ['Hardcover', 'Paperback', 'eBook'].includes(line.format));
    }
    catch {
        return [];
    }
}
export function useCart() {
    const [lines, setLines] = useState(loadLines);
    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
        }
        catch {
            /* storage unavailable — cart still works for this session */
        }
    }, [lines]);
    const add = useCallback((bookId, format = 'Hardcover', qty = 1) => {
        setLines((prev) => {
            const index = prev.findIndex((line) => line.bookId === bookId && line.format === format);
            if (index >= 0) {
                const next = [...prev];
                next[index] = { ...next[index], qty: Math.min(9, next[index].qty + qty) };
                return next;
            }
            return [...prev, { bookId, format, qty: Math.min(9, qty) }];
        });
    }, []);
    const setQty = useCallback((bookId, format, qty) => {
        setLines((prev) => {
            if (qty <= 0)
                return prev.filter((line) => !(line.bookId === bookId && line.format === format));
            return prev.map((line) => line.bookId === bookId && line.format === format ? { ...line, qty: Math.min(9, qty) } : line);
        });
    }, []);
    const remove = useCallback((bookId, format) => {
        setLines((prev) => prev.filter((line) => !(line.bookId === bookId && line.format === format)));
    }, []);
    const clear = useCallback(() => setLines([]), []);
    const count = useMemo(() => lines.reduce((sum, line) => sum + line.qty, 0), [lines]);
    const subtotal = useMemo(() => lines.reduce((sum, line) => {
        const book = getBook(line.bookId);
        return book ? sum + priceFor(book, line.format) * line.qty : sum;
    }, 0), [lines]);
    const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_AT ? 0 : SHIPPING_FEE;
    const total = subtotal + shipping;
    return { lines, add, setQty, remove, clear, count, subtotal, shipping, total, freeShippingAt: FREE_SHIPPING_AT };
}
