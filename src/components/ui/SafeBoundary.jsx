/*
  SAFEBOUNDARY — if a 3D block crashes (WebGL unavailable, chunk not found…),
  the fallback is shown instead of breaking the page.
*/
import { Component } from 'react'

export default class SafeBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(error) {
    console.error('3D block disabled:', error)
    this.props.onError?.(error)
  }
  render() {
    return this.state.failed ? (this.props.fallback ?? null) : this.props.children
  }
}
