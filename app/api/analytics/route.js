import { NextResponse } from "next/server";
import createConnection from "@/app/lib/db/mysql";
import Logger from "@/app/lib/logger";

const logger = new Logger("API-Analytics");

export async function POST(request) {
  const connection = await createConnection();
  const { days } = await request.json();

  if (!days || isNaN(days)) {
    return NextResponse.json({ error: "Invalid days" }, { status: 400 });
  }

  try {
    const responseTimeSQL = `
      SELECT 
        DATE(created_at) AS date,
        AVG(
          TIMESTAMPDIFF(
            SECOND,
            created_at,
            COALESCE(first_response_at, resolved_at)
          )
        ) AS avg_response_time
      FROM messages
      WHERE created_at >= NOW() - INTERVAL ? DAY
      GROUP BY DATE(created_at)
      ORDER BY DATE(created_at)
    `;
    const [responseTrends] = await connection.query(responseTimeSQL, [days]);

    const prioritySQL = `
      SELECT priority AS name, COUNT(*) AS value
      FROM messages
      WHERE created_at >= NOW() - INTERVAL ? DAY
      GROUP BY priority
    `;
    const [priorityStats] = await connection.query(prioritySQL, [days]);

    const categorySQL = `
      SELECT category AS name, COUNT(*) AS value
      FROM messages
      WHERE created_at >= NOW() - INTERVAL ? DAY
      GROUP BY category
    `;
    const [categoryStats] = await connection.query(categorySQL, [days]);

    const performersSQL = `
      SELECT 
        assigned_to AS agent,
        COUNT(*) AS resolved_count
      FROM messages
      WHERE status = 'resolved'
        AND resolved_at >= NOW() - INTERVAL ? DAY
      GROUP BY assigned_to
      ORDER BY resolved_count DESC
      LIMIT 5
    `;
    const [topPerformers] = await connection.query(performersSQL, [days]);

    return NextResponse.json({
      line: responseTrends.map((item) => ({
        day: item.date,
        value: item.avg_response_time || 0,
      })),
      priority: priorityStats.map((item) => ({
        name: item.name,
        value: item.value,
      })),
      category: categoryStats.map((item) => ({
        name: item.name || "Uncategorized",
        value: item.value,
      })),
      performers: topPerformers.map((item) => ({
        name: item.agent || "Unknown",
        value: item.resolved_count,
      })),
    });

  } catch (error) {
    logger.error("Analytics error:", error);
    return NextResponse.json(
      { error: "Failed to fetch analytics" },
      { status: 500 }
    );
  }
}
