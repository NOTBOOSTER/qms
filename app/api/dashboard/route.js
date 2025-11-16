import createConnection from "@/app/lib/db/mysql";
import { NextResponse } from "next/server";
import Logger from "@/app/lib/logger";

const logger = new Logger("API-Dashboard");

export async function GET() {
  const connection = await createConnection();
  try {
    const [totalMessages] = await connection.query(
      "SELECT COUNT(*) AS totalMessages FROM messages"
    );
    const [totalResolvedMessages] = await connection.query(
      "SELECT COUNT(*) AS totalResolvedMessages FROM messages WHERE status = 'resolved'"
    );
    const [totalUrgentMessages] = await connection.query(
      "SELECT COUNT(*) AS totalUrgentMessages FROM messages WHERE priority = 'urgent' AND status != 'resolved'"
    );
    const [totalUnresolvedMessages] = await connection.query(
      "SELECT COUNT(*) AS totalUnresolvedMessages FROM messages WHERE status != 'resolved'"
    );

    const [inChannel] = await connection.query(
      "SELECT channel, COUNT(*) AS count FROM messages GROUP BY channel"
    );

    const [messagesByDays] = await connection.query(
      "SELECT DATE_FORMAT(created_at, '%Y-%m-%d') AS day, COUNT(*) AS count FROM messages GROUP BY day ORDER BY day DESC LIMIT 7"
    );

    const [History] = await connection.query(
      "SELECT * FROM message_history ORDER BY created_at DESC LIMIT 5"
    );

    return NextResponse.json({
      total: {
        totalMessages: totalMessages[0].totalMessages,
        totalResolvedMessages: totalResolvedMessages[0].totalResolvedMessages,
        totalUrgentMessages: totalUrgentMessages[0].totalUrgentMessages,
        totalUnresolvedMessages:
          totalUnresolvedMessages[0].totalUnresolvedMessages,
      },
      inChannels: inChannel,
      messagesByDays: messagesByDays
        .map((day) => ({
          day: day.day,
          count: day.count,
        }))
        .reverse(),
      History: History,
    });
  } catch (error) {
    logger.error("Error fetching dashboard data:", error);
    return NextResponse.json(
      { error: "Error fetching dashboard data" },
      { status: 500 }
    );
  }
}
