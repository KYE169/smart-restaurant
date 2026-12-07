import { createContext, useContext, useState } from "react";

const NotificationContext = createContext(null);

export function NotificationProvider({ children }) {
    const [toasts, setToasts] = useState([]);

    function notify(message, type = "success") {
        const id = Date.now();
        setToasts((prev) => [...prev, { id, message, type }]);

        // remove it after 3 seconds
        setTimeout(() => {
            setToasts((prev) => prev.filter((t) => t.id !== id));
        }, 3000);
    }

    return (
        <NotificationContext.Provider value={notify}>
            {children}
            <div className="toast-container">
                {toasts.map((t) => (
                    <div key={t.id} className={`toast toast-${t.type}`}>
                        {t.message}
                    </div>
                ))}
            </div>
        </NotificationContext.Provider>
    );
}

export function useNotify() {
    const notify = useContext(NotificationContext);
    if (!notify) throw new Error("useNotify must be used inside NotificationProvider");
    return notify;
}