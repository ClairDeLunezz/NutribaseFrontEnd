// Copia texto para a área de transferência do aparelho.
// expo-clipboard é um módulo nativo: em um build antigo (sem ele) o require falha,
// então o try/catch evita que o app quebre e apenas retorna false.
export async function copiarParaAreaTransferencia(texto: string): Promise<boolean> {
  try {
    const Clipboard = require('expo-clipboard');
    await Clipboard.setStringAsync(texto);
    return true;
  } catch {
    return false;
  }
}
