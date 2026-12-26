const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

const json = (body: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

const distanceInKm = (lat1: number, lon1: number, lat2: number, lon2: number) => {
  const radius = 6371;
  const latitudeDelta = ((lat2 - lat1) * Math.PI) / 180;
  const longitudeDelta = ((lon2 - lon1) * Math.PI) / 180;
  const value = Math.sin(latitudeDelta / 2) ** 2
    + Math.cos((lat1 * Math.PI) / 180)
    * Math.cos((lat2 * Math.PI) / 180)
    * Math.sin(longitudeDelta / 2) ** 2;
  return radius * 2 * Math.atan2(Math.sqrt(value), Math.sqrt(1 - value));
};

Deno.serve(async (request: Request) => {
  if (request.method === "OPTIONS") return new Response(null, { status: 200, headers: corsHeaders });

  try {
    if (request.method !== "POST") return json({ error: "Método não permitido." }, 405);

    const body = await request.json() as { cep?: string; endereco?: string };
    const cep = (body.cep ?? "").replace(/\D/g, "");
    if (cep.length !== 8) return json({ error: "Informe um CEP válido com 8 dígitos." }, 400);

    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    const configResponse = await fetch(`${supabaseUrl}/rest/v1/configuracoes?select=chave,valor&chave=in.(frete_taxa_base,frete_km_base,frete_preco_km_extra,frete_km_maximo)`, {
      headers: { apikey: supabaseKey ?? "", Authorization: `Bearer ${supabaseKey ?? ""}` },
    });
    const configRows = configResponse.ok ? await configResponse.json() as Array<{ chave: string; valor: string }> : [];
    const config = Object.fromEntries(configRows.map(row => [row.chave, Number(row.valor)]));
    const taxaBase = config.frete_taxa_base ?? 5;
    const kmBase = config.frete_km_base ?? 5;
    const precoKmExtra = config.frete_preco_km_extra ?? 2;
    const kmMaximo = config.frete_km_maximo ?? 30;

    const viaCepResponse = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    if (!viaCepResponse.ok) return json({ error: "Não foi possível consultar o CEP." }, 502);
    const viaCep = await viaCepResponse.json() as { erro?: boolean; logradouro?: string; bairro?: string; localidade?: string; uf?: string };
    if (viaCep.erro) return json({ error: "CEP não encontrado. Verifique e tente novamente." }, 404);

    const endereco = `${viaCep.logradouro ?? ""}${body.endereco ? `, ${body.endereco}` : ""}, ${viaCep.bairro ?? ""}, ${viaCep.localidade ?? ""} - ${viaCep.uf ?? ""}`;
    const geocodeResponse = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(endereco)}&format=json&limit=1`, {
      headers: { "User-Agent": "MundoDosAnimais/1.0", "Accept-Language": "pt-BR" },
    });
    if (!geocodeResponse.ok) return json({ error: "Não foi possível localizar o endereço." }, 502);
    const locations = await geocodeResponse.json() as Array<{ lat: string; lon: string }>;
    if (!locations.length) return json({ error: "Endereço não localizado. Informe o número ou confira o CEP." }, 404);

    const storeLatitude = -8.1458;
    const storeLongitude = -34.9558;
    const destinationLatitude = Number(locations[0].lat);
    const destinationLongitude = Number(locations[0].lon);
    const distance = distanceInKm(storeLatitude, storeLongitude, destinationLatitude, destinationLongitude) * 1.35;

    if (distance > kmMaximo) return json({ error: `Endereço fora da área de entrega. Atendemos até ${kmMaximo} km da loja.` }, 422);

    const additionalKm = Math.max(0, distance - kmBase);
    const value = taxaBase + additionalKm * precoKmExtra;
    const time = distance < 5 ? "30 – 45 min" : distance < 15 ? "45 – 60 min" : "60 – 90 min";
    return json({ distancia_km: distance, tempo_estimado: time, valor_frete: value, endereco_formatado: endereco });
  } catch (error) {
    console.error("freight calculation failed", error);
    return json({ error: "Falha ao calcular o frete. Tente novamente." }, 500);
  }
});
