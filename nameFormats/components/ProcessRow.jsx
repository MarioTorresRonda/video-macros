import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { toYoutubeName } from "../main";
import { faCross, faCrosshairs, faStop } from "@fortawesome/free-solid-svg-icons";

export default function ProcessRow({ name, progress }) {
    return <div className="flex flex-row gap-2 items-center mb-1">
        <div className="flex flex-col text-stone-200 w-full">
            <p > {toYoutubeName(name)} </p>
            {progress != 0 && <>
                <div className="h-0.5 bg-slate-900 w-full mt-1"> </div>
                <div className="h-2 bg-green-700" style={{ width: progress }}> </div>
                <div className="h-0.5 bg-slate-900 w-full"> </div>
            </>
            }
        </div>
        <div className="text-white mt-auto">
            { progress }
        </div>
        <button className="hover:scale-110 transition-all duration-150">
            <FontAwesomeIcon className="text-red-400 text-xl " icon={faStop} />
        </button>
    </div>
}