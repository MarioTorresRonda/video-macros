"use client";

import { useFetchTimer } from "@/hooks/useFetchTimer";
import { readStatus } from "@/http/videoServer";
import ProcessRow from "@/nameFormats/components/ProcessRow";
import { faBullhorn, faCodeBranch, faCompress, faServer } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { progress } from "framer-motion";
import {useRef, useState} from "react";

export default function Server() {

    const dialog = useRef();
    const [body, setbody] = useState([])
    const { isFetching, fetchedData, error, setFetchedData } = useFetchTimer(readStatus, body, { status: false } , [], () => {}, 3000);
    
    return <>
        <div className="absolute top-2 left-2">
            <button
                    className="bg-blue-900 px-4 py-0.5 focus:border-blue-700 border-blue-800 outline-none text-white rounded-lg border-2 transition-colors duration-100 border-solid flex flex-row justify-center items-center text-sm"
                    onClick={() => { dialog.current.showModal() }}
            >
                <FontAwesomeIcon className={`text-lg ${ fetchedData.status ? "text-green-600" : "text-red-600" }`} icon={faServer} />
                <FontAwesomeIcon className="pl-2 text-yellow-400" icon={faCompress} />
                <p className="text-yellow-400"> { fetchedData.compress != null  && fetchedData.compress.length } </p>
                <FontAwesomeIcon className="pl-2 text-green-400" icon={faBullhorn} />
                <p className="text-yellow-400"> { fetchedData.configure != null && fetchedData.configure.length } </p>
                <FontAwesomeIcon className="pl-2 text-blue-400" icon={faCodeBranch} />
                <p className="text-green-400"> { fetchedData.merge != null && fetchedData.merge.length } </p>
            </button>
        </div>	
        <dialog className="fixed inset-0 size-auto max-h-none max-w-none overflow-y-auto bg-transparent backdrop:bg-transparent" id="modal" ref={dialog}>
  			<div className="flex flex-col min-h-full items-end justify-center p-4 text-center focus:outline-none sm:items-center sm:p-0">
				<div className="bg-gray-800 px-4 pt-5 pb-4 sm:p-6 sm:pb-4 rounded-lg relative">
                    { !fetchedData.status && <div className="flex flex-col gap-2">
                        <p className="text-white text-xl px-4 py-10"> El servidor esta sin iniciar </p>
                    </div> }
                    { fetchedData.status && <div className="flex flex-col gap-2 sm:items-start">
                        <p className="text-white text-xl"> Comprimiendo: { fetchedData.compress != null  && fetchedData.compress.length } </p>
                        <div className="flex flex-col gap-1 text-left">
                            { fetchedData.compress != null && fetchedData.compress.map( (compress) => 
                            <ProcessRow key={compress.fileName} name={compress.fileName} progress={compress.progress}/> 
                            )}
                        </div>
                        <p className="text-white text-xl"> Configurando: { fetchedData.configure != null  && fetchedData.configure.length } </p>
                        <div className="flex flex-col gap-1 text-left">
                            { fetchedData.configure != null && fetchedData.configure.map( ( conf ) => 
                            <ProcessRow key={conf.fileName} name={conf.fileName} progress={conf.progress}/>
                            )}
                        </div>
                        <p className="text-white text-xl"> Uniendo: { fetchedData.merge != null  && fetchedData.merge.length } </p>
                        <div className="flex flex-col gap-1 text-left">
                            { fetchedData.merge != null && fetchedData.merge.map( ( merge ) => 
                            <ProcessRow key={merge.outputPath} name={merge.outputPath} progress={merge.progress}/>
                            )}
                        </div>
                    </div> }
                    <div className="absolute top-2 right-2">
                        <button 
                            onClick={() => { dialog.current.close() }}
                            className="mt-3 inline-flex w-full justify-center rounded-md bg-white/10 px-3 py-2 text-sm font-semibold text-white inset-ring inset-ring-white/5 hover:bg-white/20 sm:mt-0 sm:w-auto"> X </button>
                    </div>
                </div>
            </div>
        </dialog>
    </>
}