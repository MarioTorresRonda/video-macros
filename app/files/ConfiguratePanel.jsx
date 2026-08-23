import PrettyButton from "@/components/Commons/PrettyButton";
import PrettySelect from "@/components/Commons/PrettySelect";
import { comVideo } from "@/http/videoServer";
import Select from "@/nameFormats/components/Select";
import { OptionContext } from "@/store/option-context";
import { useContext, useState } from "react";

const camStates = {
    untouched: "-1",
    remove: "0",
    add: "1",
}

export default function ConfiguratePanel( { selectedVideos, toUpload, com, streams, handleVideoPathUpdate } ) {

    const { mainFolder, uploadFolder } = useContext( OptionContext );
    const [ audioChannel, setAudioChannel ] = useState(-1)    
    const [ camState, setCamState ] = useState(0)    

    async function handleOnClickConfigure() {
        const params = {
            mainFolder: !toUpload ? mainFolder : uploadFolder,
            fileName: selectedVideos[0],
            audioChannel : audioChannel,
            cam: camState
        }
        await comVideo( params, {} );

        handleVideoPathUpdate();
    }

    return <div className="flex flex-row gap-1">
        <PrettySelect onChange={(e)=>{setAudioChannel(e.target.value)}} value={audioChannel} >
            <option key={-1} value={-1} > Todos </option>
            { streams.map( (s, i) => { return <option key={i} value={i} > { streamName(s) } </option> } ) }
        </PrettySelect>
        <PrettySelect onChange={(e)=>{setCamState(e.target.value)}} value={camState} >
            {  Object.keys( camStates ).map( (k) => {
                return <option key={ camStates[k] } value={ camStates[k] } > { k } </option>
            } ) }
        </PrettySelect>
        <PrettyButton onClick={handleOnClickConfigure} className="py-1" > Configure </PrettyButton>
    </div>
}

function streamName( stream ) {
    if ( stream.tags.title != null ) {
        return stream.tags.title; 
    }
    if ( stream.tags.handler_name != null ) {
        return stream.tags.handler_name; 
    }
    return stream.index; 
}