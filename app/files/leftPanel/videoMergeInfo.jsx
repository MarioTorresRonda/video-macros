import { toYoutubeName } from "@/nameFormats/main";
import { durationToTime } from "@/util/time";

export default function VideoMergeInfo( { videoMerge, infoFiles } )  {

    let durationStep = [];
    durationStep[0] = 0;
    videoMerge.forEach( (video, index) => {
        const fileName  = video.fullName.substr(0, video.fullName.lastIndexOf(".") );
        const videoDuration = infoFiles && infoFiles[fileName] ? infoFiles[fileName].duration : 0
        if ( index - 1 < videoMerge.length ) {
            durationStep[index + 1] = durationStep[index] + parseFloat( videoDuration );
        }
    })

    return <div className=" flex-1 flex flex-col gap-1 rounded-md text-white text-xl overflow-auto">
        { videoMerge.map( (video, index ) => {
            const startTime = durationToTime( durationStep[index] )
            return <p className='text-nowrap' key={video.videoID } > { startTime } - { toYoutubeName( video.fullName ) } </p>
        } ) } 
    </div>

}