window.PortfolioCloud = (() => {
  const SUPABASE_URL = '';      // Optional: 'https://YOUR-PROJECT.supabase.co'
  const SUPABASE_ANON_KEY = ''; // Optional: 'YOUR-ANON-PUBLIC-KEY'

  const isConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

  async function request(table, options = {}) {
    if (!isConfigured) return null;
    const { method = 'GET', body = null, query = '' } = options;
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}${query}`, {
      method,
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        'Content-Type': 'application/json',
        Prefer: 'return=representation'
      },
      body: body ? JSON.stringify(body) : null
    });
    if (!res.ok) throw new Error(`Supabase error: ${res.status}`);
    return res.json();
  }

  return {
    isConfigured,
    async saveContactMessage(payload) {
      if (!isConfigured) return { localOnly: true };
      return request('contact_messages', { method: 'POST', body: payload });
    },
    async syncProject(project) {
      if (!isConfigured) return null;
      return request('projects', { method: 'POST', body: project });
    },
    async syncCertificate(cert) {
      if (!isConfigured) return null;
      return request('certificates', { method: 'POST', body: cert });
    }
  };
})();