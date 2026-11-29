/** Styleguide only: the groups and sections in page order. Numbers, the headings' group names and the navigation all come from here. */
export interface DocGroup {
  name: string;
  items: { id: string; label: string }[];
}

export const DOC_GROUPS: DocGroup[] = [
  { name: 'Foundations', items: [{ id: 'colour', label: 'Colour' }, { id: 'gradients', label: 'Gradients' }, { id: 'type', label: 'Type' }, { id: 'spacing', label: 'Spacing' }, { id: 'shape', label: 'Shape' }, { id: 'grid-demo', label: 'Grid' }] },
  { name: 'Controls', items: [{ id: 'link-demo', label: 'Links' }, { id: 'button', label: 'Button' }, { id: 'icon-button', label: 'Icon button' }, { id: 'arrows', label: 'Arrows' }] },
  { name: 'Text modules', items: [{ id: 'section-title', label: 'Section title' }, { id: 'text', label: 'Overview' }, { id: 'story', label: 'Story section' }, { id: 'screen-gallery', label: 'Screen gallery' }, { id: 'experience-list', label: 'Experience list' }, { id: 'timeline', label: 'Timeline' }, { id: 'outcome', label: 'Outcome' }] },
  { name: 'Media modules', items: [{ id: 'media', label: 'Figures & more' }, { id: 'photo-wall', label: 'Photo wall' }, { id: 'mocks', label: 'Mocks' }, { id: 'schemas', label: 'Diagrams' }] },
  { name: 'Page modules', items: [{ id: 'about-modules', label: 'Portrait & contact' }, { id: 'grid', label: 'Bento grid' }, { id: 'grid-rows', label: 'Row grid' }, { id: 'hero', label: 'Case hero' }, { id: 'home-hero', label: 'Home hero' }] },
];

export const pad = (n: number) => String(n).padStart(2, '0');
