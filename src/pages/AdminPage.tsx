import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import AdminLogin from '@/components/admin/AdminLogin';
import AdminDashboard from '@/components/admin/AdminDashboard';

export default function AdminPage() {
  const [autenticado, setAutenticado] = useState(false);

  useEffect(() => {
    const sessao = sessionStorage.getItem('admin_autenticado');
    if (sessao === 'true') setAutenticado(true);
  }, []);

  const handleLogin = async (senha: string) => {
    const { data } = await supabase
      .from('configuracoes')
      .select('valor')
      .eq('chave', 'admin_senha')
      .maybeSingle();

    const senhaCorreta = data?.valor ?? 'racaoadm';
    if (senha === senhaCorreta) {
      sessionStorage.setItem('admin_autenticado', 'true');
      setAutenticado(true);
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    sessionStorage.removeItem('admin_autenticado');
    setAutenticado(false);
  };

  if (!autenticado) {
    return <AdminLogin onLogin={handleLogin} />;
  }

  return <AdminDashboard onLogout={handleLogout} />;
}
