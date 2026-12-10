// app/notes/[id]/NoteDetails.client.tsx

'use client';

import { useQuery } from '@tanstack/react-query';
import { useParams, useRouter } from 'next/navigation';

import { fetchNoteById } from '@/lib/api';

import css from './NoteDetails.module.css';

export default function NoteDetailsClient() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const handleBack = () => {
    router.back();
  };

  const { data: note, isLoading } = useQuery({
    queryKey: ['note', id],
    queryFn: () => fetchNoteById(id),
    refetchOnMount: false,
    throwOnError: true,
  });

  if (isLoading) {
    return <p>Loading, please wait...</p>;
  }

  if (!note) {
    return <p>Something went wrong.</p>;
  }

  return (
    <main className={css.main}>
      <div className={css.container}>
        <div className={css.item}>
          <button className={css.backBtn} onClick={handleBack} type='button'>
            Back
          </button>

          <div className={css.header}>
            <h2>{note.title}</h2>
          </div>

          <p className={css.tag}>{note.tag}</p>

          <p className={css.content}>{note.content}</p>

          <p className={css.date}>
            Created <time dateTime={note.createdAt}>{note.createdAt}</time>
          </p>
        </div>
      </div>
    </main>
  );
}
