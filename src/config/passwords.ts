/**
 * Configuration des mots de passe autorisés pour l'accès au Pack MP3 du Conjugarium (/conjugarium/pack).
 * 
 * Pour modifier ou ajouter des mots de passe :
 * 1. Ajoutez votre nouveau mot de passe dans la liste `AUTHORIZED_PASSWORDS` ci-dessous.
 * 2. Enregistrez et redéployez le site (`npm run build` puis `firebase deploy`).
 */
export const AUTHORIZED_PASSWORDS: string[] = [
  'conjugarium2026',
  'clap-studio',
  'pack-mp3',
  'conjugaison',
];

/**
 * Vérifie si le mot de passe saisi est valide (insensible à la casse, sans espaces superflus).
 */
export function validatePackPassword(input: string): boolean {
  if (!input) return false;
  const normalized = input.trim().toLowerCase();
  return AUTHORIZED_PASSWORDS.some(
    (pwd) => pwd.trim().toLowerCase() === normalized
  );
}
