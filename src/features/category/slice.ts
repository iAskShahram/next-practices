import { Store } from "@/hooks/use-app-store";
import { StateCreator } from "zustand";

export type CategoryStore = {
  selectedRowKeys: string[];
  updateSelectedRowKeys: (selectedRowKeys: string[]) => void;
};

export const createCategorySlice: StateCreator<
  Store,
  [["zustand/immer", never]],
  [],
  CategoryStore
> = (set) => ({
  selectedRowKeys: [],
  updateSelectedRowKeys: (selectedRowKeys) => {
    set((state) => {
      state.category.selectedRowKeys = selectedRowKeys;
    });
  },
});
    