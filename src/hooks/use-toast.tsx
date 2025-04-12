
import * as React from "react"

import type {
  ToastActionElement,
  ToastProps,
} from "@/components/ui/toast"

const TOAST_LIMIT = 5
const TOAST_REMOVE_DELAY = 1000

export type ToasterToast = ToastProps & {
  id: string
  title?: React.ReactNode
  description?: React.ReactNode
  action?: ToastActionElement
}

const actionTypes = {
  ADD_TOAST: "ADD_TOAST",
  UPDATE_TOAST: "UPDATE_TOAST",
  DISMISS_TOAST: "DISMISS_TOAST",
  REMOVE_TOAST: "REMOVE_TOAST",
} as const

let count = 0

function genId() {
  count = (count + 1) % Number.MAX_SAFE_INTEGER
  return count.toString()
}

type ActionType = typeof actionTypes

type Action =
  | {
      type: ActionType["ADD_TOAST"]
      toast: ToasterToast
    }
  | {
      type: ActionType["UPDATE_TOAST"]
      toast: Partial<ToasterToast>
    }
  | {
      type: ActionType["DISMISS_TOAST"]
      toastId?: string
    }
  | {
      type: ActionType["REMOVE_TOAST"]
      toastId?: string
    }

interface State {
  toasts: ToasterToast[]
}

const toastTimeouts = new Map<string, ReturnType<typeof setTimeout>>()

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case actionTypes.ADD_TOAST:
      return {
        ...state,
        toasts: [action.toast, ...state.toasts].slice(0, TOAST_LIMIT),
      }

    case actionTypes.UPDATE_TOAST:
      return {
        ...state,
        toasts: state.toasts.map((t) =>
          t.id === action.toast.id ? { ...t, ...action.toast } : t
        ),
      }

    case actionTypes.DISMISS_TOAST: {
      const { toastId } = action

      // No toast id means dismiss all
      if (toastId === undefined) {
        return {
          ...state,
          toasts: state.toasts.map((t) => ({
            ...t,
            open: false,
          })),
        }
      }

      // Dismiss a specific toast
      return {
        ...state,
        toasts: state.toasts.map((t) =>
          t.id === toastId ? { ...t, open: false } : t
        ),
      }
    }

    case actionTypes.REMOVE_TOAST: {
      const { toastId } = action

      // No toast id means remove all
      if (toastId === undefined) {
        return {
          ...state,
          toasts: [],
        }
      }

      // Remove a specific toast
      return {
        ...state,
        toasts: state.toasts.filter((t) => t.id !== toastId),
      }
    }
  }
}

// Create a single toast instance to be used across the app
let toastInstance: ReturnType<typeof useToast> | undefined = undefined

// Check if window is defined (client-side) before creating context
const ToastContext = React.createContext<{
  toasts: ToasterToast[]
  addToast: (toast: ToasterToast) => void
  updateToast: (toast: ToasterToast) => void
  dismissToast: (toastId?: string) => void
  removeToast: (toastId?: string) => void
  toast: (props: Omit<ToasterToast, "id">) => { id: string; dismiss: () => void; update: (props: ToasterToast) => void }
}>({
  toasts: [],
  addToast: () => {},
  updateToast: () => {},
  dismissToast: () => {},
  removeToast: () => {},
  toast: () => ({ id: "", dismiss: () => {}, update: () => {} }),
})

export const useToast = () => {
  const context = React.useContext(ToastContext)

  if (context === undefined) {
    throw new Error("useToast must be used within a ToastProvider")
  }

  return context
}

export function toast(props: Omit<ToasterToast, "id">) {
  // If we're not in a browser context, don't try to use the toast
  if (typeof window === "undefined") {
    console.warn("Toast was called outside of browser context")
    return { id: "", dismiss: () => {}, update: () => {} }
  }

  // Ensure we have a toast instance
  if (!toastInstance) {
    console.warn("Toast called before ToastProvider was initialized")
    return { id: "", dismiss: () => {}, update: () => {} }
  }

  const id = genId()

  const update = (props: ToasterToast) => toastInstance?.updateToast({ ...props, id })
  const dismiss = () => toastInstance?.dismissToast(id)

  toastInstance.addToast({
    ...props,
    id,
    open: true,
    onOpenChange: (open) => {
      if (!open) dismiss()
    },
  })

  return {
    id,
    dismiss,
    update,
  }
}

export function ToastProvider({
  children,
}: {
  children: React.ReactNode
}): JSX.Element {
  // Only initialize state if we're in a browser environment
  const [state, dispatch] = React.useReducer(reducer, {
    toasts: [],
  })

  React.useEffect(() => {
    state.toasts.forEach((toast) => {
      if (toast.open === false && !toastTimeouts.has(toast.id)) {
        const timeout = setTimeout(() => {
          toastTimeouts.delete(toast.id)
          dispatch({
            type: actionTypes.REMOVE_TOAST,
            toastId: toast.id,
          })
        }, TOAST_REMOVE_DELAY)

        toastTimeouts.set(toast.id, timeout)
      }
    })
  }, [state.toasts])

  const addToast = React.useCallback((toast: ToasterToast) => {
    dispatch({ type: actionTypes.ADD_TOAST, toast })
  }, [])

  const updateToast = React.useCallback((toast: ToasterToast) => {
    dispatch({ type: actionTypes.UPDATE_TOAST, toast })
  }, [])

  const dismissToast = React.useCallback((toastId?: string) => {
    dispatch({ type: actionTypes.DISMISS_TOAST, toastId })
  }, [])

  const removeToast = React.useCallback((toastId?: string) => {
    dispatch({ type: actionTypes.REMOVE_TOAST, toastId })
  }, [])

  // Create a toast helper function that uses the context
  const handleToast = React.useCallback((props: Omit<ToasterToast, "id">) => {
    const id = genId()

    const update = (props: ToasterToast) => updateToast({ ...props, id })
    const dismiss = () => dismissToast(id)

    addToast({
      ...props,
      id,
      open: true,
      onOpenChange: (open) => {
        if (!open) dismiss()
      },
    })

    return {
      id,
      dismiss,
      update,
    }
  }, [addToast, updateToast, dismissToast])

  // Set the toast instance for the global toast function
  React.useEffect(() => {
    toastInstance = {
      toasts: state.toasts,
      addToast,
      updateToast,
      dismissToast,
      removeToast,
      toast: handleToast
    }
  }, [state.toasts, addToast, updateToast, dismissToast, removeToast, handleToast])

  return (
    <ToastContext.Provider
      value={{
        toasts: state.toasts,
        addToast,
        updateToast,
        dismissToast,
        removeToast,
        toast: handleToast
      }}
    >
      {children}
    </ToastContext.Provider>
  )
}
