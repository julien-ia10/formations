// Petits outils pour écrire le contenu d'une ressource gratuite.
export const lien = (url: string, texte: string) => `<a href="${url}">${texte}</a>`;

export const image = (src: string, alt: string, legende: string, largeur: number, hauteur: number) =>
  `<figure><img src="${src}" alt="${alt}" width="${largeur}" height="${hauteur}"><figcaption>${legende}</figcaption></figure>`;

// Bloc avec bouton « Copier ».
export const bloc = (texte: string) =>
  `<pre><code>${texte.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</code></pre>`;

// Espaces insécables de la typographie française, sauf dans les blocs à copier.
export const typo = (html: string) =>
  html.split(/(<pre>[\s\S]*?<\/pre>)/).map((t, i) => (i % 2 ? t : t.replace(/« /g, '«\u00a0').replace(/ ([»:;?!])/g, '\u00a0$1'))).join('');

// Installation de uv, le petit programme qui lance les outils MCP écrits en Python.
export const INSTALLER_UV = `<p>Sur Mac ou Linux, dans le Terminal :</p>
${bloc('curl -LsSf https://astral.sh/uv/install.sh | sh')}
<p>Sur Windows, dans PowerShell :</p>
${bloc('powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"')}
<p>Ferme puis rouvre le terminal avant de continuer.</p>`;
