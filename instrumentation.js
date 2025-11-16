
import createConnection from "./app/lib/db/mysql";
export async function register() {
    await createConnection();
}