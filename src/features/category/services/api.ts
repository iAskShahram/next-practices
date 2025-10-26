import { Category } from "../interfaces";

/**
 * Fetch a category by its ID.
 * 
 * @param {string} id - The ID of the category to fetch.
 * @returns {Promise<Category>} The fetched category object.
 */
export const getCategory = async (id: string): Promise<Category> => {
  type Response = {
    data: {
      category: Category;
    };
  };

  const response = await fetch(`/api/categories/${id}`);
  const data: Response = await response.json();
  return {
    id: data.data.category.id,
    name: data.data.category.name,
    description: data.data.category.description,
    createdAt: data.data.category.createdAt,
    updatedAt: data.data.category.updatedAt,
  };
};

/**
 * Delete a category by its ID.
 * 
 * @param {string} id - The ID of the category to delete.
 * @returns {Promise<Category>} The deleted category object.
 */
export const deleteCategory = async (id: string): Promise<Category> => {
  type Response = {
    data: {
      category: Category;
    };
  };

  const response = await fetch(`/api/categories/${id}`, {
    method: "DELETE",
  });
  const data: Response = await response.json();
  return {
    id: data.data.category.id,
    name: data.data.category.name,
    description: data.data.category.description,
    createdAt: data.data.category.createdAt,
    updatedAt: data.data.category.updatedAt,
  };
};
