import { FormEvent, useState } from 'react';
import { LockKeyhole, ArrowLeft, ShieldCheck } from 'lucide-react';

interface Props {
  onLogin: (senha: string) => Promise<boolean>;
}

export default function AdminLogin({ onLogin }: Props) {
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErro('');
    setCarregando(true);
    try {
      const sucesso = await onLogin(senha);
      if (!sucesso) {
        setErro('Senha incorreta. Tente novamente.');
        setSenha('');
      }
    } catch {
      setErro('Não foi possível validar o acesso. Tente novamente.');
    } finally {
      setCarregando(false);
    }
  };

  return (
    <main className="min-h-screen bg-green-950 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <a href="/" className="inline-flex items-center gap-2 text-green-200 hover:text-white text-sm mb-8 transition-colors">
          <ArrowLeft size={16} />
          Voltar para a loja
        </a>
        <div className="bg-white rounded-3xl shadow-2xl p-8 sm:p-10">
          <div className="flex items-center justify-center w-16 h-16 bg-green-100 rounded-2xl mb-6">
            <LockKeyhole className="text-green-700" size={30} />
          </div>
          <p className="text-sm font-semibold text-green-700 uppercase tracking-wider mb-2">Área restrita</p>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Painel da loja</h1>
          <p className="text-gray-500 text-sm mb-8">Acesse para atualizar produtos, categorias e regras de entrega.</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <label className="block">
              <span className="text-sm font-semibold text-gray-700">Senha de acesso</span>
              <input
                type="password"
                value={senha}
                onChange={event => setSenha(event.target.value)}
                autoFocus
                required
                className="mt-2 w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="Digite sua senha"
              />
            </label>
            {erro && <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">{erro}</p>}
            <button
              type="submit"
              disabled={carregando}
              className="w-full bg-green-700 hover:bg-green-800 disabled:bg-green-300 text-white font-bold py-3 rounded-xl transition-all duration-200 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-green-600 focus:ring-offset-2"
            >
              {carregando ? 'Verificando...' : 'Entrar no painel'}
            </button>
          </form>
          <div className="flex items-center gap-2 mt-8 pt-6 border-t border-gray-100 text-xs text-gray-400">
            <ShieldCheck size={15} className="text-green-600" />
            Acesso protegido para gestão da loja
          </div>
        </div>
      </div>
    </main>
  );
}
