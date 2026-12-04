import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react';

import { fakeServer, type Note } from '../server/fake-server';

export const notesApi = createApi({
  reducerPath: 'notesApi',
  // Our "backend" is a JS object, so every endpoint uses queryFn instead of a URL.
  baseQuery: fakeBaseQuery<Error>(),
  tagTypes: ['Note'],
  endpoints: (build) => ({
    getNotes: build.query<Note[], void>({
      queryFn: async () => ({ data: await fakeServer.list() }),
      providesTags: ['Note'],
    }),
    addNote: build.mutation<Note, string>({
      queryFn: async (text) => ({ data: await fakeServer.add(text) }),
      invalidatesTags: ['Note'],
    }),
    deleteNote: build.mutation<null, number>({
      queryFn: async (id) => {
        await fakeServer.remove(id);
        return { data: null };
      },
      invalidatesTags: ['Note'],
    }),
  }),
});

export const { useGetNotesQuery, useAddNoteMutation, useDeleteNoteMutation } = notesApi;
