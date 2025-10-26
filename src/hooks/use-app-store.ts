import { CategoryStore, createCategorySlice } from "@/features/category/slice";
import { create } from "zustand";
import { immer } from "zustand/middleware/immer";

export type Store = {
  category: CategoryStore;
};

export const useAppStore = create<Store>()(
  immer((...args) => ({
    category: createCategorySlice(...args),
  }))
);
