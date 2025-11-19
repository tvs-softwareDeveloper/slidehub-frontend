import baseService from "./Baseservice";

export const GetAllSlides = () => new Promise((resolve, reject) => {
    baseService.get("getAllSlides", { withCredentials: true }).then((response) => {
        resolve(response);
    }).catch((error) => reject(error));
});

export const GetSlideById = (id) => new Promise((resolve, reject) => {
    baseService.get(`Slide/${id}`).then((response) => {
        resolve(response);
    }).catch((error) => reject(error));
});

export const CreateSlide = (slideData, images) => new Promise((resolve, reject) => {
    baseService.post("slide", {
        slide: slideData,
        slideImages: images,
    }, { withCredentials: true })
        .then((response) => resolve(response))
        .catch((error) => reject(error));
});

export const UpdateSlideById = (slideData, slideImagesData) => new Promise((resolve, reject) => {
    baseService.put("slideUpdate", {
        slide: slideData,
        slideImages: slideImagesData
    }, { withCredentials: true }) 
    .then((response) => {
        resolve(response);
    }).catch((error) => reject(error));
});


export const DeleteSlideById = (slideData) => new Promise((resolve, reject) => {
    baseService.delete("deleteSlide", {
        data: {
            slide: slideData
        }
    }).then((response) => {
        resolve(response);
        }).catch((error) => reject(error));
});

