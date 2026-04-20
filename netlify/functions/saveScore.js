exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  const { player_name, score, time_seconds } = JSON.parse(event.body);

  const res = await fetch(`${process.env.SUPABASE_URL}/rest/v1/scores`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'apikey': process.env.SUPABASE_ANON_KEY,
      'Authorization': `Bearer ${process.env.SUPABASE_ANON_KEY}`
    },
    body: JSON.stringify({ player_name, score, time_seconds })
  });

  if (!res.ok) {
    return { statusCode: 500, body: 'Error saving score' };
  }

  return { statusCode: 200, body: JSON.stringify({ success: true }) };
};