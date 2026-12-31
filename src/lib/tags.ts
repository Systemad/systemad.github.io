export type StackInput = string | { label: string; url: string };

export interface StackTag {
  label: string;
  url?: string;
}

/**
 * Optional default URLs for reusable stack tags.
 * Individual projects can also pass `{ label, url }` directly in frontmatter.
 */
export const DEFAULT_TAG_LINKS: Record<string, string> = {
  'NetWasm.UI': 'https://github.com/matengo/NetWasm.UI',
  MaterialExpressive: 'https://github.com/Systemad/material-expressive',
};

export function resolveStackTags(items: StackInput[]): StackTag[] {
  return items.map((item) => {
    if (typeof item === 'string') {
      return {
        label: item,
        url: DEFAULT_TAG_LINKS[item],
      };
    }
    return item;
  });
}
