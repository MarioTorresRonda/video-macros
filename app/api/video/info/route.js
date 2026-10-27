
const { exec } = require('child_process');
const { promisify } = require('util');

const execAsync = promisify(exec);

import { NextResponse } from "next/server";
import path from "path";


export async function GET(request) {
  
    const searchParams = request.nextUrl.searchParams;

    const dirPath = searchParams.get('dirPath');
    if ( !dirPath ) {
        return NextResponse.json({ message : "dirPath invalid"  }, { status: 422 });
    }

    const filesCount = searchParams.get('filesCount');
    if ( !filesCount ) {
        return NextResponse.json({ message : "filesCount invalid"  }, { status: 422 });
    }

    let files = new Array(filesCount);
    for (let index = 0; index < filesCount; index++) {
      const file = searchParams.get(`file${index}`);
      if ( !file ) {
          return NextResponse.json({ message : `file ${index} invalid`  }, { status: 422 });
      }
      files[index] = file;
    }

    let response =  []
    for (let i = 0; i < files.length; i++) {
        const fileName = files[i];
        response.push( commandFFProbe( dirPath, fileName ) );
    }

    response = await Promise.all( response )

    return NextResponse.json({ message : response }, { status: 200 });
}

async function commandFFProbe( dirPath, fileName ) {
    let stdoutJSON;
    try{
        const exec = `ffprobe -v error -select_streams a -show_entries stream=index:stream_tags=title,language,handler_name -print_format json -show_format "${ path.join( dirPath, fileName ) }"`
        stdoutJSON = JSON.parse( (await execAsync( exec )).stdout );
    }catch(e) {
        stdoutJSON = { message: "Invalid" + e };
    }
    return stdoutJSON;
}