# Estrutura de Imagens - Caostologia

Este diretório contém as imagens do site organizadas por página.

## Estrutura de Pastas

```
public/images/
├── home/                  # Página inicial
├── a-ordem/               # Página "A Ordem"
├── laboratorios/          # Página "Laboratórios"
├── symphony/              # Página "Symphony"
├── filiacao/              # Página "Filiação"
├── contato/               # Página "Contato"
└── shared/                # Imagens compartilhadas entre páginas
```

## Imagens Necessárias por Página

### Home (`/images/home/`)
| Arquivo | Dimensão Sugerida | Descrição |
|---------|-------------------|-----------|
| `quem-somos.jpg` | 600x600 | Seção "Quem Somos" |
| `grande-visao.jpg` | 800x450 | Seção "A Grande Visão" |
| `camara-fundamentos.jpg` | 400x400 | Card Câmara dos Fundamentos |
| `camara-sabedoria.jpg` | 400x400 | Card Câmara de Sabedoria |
| `camara-magister.jpg` | 400x400 | Card Câmara Magister |
| `camara-ipissimus.jpg` | 400x400 | Card Câmara Ipissimus |
| `curriculo-1.jpg` | 400x533 | Currículo de Aprendizado 1 |
| `curriculo-2.jpg` | 400x533 | Currículo de Aprendizado 2 |
| `valor-autenticidade.jpg` | 200x200 | Valor Autenticidade |
| `valor-integridade.jpg` | 200x200 | Valor Integridade |
| `valor-comprometimento.jpg` | 200x200 | Valor Comprometimento |
| `valor-resiliencia.jpg` | 200x200 | Valor Resiliência |
| `cta-background.jpg` | 1920x600 | Background do CTA final |

### A Ordem (`/images/a-ordem/`)
| Arquivo | Dimensão Sugerida | Descrição |
|---------|-------------------|-----------|
| `hero.jpg` | 1920x800 | Background do hero |
| `grande-visao.jpg` | 800x450 | Seção "Grande Visão" |
| `lei-mentalismo.jpg` | 400x225 | Lei do Mentalismo |
| `lei-correspondencia.jpg` | 400x225 | Lei da Correspondência |
| `lei-vibracao.jpg` | 400x225 | Lei da Vibração |
| `camara-fundamentos.jpg` | 400x400 | Câmara dos Fundamentos |
| `camara-sabedoria.jpg` | 400x400 | Câmara de Sabedoria |
| `camara-magister.jpg` | 400x400 | Câmara Magister |
| `camara-ipissimus.jpg` | 400x400 | Câmara Ipissimus |
| `valor-autenticidade.jpg` | 200x200 | Valor Autenticidade |
| `valor-integridade.jpg` | 200x200 | Valor Integridade |
| `valor-comprometimento.jpg` | 200x200 | Valor Comprometimento |
| `valor-resiliencia.jpg` | 200x200 | Valor Resiliência |
| `historico.jpg` | 400x533 | Seção Histórico |

### Laboratórios (`/images/laboratorios/`)
| Arquivo | Dimensão Sugerida | Descrição |
|---------|-------------------|-----------|
| `hero.jpg` | 1920x800 | Background do hero |
| `alquimia-mental.jpg` | 800x450 | Lab Alquimia Mental |
| `simbolismo.jpg` | 800x450 | Lab Simbolismo |
| `ritualistica.jpg` | 800x450 | Lab Ritualística |
| `hermetismo-aplicado.jpg` | 800x450 | Lab Hermetismo Aplicado |
| `ferramenta-meditacao.jpg` | 200x200 | Ferramenta Meditação |
| `ferramenta-exercicios.jpg` | 200x200 | Ferramenta Exercícios |
| `ferramenta-estudos.jpg` | 200x200 | Ferramenta Estudos |
| `acesso.jpg` | 800x450 | Seção Acesso |

### Symphony (`/images/symphony/`)
| Arquivo | Dimensão Sugerida | Descrição |
|---------|-------------------|-----------|
| `hero.jpg` | 1920x800 | Background do hero |
| `plataforma.jpg` | 800x450 | O que é Symphony |
| `recurso-modular.jpg` | 200x200 | Recurso Modular |
| `recurso-personalizado.jpg` | 200x200 | Recurso Personalizado |
| `recurso-multimidia.jpg` | 200x200 | Recurso Multimídia |
| `recurso-comunidade.jpg` | 200x200 | Recurso Comunidade |
| `conteudo-camaras.jpg` | 800x450 | Conteúdo das Câmaras |
| `conteudo-progresso.jpg` | 800x450 | Progresso |
| `acesso.jpg` | 800x450 | Seção Acesso |

### Contato (`/images/contato/`)
| Arquivo | Dimensão Sugerida | Descrição |
|---------|-------------------|-----------|
| `hero.jpg` | 1920x800 | Background do hero |
| `ilustracao.jpg` | 800x450 | Ilustração lateral |

### Filiação (`/images/filiacao/`)
| Arquivo | Dimensão Sugerida | Descrição |
|---------|-------------------|-----------|
| `hero.jpg` | 1920x800 | Background do hero (se houver) |

### Shared (`/images/shared/`)
| Arquivo | Dimensão Sugerida | Descrição |
|---------|-------------------|-----------|
| `logo.png` | 200x200 | Logo principal |
| `logo-dark.png` | 200x200 | Logo para fundo claro |
| `og-image.jpg` | 1200x630 | Imagem para compartilhamento social |
| `favicon.ico` | 32x32 | Favicon |

## Formatos Recomendados

- **JPG**: Fotos e imagens com muitas cores
- **PNG**: Logos e imagens com transparência
- **WebP**: Alternativa moderna para melhor compressão (opcional)

## Otimização

Antes de adicionar imagens:

1. Comprima usando ferramentas como TinyPNG ou Squoosh
2. Redimensione para o tamanho correto (não maior que necessário)
3. Considere adicionar versões WebP para melhor performance

## Fallback

O componente `PlaceholderImage` exibe um placeholder estilizado automaticamente quando:
- A imagem não é fornecida (`src` não definido)
- A imagem falha ao carregar
