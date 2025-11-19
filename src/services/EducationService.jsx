import { baseService } from "./baseService";

export const getAllEducation = async () => {
  try {
    const response = await baseService.get("/get-education");
    return response.data;
  } catch (error) {
    console.error("Error fetching Education data:", error);
    throw error;
  }
};
export const createEducation = async (educationName) => {
  try {
    const requestBody = {
      education: {
        name: educationName,
      },
    };
    const response = await baseService.post("/create-education", requestBody);
    return response.data;
  } catch (error) {
    console.error("Error creating Education:", error);
    throw error;
  }
};

export const editEducation = async (id, educationName) => {
  try {
    const requestBody = { id, educationName };
    const response = await baseService.put("/edit-education", requestBody);
    return response.data;
  } catch (error) {
    console.error("Error updating Education:", error);
    throw error;
  }
};

export const deleteEducation = async (id) => {
  try {
    const response = await baseService.delete(`/delete-education`, {
      data: { id },
    });
    return response.data;
  } catch (error) {
    console.error("Error deleting Education:", error);
    throw error;
  }
};
