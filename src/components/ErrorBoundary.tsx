// Se uma página quebrar, mostra um aviso em vez de deixar a tela vazia.
import { Component, type ReactNode } from 'react'

export default class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div role="alert" className="grid min-h-[60vh] place-content-center justify-items-center gap-4 p-6 text-center">
        <p className="font-display text-sunset text-3xl uppercase">Algo deu errado</p>
        <p className="text-muted">Não foi possível carregar esta página.</p>
        <button type="button" onClick={() => window.location.reload()} className="btn btn-primary">Recarregar</button>
      </div>
    )
  }
}
