// src/services/noteService.ts
import axios, { AxiosResponse } from 'axios';
import type { Note, FetchNotesResponse, NoteTag } from '../types/note';

const BASE_URL = 'https://notehub-public.goit.study/api';
const TOKEN = import.meta.env.VITE_NOTEHUB_TOKEN;

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    Authorization: `Bearer ${TOKEN}`,
  },
});

interface FetchNotesParams {
  page: number;
  perPage: number;
  search: string;
}

export const fetchNotes = async ({
  page,
  perPage,
  search,
}: FetchNotesParams): Promise<FetchNotesResponse> => {
  const { data }: AxiosResponse<FetchNotesResponse> = await axiosInstance.get('/notes', {
    params: { page, perPage, search },
  });
  return data;
};

export interface CreateNoteParams {
  title: string;
  content: string;
  tag: NoteTag;
}

export const createNote = async (payload: CreateNoteParams): Promise<Note> => {
  const { data }: AxiosResponse<Note> = await axiosInstance.post('/notes', payload);
  return data;
};

export const deleteNote = async (id: number): Promise<Note> => {
  const { data }: AxiosResponse<Note> = await axiosInstance.delete(`/notes/${id}`);
  return data;
};
