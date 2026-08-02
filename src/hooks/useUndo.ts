import { useCallback, useState } from "react";

export const useUndo = <T,>(initialValue: T) => {
    const [past, setPast] = useState<T[]>([]);
    const [present, setPresent] = useState<T>(initialValue);

    const update = useCallback((valueOrUpdater: T | ((prev: T) => T)) => {
        setPresent((currentValue) => {
            const nextValue =
                typeof valueOrUpdater === "function"
                    ? (valueOrUpdater as (prev: T) => T)(currentValue)
                    : valueOrUpdater;

            setPast((previous) => [...previous, currentValue]);
            return nextValue;
        });
    }, []);

    const undo = useCallback(() => {
        if (past.length === 0) {
            return null;
        }

        const previousValue = past[past.length - 1];
        setPast((previous) => previous.slice(0, -1));
        setPresent(previousValue);

        return previousValue;
    }, [past]);

    return {
        present,
        update,
        undo,
        canUndo: past.length > 0,
    };
};
