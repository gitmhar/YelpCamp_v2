import api from "./api";

export const registration = async (data) => {
  try {
    const response = await api.post("/registration", data);
    return response.data.user;
  } catch (error) {
    console.error("Unable to create account", error);
    throw error;
  }
};

export const userLogin = async (data) => {
  try {
    const response = await api.post("/login", data);
    return response.data.user;
  } catch (error) {
    console.error("Unable to login at the moment", error);
    throw error;
  }
};
