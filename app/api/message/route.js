import createConnection from "@/app/lib/db/mysql";
import { NextResponse } from "next/server";
import Logger from "@/app/lib/logger";
import groqService from "@/app/lib/ai/groq";

const logger = new Logger("API-Message");

export async function POST(request) {
  const connection = await createConnection();
  try {
    const { customer_name, customer_email, customer_phone, channel, subject, message } = await request.json();

    if (!customer_name || !channel || !message) {
      return NextResponse.json(
        { error: "customer_name, channel, and message are required" },
        { status: 400 }
      );
    }

    const [result] = await connection.query(
      `INSERT INTO messages (customer_name, customer_email, customer_phone, channel, subject, message, status) 
       VALUES (?, ?, ?, ?, ?, ?, 'new')`,
      [customer_name, customer_email || null, customer_phone || null, channel, subject || null, message]
    );

    const messageId = result.insertId;

    const analysis = await groqService.analyzeMessage(message);

    const department = await groqService.suggestDepartment(analysis.category);

    await connection.query(
      `UPDATE messages 
       SET category = ?, 
           priority = ?, 
           sentiment = ?,
           ai_suggested_response = ?,
           ai_confidence = ?,
           ai_analyzed_at = NOW(),
           tags = ?,
           department = ?
       WHERE id = ?`,
      [
        analysis.category,
        analysis.priority,
        analysis.sentiment,
        analysis.suggestedResponse,
        analysis.confidence,
        JSON.stringify(analysis.tags),
        department,
        messageId
      ]
    );

    await connection.query(
      `INSERT INTO message_history 
       (message_id, action_type, new_value, action_by, note) 
       VALUES (?, 'note', ?, 'AI', ?)`,
      [
        messageId,
        analysis.category,
        `Auto-categorized as ${analysis.category} with ${(analysis.confidence * 100).toFixed(0)}% confidence`
      ]
    );

    const [messages] = await connection.query(
      "SELECT * FROM messages WHERE id = ?",
      [messageId]
    );

    return NextResponse.json({
      success: true,
      message: messages[0],
      analysis: {
        category: analysis.category,
        priority: analysis.priority,
        sentiment: analysis.sentiment,
        confidence: analysis.confidence,
        tags: analysis.tags,
        suggestedDepartment: department
      }
    });

  } catch (error) {
    logger.error("Error creating message:", error);
    return NextResponse.json(
      { error: "Error creating message" },
      { status: 500 }
    );
  }
}