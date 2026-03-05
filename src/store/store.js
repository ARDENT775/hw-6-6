import { create } from 'zustand';
import { persist, devtools } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import axios from 'axios';

export const useCategoryStore = create(
  devtools(
    immer((set) => ({
      categories: [],
      productsByCategory: [],
      loading: false,

      getCategories: async () => {
        set((s) => { s.loading = true; });
        try {
          const { data } = await axios("https://fakestoreapi.com/products/categories");
          set((s) => { s.categories = data; });
        } finally {
          set((s) => { s.loading = false; });
        }
      },

      fetchByCategory: async (category) => {
        set((s) => { s.loading = true; s.productsByCategory = []; });
        try {
          const { data } = await axios(`https://fakestoreapi.com/products/category/${category}`);
          set((s) => { s.productsByCategory = data; });
        } finally {
          set((s) => { s.loading = false; });
        }
      },
    }))
  )
);


export const useCartStore = create(
    persist(
        devtools(
            immer(
                set => {
                    return {
                        products: [],
                        addCart: (product) => {
                            set(state => {
                                const idx = state.products.findIndex(item => item.id === product.id);
                                if (idx > -1) {
                                    state.products[idx].count++;
                                } else {
                                    state.products = [{
                                        ...product,
                                        count: 1
                                    }, ...state.products]
                                }
                            })
                        },
                        decrementCart: (product) => {
                            set(state =>{
                                const idx = state.products.findIndex(item => item.id === product.id);
                                if(state.products[idx].count > 1) state.products[idx].count--;
                            })
                        },
                        deleteCart: (product) =>{
                            set(state =>{
                                state.products = state.products.filter(item =>{
                                    return item.id !== product.id
                                })
                            })
                        },
                         
                    }
                }
            )
        ),
        {
            name: 'shop-cart'
        }
    )
);