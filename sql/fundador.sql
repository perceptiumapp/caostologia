-- =============================================================================
-- TABELA: fundador_content
-- Armazena o conteúdo da página do Fundador
-- =============================================================================

CREATE TABLE IF NOT EXISTS fundador_content (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  
  -- Informações básicas
  nome VARCHAR(255) NOT NULL DEFAULT 'Dr. Diego de Araujo',
  titulo VARCHAR(500) NOT NULL DEFAULT 'Cientista, filósofo, escritor, palestrante e idealizador do CESH – Centro de Excelência da Saúde Humana e da Caostologia.',
  
  -- Imagens (URLs do Supabase Storage)
  foto_principal_url TEXT,
  foto_secundaria_url TEXT,
  foto_cesh_url TEXT,
  
  -- Seções de conteúdo (JSON para flexibilidade)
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
  
  -- Metadados
  ativo BOOLEAN DEFAULT true,
  updated_by UUID,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Trigger para atualizar updated_at
CREATE OR REPLACE FUNCTION update_fundador_content_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER fundador_content_updated_at
  BEFORE UPDATE ON fundador_content
  FOR EACH ROW
  EXECUTE FUNCTION update_fundador_content_updated_at();

-- Inserir conteúdo inicial
INSERT INTO fundador_content (
  nome,
  titulo,
  introducao,
  origem_formacao,
  processamento_mental,
  producao_intelectual,
  escolas_misterio,
  dor_proposito,
  caostologia,
  cesh,
  obra_continuidade,
  principio_orientador,
  citacao_destaque
) VALUES (
  'Dr. Diego de Araujo',
  'Cientista, filósofo, escritor, palestrante e idealizador do CESH – Centro de Excelência da Saúde Humana e da Caostologia.',
  'Dr. Diego de Araujo é um pesquisador independente da mente humana, da consciência e dos processos de regeneração integral do ser. Sua trajetória demonstra, de forma consistente e aplicada, que o ser humano não é apenas produto do meio, mas um agente capaz de reorganizar a própria realidade quando compreende seus mecanismos internos, suas heranças psíquicas e sua responsabilidade consciente.

Sua obra não nasce de uma instituição, nem de um sistema pronto, mas de um processo contínuo de investigação profunda da condição humana, iniciado ainda na infância e amadurecido ao longo de décadas de observação, estudo, dor, ruptura e reorganização.',
  
  'Nascido em 10 de junho de 1983, na cidade de Goiânia (Brasil), filho de Augusto de Araújo e Marta Morais, Dr. Diego demonstrou desde cedo um olhar questionador sobre a existência, o comportamento humano e os sistemas de crença.

Aos 9 anos de idade, em contato com o ambiente religioso, passou a questionar narrativas fundamentais da tradição, como a genealogia de Adão e Eva e o próprio conceito de escolha consciente. Seu questionamento não era de confronto, mas de lógica: como seres que não conheciam o bem e o mal poderiam compreender plenamente o sentido da escolha? Esse ponto tornou-se um dos primeiros eixos de sua investigação sobre consciência, linguagem e responsabilidade.

Durante a infância e adolescência, estudou artes, música, teatro, filosofia, culturas antigas e sistemas simbólicos, formando uma base multidisciplinar que mais tarde se tornaria essencial para a organização de seu pensamento.',
  
  'Entre os 14 e 16 anos, atravessou um período intenso de dores internas e conflitos profundos. Foi nesse contexto que nasceu aquilo que mais tarde seria denominado Processamento Mental.

Esse processo não surgiu como método terapêutico, mas como uma necessidade vital de compreensão da mente humana. Dr. Diego percebeu lacunas claras entre a psicanálise, a filosofia e as abordagens tradicionais de desenvolvimento pessoal. Havia algo além — um campo aberto onde a mente podia ser observada, reorganizada e expandida sem repressão ou dogma.

A partir dessa constatação, iniciou a estruturação de um sistema autoral que investiga: padrões mentais recorrentes, registros emocionais profundos, memórias corporais e celulares, heranças psíquicas transmitidas ao longo das gerações, e cadeias inconscientes de supressão enraizadas no DNA.

Esse trabalho deu origem aos três estágios do Processamento Mental, que compreendem a mente como um campo estruturável, capaz de reorganização consciente e integrada.',
  
  'Ao longo de sua trajetória, Dr. Diego produziu:
• mais de 500 trabalhos escritos, entre registros técnicos, filosóficos e literários;
• mais de 200 palestras gravadas, que fundamentam tecnologias hoje aplicadas;
• registros em forma de livros, tanto no gênero ficção simbólica quanto filosofia aplicada, atualmente em organização editorial.

Durante mais de 12 anos, conduziu grupos de estudo, formações e escolas de desenvolvimento humano, tanto abertas ao público quanto restritas a alunos em processos avançados. Esses espaços tornaram-se um vasto campo de observação sobre o comportamento humano diante do conhecimento, do poder simbólico e da responsabilidade ética.',
  
  'Com o amadurecimento dos grupos de estudo, surgiram as primeiras fases das Escolas de Mistério, estruturadas para aprofundamento progressivo do conhecimento. Ao longo do tempo, consolidaram-se três escolas, organizadas em grupos distintos, cada uma com níveis claros de responsabilidade e maturidade.

Foi nesse processo que Dr. Diego enfrentou uma das realidades mais duras de sua jornada: a capacidade humana de desejar ardentemente o conhecimento, mas utilizá-lo para fins pessoais, rompendo princípios fundamentais.

O conflito não veio de opositores externos, mas de dentro. De pessoas próximas. De indivíduos que receberam, aprenderam e, posteriormente, usaram fragmentos da verdade para benefício próprio, manipulação ou poder simbólico.

O que mais o marcou não foi a perseguição externa de sistemas manipuladores, mas a constatação de que a traição mais profunda nasce quando verdades são usadas como instrumentos de controle por aqueles que caminham ao lado.',
  
  'Em vez de encerrar sua obra, Dr. Diego atravessou períodos de solidão, isolamento e profunda tristeza, que se tornaram catalisadores de maturação.

Foi nesse limiar que ele reorganizou todo o conhecimento já transmitido, revisitou fundamentos, depurou excessos, fortaleceu princípios e amadureceu a visão.

A chama que havia se acendido ainda na juventude — desde os primeiros questionamentos, por volta dos 12 anos — não se apagou. Tornou-se mais silenciosa, mais precisa e mais profunda.',
  
  'É desse ponto que surge a Caostologia. Não como reação. Não como defesa. Mas como resultado de uma maturação profunda.

A Caostologia nasce como um ecossistema estruturado que integra filosofia prática, consciência humana, ciência, arte e tecnologia sob um mesmo princípio: o conhecimento deve libertar, nunca aprisionar.

Ela reconhece que o saber não pode ser entregue sem ordem, responsabilidade e preparação interior. Mais do que uma instituição, a Caostologia representa a reorganização consciente de tudo o que foi vivido, testado e depurado ao longo de décadas.',
  
  'Idealizado em 2014, o CESH materializa essa visão no campo da saúde integral — foi chamado de o GRANDE MARCO.

Parte do princípio de que saúde não é apenas ausência de sintomas, mas coerência entre mente, corpo, emoção e propósito. Integrando neurociência, epigenética, tecnologia e filosofia aplicada, foram desenvolvidas tecnologias como:
• Processamento Mental,
• Tecnologia de Alta Absorção (T.A.A.),
• Genhacking,
• Câmaras de Autorregeneração.

Essas tecnologias atuam desde registros emocionais profundos até padrões herdados da árvore genealógica, sempre com foco na autorregulação consciente do indivíduo.',
  
  'Atualmente, Dr. Diego organiza um novo ciclo de sua obra, integrando arte, tecnologia e conhecimento por meio de música, visualizações tridimensionais, inteligência artificial e estudos vibracionais.

Esse novo momento inclui:
• a Academia da Mente, voltada ao aprimoramento técnico;
• a Escola de Mistério, unindo filosofia prática e iniciação;
• a abertura gradual de arquivos, aulas e registros inéditos.

Não se trata de concluir um caminho, mas de aprofundá-lo com maturidade, precisão e responsabilidade.',
  
  'A verdadeira cura acontece quando o ser contempla sua própria existência e percebe que seu valor está no propósito que atravessa o tempo, não nas soluções imediatas que ficam na superfície.',
  
  'Se aqui estamos, estamos a pensar profundamente dentro de um breve sonho dividido entre pesadelos e desejos. A ilusão que chamamos de vida nos prende ao ter e ao possuir, afastando-nos de quem realmente somos.'
);

-- Habilitar RLS
ALTER TABLE fundador_content ENABLE ROW LEVEL SECURITY;

-- Política: qualquer um pode ler
CREATE POLICY "Permitir leitura pública" ON fundador_content
  FOR SELECT USING (ativo = true);

-- Política: apenas service role pode modificar
CREATE POLICY "Permitir modificação via service role" ON fundador_content
  FOR ALL USING (auth.role() = 'service_role');
