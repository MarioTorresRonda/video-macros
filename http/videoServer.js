import { apiCall} from "./main";

const serverIP = "http://192.168.1.5:5000"


export async function readStatus( params, body ) {
    let resData = { status: false, compress: [], configure : [], merge : [] }
    try{
        resData = await apiCall( `${serverIP}/status` , body);
    }catch(e) {

    }

    return resData;
}

export async function compressVideo( params, body ) {
    const resData = await apiCall( `${serverIP}/toCompress?dirPath=${encodeURIComponent(params.mainFolder)}&fileName=${encodeURIComponent(params.fileName)}`, body);
    return resData;
}

export async function mergeVideo( params, body ) {

    const filesCount = params.files.length;
    const filesParams = params.files.map( ( file, index) => `file${index}=${encodeURIComponent(file)}` ).join("&")

    const resData = await apiCall( `${serverIP}/toMerge?dirPath=${encodeURIComponent(params.dirPath)}&uploadPath=${encodeURIComponent(params.uploadUrl)}&newFileName=${encodeURIComponent(params.newFileName)}&filesCount=${filesCount}&${filesParams}` , body);
    return resData;
}

export async function comVideo( params, body ) {
    const resData = await apiCall( `${serverIP}/toConfigurate?dirPath=${encodeURIComponent(params.mainFolder)}&fileName=${encodeURIComponent(params.fileName)}&audioChannel=${encodeURIComponent(params.audioChannel)}&cam=${encodeURIComponent(params.cam)}`, body);
    return resData;
}

export async function remuxVideo( params, body ) {
    const resData = await apiCall( `${serverIP}/toRemux?dirPath=${encodeURIComponent(params.mainFolder)}&fileName=${encodeURIComponent(params.fileName)}`, body);
    return resData;
}