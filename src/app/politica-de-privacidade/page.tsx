'use client'

import Link from 'next/link'
import { Container } from '@/components'

export default function PoliticaPrivacidadePage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#050505' }}>
      {/* Header da Página */}
      <section className="py-16 sm:py-20 border-b border-[#C6A15B]/20" style={{ backgroundColor: '#0B0B0D' }}>
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            {/* Decoração */}
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="w-16 h-[1px] bg-gradient-to-r from-transparent to-[#C6A15B]/60" />
              <div className="flex gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-[#C6A15B]/60" />
                <div className="w-1.5 h-1.5 rounded-full bg-[#C6A15B]/40" />
                <div className="w-1.5 h-1.5 rounded-full bg-[#C6A15B]/60" />
              </div>
              <div className="w-16 h-[1px] bg-gradient-to-l from-transparent to-[#C6A15B]/60" />
            </div>

            <h1 className="text-3xl sm:text-4xl font-display text-[#F3EAD8] tracking-wider mb-4">
              POLÍTICA DE PRIVACIDADE
            </h1>
            <p className="text-[#C6A15B] italic">Caostologia</p>

            {/* Breadcrumb */}
            <div className="flex items-center justify-center gap-3 text-sm mt-6">
              <Link href="/" className="text-[#C6A15B] hover:text-[#C6A15B]/80 transition-colors">
                Início
              </Link>
              <span className="text-[#C6A15B]/50">›</span>
              <span className="text-[#A7A29A]/70">Política de Privacidade</span>
            </div>
          </div>
        </Container>
      </section>

      {/* Intro */}
      <section className="py-12" style={{ backgroundColor: '#050505' }}>
        <Container className="max-w-4xl">
          <div className="bg-gradient-to-r from-[#C6A15B]/10 via-[#C6A15B]/5 to-[#C6A15B]/10 border border-[#C6A15B]/20 rounded-xl p-8">
            <p className="text-[#C6A15B] font-display text-lg italic text-center mb-4">
              &ldquo;A verdade não é imposta por autoridade, mas acessada por experiência direta, observação consciente e integração pessoal.&rdquo;
            </p>
            <p className="text-[#A7A29A]/70 text-center leading-relaxed text-sm">
              A Caostologia reconhece que a proteção dos dados pessoais é um reflexo do respeito à dignidade e à individualidade de cada ser. Assim como guardamos e respeitamos o conhecimento sagrado, também protegemos as informações que nos são confiadas por aqueles que buscam a luz do autoconhecimento.
            </p>
          </div>
        </Container>
      </section>

      {/* Section 1: Introdução */}
      <section className="py-12" style={{ backgroundColor: '#0B0B0D' }}>
        <Container className="max-w-4xl">
          <SectionTitle number={1} title="Introdução e Compromisso" />

          <div className="space-y-4 text-[#A7A29A] leading-relaxed">
            <p>
              A <strong className="text-[#C6A15B]">Caostologia</strong>, ordem de cunho iniciático dedicada ao aprimoramento de seus membros através do conhecimento profundo para o despertar das faculdades mentais e espirituais, está comprometida com a proteção da privacidade de todos os seus membros, candidatos e visitantes.
            </p>
            <p className="text-[#A7A29A]/70">
              Esta Política de Privacidade descreve como coletamos, utilizamos, armazenamos e protegemos seus dados pessoais, em conformidade com a <strong>Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018)</strong> e demais legislações aplicáveis.
            </p>
            <p>
              Ao acessar nosso site, preencher formulários de filiação ou participar de nossas atividades, você consente com as práticas descritas neste documento.
            </p>
          </div>
        </Container>
      </section>

      {/* Section 2: Dados Coletados */}
      <section className="py-12" style={{ backgroundColor: '#050505' }}>
        <Container className="max-w-4xl">
          <SectionTitle number={2} title="Dados Pessoais Coletados" />

          <p className="text-[#A7A29A] mb-6">
            A Caostologia coleta dados pessoais necessários para a avaliação de candidatos, gestão de membros e funcionamento adequado de suas atividades iniciáticas.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mb-6">
            <div className="border border-[#C6A15B]/10 rounded-xl p-5" style={{ backgroundColor: '#141416' }}>
              <h3 className="font-display text-[#F3EAD8] mb-3">2.1 Dados de Identificação</h3>
              <ul className="space-y-1 text-[#A7A29A]/70 text-sm">
                <li>• Nome completo e sobrenome</li>
                <li>• Data de nascimento</li>
                <li>• CPF (parcialmente mascarado)</li>
                <li>• Fotografia 3x4 para identificação</li>
              </ul>
            </div>

            <div className="border border-[#C6A15B]/10 rounded-xl p-5" style={{ backgroundColor: '#141416' }}>
              <h3 className="font-display text-[#F3EAD8] mb-3">2.2 Dados de Contato</h3>
              <ul className="space-y-1 text-[#A7A29A]/70 text-sm">
                <li>• Endereço completo</li>
                <li>• Telefone</li>
                <li>• Endereço de e-mail</li>
              </ul>
            </div>

            <div className="border border-[#C6A15B]/10 rounded-xl p-5" style={{ backgroundColor: '#141416' }}>
              <h3 className="font-display text-[#F3EAD8] mb-3">2.3 Dados de Preferência</h3>
              <ul className="space-y-1 text-[#A7A29A]/70 text-sm">
                <li>• Cidade escolhida para o Princípio 1</li>
              </ul>
            </div>

            <div className="border border-[#C6A15B]/10 rounded-xl p-5" style={{ backgroundColor: '#141416' }}>
              <h3 className="font-display text-[#F3EAD8] mb-3">2.4 Dados da Entrevista</h3>
              <ul className="space-y-1 text-[#A7A29A]/70 text-sm">
                <li>• Respostas ao questionário</li>
                <li>• Informações sobre dependentes</li>
                <li>• Histórico com outras ordens</li>
              </ul>
            </div>
          </div>

          <HighlightBox title="Princípio de Minimização">
            Coletamos apenas os dados estritamente necessários para a finalidade específica, honrando o princípio de que cada indivíduo é responsável por sua trajetória de desenvolvimento e consciência.
          </HighlightBox>
        </Container>
      </section>

      {/* Section 3: Finalidades */}
      <section className="py-12" style={{ backgroundColor: '#0B0B0D' }}>
        <Container className="max-w-4xl">
          <SectionTitle number={3} title="Finalidades do Tratamento" />

          <p className="text-[#A7A29A] mb-6">
            Os dados pessoais coletados são utilizados para as seguintes finalidades:
          </p>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm rounded-xl overflow-hidden border border-[#C6A15B]/10" style={{ backgroundColor: '#141416' }}>
              <thead>
                <tr className="bg-gradient-to-r from-[#1A1A1A] to-[#2D2D2D]">
                  <th className="text-left p-4 text-[#C6A15B] font-display">Finalidade</th>
                  <th className="text-left p-4 text-[#C6A15B] font-display">Base Legal (LGPD)</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Avaliação de candidatos à filiação', 'Consentimento (Art. 7º, I)'],
                  ['Cadastro e gestão de membros', 'Execução de contrato (Art. 7º, V)'],
                  ['Organização de cursos e eventos', 'Execução de contrato (Art. 7º, V)'],
                  ['Comunicação sobre atividades', 'Interesse legítimo (Art. 7º, IX)'],
                  ['Cumprimento de obrigações legais', 'Obrigação legal (Art. 7º, II)'],
                  ['Participação nos departamentos', 'Consentimento (Art. 7º, I)'],
                  ['Acesso aos Laboratórios', 'Execução de contrato (Art. 7º, V)'],
                ].map((row, i) => (
                  <tr key={i} className={`border-b border-[#C6A15B]/10 ${i % 2 === 1 ? 'bg-[#1A1A1C]' : ''}`}>
                    <td className="p-4 text-[#A7A29A]">{row[0]}</td>
                    <td className="p-4 text-[#A7A29A]/70">{row[1]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      {/* Section 4: Compartilhamento */}
      <section className="py-12" style={{ backgroundColor: '#050505' }}>
        <Container className="max-w-4xl">
          <SectionTitle number={4} title="Compartilhamento de Dados" />

          <p className="text-[#A7A29A] mb-6">
            A Caostologia valoriza o princípio de que guardar e respeitar o conhecimento sagrado é um dever. Da mesma forma, tratamos seus dados pessoais com o máximo sigilo.
          </p>

          <div className="space-y-4 mb-6">
            <div className="border border-[#C6A15B]/10 rounded-xl p-5" style={{ backgroundColor: '#141416' }}>
              <h3 className="font-display text-[#F3EAD8] mb-2">4.1 Compartilhamento Interno</h3>
              <p className="text-[#A7A29A]/70 text-sm">
                Seus dados podem ser acessados por membros autorizados da liderança da Ordem, exclusivamente para fins administrativos e de acompanhamento da jornada iniciática.
              </p>
            </div>

            <div className="border border-[#C6A15B]/10 rounded-xl p-5" style={{ backgroundColor: '#141416' }}>
              <h3 className="font-display text-[#F3EAD8] mb-2">4.2 Compartilhamento Externo</h3>
              <p className="text-[#A7A29A]/70 text-sm mb-2">Não compartilhamos, vendemos ou alugamos seus dados a terceiros, exceto:</p>
              <ul className="space-y-1 text-[#A7A29A]/70 text-sm">
                <li>• Quando exigido por lei ou ordem judicial</li>
                <li>• Para processadores de pagamento (taxa de matrícula iniciática)</li>
                <li>• Para prestadores de serviços essenciais, sob acordos de confidencialidade</li>
              </ul>
            </div>
          </div>

          <HighlightBox title="Compromisso de Sigilo">
            Assim como toda ordem legítima existe para servir ao crescimento do ser humano, seus dados jamais serão utilizados para fins comerciais não autorizados.
          </HighlightBox>
        </Container>
      </section>

      {/* Section 5: Armazenamento */}
      <section className="py-12" style={{ backgroundColor: '#0B0B0D' }}>
        <Container className="max-w-4xl">
          <SectionTitle number={5} title="Armazenamento e Segurança" />

          <div className="grid md:grid-cols-2 gap-4 mb-6">
            <div className="border border-[#C6A15B]/10 rounded-xl p-5" style={{ backgroundColor: '#141416' }}>
              <h3 className="font-display text-[#F3EAD8] mb-3">Medidas de Segurança</h3>
              <ul className="space-y-1 text-[#A7A29A]/70 text-sm">
                <li>• Criptografia de dados em trânsito e repouso</li>
                <li>• Controle de acesso hierárquico</li>
                <li>• Monitoramento contínuo de sistemas</li>
                <li>• Backups regulares e seguros</li>
              </ul>
            </div>

            <div className="border border-[#C6A15B]/10 rounded-xl p-5" style={{ backgroundColor: '#141416' }}>
              <h3 className="font-display text-[#F3EAD8] mb-3">Período de Retenção</h3>
              <ul className="space-y-1 text-[#A7A29A]/70 text-sm">
                <li>• <strong>Candidatos não aprovados:</strong> 6 meses</li>
                <li>• <strong>Membros ativos:</strong> Durante permanência</li>
                <li>• <strong>Ex-membros:</strong> 5 anos</li>
                <li>• <strong>Dados financeiros:</strong> 5 anos (fiscal)</li>
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Section 6: Direitos */}
      <section className="py-12" style={{ backgroundColor: '#050505' }}>
        <Container className="max-w-4xl">
          <SectionTitle number={6} title="Direitos do Titular" />

          <p className="text-[#A7A29A] mb-6">
            Em consonância com o princípio de que a responsabilidade individual pela própria evolução é fundamental, você tem total controle sobre seus dados pessoais. Conforme a LGPD, você pode exercer os seguintes direitos:
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
            {[
              { title: 'Confirmação e Acesso', desc: 'Saber se tratamos seus dados e obter cópia' },
              { title: 'Correção', desc: 'Solicitar correção de dados incompletos' },
              { title: 'Anonimização', desc: 'Tratamento de dados desnecessários' },
              { title: 'Eliminação', desc: 'Excluir dados tratados com consentimento' },
              { title: 'Portabilidade', desc: 'Receber dados em formato estruturado' },
              { title: 'Revogação', desc: 'Retirar consentimento a qualquer momento' },
            ].map((item) => (
              <div key={item.title} className="border border-[#C6A15B]/10 rounded-lg p-4" style={{ backgroundColor: '#141416' }}>
                <h4 className="font-display text-[#F3EAD8] text-sm mb-1">{item.title}</h4>
                <p className="text-[#A7A29A]/70 text-xs">{item.desc}</p>
              </div>
            ))}
          </div>

          <HighlightBox title="Como Exercer Seus Direitos">
            Envie sua solicitação para <strong>privacidade@caostologia.com.br</strong> com o assunto &ldquo;Direitos LGPD&rdquo; e identificação completa. Responderemos em até 15 dias úteis.
          </HighlightBox>
        </Container>
      </section>

      {/* Section 7: Cookies */}
      <section className="py-12" style={{ backgroundColor: '#0B0B0D' }}>
        <Container className="max-w-4xl">
          <SectionTitle number={7} title="Cookies e Tecnologias" />

          <p className="text-[#A7A29A] mb-6">
            Nosso site utiliza cookies para melhorar sua experiência de navegação:
          </p>

          <div className="grid sm:grid-cols-3 gap-4 mb-6">
            <div className="border border-[#C6A15B]/10 rounded-xl p-4 text-center" style={{ backgroundColor: '#141416' }}>
              <div className="w-10 h-10 mx-auto mb-2 rounded-full bg-gradient-to-br from-[#C6A15B]/20 to-[#C6A15B]/10 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-[#C6A15B]" />
              </div>
              <h4 className="font-display text-[#F3EAD8] text-sm mb-1">Essenciais</h4>
              <p className="text-[#A7A29A]/70 text-xs">Funcionamento básico do site</p>
            </div>
            <div className="border border-[#C6A15B]/10 rounded-xl p-4 text-center" style={{ backgroundColor: '#141416' }}>
              <div className="w-10 h-10 mx-auto mb-2 rounded-full bg-gradient-to-br from-[#C6A15B]/20 to-[#C6A15B]/10 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-[#C6A15B]" />
              </div>
              <h4 className="font-display text-[#F3EAD8] text-sm mb-1">Desempenho</h4>
              <p className="text-[#A7A29A]/70 text-xs">Informações anônimas de uso</p>
            </div>
            <div className="border border-[#C6A15B]/10 rounded-xl p-4 text-center" style={{ backgroundColor: '#141416' }}>
              <div className="w-10 h-10 mx-auto mb-2 rounded-full bg-gradient-to-br from-[#C6A15B]/20 to-[#C6A15B]/10 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-[#C6A15B]" />
              </div>
              <h4 className="font-display text-[#F3EAD8] text-sm mb-1">Funcionalidade</h4>
              <p className="text-[#A7A29A]/70 text-xs">Lembram suas preferências</p>
            </div>
          </div>

          <p className="text-[#A7A29A]/70 text-sm">
            Você pode configurar seu navegador para recusar cookies ou alertá-lo quando cookies são enviados. Note que algumas funcionalidades podem não funcionar adequadamente sem cookies.
          </p>
        </Container>
      </section>

      {/* Sections 8, 9, 10 */}
      <section className="py-12" style={{ backgroundColor: '#050505' }}>
        <Container className="max-w-4xl">
          <div className="space-y-10">
            {/* Section 8 */}
            <div>
              <SectionTitle number={8} title="Dados de Menores" />
              <p className="text-[#A7A29A] mb-3">
                A Caostologia possui o departamento <strong className="text-[#C6A15B]">Super Gênios</strong>, dedicado ao desenvolvimento de crianças. Para menores de 18 anos:
              </p>
              <ul className="space-y-1 text-[#A7A29A]/70 text-sm">
                <li>• A coleta de dados requer consentimento expresso dos pais ou responsáveis legais</li>
                <li>• Apenas dados estritamente necessários são coletados</li>
                <li>• Os responsáveis podem acessar, corrigir ou excluir os dados a qualquer momento</li>
              </ul>
            </div>

            {/* Section 9 */}
            <div>
              <SectionTitle number={9} title="Alterações nesta Política" />
              <p className="text-[#A7A29A] mb-3">
                Esta Política de Privacidade pode ser atualizada periodicamente. Alterações significativas serão comunicadas através de:
              </p>
              <ul className="space-y-1 text-[#A7A29A]/70 text-sm">
                <li>• Aviso destacado em nosso site</li>
                <li>• E-mail para membros cadastrados</li>
                <li>• Comunicação nos canais oficiais da Ordem</li>
              </ul>
            </div>

            {/* Section 10 */}
            <div>
              <SectionTitle number={10} title="Disposições Finais" />
              <div className="space-y-3 text-[#A7A29A]">
                <p>
                  Esta Política de Privacidade é regida pelas leis da República Federativa do Brasil. Qualquer controvérsia será submetida ao foro da Comarca de Goiânia/GO.
                </p>
                <p className="text-[#A7A29A]/70">
                  Ao submeter o formulário de Entrevista de Filiação e marcar a opção de aceite, você declara ter lido, compreendido e concordado com todos os termos desta Política.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Contact Section */}
      <section className="py-12" style={{ backgroundColor: '#0B0B0D' }}>
        <Container className="max-w-2xl">
          <div className="bg-gradient-to-r from-[#1A1A1A] to-[#2D2D2D] rounded-2xl p-8 text-center">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="w-1.5 h-1.5 rounded-full bg-[#C6A15B]/60" />
              <div className="w-8 h-[1px] bg-gradient-to-r from-[#C6A15B]/20 to-[#C6A15B]/60" />
              <div className="w-2 h-2 rounded-full bg-[#C6A15B]/40" />
              <div className="w-8 h-[1px] bg-gradient-to-l from-[#C6A15B]/20 to-[#C6A15B]/60" />
              <div className="w-1.5 h-1.5 rounded-full bg-[#C6A15B]/60" />
            </div>

            <h3 className="text-lg font-display text-[#C6A15B] mb-4">
              Encarregado de Proteção de Dados (DPO)
            </h3>

            <p className="text-white mb-1"><strong>Caostologia</strong></p>
            <p className="text-gray-300 text-sm mb-1">
              E-mail: <a href="mailto:privacidade@caostologia.com.br" className="text-[#C6A15B] hover:text-[#C6A15B]/80 transition-colors">privacidade@caostologia.com.br</a>
            </p>
            <p className="text-gray-300 text-sm mb-4">
              Site: <a href="https://caostologia.com.br" className="text-[#C6A15B] hover:text-[#C6A15B]/80 transition-colors">www.caostologia.com.br</a>
            </p>

            <p className="text-[#C6A15B] italic text-sm">
              &ldquo;Somos os que se lembram. Somos os que foram chamados. Somos os Filhos da antiga aurora.&rdquo;
            </p>
          </div>
        </Container>
      </section>

      {/* Footer Info */}
      <section className="py-6 border-t border-[#C6A15B]/20" style={{ backgroundColor: '#050505' }}>
        <Container>
          <div className="text-center">
            <p className="text-[#A7A29A]/50 text-sm">© 2026 CAOSTOLOGIA. Todos os direitos reservados.</p>
            <p className="text-[#C6A15B] font-display text-sm mt-1">Última atualização: 03 de Fevereiro de 2026</p>
          </div>
        </Container>
      </section>
    </div>
  )
}

// Section Title Component
function SectionTitle({ number, title }: { number: number; title: string }) {
  return (
    <div className="flex items-center gap-4 mb-6">
      <div className="w-10 h-10 rounded-full border border-[#C6A15B]/30 flex items-center justify-center" style={{ backgroundColor: '#1A1A1C' }}>
        <span className="text-sm font-display text-[#C6A15B]">{number}</span>
      </div>
      <div>
        <span className="text-[#C6A15B] text-xs font-display">Seção {number}</span>
        <h2 className="text-xl sm:text-2xl font-display text-[#F3EAD8]">{title}</h2>
      </div>
    </div>
  )
}

// Highlight Box Component
function HighlightBox({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-gradient-to-r from-[#C6A15B]/10 via-[#C6A15B]/5 to-[#C6A15B]/10 border border-[#C6A15B]/20 rounded-xl p-5">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-1.5 h-1.5 rounded-full bg-[#C6A15B]" />
        <h4 className="font-display text-[#C6A15B]">{title}</h4>
      </div>
      <p className="text-[#A7A29A] text-sm">{children}</p>
    </div>
  )
}
