import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Caostologia — O Portal de Entrada para Organizar o Caos Interior',
  description:
    'A Caostologia é uma ordem iniciática contemporânea para quem percebeu que o verdadeiro problema não é o caos, mas viver dentro dele sem método. Inicie sua entrevista para entrar no Esferium.',
}

export default function LandingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
