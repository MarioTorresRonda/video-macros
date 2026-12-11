import { openDB } from "@/util/sqliteUtils";
import { NextResponse } from "next/server";

export async function POST(request) {
    const body = await request.json();
    const { counts } = body;

    if (!counts || typeof counts !== 'object') {
        return NextResponse.json({ message: "counts invalid" }, { status: 422 });
    }

    const db = await openDB();

    for (const [format, delta] of Object.entries(counts)) {
        const numericDelta = parseInt(delta) || 0;
        await db.exec(`INSERT OR REPLACE INTO count (format, delta) VALUES ('${format}', ${numericDelta})`);
    }

    return NextResponse.json({ message: "counts updated" }, { status: 200 });
}