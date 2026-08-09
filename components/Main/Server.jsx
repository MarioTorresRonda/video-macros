"use client";

import { useFetch } from "@/hooks/useFetch";
import { useFetchTimer } from "@/hooks/useFetchTimer";
import { readStatus } from "@/http/server";
import { faBullhorn, faCodeBranch, faCompress, faServer } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {useRef, useState} from "react";

export default function Server() {

    const dialog = useRef();
    const [body, setbody] = useState([])
    const { isFetching, fetchedData, error, setFetchedData } = useFetchTimer(readStatus, body, { status: false } , [], () => {}, 3000);
    console.log( fetchedData, error )

    return <>
        <div className="absolute top-2 left-2">
            <button
                    className="bg-blue-900 px-4 py-0.5 focus:border-blue-700 border-blue-800 outline-none text-white rounded-lg border-2 transition-colors duration-100 border-solid flex flex-row justify-center items-center text-sm"
                    onClick={() => { dialog.current.showModal() }}
            >
                <FontAwesomeIcon className={`text-lg ${ fetchedData.status ? "text-green-600" : "text-red-600" }`} icon={faServer} />
                <FontAwesomeIcon className="pl-2 text-yellow-400" icon={faCompress} />
                <p className="text-yellow-400"> { fetchedData.compress } </p>
                <FontAwesomeIcon className="pl-2 text-green-400" icon={faBullhorn} />
                <p className="text-green-400"> 0 </p>
                <FontAwesomeIcon className="pl-2 text-blue-400" icon={faCodeBranch} />
                <p className="text-blue-400"> 0 </p>
            </button>
        </div>	
        <dialog className="fixed inset-0 size-auto max-h-none max-w-none overflow-y-auto bg-transparent backdrop:bg-transparent" id="modal" ref={dialog}>
            <div className="flex flex-col min-h-full items-end justify-center p-4 text-center focus:outline-none sm:items-center sm:p-0">
                
            </div>
        </dialog>
    </>
}