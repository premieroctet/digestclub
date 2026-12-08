'use server';
import { incrementLinkView as incrementLinkViewInDb } from '@/services/database/link';

export default async function incrementLinkView(bookmarkId: string) {
  await incrementLinkViewInDb(bookmarkId);
}
