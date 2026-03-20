'use client'

import { useCandidaturaStore } from '@/store/candidaturaStore'

export default function EtapaConfirmacao() {
  const { formData } = useCandidaturaStore()
  const { dadosPessoais, perguntasEntrevista } = formData

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl md:text-4xl font-display text-accent mb-2 tracking-wide">
          Confirmação e Revisão
        </h2>
        <div className="w-16 h-0.5 bg-gradient-accent mx-auto" />
      </div>

      <div className="space-y-8">
        {/* Dados Pessoais */}
        <div className="card">
          <h3 className="text-xl font-display text-accent mb-4">
            Dados Pessoais
          </h3>
          <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <dt className="text-sm font-semibold text-text/60 mb-1">Nome Completo</dt>
              <dd className="text-text">
                {dadosPessoais?.nome} {dadosPessoais?.ultimoNome}
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-text/60 mb-1">Email</dt>
              <dd className="text-text">{dadosPessoais?.email}</dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-text/60 mb-1">CPF</dt>
              <dd className="text-text">{dadosPessoais?.cpf}</dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-text/60 mb-1">Telefone</dt>
              <dd className="text-text">{dadosPessoais?.telefone}</dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-text/60 mb-1">Data de Nascimento</dt>
              <dd className="text-text">
                {dadosPessoais?.dataNascimento
                  ? new Date(dadosPessoais.dataNascimento).toLocaleDateString('pt-BR')
                  : '-'}
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-text/60 mb-1">CEP</dt>
              <dd className="text-text">{dadosPessoais?.cep}</dd>
            </div>
            <div className="md:col-span-2">
              <dt className="text-sm font-semibold text-text/60 mb-1">Endereço</dt>
              <dd className="text-text">
                {dadosPessoais?.endereco}
                {dadosPessoais?.complemento && `, ${dadosPessoais.complemento}`}
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-text/60 mb-1">Cidade</dt>
              <dd className="text-text">{dadosPessoais?.cidade}</dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-text/60 mb-1">Estado</dt>
              <dd className="text-text">{dadosPessoais?.estado}</dd>
            </div>
          </dl>
        </div>

        {/* Perguntas da Entrevista */}
        <div className="card">
          <h3 className="text-xl font-display text-accent mb-4">
            Respostas da Entrevista
          </h3>
          <dl className="space-y-4">
            <div>
              <dt className="text-sm font-semibold text-text/60 mb-1">
                Possui dependentes menores?
              </dt>
              <dd className="text-text capitalize">
                {perguntasEntrevista?.dependentesMenores || '-'}
              </dd>
            </div>

            <div>
              <dt className="text-sm font-semibold text-text/60 mb-1">
                Vinculado a alguma Ordem Tradicional?
              </dt>
              <dd className="text-text capitalize">
                {perguntasEntrevista?.ordemTradicional || '-'}
                {perguntasEntrevista?.ordemTradicional === 'sim' &&
                  perguntasEntrevista?.ordemTradicionalQuais && (
                    <span className="ml-2 text-text/80">
                      ({perguntasEntrevista.ordemTradicionalQuais})
                    </span>
                  )}
              </dd>
            </div>

            <div>
              <dt className="text-sm font-semibold text-text/60 mb-1">
                Disposição para estudar e praticar
              </dt>
              <dd className="text-text capitalize">
                {perguntasEntrevista?.disposicaoEstudar?.replace('_', ' ') || '-'}
              </dd>
            </div>

            <div>
              <dt className="text-sm font-semibold text-text/60 mb-1">
                Entendimento sobre a taxa
              </dt>
              <dd className="text-text capitalize">
                {perguntasEntrevista?.entendimentoTaxa || '-'}
              </dd>
            </div>

            <div>
              <dt className="text-sm font-semibold text-text/60 mb-1">
                Reação a desafios e obstáculos
              </dt>
              <dd className="text-text">
                {perguntasEntrevista?.reacaoDesafios?.replace('_', ' ') || '-'}
              </dd>
            </div>

            <div>
              <dt className="text-sm font-semibold text-text/60 mb-1">
                O que valoriza na jornada espiritual
              </dt>
              <dd className="text-text capitalize">
                {perguntasEntrevista?.valorizaJornada?.replace('_', ' ') || '-'}
              </dd>
            </div>

            <div>
              <dt className="text-sm font-semibold text-text/60 mb-1">
                Como lida com informações novas
              </dt>
              <dd className="text-text capitalize">
                {perguntasEntrevista?.lidaInformacoes?.replace('_', ' ') || '-'}
              </dd>
            </div>

            <div>
              <dt className="text-sm font-semibold text-text/60 mb-1">
                Qualidade com que mais se identifica
              </dt>
              <dd className="text-text capitalize">
                {perguntasEntrevista?.qualidadesIdentifica?.replace('_', ' ') || '-'}
              </dd>
            </div>

            <div>
              <dt className="text-sm font-semibold text-text/60 mb-1">
                Foto de Perfil
              </dt>
              <dd className="text-text">
                {perguntasEntrevista?.fotoPerfil
                  ? (perguntasEntrevista.fotoPerfil as File).name
                  : 'Não enviada'}
              </dd>
            </div>

            <div>
              <dt className="text-sm font-semibold text-text/60 mb-1">
                Aceita termos LGPD
              </dt>
              <dd className="text-text">
                {perguntasEntrevista?.aceitaLGPD ? 'Sim' : 'Não'}
              </dd>
            </div>
          </dl>
        </div>

        <div className="p-4 bg-secondary/50 border border-accent/20 rounded-lg">
          <p className="text-text/80 text-sm">
            Por favor, revise todas as informações acima antes de enviar sua candidatura.
            Após o envio, você receberá um email de confirmação.
          </p>
        </div>
      </div>
    </div>
  )
}
