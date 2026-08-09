import { apiCall } from "./main";

export async function readStatus( params, body ) {
    let resData = { status: false, compress: 0 }
    try{
        resData = await apiCall( `http://localhost:5000/status` , body);
    }catch(e) {

    }

    return resData;
}
