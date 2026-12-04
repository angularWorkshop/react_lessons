import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react';

import { fakeServer, type Note } from '../server/fake-server';

export const notesApi = createApi({
  reducerPath: 'notesApi',
  baseQuery: fakeBaseQuery<Error>(),
  // TODO: declare the tag type 'Note'
  endpoints: (build) => ({
    getNotes: build.query<Note[], void>({
      queryFn: async () => ({ data: await fakeServer.list() }),
      // TODO: providesTags — this list is the 'Note' data
    }),
    addNote: build.mutation<Note, string>({
      // TODO: call fakeServer.add(text) and return { data: note }
      queryFn: async (text) => ({ data: { id: -1, text } }),
      // TODO: invalidatesTags — after adding, the list must be refetched
    }),
    deleteNote: build.mutation<null, number>({
      // TODO: call fakeServer.remove(id) and return { data: null }
      queryFn: async () => ({ data: null }),
      // TODO: invalidatesTags
    }),
  }),
});

export const { useGetNotesQuery, useAddNoteMutation, useDeleteNoteMutation } = notesApi;
