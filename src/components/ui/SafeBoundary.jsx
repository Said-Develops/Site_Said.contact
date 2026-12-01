/*
  SAFEBOUNDARY — si un bloc 3D plante (WebGL indisponible, fichier introuvable…),
  le remplacement s'affiche au lieu de casser la page.
*/
import { Component } from 'react'

export default class SafeBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(error) {
    console.error('Bloc 3D désactivé :', error)
    this.props.onError?.(error)
  }
  render() {
    return this.state.failed ? (this.props.fallback ?? null) : this.props.children
  }
}
