import api from "./api";

export const fetchCampgrounds = async () => {
  try {
    const response = await api.get("/campgrounds");
    return response.data;
  } catch (err) {
    console.error("Error fetching campgrounds: ", err);
    throw err;
  }
};

export const fetchCampgroundId = async (id) => {
  try {
    const response = await api.get(`/campgrounds/${id}`);
    return response.data;
  } catch (err) {
    console.error("Error fetching campground ID: ", err);
    throw err;
  }
};

export const createNewCampgrounds = async (formData) => {
  const data = new FormData();

  data.append("campground[title]", formData.title);
  data.append("campground[location]", formData.location);
  data.append("campground[price]", formData.price);
  data.append("campground[description]", formData.description);

  formData.images.forEach((file) => {
    data.append("images", file);
  });

  try {
    const response = await api.post("/campgrounds", data, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  } catch (err) {
    console.error("Error creating new campground: ", err);
    throw err;
  }
};

export const updateCampground = async (id, formData) => {
  const data = new FormData();

  data.append("campground[title]", formData.title);
  data.append("campground[location]", formData.location);
  data.append("campground[price]", formData.price);
  data.append("campground[description]", formData.description);

  if (formData.newImages?.length) {
    formData.newImages.forEach((file) => {
      data.append("images", file);
    });
  }

  if (formData.deleteImages?.length) {
    formData.deleteImages.forEach((filename) => {
      data.append("deleteImages[]", filename);
    });
  }

  try {
    const response = await api.put(`/campgrounds/${id}`, data, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  } catch (err) {
    console.error("Error updating campground", err);
    throw err;
  }
};

export const deleteCampground = async (id) => {
  try {
    const response = await api.delete(`campgrounds/${id}`);
    return response.data;
  } catch (err) {
    console.error("There is a problem deleting this campground", err);
    throw err;
  }
};
