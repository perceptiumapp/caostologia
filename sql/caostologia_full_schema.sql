-- =============================================================================
-- CAOSTOLOGIA - Schema Completo do Banco de Dados
-- Migrado do Caostologia com suporte a imagens via Supabase Storage
-- =============================================================================
-- Execute este SQL no Supabase SQL Editor do novo projeto
-- =============================================================================

-- =============================================================================
-- EXTENSÕES
-- =============================================================================
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =============================================================================
-- FUNÇÃO AUXILIAR: updated_at trigger
-- =============================================================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- =============================================================================
-- TABELA: admins
-- Gerencia administradores do sistema
-- =============================================================================
CREATE TABLE IF NOT EXISTS admins (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  nome TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  senha_hash TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'admin',
  permissoes JSONB,
  ativo BOOLEAN NOT NULL DEFAULT true,
  ultimo_acesso TIMESTAMPTZ,
  reset_token TEXT,
  reset_token_expires TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER admins_updated_at
  BEFORE UPDATE ON admins
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- RLS: admins
ALTER TABLE admins ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Service role pode gerenciar admins"
  ON admins FOR ALL
  USING (auth.role() = 'service_role');

-- =============================================================================
-- TABELA: candidaturas
-- Armazena candidaturas/inscrições
-- =============================================================================
CREATE TABLE IF NOT EXISTS candidaturas (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  candidatura_id TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL DEFAULT 'pendente',
  nome TEXT NOT NULL,
  ultimo_nome TEXT NOT NULL,
  email TEXT NOT NULL,
  telefone TEXT NOT NULL,
  cpf TEXT NOT NULL,
  data_nascimento DATE NOT NULL,
  cidade_iniciacao TEXT,
  endereco TEXT NOT NULL,
  complemento TEXT,
  cidade TEXT NOT NULL,
  estado TEXT NOT NULL,
  cep TEXT NOT NULL,
  foto_perfil_url TEXT,
  aceita_lgpd BOOLEAN NOT NULL DEFAULT false,
  data_envio TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  data_aprovacao TIMESTAMPTZ,
  data_rejeicao TIMESTAMPTZ,
  aprovado_por UUID REFERENCES admins(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER candidaturas_updated_at
  BEFORE UPDATE ON candidaturas
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Índices
CREATE INDEX IF NOT EXISTS idx_candidaturas_status ON candidaturas(status);
CREATE INDEX IF NOT EXISTS idx_candidaturas_email ON candidaturas(email);
CREATE INDEX IF NOT EXISTS idx_candidaturas_cpf ON candidaturas(cpf);
CREATE INDEX IF NOT EXISTS idx_candidaturas_candidatura_id ON candidaturas(candidatura_id);

-- RLS: candidaturas
ALTER TABLE candidaturas ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Service role pode gerenciar candidaturas"
  ON candidaturas FOR ALL
  USING (auth.role() = 'service_role');

CREATE POLICY "Anon pode inserir candidaturas"
  ON candidaturas FOR INSERT
  WITH CHECK (true);

-- =============================================================================
-- TABELA: candidatura_respostas
-- Respostas do formulário de candidatura
-- =============================================================================
CREATE TABLE IF NOT EXISTS candidatura_respostas (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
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
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- RLS: candidatura_respostas
ALTER TABLE candidatura_respostas ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Service role pode gerenciar respostas"
  ON candidatura_respostas FOR ALL
  USING (auth.role() = 'service_role');

CREATE POLICY "Anon pode inserir respostas"
  ON candidatura_respostas FOR INSERT
  WITH CHECK (true);

-- =============================================================================
-- TABELA: candidatura_scoring
-- Pontuação automática das candidaturas
-- =============================================================================
CREATE TABLE IF NOT EXISTS candidatura_scoring (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  candidatura_id UUID NOT NULL REFERENCES candidaturas(id) ON DELETE CASCADE,
  pontuacao_total INTEGER NOT NULL DEFAULT 0,
  pontuacao_maxima INTEGER NOT NULL DEFAULT 0,
  percentual NUMERIC NOT NULL DEFAULT 0,
  status TEXT NOT NULL,
  detalhes_perguntas JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- RLS: candidatura_scoring
ALTER TABLE candidatura_scoring ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Service role pode gerenciar scoring"
  ON candidatura_scoring FOR ALL
  USING (auth.role() = 'service_role');

-- =============================================================================
-- TABELA: contact_messages
-- Mensagens do formulário de contato
-- =============================================================================
CREATE TABLE IF NOT EXISTS contact_messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  nome TEXT NOT NULL,
  email TEXT NOT NULL,
  assunto TEXT NOT NULL,
  mensagem TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'novo',
  respondido_por UUID REFERENCES admins(id),
  resposta TEXT,
  data_resposta TIMESTAMPTZ,
  ip_address TEXT,
  user_agent TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER contact_messages_updated_at
  BEFORE UPDATE ON contact_messages
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- RLS: contact_messages
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Service role pode gerenciar mensagens"
  ON contact_messages FOR ALL
  USING (auth.role() = 'service_role');

CREATE POLICY "Anon pode enviar mensagens"
  ON contact_messages FOR INSERT
  WITH CHECK (true);

-- =============================================================================
-- TABELA: payments
-- Registros de pagamento via Stripe
-- =============================================================================
CREATE TABLE IF NOT EXISTS payments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  candidatura_id UUID REFERENCES candidaturas(id),
  tipo TEXT NOT NULL,
  plano_id TEXT NOT NULL,
  plano_nome TEXT NOT NULL,
  valor NUMERIC NOT NULL,
  moeda TEXT NOT NULL DEFAULT 'BRL',
  stripe_session_id TEXT,
  stripe_payment_intent_id TEXT,
  stripe_customer_id TEXT,
  stripe_subscription_id TEXT,
  status TEXT NOT NULL DEFAULT 'pending',
  cliente_nome TEXT,
  cliente_email TEXT,
  cliente_cpf TEXT,
  metadata JSONB,
  data_pagamento TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER payments_updated_at
  BEFORE UPDATE ON payments
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Índices
CREATE INDEX IF NOT EXISTS idx_payments_candidatura ON payments(candidatura_id);
CREATE INDEX IF NOT EXISTS idx_payments_status ON payments(status);
CREATE INDEX IF NOT EXISTS idx_payments_stripe_session ON payments(stripe_session_id);

-- RLS: payments
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Service role pode gerenciar pagamentos"
  ON payments FOR ALL
  USING (auth.role() = 'service_role');

-- =============================================================================
-- TABELA: email_logs
-- Registro de emails enviados
-- =============================================================================
CREATE TABLE IF NOT EXISTS email_logs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  to_email TEXT NOT NULL,
  to_name TEXT,
  from_email TEXT NOT NULL,
  from_name TEXT,
  subject TEXT NOT NULL,
  template TEXT,
  body_preview TEXT,
  candidatura_id UUID REFERENCES candidaturas(id),
  contact_message_id UUID REFERENCES contact_messages(id),
  status TEXT NOT NULL DEFAULT 'pending',
  error_message TEXT,
  provider TEXT DEFAULT 'smtp',
  provider_message_id TEXT,
  sent_at TIMESTAMPTZ,
  delivered_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Índices
CREATE INDEX IF NOT EXISTS idx_email_logs_status ON email_logs(status);
CREATE INDEX IF NOT EXISTS idx_email_logs_candidatura ON email_logs(candidatura_id);

-- RLS: email_logs
ALTER TABLE email_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Service role pode gerenciar email_logs"
  ON email_logs FOR ALL
  USING (auth.role() = 'service_role');

-- =============================================================================
-- TABELA: audit_logs
-- Logs de auditoria para ações administrativas
-- =============================================================================
CREATE TABLE IF NOT EXISTS audit_logs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  admin_id UUID REFERENCES admins(id),
  admin_email TEXT,
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id TEXT,
  old_values JSONB,
  new_values JSONB,
  description TEXT,
  ip_address TEXT,
  user_agent TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Índices
CREATE INDEX IF NOT EXISTS idx_audit_logs_admin ON audit_logs(admin_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_entity ON audit_logs(entity_type, entity_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_created ON audit_logs(created_at);

-- RLS: audit_logs
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Service role pode gerenciar audit_logs"
  ON audit_logs FOR ALL
  USING (auth.role() = 'service_role');

-- =============================================================================
-- TABELA: fundador_content
-- Conteúdo da página do Fundador
-- =============================================================================
CREATE TABLE IF NOT EXISTS fundador_content (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  nome VARCHAR(255) NOT NULL DEFAULT 'Dr. Diego de Araujo',
  titulo VARCHAR(500) NOT NULL DEFAULT 'Cientista, filósofo, escritor, palestrante e idealizador do CESH.',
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
  ativo BOOLEAN DEFAULT true,
  updated_by UUID,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TRIGGER fundador_content_updated_at
  BEFORE UPDATE ON fundador_content
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- RLS: fundador_content
ALTER TABLE fundador_content ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Permitir leitura publica fundador"
  ON fundador_content FOR SELECT
  USING (ativo = true);

CREATE POLICY "Service role pode modificar fundador"
  ON fundador_content FOR ALL
  USING (auth.role() = 'service_role');

-- =============================================================================
-- TABELA: videos
-- Vídeos/Palestras
-- =============================================================================
CREATE TABLE IF NOT EXISTS videos (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  titulo VARCHAR(255) NOT NULL,
  descricao TEXT,
  descricao_completa TEXT,
  youtube_url VARCHAR(500) NOT NULL,
  youtube_id VARCHAR(50),
  thumbnail_url VARCHAR(500),
  categoria VARCHAR(100) DEFAULT 'palestra',
  duracao VARCHAR(20),
  ordem INTEGER DEFAULT 0,
  destaque BOOLEAN DEFAULT false,
  ativo BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TRIGGER videos_updated_at
  BEFORE UPDATE ON videos
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Índices
CREATE INDEX IF NOT EXISTS idx_videos_ordem ON videos(ordem);
CREATE INDEX IF NOT EXISTS idx_videos_ativo ON videos(ativo);
CREATE INDEX IF NOT EXISTS idx_videos_destaque ON videos(destaque);

-- RLS: videos
ALTER TABLE videos ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Videos publicos para leitura"
  ON videos FOR SELECT
  USING (ativo = true);

CREATE POLICY "Service role pode gerenciar videos"
  ON videos FOR ALL
  USING (auth.role() = 'service_role');

-- =============================================================================
-- NOVA TABELA: images
-- Gerenciamento de imagens do site (galeria, conteúdo, etc.)
-- =============================================================================
CREATE TABLE IF NOT EXISTS images (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  titulo VARCHAR(255),
  descricao TEXT,
  url TEXT NOT NULL,
  storage_path TEXT NOT NULL,
  bucket TEXT NOT NULL DEFAULT 'images',
  categoria VARCHAR(100) DEFAULT 'geral',
  alt_text VARCHAR(500),
  largura INTEGER,
  altura INTEGER,
  tamanho_bytes BIGINT,
  mime_type VARCHAR(100),
  ordem INTEGER DEFAULT 0,
  ativo BOOLEAN DEFAULT true,
  uploaded_by UUID REFERENCES admins(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TRIGGER images_updated_at
  BEFORE UPDATE ON images
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Índices
CREATE INDEX IF NOT EXISTS idx_images_categoria ON images(categoria);
CREATE INDEX IF NOT EXISTS idx_images_ativo ON images(ativo);
CREATE INDEX IF NOT EXISTS idx_images_ordem ON images(ordem);

-- RLS: images
ALTER TABLE images ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Imagens publicas para leitura"
  ON images FOR SELECT
  USING (ativo = true);

CREATE POLICY "Service role pode gerenciar imagens"
  ON images FOR ALL
  USING (auth.role() = 'service_role');

-- =============================================================================
-- SUPABASE STORAGE: Buckets para imagens
-- =============================================================================

-- Bucket principal de imagens (público para leitura)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'images',
  'images',
  true,
  10485760, -- 10MB max
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml']
) ON CONFLICT (id) DO NOTHING;

-- Bucket para fotos de perfil de candidatos
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'avatars',
  'avatars',
  true,
  5242880, -- 5MB max
  ARRAY['image/jpeg', 'image/png', 'image/webp']
) ON CONFLICT (id) DO NOTHING;

-- Bucket para conteúdo do fundador
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'fundador',
  'fundador',
  true,
  10485760, -- 10MB max
  ARRAY['image/jpeg', 'image/png', 'image/webp']
) ON CONFLICT (id) DO NOTHING;

-- =============================================================================
-- STORAGE POLICIES: Regras de acesso para os buckets
-- =============================================================================

-- BUCKET: images - leitura pública, upload via service role
CREATE POLICY "Imagens publicas leitura" ON storage.objects
  FOR SELECT USING (bucket_id = 'images');

CREATE POLICY "Service role upload images" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'images'
    AND auth.role() = 'service_role'
  );

CREATE POLICY "Service role update images" ON storage.objects
  FOR UPDATE USING (
    bucket_id = 'images'
    AND auth.role() = 'service_role'
  );

CREATE POLICY "Service role delete images" ON storage.objects
  FOR DELETE USING (
    bucket_id = 'images'
    AND auth.role() = 'service_role'
  );

-- BUCKET: avatars - leitura pública, upload por anon (para candidaturas)
CREATE POLICY "Avatars publicos leitura" ON storage.objects
  FOR SELECT USING (bucket_id = 'avatars');

CREATE POLICY "Anon pode fazer upload avatar" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'avatars'
    AND (auth.role() = 'anon' OR auth.role() = 'service_role')
  );

CREATE POLICY "Service role gerencia avatars" ON storage.objects
  FOR DELETE USING (
    bucket_id = 'avatars'
    AND auth.role() = 'service_role'
  );

-- BUCKET: fundador - leitura pública, upload via service role
CREATE POLICY "Fundador publico leitura" ON storage.objects
  FOR SELECT USING (bucket_id = 'fundador');

CREATE POLICY "Service role upload fundador" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'fundador'
    AND auth.role() = 'service_role'
  );

CREATE POLICY "Service role update fundador" ON storage.objects
  FOR UPDATE USING (
    bucket_id = 'fundador'
    AND auth.role() = 'service_role'
  );

CREATE POLICY "Service role delete fundador" ON storage.objects
  FOR DELETE USING (
    bucket_id = 'fundador'
    AND auth.role() = 'service_role'
  );

-- =============================================================================
-- FIM DO SCHEMA
-- =============================================================================
-- Para usar, execute este SQL no Supabase SQL Editor do novo projeto.
-- Após executar, atualize o .env com as novas credenciais do projeto.
-- =============================================================================
