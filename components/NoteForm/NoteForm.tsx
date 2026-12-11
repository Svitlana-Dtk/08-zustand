'use client';

import type { ChangeEvent } from 'react';
import { useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from '@tanstack/react-query';

import { createNote, CreateNoteData } from '@/lib/api';
import { useNoteDraftStore } from '@/lib/store/noteStore';

import css from './NoteForm.module.css';

export default function NoteForm() {
  const router = useRouter();
  const queryClient = useQueryClient();

  // Получаем черновик и функции для работы с ним из Zustand
  const { draft, setDraft, clearDraft } = useNoteDraftStore();

  // Обновляем черновик при изменении любого поля формы
  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setDraft({
      ...draft,
      [event.target.name]: event.target.value,
    });
  };

  const handleCancel = () => {
    router.back();
  };

  const { mutate, isPending } = useMutation({
    mutationFn: createNote,
    // После успешного создания очищаем черновик
    onSuccess: () => {
      clearDraft();

      queryClient.invalidateQueries({
        queryKey: ['notes'],
      });

      router.push('/notes/filter/all');
    },
  });

  // const handleSubmit = (formData: FormData) => {
  //   const values: CreateNoteData = {
  //     title: formData.get('title') as string,
  //     content: formData.get('content') as string,
  //     tag: formData.get('tag') as CreateNoteData['tag'],
  //   };
  const handleSubmit = (formData: FormData) => {
    const values = Object.fromEntries(formData) as unknown as CreateNoteData;
    mutate(values);
  };

  return (
    <form action={handleSubmit} className={css.form}>
      <div className={css.formGroup}>
        <label htmlFor='title'>Title</label>

        <input
          id='title'
          type='text'
          name='title'
          className={css.input}
          minLength={3}
          maxLength={50}
          defaultValue={draft?.title ?? ''}
          onChange={handleChange}
          required
        />
      </div>

      <div className={css.formGroup}>
        <label htmlFor='content'>Content</label>

        <textarea
          id='content'
          name='content'
          rows={8}
          className={css.textarea}
          maxLength={500}
          defaultValue={draft?.content ?? ''}
          onChange={handleChange}
        />
      </div>

      <div className={css.formGroup}>
        <label htmlFor='tag'>Tag</label>

        <select
          id='tag'
          name='tag'
          className={css.select}
          defaultValue={draft?.tag ?? 'Todo'}
          onChange={handleChange}
        >
          <option value='Todo'>Todo</option>
          <option value='Work'>Work</option>
          <option value='Personal'>Personal</option>
          <option value='Meeting'>Meeting</option>
          <option value='Shopping'>Shopping</option>
        </select>
      </div>

      <div className={css.actions}>
        <button type='button' className={css.cancelButton} onClick={handleCancel}>
          Cancel
        </button>

        <button type='submit' className={css.submitButton} disabled={isPending}>
          {isPending ? 'Creating...' : 'Create note'}
        </button>
      </div>
    </form>
  );
}
