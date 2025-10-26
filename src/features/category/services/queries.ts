import { useQuery } from "@tanstack/react-query";
import { getCategory } from "./api";

export const useGetCategory = (id: string) => {
  /**
   * A hook can be created to fetch a category by its ID using nuqs.
   * const [categoryQueryParams] = useCategoryQueryParams()
   * enabled: !!categoryQueryParams.categoryId
   */

  return useQuery({
    queryKey: ["categories", id],
    queryFn: () => getCategory(id),
    enabled: !!id,
  });
};
