-- Tabela de Videos/Palestras da Ordem Caostologia
-- Execute este SQL no Supabase SQL Editor

-- Criar tabela de videos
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
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Criar indice para ordenacao
CREATE INDEX IF NOT EXISTS idx_videos_ordem ON videos(ordem);
CREATE INDEX IF NOT EXISTS idx_videos_ativo ON videos(ativo);
CREATE INDEX IF NOT EXISTS idx_videos_destaque ON videos(destaque);

-- Habilitar RLS
ALTER TABLE videos ENABLE ROW LEVEL SECURITY;

-- Politica de leitura publica
CREATE POLICY "Videos sao publicos para leitura"
  ON videos
  FOR SELECT
  USING (ativo = true);

-- Politica de escrita para service role
CREATE POLICY "Service role pode gerenciar videos"
  ON videos
  FOR ALL
  USING (auth.role() = 'service_role');

-- Trigger para atualizar updated_at
CREATE OR REPLACE FUNCTION update_videos_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_videos_updated_at
  BEFORE UPDATE ON videos
  FOR EACH ROW
  EXECUTE FUNCTION update_videos_updated_at();

-- Inserir alguns videos de exemplo (opcional)
INSERT INTO videos (titulo, descricao, descricao_completa, youtube_url, youtube_id, categoria, duracao, ordem, destaque, ativo)
VALUES 
  (
    'Introducao ao Hermetismo',
    'Uma visao geral sobre os principios hermeticos e sua aplicacao na vida moderna.',
    'Nesta palestra, exploramos os fundamentos do Hermetismo e como esses principios milenares podem transformar nossa compreensao da realidade. Descubra como a sabedoria antiga se conecta com as descobertas da ciencia contemporanea.',
    'https://www.youtube.com/watch?v=exemplo1',
    'exemplo1',
    'palestra',
    '45:30',
    1,
    true,
    true
  ),
  (
    'O Principio do Mentalismo',
    'Compreendendo que o universo e mental e como isso afeta nossa realidade.',
    'Uma exploracao profunda do primeiro principio hermetico: O Todo e Mente. Aprenda como seus pensamentos moldam sua realidade e como dominar a arte da criacao mental consciente.',
    'https://www.youtube.com/watch?v=exemplo2',
    'exemplo2',
    'palestra',
    '38:15',
    2,
    false,
    true
  ),
  (
    'A Lei da Correspondencia',
    'Como o macrocosmo se reflete no microcosmo e vice-versa.',
    'Explore as conexoes misteriosas entre os diferentes planos de existencia. Esta palestra revela como entender a Lei da Correspondencia pode abrir portas para uma compreensao mais profunda do universo.',
    'https://www.youtube.com/watch?v=exemplo3',
    'exemplo3',
    'palestra',
    '52:00',
    3,
    false,
    true
  );

-- Comentario: Apos executar este SQL, os videos estarao disponiveis para gerenciamento
