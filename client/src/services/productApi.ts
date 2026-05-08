import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const productApi = createApi({
    reducerPath: 'productApi',
    baseQuery: fetchBaseQuery({
        baseUrl: '/api/products',
        prepareHeaders: (headers) => {
            // Products are public, but if needed auth token can be added
            return headers;
        },
    }),
    endpoints: (builder) => ({
        getAllProducts: builder.query<any[], void>({
            query: () => '/',
        }),
        getProductById: builder.query<any, string>({
            query: (id) => `/${id}`,
        }),
    }),
});

export const { useGetAllProductsQuery, useGetProductByIdQuery } = productApi;
