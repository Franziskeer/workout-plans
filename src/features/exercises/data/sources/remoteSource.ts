export async function fetchRemoteRecords(url: string): Promise<unknown[]> {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`No se pudo descargar el dataset (${response.status})`);
  }

  const data = await response.json();

  if (!Array.isArray(data)) {
    throw new Error('El dataset remoto no es un array JSON válido');
  }

  return data;
}
