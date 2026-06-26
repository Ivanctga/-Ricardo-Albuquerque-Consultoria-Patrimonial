# Ricardo Albuquerque — Consultoria Patrimonial

Landing page premium para consultor financeiro independente, com design sofisticado, foco em conversão e estrutura pronta para produção.

## Direção visual

**Paleta "Confiança Patrimonial"** — inspirada em wealth management premium (Wealthspire, Bush Wealth) e nas tendências de design financeiro 2026 (sobriedade, transparência, calma sob estímulo).

| Token             | Hex       | Função semântica |
|-------------------|-----------|------------------|
| `--color-navy`    | `#0A1F3D` | Autoridade, estabilidade |
| `--color-emerald` | `#0E7C5C` | Crescimento, prosperidade |
| `--color-gold`    | `#C9A961` | Premium, exclusividade (uso restrito) |
| `--color-cream`   | `#F6F3EC` | Off-white quente (tendência 2026) |
| `--color-graphite`| `#2A2D34` | Tipografia principal |

**Tipografia:** Fraunces (display serifado moderno) + Inter Tight (sans-serif refinada). Pareamento que comunica tradição financeira com modernidade digital.

## Estrutura

```
/projeto
├── index.html
└── /assets
    ├── /css
    │   └── style.css
    ├── /js
    │   └── script.js
    ├── /img
    └── /icons
```

## Stack

- **HTML5** semântico (header, main, section, article, footer, nav)
- **CSS3** moderno: Custom Properties, Grid, Flexbox, clamp(), backdrop-filter, animações
- **JavaScript** puro (sem frameworks): IntersectionObserver, contadores animados, máscara de telefone, validação de formulário

## Seções

1. **Hero** — headline impactante, gráfico SVG decorativo, indicadores de credibilidade
2. **Sobre** — história profissional, missão, modelo de remuneração, credenciais
3. **Serviços** — 6 cards (Planejamento, Investimentos, Patrimonial, Organização, Aposentadoria, Empresarial)
4. **Benefícios + Estatísticas** — 4 diferenciais + contadores animados
5. **Depoimentos** — 3 cards de prova social
6. **CTA intermediário** — banner com gatilho de escassez
7. **Formulário** — validação completa, máscara de telefone, mensagem de sucesso
8. **Rodapé** — informações completas, redes sociais, links

## Recursos técnicos

- ✅ Mobile First (breakpoints: 768px e 1024px)
- ✅ Acessibilidade: contraste WCAG AA, `:focus-visible`, `prefers-reduced-motion`, ARIA labels
- ✅ Performance: fontes via `preconnect`, lazy loading de imagens, animações via `transform`/`opacity`
- ✅ SEO: meta tags, Open Graph, hierarquia de headings
- ✅ Animações reveal-on-scroll com IntersectionObserver
- ✅ Imagens hospedadas via Unsplash (substitua por suas próprias antes de produção)

## Como rodar

Abra `index.html` diretamente no navegador, ou sirva localmente:

```bash
python3 -m http.server 8000
# acesse http://localhost:8000
```

## Próximos passos para produção

1. Substituir textos de exemplo (nome, CNPJ, telefones) pelos reais
2. Substituir imagens do Unsplash por fotos próprias
3. Integrar o formulário ao seu back-end (endpoint `fetch` em `script.js`, linha do `setTimeout`)
4. Adicionar favicon em `/assets/img/`
5. Configurar GTM / Meta Pixel / GA4 se necessário
6. Comprimir imagens (WebP) e adicionar `srcset` responsivo

---

Construído com atenção a cada detalhe.
