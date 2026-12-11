import { apiCall, postBodyJSON } from "./main";

export async function readNameFormatCounts(params, body) {
    const resData = await apiCall(`/api/nameFormats/read`, body);
    return resData;
}

export async function updateNameFormatCounts(params, body) {
    const resData = await apiCall(`/api/nameFormats/update`, postBodyJSON(body, { counts: params.counts }));
    return resData;
}