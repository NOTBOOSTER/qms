import { NextResponse } from "next/server";
import createConnection from "@/app/lib/db/mysql";
import Logger from "@/app/lib/logger";

const logger = new Logger("API-Team");

export async function POST(request) {
  const connection = await createConnection();
  const filters = await request.json();
}

export async function GET() {
    const connection = await createConnection();
    try {
        const [teams] = await connection.query("SELECT * FROM team_members");
        return NextResponse.json({ teams });
    } catch (error) {
        logger.error("Error fetching teams:", error);
        return NextResponse.json(
            { error: "Error fetching teams" },
            { status: 500 }
        );
    }
}
