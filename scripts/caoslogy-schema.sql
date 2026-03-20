-- =============================================================================
-- CAOSLOGY - Schema do Banco de Dados (Supabase/PostgreSQL)
-- Projeto: caostology (wlgvyvwamzhoajpqhdak)
-- =============================================================================

-- Habilitar extensões necessárias
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- =============================================================================
-- 1. CANDIDATURAS - Candidaturas de membros
-- =============================================================================
CREATE TABLE IF NOT EXISTS candidaturas (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  candidatura_id TEXT UNIQUE NOT NULL,
  status TEXT NOT NULL DEFAULT 'pendente' CHECK (status IN ('pendente', 'aprovado', 'rejeitado')),
  nome TEXT NOT NULL,
  ultimo_nome TEXT NOT NULL,
  email TEXT NOT NULL,
  telefone TEXT NOT NULL,
  cpf TEXT NOT NULL,
  data_nascimento TEXT NOT NULL,
  cidade_iniciacao TEXT NOT NULL,
  endereco TEXT NOT NULL,
  complemento TEXT,
  cidade TEXT NOT NULL,
  estado TEXT NOT NULL,
  cep TEXT NOT NULL,
  foto_perfil_url TEXT,
  aceita_lgpd BOOLEAN NOT NULL DEFAULT false,
  data_envio TIMESTAMPTZ NOT NULL DEFAULT now(),
  data_aprovacao TIMESTAMPTZ,
  data_rejeicao TIMESTAMPTZ,
  aprovado_por TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =============================================================================
-- 2. CANDIDATURA_RESPOSTAS - Respostas do questionário
-- =============================================================================
CREATE TABLE IF NOT EXISTS candidatura_respostas (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  candidatura_id UUID NOT NULL REFERENCES candidaturas(id) ON DELETE CASCADE,
  dependentes_menores TEXT NOT NULL,
  ordem_tradicional TEXT NOT NULL,
  ordem_tradicional_quais TEXT,
  disposicao_estudar TEXT NOT NULL,
  proponho_praticar TEXT NOT NULL,
  acredita_deus TEXT NOT NULL,
  respeita_diversidade TEXT NOT NULL,
  respeita_leis TEXT NOT NULL,
  comprometo_estatutos TEXT NOT NULL,
  compreendo_conhecimento TEXT NOT NULL,
  entendimento_taxa TEXT NOT NULL,
  reacao_desafios TEXT NOT NULL,
  valoriza_jornada TEXT NOT NULL,
  lida_informacoes TEXT NOT NULL,
  qualidades_identifica TEXT NOT NULL,
  como_conheceu TEXT,
  indicado_por TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =============================================================================
-- 3. CANDIDATURA_SCORING - Pontuação das candidaturas
-- =============================================================================
CREATE TABLE IF NOT EXISTS candidatura_scoring (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  candidatura_id UUID NOT NULL REFERENCES candidaturas(id) ON DELETE CASCADE,
  pontuacao_total NUMERIC NOT NULL DEFAULT 0,
  pontuacao_maxima NUMERIC NOT NULL DEFAULT 0,
  percentual NUMERIC NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'EM_ANALISE' CHECK (status IN ('APROVADO', 'EM_ANALISE', 'REPROVADO')),
  detalhes_perguntas JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =============================================================================
-- 4. CONTACT_MESSAGES - Mensagens de contato
-- =============================================================================
CREATE TABLE IF NOT EXISTS contact_messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  nome TEXT NOT NULL,
  email TEXT NOT NULL,
  assunto TEXT NOT NULL,
  mensagem TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'novo' CHECK (status IN ('novo', 'lido', 'respondido', 'arquivado')),
  respondido_por TEXT,
  resposta TEXT,
  data_resposta TIMESTAMPTZ,
  ip_address TEXT,
  user_agent TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =============================================================================
-- 5. PAYMENTS - Pagamentos (Stripe)
-- =============================================================================
CREATE TABLE IF NOT EXISTS payments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  candidatura_id UUID REFERENCES candidaturas(id) ON DELETE SET NULL,
  tipo TEXT NOT NULL CHECK (tipo IN ('matricula', 'mensalidade')),
  plano_id TEXT NOT NULL,
  plano_nome TEXT NOT NULL,
  valor NUMERIC NOT NULL,
  moeda TEXT NOT NULL DEFAULT 'BRL',
  stripe_session_id TEXT,
  stripe_payment_intent_id TEXT,
  stripe_customer_id TEXT,
  stripe_subscription_id TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'succeeded', 'failed', 'canceled', 'refunded')),
  cliente_nome TEXT,
  cliente_email TEXT,
  cliente_cpf TEXT,
  metadata JSONB,
  data_pagamento TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =============================================================================
-- 6. ADMINS - Administradores
-- =============================================================================
CREATE TABLE IF NOT EXISTS admins (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  nome TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  senha_hash TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'admin' CHECK (role IN ('super_admin', 'admin', 'moderator')),
  permissoes TEXT[] DEFAULT '{}',
  ativo BOOLEAN NOT NULL DEFAULT true,
  ultimo_acesso TIMESTAMPTZ,
  reset_token TEXT,
  reset_token_expires TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =============================================================================
-- 7. AUDIT_LOGS - Log de auditoria
-- =============================================================================
CREATE TABLE IF NOT EXISTS audit_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  admin_id UUID REFERENCES admins(id) ON DELETE SET NULL,
  admin_email TEXT,
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id TEXT,
  old_values JSONB,
  new_values JSONB,
  description TEXT,
  ip_address TEXT,
  user_agent TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =============================================================================
-- 8. EMAIL_LOGS - Log de emails enviados
-- =============================================================================
CREATE TABLE IF NOT EXISTS email_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  to_email TEXT NOT NULL,
  to_name TEXT,
  from_email TEXT NOT NULL,
  from_name TEXT,
  subject TEXT NOT NULL,
  template TEXT,
  body_preview TEXT,
  candidatura_id UUID REFERENCES candidaturas(id) ON DELETE SET NULL,
  contact_message_id UUID REFERENCES contact_messages(id) ON DELETE SET NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'sent', 'delivered', 'failed', 'bounced')),
  error_message TEXT,
  provider TEXT,
  provider_message_id TEXT,
  sent_at TIMESTAMPTZ,
  delivered_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =============================================================================
-- 9. FUNDADOR_CONTENT - Conteúdo do fundador
-- =============================================================================
CREATE TABLE IF NOT EXISTS fundador_content (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  nome TEXT NOT NULL,
  titulo TEXT NOT NULL,
  foto_principal_url TEXT,
  foto_secundaria_url TEXT,
  foto_cesh_url TEXT,
  introducao TEXT,
  origem_formacao TEXT,
  processamento_mental TEXT,
  producao_intelectual TEXT,
  escolas_misterio TEXT,
  dor_proposito TEXT,
  caostologia TEXT,
  cesh TEXT,
  obra_continuidade TEXT,
  principio_orientador TEXT,
  citacao_destaque TEXT,
  ativo BOOLEAN NOT NULL DEFAULT true,
  updated_by TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =============================================================================
-- 10. VIDEOS - Vídeos e palestras
-- =============================================================================
CREATE TABLE IF NOT EXISTS videos (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  titulo TEXT NOT NULL,
  descricao TEXT NOT NULL DEFAULT '',
  descricao_completa TEXT DEFAULT '',
  youtube_url TEXT NOT NULL,
  youtube_id TEXT NOT NULL,
  thumbnail_url TEXT,
  categoria TEXT NOT NULL DEFAULT 'palestra',
  duracao TEXT DEFAULT '',
  ordem INTEGER NOT NULL DEFAULT 0,
  destaque BOOLEAN NOT NULL DEFAULT false,
  ativo BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =============================================================================
-- 11. IMAGES - Imagens do site
-- =============================================================================
CREATE TABLE IF NOT EXISTS images (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  titulo TEXT,
  descricao TEXT,
  url TEXT NOT NULL,
  storage_path TEXT NOT NULL,
  bucket TEXT NOT NULL,
  categoria TEXT NOT NULL,
  alt_text TEXT,
  largura INTEGER,
  altura INTEGER,
  tamanho_bytes BIGINT,
  mime_type TEXT,
  ordem INTEGER NOT NULL DEFAULT 0,
  ativo BOOLEAN NOT NULL DEFAULT true,
  uploaded_by TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =============================================================================
-- ÍNDICES
-- =============================================================================
CREATE INDEX IF NOT EXISTS idx_candidaturas_status ON candidaturas(status);
CREATE INDEX IF NOT EXISTS idx_candidaturas_email ON candidaturas(email);
CREATE INDEX IF NOT EXISTS idx_candidaturas_cpf ON candidaturas(cpf);
CREATE INDEX IF NOT EXISTS idx_candidaturas_candidatura_id ON candidaturas(candidatura_id);
CREATE INDEX IF NOT EXISTS idx_candidatura_respostas_candidatura_id ON candidatura_respostas(candidatura_id);
CREATE INDEX IF NOT EXISTS idx_candidatura_scoring_candidatura_id ON candidatura_scoring(candidatura_id);
CREATE INDEX IF NOT EXISTS idx_contact_messages_status ON contact_messages(status);
CREATE INDEX IF NOT EXISTS idx_payments_candidatura_id ON payments(candidatura_id);
CREATE INDEX IF NOT EXISTS idx_payments_status ON payments(status);
CREATE INDEX IF NOT EXISTS idx_payments_stripe_session_id ON payments(stripe_session_id);
CREATE INDEX IF NOT EXISTS idx_admins_email ON admins(email);
CREATE INDEX IF NOT EXISTS idx_audit_logs_admin_id ON audit_logs(admin_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_action ON audit_logs(action);
CREATE INDEX IF NOT EXISTS idx_audit_logs_created_at ON audit_logs(created_at);
CREATE INDEX IF NOT EXISTS idx_email_logs_candidatura_id ON email_logs(candidatura_id);
CREATE INDEX IF NOT EXISTS idx_email_logs_status ON email_logs(status);
CREATE INDEX IF NOT EXISTS idx_videos_categoria ON videos(categoria);
CREATE INDEX IF NOT EXISTS idx_videos_ativo ON videos(ativo);
CREATE INDEX IF NOT EXISTS idx_images_categoria ON images(categoria);

-- =============================================================================
-- FUNÇÃO: check_password (usada para autenticação de admins)
-- =============================================================================
CREATE OR REPLACE FUNCTION check_password(password TEXT, hash TEXT)
RETURNS BOOLEAN AS $$
BEGIN
  RETURN hash = crypt(password, hash);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- =============================================================================
-- TRIGGER: updated_at automático
-- =============================================================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER tr_candidaturas_updated_at
  BEFORE UPDATE ON candidaturas
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER tr_contact_messages_updated_at
  BEFORE UPDATE ON contact_messages
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER tr_payments_updated_at
  BEFORE UPDATE ON payments
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER tr_admins_updated_at
  BEFORE UPDATE ON admins
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER tr_fundador_content_updated_at
  BEFORE UPDATE ON fundador_content
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER tr_videos_updated_at
  BEFORE UPDATE ON videos
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER tr_images_updated_at
  BEFORE UPDATE ON images
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- =============================================================================
-- ROW LEVEL SECURITY (RLS)
-- =============================================================================

-- Habilitar RLS em todas as tabelas
ALTER TABLE candidaturas ENABLE ROW LEVEL SECURITY;
ALTER TABLE candidatura_respostas ENABLE ROW LEVEL SECURITY;
ALTER TABLE candidatura_scoring ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE admins ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE email_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE fundador_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE videos ENABLE ROW LEVEL SECURITY;
ALTER TABLE images ENABLE ROW LEVEL SECURITY;

-- Políticas de leitura pública (anon pode ler conteúdo público)
CREATE POLICY "Videos públicos visíveis" ON videos
  FOR SELECT USING (ativo = true);

CREATE POLICY "Fundador conteúdo público" ON fundador_content
  FOR SELECT USING (ativo = true);

CREATE POLICY "Imagens públicas visíveis" ON images
  FOR SELECT USING (ativo = true);

-- Políticas para inserção anônima (formulários públicos)
CREATE POLICY "Candidaturas podem ser criadas" ON candidaturas
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Respostas podem ser criadas" ON candidatura_respostas
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Scoring pode ser criado" ON candidatura_scoring
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Mensagens de contato podem ser criadas" ON contact_messages
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Pagamentos podem ser criados" ON payments
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Email logs podem ser criados" ON email_logs
  FOR INSERT WITH CHECK (true);

-- Nota: O service_role_key bypassa RLS, então todas as operações de admin
-- (leitura, atualização, exclusão) funcionam automaticamente via supabaseAdmin.

-- =============================================================================
-- STORAGE BUCKETS (já criados no dashboard do Supabase - caostology)
-- =============================================================================
-- Bucket: images (PUBLIC, 10MB) - imagens do site
-- Bucket: avatars (PUBLIC, 5MB) - fotos de perfil dos candidatos
-- Bucket: fundador (PUBLIC, 10MB) - imagens do fundador
