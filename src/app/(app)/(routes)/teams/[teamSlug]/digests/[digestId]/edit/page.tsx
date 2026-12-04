import { TemplateEdit } from '@/components/digests/templates/TemplateEdit';
import { DigestEditPage } from '@/components/pages/DigestEditPage';
import { TeamProvider } from '@/contexts/TeamContext';
import { getCurrentUserOrRedirect } from '@/lib/sessions';
import { getDigest } from '@/services/database/digest';
import { getTeamLinks } from '@/services/database/link';
import { checkUserTeamBySlug } from '@/services/database/user';
import { redirect } from 'next/navigation';

export interface TeamPageProps {
  params: Promise<{ teamSlug: string; digestId: string }>;
  searchParams?: Promise<{ [key: string]: string | undefined }>;
}

const page = async (props: TeamPageProps) => {
  const searchParams = await props.searchParams;
  const params = await props.params;
  const user = await getCurrentUserOrRedirect();
  const team = await checkUserTeamBySlug(params.teamSlug, user.id);

  if (!team) {
    redirect('/teams');
  }

  const digest = await getDigest(params.digestId);

  if (!digest || digest.teamId !== team.id) {
    redirect(`/teams/${team.slug}/digests/${params.digestId}`);
  }

  const page = Number(searchParams?.page || 1);
  const search = searchParams?.search || '';
  const teamLinksData = await getTeamLinks(team.id, {
    page,
    onlyNotInDigest: true,
    search,
  });

  return (
    <TeamProvider team={team}>
      {digest?.isTemplate ? (
        <TemplateEdit template={digest} team={team} />
      ) : (
        <DigestEditPage
          teamLinksData={teamLinksData}
          digest={digest}
          team={team}
        />
      )}
    </TeamProvider>
  );
};

export default page;
