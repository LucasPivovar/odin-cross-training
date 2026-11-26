# Publicação e busca

O endereço principal é https://www.academiaspartans.com.br/. Canonical, og:url, imagens sociais e dados estruturados usam esse domínio HTTPS. O domínio sem www deve continuar redirecionando para www na Vercel.

Após o deploy:

1. Confirme que a página inicial, /robots.txt e /sitemap.xml estão acessíveis no domínio principal.
2. Envie https://www.academiaspartans.com.br/sitemap.xml na seção Sitemaps do Google Search Console.
3. Inspecione a página inicial, confira a URL canônica selecionada pelo Google e solicite indexação após a atualização.
4. Valide os dados estruturados no Rich Results Test e mantenha endereço, telefone e horários iguais aos do Perfil da Empresa no Google.

O sitemap contém apenas a página inicial: as seções com # são partes da mesma página. Não há garantia de indexação, prazo ou posição nas buscas.

Botão de avaliação abre uma busca no Maps. Para abrir diretamente o formulário, substituir pelo link oficial de solicitar avaliações do Perfil da Empresa (ou link com Place ID confirmado).

Dados estruturados HealthClub incluem nome, URL, imagens, endereço, telefone e horários. Sem marcação de estrelas próprias para resultados enriquecidos.

## Favicon

Favicon com capacete espartano nas cores da marca: favicon.webp (256 px), favicon.ico (48 px), favicon-96x96.png e apple-touch-icon.png (180 px). As referências estão no head do index.html. Publique todos esses arquivos na raiz junto com o HTML. A exibição no Google depende de novo rastreamento e não é garantida.

## Diagnóstico em 26/11/2026

- http://academiaspartans.com.br/ responde 308 para HTTPS sem www.
- https://academiaspartans.com.br/ responde 308 para https://www.academiaspartans.com.br/.
- https://www.academiaspartans.com.br/ responde 200, sem X-Robots-Tag de bloqueio nos cabeçalhos observados.
- HTML publicado: canonical com www e robots index,follow. Robots.txt permite rastreamento; sitemap contém somente a URL final com www.
- Portanto, o status "Página com redirecionamento" nas duas URLs sem www é esperado. Não remova os redirecionamentos para tentar indexar as três versões.
- No Search Console, inspecione https://www.academiaspartans.com.br/ e confira a indexação e a canônica selecionada pelo Google. Solicite indexação dessa URL depois do deploy e envie o sitemap com www. Se usar propriedade de prefixo, confirme que ela cobre HTTPS com www; uma propriedade de domínio cobre as variações.
- Não foi possível confirmar a indexação no Google sem acesso ao relatório privado. HTTP 200 e ausência de bloqueio não comprovam indexação.

## Poucas impressões

Os dados enviados mostram impressões e zero cliques, mas não informam intervalo, posição média, país ou dispositivo. Não permitem concluir se a causa é baixa procura, posição baixa ou indexação recente. Compare 28 dias com o período anterior, filtre Brasil, consulte cada termo e a página que recebeu as impressões. A data de detecção do redirecionamento não é a data de criação do site.

O site já menciona Academia Spartans, musculação, Tatuquara e Curitiba no título e no conteúdo. Priorize confirmar a URL indexada, manter o Perfil da Empresa verificado e completo (categoria, endereço, telefone, horários, fotos e link com www), incentivar avaliações autênticas e obter referências locais. Não crie páginas repetidas só para inverter palavras-chave. O favicon melhora a identificação visual, sem garantia de aumento de posição ou impressões.

Fontes:
- https://developers.google.com/search/docs/crawling-indexing/301-redirects
- https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
- https://developers.google.com/search/docs/appearance/favicon-in-search
- https://support.google.com/business/answer/7091?hl=pt-BR
