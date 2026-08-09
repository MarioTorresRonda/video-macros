import { useFetch } from "@/hooks/useFetch";
import { displayVideo } from "@/http/video";
import { toFileNamePath } from "@/nameFormats/main";
import { useEffect, useRef } from "react";

export default function DisplayVideo( { path, videoName, ...props } ) {

    const videoRef = useRef(null)

    useEffect(() => {
        if( videoRef.current ) {
            videoRef.current.src = `/api/video/display?path=${encodeURIComponent(path)}&videoName=${encodeURIComponent(videoName )}`;
        }
    }, [path,videoName, videoRef])
    
    if ( videoName == "" ) {
        return <div> Select video </div>
    }

    return <video controls {...props}>
        <source ref={videoRef}  src="" type="video/mp4" />
    </video>
}