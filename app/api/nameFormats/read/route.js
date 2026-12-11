import { openDB, readDB } from "@/util/sqliteUtils";
import { NextResponse } from "next/server";

export async function GET(request) {
    const db = await openDB();
    const result = await readDB(db, 'SELECT format, delta FROM count;');

    const counts = {};
    result.forEach((row) => {
        counts[row.format] = row.delta;
    });

    return NextResponse.json({ counts }, { status: 200 });
}