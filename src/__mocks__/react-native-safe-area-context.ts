import React, { createContext, useContext } from 'react'

type EdgeInsets = { bottom: number; left: number; right: number; top: number }

// The insets a component reads are the nearest SafeAreaInsetsContext's, as in the real package (where a SafeAreaProvider supplies it), so
// a test can hand a frame its own; with none, they're all 0.
export const SafeAreaInsetsContext = createContext<EdgeInsets | null>(null)
export const SafeAreaProvider = ({ children }: { children?: React.ReactNode }) => children ?? null
export const useSafeAreaInsets = (): EdgeInsets => useContext(SafeAreaInsetsContext) ?? { bottom: 0, left: 0, right: 0, top: 0 }
