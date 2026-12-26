import { useState } from 'react';
import { MapPin, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import type { ResultadoFrete } from '@/types/database';

interface Props {
  onFreteCalculado: (frete: ResultadoFrete | null) => void;
  onEnderecoChange: (endereco: string) => void;
}

export default function FreteCalculator({ onFreteCalculado, onEnderecoChange }: Props) {
  const [cep, setCep] = useState('');
  const [complemento, setComplemento] = useState('');
  const [loading, setLoading] = useState(false);
  const [resultado, setResultado] = useState<ResultadoFrete | null>(null);
  const [erro, setErro] = useState('');

  const formatarCep = (valor: string) => {
    const numeros = valor.replace(/\D/g, '');
    if (numeros.length <= 5) return numeros;
    return `${numeros.slice(0, 5)}-${numeros.slice(5, 8)}`;
  };

  const calcularFrete = async () => {
    const cepLimpo = cep.replace(/\D/g, '');
    if (cepLimpo.length !== 8) {
      setErro('Por favor, informe um CEP válido com 8 dígitos.');
      return;
    }

    setLoading(true);
    setErro('');
    setResultado(null);
    onFreteCalculado(null);

    try {
      const apiUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/calcular-frete`;
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: import.meta.env.VITE_SUPABASE_ANON_KEY,
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({ cep: cepLimpo, endereco: complemento }),
      });
      const data = await response.json() as ResultadoFrete & { error?: string };
      if (!response.ok || data.error) {
        setErro(data.error ?? 'Falha ao calcular o frete. Tente novamente.');
        return;
      }
      if (typeof data.distancia_km !== 'number' || typeof data.valor_frete !== 'number' || !data.tempo_estimado) {
        setErro('A resposta do cálculo de frete está incompleta. Tente novamente.');
        return;
      }
      onEnderecoChange(data.endereco_formatado);
      setResultado(data);
      onFreteCalculado(data);
    } catch (err) {
      setErro('Falha ao calcular o frete. Verifique o CEP e tente novamente.');
      console.error('freight request failed', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 bg-white rounded-xl border border-gray-200 space-y-3">
      <p className="text-sm font-semibold text-gray-700 flex items-center gap-2">
        <MapPin size={16} className="text-green-600" />
        Calcular frete
      </p>

      <div className="flex gap-2">
        <input
          type="text"
          value={cep}
          onChange={e => setCep(formatarCep(e.target.value))}
          placeholder="CEP (ex: 54120-445)"
          maxLength={9}
          className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
        />
        <button
          onClick={calcularFrete}
          disabled={loading}
          className="px-4 py-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-300 text-white text-sm font-semibold rounded-lg transition-colors duration-200 flex items-center gap-1.5 focus:outline-none focus:ring-2 focus:ring-green-600"
        >
          {loading ? <Loader2 size={16} className="animate-spin" /> : 'Calcular'}
        </button>
      </div>

      <input
        type="text"
        value={complemento}
        onChange={e => setComplemento(e.target.value)}
        placeholder="Número / complemento (opcional)"
        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
      />

      {erro && (
        <div className="flex items-start gap-2 p-3 bg-red-50 rounded-lg text-red-700 text-sm">
          <AlertCircle size={16} className="flex-shrink-0 mt-0.5" />
          <span>{erro}</span>
        </div>
      )}

      {resultado && (
        <div className="flex items-start gap-2 p-3 bg-green-50 rounded-lg text-green-800 text-sm">
          <CheckCircle size={16} className="flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">Frete calculado!</p>
            <p className="text-green-700">
              {resultado.distancia_km.toFixed(1)} km — {resultado.tempo_estimado} —{' '}
              <strong>{resultado.valor_frete.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</strong>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
