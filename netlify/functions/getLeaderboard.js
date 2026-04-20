exports.handler = async () => {
  const res = await fetch(
    `${process.env.SUPABASE_URL}/rest/v1/scores?select=player_name,score&order=score.desc&limit=10`,
    {
      headers: {
        'apikey': process.env.SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${process.env.SUPABASE_ANON_KEY}`
      }
    }
  );

  const data = await res.json();
  return {
    statusCode: 200,
    body: JSON.stringify(data)
  };
};