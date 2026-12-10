//lib/api.ts

import axios, { type AxiosResponse } from 'axios';
import type { Note, NoteTag } from '@/types/note';

const TOKEN = process.env.NEXT_PUBLIC_NOTEHUB_TOKEN;
const BASE_URL = 'https://notehub-public.goit.study/api';

const headers = {
  Authorization: `Bearer ${TOKEN}`,
};

export interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
}

export interface CreateNoteData {
  title: string;
  content: string;
  tag: NoteTag;
}

// Получение заметок
export const fetchNotes = async (
  query: string,
  page: number,
  tag?: string
): Promise<FetchNotesResponse> => {
  const response: AxiosResponse<FetchNotesResponse> = await axios.get(`${BASE_URL}/notes`, {
    params: {
      search: query,
      page,
      perPage: 12,
      tag,
    },
    headers,
  });

  return response.data;
};

// Получение одной заметки по ID
export const fetchNoteById = async (id: string): Promise<Note> => {
  const res = await axios.get<Note>(`${BASE_URL}/notes/${id}`, { headers });

  return res.data;
};
// Создание заметки
export const createNote = async (newNote: CreateNoteData): Promise<Note> => {
  const response: AxiosResponse<Note> = await axios.post(`${BASE_URL}/notes`, newNote, { headers });

  return response.data;
};

// Удаление заметки
export const deleteNote = async (id: string): Promise<Note> => {
  const response: AxiosResponse<Note> = await axios.delete(`${BASE_URL}/notes/${id}`, { headers });

  return response.data;
};
