// Lecteur Vimeo. `video` = identifiant Vimeo, éventuellement suivi de :hash pour les vidéos non répertoriées (ex. "123456789:abcdef1234").
export function lienVideo(video: string) {
  const [id, hash] = video.split(':');
  const p = new URLSearchParams({ dnt: '1', title: '0', byline: '0', portrait: '0', badge: '0', color: '544AE6' });
  if (hash) p.set('h', hash);
  return `https://player.vimeo.com/video/${id}?${p.toString()}`;
}
