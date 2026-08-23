import PrettyButton from "@/components/Commons/PrettyButton";
import { compressVideo, remuxVideo } from "@/http/videoServer";
import { OptionContext } from "@/store/option-context";
import { useContext } from "react";

export default function RemuxButton( { selectedVideos, isMp4, handleVideoPathUpdate } ) {

    
    const { mainFolder } = useContext( OptionContext );
    
    async function remuxVideos() {
        for( const video of selectedVideos ) {
            const params = {
                mainFolder,
                fileName : video,
            };

            await remuxVideo( params, {} )
            handleVideoPathUpdate();
        }
    }

    return <PrettyButton
        onClick={remuxVideos}
        disabled={isMp4}    
    >
        Remux { selectedVideos.length }
    </PrettyButton>
}