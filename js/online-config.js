/* Configuração do MODO ONLINE (Supabase).
   Dados do projeto: Supabase → Project Settings → API Keys.
   A "publishable key" é pública por design (pode ficar no navegador); a segurança
   vem das regras do banco (RLS) e da função "game" no servidor.
   NUNCA coloque aqui a secret key (sb_secret_...). */
window.ONLINE_CONFIG = {
  url: 'https://vicncicxcvggpjmtyxas.supabase.co',
  anonKey: 'sb_publishable_Bb38BqSxwPITCMkhVHhjtA_VSxEqa4H',
};
