import { describe, expect, test } from '@jest/globals';
import { atom, rss } from './feed';
import { PublicTeamResult } from '@/services/database/team';

const team = {
  slug: 'test-team',
  name: 'Test Team',
  bio: null,
  website: null,
  github: null,
  twitter: null,
  color: null,
  id: 't1',
  Digest: [
    {
      publishedAt: new Date('2024-03-01T10:00:00.000Z'),
      title: 'First digest',
      description: null,
      slug: 'first-digest',
      digestBlocks: [],
    },
  ],
} as unknown as NonNullable<PublicTeamResult>;

describe('feeds', () => {
  test('atom uses the digest publication date', () => {
    expect(atom(team, 'test-team')).toContain(
      '<updated>2024-03-01T10:00:00.000Z</updated>'
    );
  });

  test('rss uses the digest publication date', () => {
    expect(rss(team, 'test-team')).toContain(
      '<pubDate>Fri, 01 Mar 2024 10:00:00 GMT</pubDate>'
    );
  });
});
