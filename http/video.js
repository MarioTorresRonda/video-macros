import { apiCall, blobCall } from "./main";

export async function fetchVideos( params, body ) {
    const resData = await apiCall( `/api/video/list?dirPath=${encodeURIComponent(params.url)}&formattedPath=${encodeURIComponent(params.formattedUrl)}&uploadPath=${encodeURIComponent(params.uploadUrl)}&videoTypes=${encodeURIComponent(params.types)}` , body);
    return resData;
}

export async function fetchMergeVideos( params, body ) {
    const resData = await apiCall( `/api/video/mergeList` , body);
    return resData;
}

export async function displayVideo( params, body ) {
    body = { headers: { 'Content-Type': 'video/mkv' }, ...body }
    let response =  await blobCall( `/api/video/display?videoPath=${encodeURIComponent(params.url)}`, body);
    return response.url;
}

export async function renameVideo( params, body ) {
    const resData = await apiCall( `/api/video/rename?dirPath=${encodeURIComponent(params.dirPath)}&oldFileName=${encodeURIComponent(params.oldFileName)}&newFileName=${encodeURIComponent(params.newFileName)}&formatName=${encodeURIComponent(params.formatName)}&jsonFields=${encodeURIComponent(params.jsonFields)}` , body);
    return resData;
}

export async function moveVideo( params, body ) {
    const resData = await apiCall( `/api/video/move?dirPath=${encodeURIComponent(params.dirPath)}&newDirPath=${encodeURIComponent(params.newDirPath)}&fileName=${encodeURIComponent(params.fileName)}` , body);
    return resData;
}

export async function setIDVideo( params, body ) {
    const resData = await apiCall( `/api/video/setID?dirPath=${encodeURIComponent(params.mainFolder)}&fileName=${encodeURIComponent(params.fileName)}&com=${encodeURIComponent(params.com)}`, body);
    return resData;
}

export async function deleteVideo( params, body ) {
    const resData = await apiCall( `/api/video/delete?dirPath=${encodeURIComponent(params.mainFolder)}&fileName=${encodeURIComponent(params.fileName)}&com=${encodeURIComponent(params.com)}`, body);
    return resData;
}

export async function infoVideo( params, body ) {

    const filesCount = params.files.length;
    const filesParams = params.files.map( ( file, index) => `file${index}=${encodeURIComponent(file)}` ).join("&")
    const resData = await apiCall( `/api/video/info?dirPath=${encodeURIComponent(params.mainFolder)}&filesCount=${encodeURIComponent(filesCount)}&${filesParams}`, body);
    return resData;
}

export async function fetchInfoVideos( params, body ) {
    const InfoVideos = {};
    const promises = [ ]
    
    const mainVideos = params.mainVideos;
    let videos = [...mainVideos]
    while ( videos.length > 0 ) {
        const tempVideos = videos.splice(0, 50);
        promises.push( infoVideo( { mainFolder : params.mainFolder, files: tempVideos }, body ) );
    }

    const uploadVideos = params.uploadVideos;
    videos = [...uploadVideos]
    while ( videos.length > 0 ) {
        const tempVideos = videos.splice(0, 50);
        promises.push( infoVideo( { mainFolder : params.uploadFolder, files: tempVideos }, body ) );
    }

    const responses = await Promise.all( promises );
    responses.forEach( response => {
        response.message.forEach( (video, index) => {
            if ( video.message ) { 
                console.log( "error procesing video: " + video.message );  
            }else{
                video = { ...video.format, streams: video.streams };
                const folderTrimIndex = video.filename.lastIndexOf("/") + 1;
                const typeTrimIndex = video.filename.lastIndexOf(".")
                let name = video.filename.substr( folderTrimIndex, typeTrimIndex - folderTrimIndex );
                InfoVideos[name] = video;            
            }
        });
    } )

    return InfoVideos;
}
