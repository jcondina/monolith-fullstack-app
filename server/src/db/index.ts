/**
 * Mocked DB pool that mimics mysql2/promise minimal surface used by the app.
 * - execute(sql, params) => Promise<[rows, fields]>
 * - getConnection() => Promise<{ release(): void }>
 *
 * Keeps an in-memory `users` and `items` collection and handles a few simple
 * SQL patterns used by the controllers (SELECT by email, INSERT user, generic SELECT).
 *
 * This lets the server run without an actual MySQL server for development / tests.
 */
import bcrypt from 'bcryptjs';

type ExecResult = [any[], any];

const users: Array<{ id: number; name: string; email: string; password: string }> = [
  // default seeded user: password = 'password'
  { id: 1, name: 'Admin', email: 'admin@example.com', password: bcrypt.hashSync('password', 10) }
];

const items = [
  { id: 1, name: 'Sample Item 1', description: 'A mocked item' },
  { id: 2, name: 'Sample Item 2', description: 'Another mocked item' }
];

let lastUserId = users.length;

function matches(sql: string, rx: RegExp) {
  return rx.test(sql.replace(/\s+/g, ' ').trim());
}

const pool = {
  // mimic mysql2/promise execute(sql, params)
  async execute(sql: string, params?: any[]): Promise<ExecResult> {
    const normalized = (sql || '').trim();

    // SELECT user by email (used in register / login)
    if (matches(normalized, /select .*from users .*where .*email\s*=\s*\?/i)) {
      const email = params?.[0];
      const found = users.filter(u => u.email === email);
      return [found, []];
    }

    // SELECT id FROM users WHERE email = ?  (lighter variant)
    if (matches(normalized, /select id .*from users .*where .*email\s*=\s*\?/i)) {
      const email = params?.[0];
      const found = users.filter(u => u.email === email).map(u => ({ id: u.id }));
      return [found, []];
    }

    // INSERT INTO users (...) VALUES (?, ?, ?)
    if (matches(normalized, /insert into users/i)) {
      const name = params?.[0];
      const email = params?.[1];
      const password = params?.[2];
      lastUserId += 1;
      const newUser = { id: lastUserId, name, email, password };
      users.push(newUser);
      // mock mysql result with insertId
      const result = { insertId: newUser.id, affectedRows: 1 };
      return [result as any, []];
    }

    // Generic SELECT from items or other tables -> return items
    if (matches(normalized, /select .*from items/i) || matches(normalized, /select .*from /i)) {
      return [items as any, []];
    }

    // Fallback: return empty result
    return [[], []];
  },

  // mimic getConnection used in start()
  async getConnection() {
    return {
      release() {
        /* no-op for mock */
      }
    };
  },

  // keep compatibility if some code calls pool.query
  async query(sql: string, params?: any[]) {
    return this.execute(sql, params);
  }
};

export default pool;