import dynamic from 'next/dynamic';

export default dynamic(
  () => import('@hello-pangea/dnd').then((res) => res.Droppable),
  { ssr: false }
);
