import PrettyButton from "@/components/Commons/PrettyButton";
import PrettySelect from "@/components/Commons/PrettySelect";
import { comVideo } from "@/http/videoServer";
import { OptionContext } from "@/store/option-context";
import { useContext, useState } from "react";

export default function ConfiguratePanel( { selectedVideos, toUpload, com, streams, handleVideoPathUpdate } ) {

    const { mainFolder, uploadFolder } = useContext( OptionContext );
    const [ audioChannel, setAudioChannel ] = useState(0)    

    async function handleOnClickConfigure() {
        const params = {
            mainFolder: !toUpload ? mainFolder : uploadFolder,
            fileName: selectedVideos[0],
            audioChannel : audioChannel
        }
        await comVideo( params, {} );

        handleVideoPathUpdate();
    }

    return <div className="flex flex-row gap-1">
        <PrettySelect disabled={!toUpload && com} onChange={(e)=>{setAudioChannel(e.target.value)}} value={audioChannel} >
            { streams.map( (s) => { return <option key={s.index} value={s.index} > { s.tags.title || s.index } </option> } ) }
        </PrettySelect>
        <PrettyButton onClick={handleOnClickConfigure} disabled={!toUpload && com} className="py-1" > Configure </PrettyButton>
    </div>
}