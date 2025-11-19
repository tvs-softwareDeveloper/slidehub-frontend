import { baseService } from "./BaseService";

export const getAllBreakTimes = async () => {
    try {
        const response = await baseService.get("get-all-break-times", { withCredentials: true });
        console.log(response.data);
        return response.data;
    } catch (error){
        console.error("Error fetching break time data:", error);
        throw error;
    }
}

export function createBreakTime(starts, ends) {
  return new Promise((resolve, reject) => {
    baseService
      .post( "/create-break-time",
      {
        dto: {
          id: null,
          startsAt: starts,
          endsAt: ends,
          parentEducationId: null,
        }
      },
      { withCredentials: true })
      .then((response) => {
        resolve(response.data);
      })
      .catch((error) => {
        console.error("Error in createBreakTime:", error);
        reject(error);
      });
  });
}

export const updateBreakTime = async (breakData) => {
  return new Promise((resolve, reject) => {
    baseService.put("/edit-break-time", 
      {
        newBreakTimeDto:{
          id: breakData.id,
          startsAt: breakData.startsAt,
          endsAt: breakData.endsAt,
          parentEducationId: breakData.parentEducationId,
        }
      }, {withCredentials: true})
      .then((response) => {
        resolve(response.data);
      })
      .catch((error) => {
        console.error("Error in updateBreakTime:", error);
        reject(error);
      })
  })
}

export const deleteBreakTime =  async (id) => {
  return new Promise((resolve, reject) => {
    baseService.delete("/delete-break-time", {
      data: { breakTimeId: id },
      withCredentials: true
    })
    .then((response) => {
      resolve(response.data);
    })
    .catch((error) => {
      console.log("Error in deleteBreakTime:", error);
      reject(error);
    })
  })
}