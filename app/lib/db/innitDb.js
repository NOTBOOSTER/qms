import Logger from "../logger";

const logger = new Logger("DB");

const initDb = async (connection) => {
  try {
    await connection.query(
      `CREATE DATABASE IF NOT EXISTS ${process.env.DATABASE_NAME}`
    );
    logger.success(`Database ${process.env.DATABASE_NAME} created or already exists.`);

    await connection.query(`USE ${process.env.DATABASE_NAME}`);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS messages (
        id INT AUTO_INCREMENT PRIMARY KEY,
        customer_name VARCHAR(255) NOT NULL,
        customer_email VARCHAR(255),
        customer_phone VARCHAR(50),
        channel ENUM('email', 'twitter', 'instagram', 'chat', 'whatsapp', 'facebook') NOT NULL,
        subject VARCHAR(500),
        message TEXT NOT NULL,
        category VARCHAR(50) DEFAULT NULL,
        tags JSON DEFAULT NULL,
        sentiment ENUM('positive', 'neutral', 'negative') DEFAULT 'neutral',
        priority ENUM('low', 'medium', 'high', 'urgent') DEFAULT 'medium',
        status ENUM('new', 'in_progress', 'resolved', 'closed') DEFAULT 'new',
        assigned_to VARCHAR(255) DEFAULT NULL,
        department VARCHAR(100) DEFAULT NULL,
        ai_suggested_response TEXT DEFAULT NULL,
        ai_confidence DECIMAL(3,2) DEFAULT NULL,
        ai_analyzed_at TIMESTAMP NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        first_response_at TIMESTAMP NULL,
        resolved_at TIMESTAMP NULL,
        INDEX idx_status (status),
        INDEX idx_priority (priority),
        INDEX idx_channel (channel),
        INDEX idx_category (category),
        INDEX idx_assigned_to (assigned_to),
        INDEX idx_created_at (created_at),
        INDEX idx_customer_email (customer_email)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS message_history (
        id INT AUTO_INCREMENT PRIMARY KEY,
        message_id INT NOT NULL,
        action_type ENUM('status_change', 'assignment', 'priority_change', 'reply', 'note') NOT NULL,
        old_value VARCHAR(255),
        new_value VARCHAR(255),
        action_by VARCHAR(255),
        note TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (message_id) REFERENCES messages(id) ON DELETE CASCADE,
        INDEX idx_message_id (message_id),
        INDEX idx_created_at (created_at)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS team_members (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        department VARCHAR(100),
        role VARCHAR(100),
        active BOOLEAN DEFAULT TRUE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_email (email),
        INDEX idx_department (department),
        INDEX idx_active (active)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS responses (
        id INT AUTO_INCREMENT PRIMARY KEY,
        message_id INT NOT NULL,
        response_text TEXT NOT NULL,
        responded_by VARCHAR(255),
        is_ai_generated BOOLEAN DEFAULT FALSE,
        sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (message_id) REFERENCES messages(id) ON DELETE CASCADE,
        INDEX idx_message_id (message_id),
        INDEX idx_sent_at (sent_at)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    logger.success("Database initialization complete!");

  } catch (error) {
    logger.error("Error initializing database:", error);
    throw error;
  }
};

export default initDb;