import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const invoiceApi = createApi({
    reducerPath: 'invoiceApi',
    baseQuery: fetchBaseQuery({
        baseUrl: '/api/invoices',
        prepareHeaders: (headers, { getState }) => {
            const token = (getState() as any).auth.token;
            if (token) {
                headers.set('authorization', `Bearer ${token}`);
            }
            return headers;
        },
    }),
    endpoints: (builder) => ({
        getMyInvoices: builder.query<any[], void>({
            query: () => '/my-invoices',
        }),
        getInvoiceById: builder.query<any, string>({
            query: (id) => `/${id}`,
        }),
        payInvoice: builder.mutation({
            query: (id) => ({
                url: `/${id}/pay`,
                method: 'POST',
            }),
        }),
    }),
});

export const { useGetMyInvoicesQuery, useGetInvoiceByIdQuery, usePayInvoiceMutation } = invoiceApi;
