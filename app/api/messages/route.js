import createConnection from "@/app/lib/db/mysql";
import { NextResponse } from "next/server";
import Logger from "@/app/lib/logger";

const logger = new Logger("API-Messages");

export async function POST(request) {
  const connection = await createConnection();
  const filters = await request.json();

  const getMessages = async (filters) => {
    let query = "SELECT * FROM messages WHERE 1=1";
    const queryParams = [];
    if (filters.status && filters.status.length > 0) {
      query += ` AND status IN (${filters.status.map(() => "?").join(",")})`;
      queryParams.push(...filters.status);
    }
    if (filters.priority && filters.priority.length > 0) {
      query += ` AND priority IN (${filters.priority
        .map(() => "?")
        .join(",")})`;
      queryParams.push(...filters.priority);
    }
    if (filters.channel && filters.channel.length > 0) {
      query += ` AND channel IN (${filters.channel.map(() => "?").join(",")})`;
      queryParams.push(...filters.channel);
    }
    if (filters.category && filters.category.length > 0) {
      query += ` AND category IN (${filters.category
        .map(() => "?")
        .join(",")})`;
      queryParams.push(...filters.category);
    }
    query += " ORDER BY created_at DESC LIMIT 20";
    const [rows] = await connection.query(query, queryParams);
    return rows;
  };
  try {
    const messages = await getMessages(filters);
    const totalStatusCounts = await connection.query(
      `SELECT 
        SUM(CASE WHEN status = 'new' THEN 1 ELSE 0 END) AS new,
        SUM(CASE WHEN status = 'in_progress' THEN 1 ELSE 0 END) AS in_progress,
        SUM(CASE WHEN status = 'resolved' THEN 1 ELSE 0 END) AS resolved
        FROM messages`
    );
    const statusCounts = totalStatusCounts[0];
    return NextResponse.json({ messages, statusCounts });
  } catch (error) {
    logger.error("Error fetching filtered messages:", error);
    return NextResponse.json(
      { error: "Error fetching filtered messages" },
      { status: 500 }
    );
  }
}
