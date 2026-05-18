import type { LinkGroup } from '../../types';

export const nextGroup = (g: LinkGroup): LinkGroup => (g === 'unlinked' ? 'g1' : g === 'g1' ? 'g2' : g === 'g2' ? 'g3' : 'unlinked');
export const groupTitle = (g: LinkGroup) => (g === 'unlinked' ? 'Unlinked' : g === 'g1' ? 'Group 1' : g === 'g2' ? 'Group 2' : 'Group 3');
