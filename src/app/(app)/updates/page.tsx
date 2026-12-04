import ChangelogPost from '@/components/changelog/ChangelogPost';
import { Metadata } from 'next';
import { getChangelogs } from '@/components/changelog/changelogs';
import HomeFooter from '@/components/home/HomeFooter';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Changelog',
  description:
    'All the latest updates, improvements, and fixes to Digest.club.',
};

export default async function Updates() {
  const changelogs = await getChangelogs();

  return (
    <main>
      <div className="w-full bg-white pb-20">
        <div className="mx-6 xl:mx-auto max-w-screen-xl">
          <h1 className="hidden font-display text-4xl font-bold tracking-tight text-gray-800 md:text-5xl">
            Updates
          </h1>
          <div className="max-w-none grid grid-cols-1 divide-y gap-7">
            {changelogs.map((changelog) => (
              <div key={changelog.slug} className="w-full flex-col mt-2">
                <ChangelogPost changelog={changelog} />
              </div>
            ))}
          </div>
        </div>
      </div>
      <HomeFooter />
    </main>
  );
}
