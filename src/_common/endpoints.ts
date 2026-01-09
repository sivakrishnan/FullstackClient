export const API_BASE_URL = "https://localhost:7258/api";
export const API_STATIC_FOLDER = "https://localhost:7258/uploads";
export const EndPoints = {
    GENDER: {
        GETALL: `${API_BASE_URL}/gender/getall`,
        DELETE: `${API_BASE_URL}/gender/delete`,
    },

}as const;
