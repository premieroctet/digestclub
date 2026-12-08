import { NextRequest, NextResponse } from 'next/server';
import { atom } from '@/utils/feed';
import { getPublicTeam } from '@/services/database/team';

export async function GET(
  _request: NextRequest,
  props: { params: Promise<{ teamSlug: string }> }
) {
  const { teamSlug } = await props.params;
  const team = await getPublicTeam(teamSlug);
  if (!team) {
    return new NextResponse(null, { status: 404 });
  }
  return new NextResponse(atom(team, teamSlug), {
    headers: {
      'content-type': 'application/atom+xml; charset=utf-8',
    },
  });
}
