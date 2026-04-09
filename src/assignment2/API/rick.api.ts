export interface RickAndMortyResponse {
  info: Info;
  results: Result[];
}

export interface Info {
  count: number;
  pages: number;
  next: string | null;
  prev: string | null;
}

export interface Result {
  id: number;
  name: string;
  status: string;
  species: string;
  type: string;
  gender: string;
  origin: Origin;
  location: Location;
  image: string;
  episode: string[];
  url: string;
  created: string;
}

export interface Origin {
  name: string;
  url: string;
}

export interface Location {
  name: string;
  url: string;
}

async function parseJsonResponse(res: Response): Promise<RickAndMortyResponse> {
  if (!res.ok) {
    throw new Error(`Rick API ${res.status}: ${res.statusText}`);
  }
  return res.json() as Promise<RickAndMortyResponse>;
}

/** หน้าแรกของรายการตัวละคร (เทียบเท่า page=1) */
export const getCharacters = async (): Promise<RickAndMortyResponse> => {
  const response = await fetch("https://rickandmortyapi.com/api/character");
  return parseJsonResponse(response);
};

/** รายการตัวละครตามเลขหน้า (ใช้คู่กับ TanStack Query / pagination) */
export const getCharactersPage = async (
  page: number,
): Promise<RickAndMortyResponse> => {
  const response = await fetch(
    `https://rickandmortyapi.com/api/character?page=${page}`,
  );
  return parseJsonResponse(response);
};

/** ค้นหาตามชื่อ (ว่าง = ทุกตัว หน้า 1) */
export const getCharactersByName = async (
  name: string,
): Promise<RickAndMortyResponse> => {
  const q = name.trim();
  const url = q
    ? `https://rickandmortyapi.com/api/character?name=${encodeURIComponent(q)}`
    : "https://rickandmortyapi.com/api/character";
  const response = await fetch(url);
  return parseJsonResponse(response);
};
