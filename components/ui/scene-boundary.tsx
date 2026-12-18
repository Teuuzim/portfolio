"use client";

import { Component, type ReactNode } from "react";

/** A lost WebGL context or a failed chunk must leave the 2D hero in place, not break the page. */
export class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}
