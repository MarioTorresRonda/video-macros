"use client";

import { nameFormatList } from "@/nameFormats/main";
import { readNameFormatCounts, updateNameFormatCounts } from "@/http/nameFormats";
import { useFetch } from "@/hooks/useFetch";
import { faSlidersH, faFloppyDisk, faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useRef, useState, useEffect } from "react";

export default function NameFormats() {

    const dialog = useRef();
    const [body, setbody] = useState([])
    const [formatValues, setFormatValues] = useState(() => {
        const initial = {};
        nameFormatList.forEach(format => {
            initial[format.name] = 0;
        });
        return initial;
    });

    const { isFetching, fetchedData, error, setFetchedData } = useFetch(readNameFormatCounts, body, {}, []);

    useEffect(() => {
        if (fetchedData.counts) {
            const newValues = { ...formatValues };
            nameFormatList.forEach(format => {
                if (fetchedData.counts[format.name] !== undefined) {
                    newValues[format.name] = fetchedData.counts[format.name];
                }
            });
            setFormatValues(newValues);
        }
    }, [fetchedData]);

    async function handleSave() {
        const counts = {};
        nameFormatList.forEach(format => {
            counts[format.name] = formatValues[format.name] || 0;
        });

        await updateNameFormatCounts({ counts }, {});
    }

    return (
        <>
            <div className="absolute top-2 left-78">
                <button
                    className="bg-purple-900 px-3 focus:border-purple-700 border-purple-800 outline-none text-white rounded-lg border-2 transition-colors duration-100 border-solid hover:bg-purple-800"
                    onClick={() => { dialog.current.showModal() }}
                    aria-label="Formatos de nombre"
                >
                    <FontAwesomeIcon className={`text-lg`} icon={faSlidersH} />
                </button>
            </div>
            <dialog className="fixed inset-0 size-auto max-h-none max-w-none overflow-y-auto bg-transparent backdrop:bg-transparent" id="nameFormatsModal" ref={dialog}>
                <div className="flex flex-col min-h-full items-end justify-center p-4 text-center focus:outline-none sm:items-center sm:p-0">
                    <div className="bg-gray-800 px-4 pt-5 pb-4 sm:p-6 sm:pb-4 rounded-lg relative w-[900px] max-h-[80vh] overflow-y-auto">
                        <div className="flex flex-col gap-2 sm:items-start">
                            <p className="text-white text-xl mb-4"> Configuraciones de Formato </p>
                            <div className="grid grid-cols-3 gap-4 max-h-[60vh] overflow-y-auto">
                                {nameFormatList.map((format, index) => (
                                    <div key={format.name} className="flex items-center justify-between w-full bg-slate-700/50 px-3 py-2 rounded min-w-0">
                                        <label className="text-white text-base font-medium truncate pr-4" title={format.name}>
                                            {format.name}
                                        </label>
                                        <input
                                            type="number"
                                            value={formatValues[format.name] || 0}
                                            onChange={(e) => {
                                                setFormatValues(prev => ({
                                                    ...prev,
                                                    [format.name]: parseInt(e.target.value) || 0
                                                }));
                                            }}
                                            className="w-24 h-8 bg-slate-600 px-2 outline-none text-white border-2 transition-colors duration-100 border-solid focus:border-purple-400 border-slate-700 text-center"
                                            min="0"
                                        />
                                    </div>
                                ))}
                            </div>
                            <button
                                className="bg-purple-900 px-4 py-2 focus:border-purple-700 border-purple-800 outline-none text-white rounded-lg border-2 transition-colors duration-100 border-solid hover:bg-purple-800 flex items-center justify-center gap-2 mt-4 w-full"
                                onClick={handleSave}
                                disabled={isFetching}
                            >
                                <FontAwesomeIcon icon={faFloppyDisk} />
                                <span>Guardar Configuraciones</span>
                            </button>
                        </div>
                        <div className="absolute top-2 right-2">
                            <button
                                onClick={() => { dialog.current.close() }}
                                className="mt-3 inline-flex w-full justify-center rounded-md bg-white/10 px-3 py-2 text-sm font-semibold text-white inset-ring inset-ring-white/5 hover:bg-white/20 sm:mt-0 sm:w-auto"
                                aria-label="Cerrar"
                            >
                                <FontAwesomeIcon icon={faXmark} className="text-lg" />
                            </button>
                        </div>
                    </div>
                </div>
            </dialog>
        </>
    );
}