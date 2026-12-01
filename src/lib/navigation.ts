import React from 'react';

export function isPlainNavigationClick(
  e: React.MouseEvent<HTMLAnchorElement>
): boolean {
  return !(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0);
}
