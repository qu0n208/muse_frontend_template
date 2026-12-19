import { createContext, useCallback, useContext, useState, type ReactNode } from 'react'

type Toast = { id: number; message: string }
const ToastContext = createContext<{ toast: (message: string) => void } | null>(null)

/** Minimal toast pattern. Replace with a library (e.g. sonner) if richer
 * behavior (actions, stacking limits) is needed. */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])
  const toast = useCallback((message: string) => {
    const id = Date.now() + Math.random()
    setToasts((current) => [...current, { id, message }])
    setTimeout(() => setToasts((current) => current.filter((t) => t.id !== id)), 4000)
  }, [])
  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div aria-live="polite" className="fixed right-4 bottom-4 flex flex-col gap-2">
        {toasts.map((t) => (
          <p key={t.id} role="status" className="rounded-md border bg-card px-4 py-2 text-sm shadow">{t.message}</p>
        ))}
      </div>
    </ToastContext.Provider>
  )
}
export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within ToastProvider')
  return ctx
}
