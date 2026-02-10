import api from "./api";

export const createReview = async (id, review) => {
  try {
    const response = await api.post(`/campgrounds/${id}/reviews`, review);
    return response.data;
  } catch (err) {
    console.error("Error creating a review", err);
    throw err;
  }
};

export const editReview = async (id, reviewId, review) => {
  try {
    const response = await api.put(
      `/campgrounds/${id}/reviews/${reviewId}`,
      review,
    );
    return response.data;
  } catch (error) {
    console.error("Error updating data...", error);
    throw error;
  }
};

export const deleteReview = async (campgroundId, reviewId) => {
  try {
    const response = await api.delete(
      `/campgrounds/${campgroundId}/reviews/${reviewId}`,
    );
    return response.data;
  } catch (err) {
    console.error("Error deleting data...", err);
    throw err;
  }
};
