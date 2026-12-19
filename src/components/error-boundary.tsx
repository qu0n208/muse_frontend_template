import { Component, type ReactNode } from 'react'

import { Button } from '@/components/ui/button'

/** Fallback UI for render-time errors. Report to an error tracker here when
 * the application adopts one. */
export class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false }
  static getDerivedStateFromError() { return { hasError: true } }
  render() {
    if (this.state.hasError) {
      return (
        <div role="alert" className="flex flex-col items-start gap-3 p-6">
          <p className="font-medium">Something went wrong.</p>
          <Button type="button" variant="outline" onClick={() => window.location.reload()}>Reload</Button>
        </div>
      )
    }
    return this.props.children
  }
}
