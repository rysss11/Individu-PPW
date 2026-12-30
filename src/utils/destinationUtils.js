export const VALID_TAGS = ['Laut', 'Gunung', 'Budaya', 'Alam'];

export const DEFAULT_DESTINATION_IMAGE =
  'https://images.unsplash.com/photo-1555400038-63f5ba517a47?auto=format&fit=crop&w=1000&q=80';

export function validateDestinationInput(input) {
  if (!input) {
    return { valid: false, error: 'Data destinasi wajib diisi.', data: null };
  }

  const name = (input.name || '').trim();
  const location = (input.location || '').trim();
  const description = (input.description || '').trim();
  const tag = (input.tag || 'Alam').trim();
  const image = (input.image || '').trim();

  if (name.length < 2) {
    return { valid: false, error: 'Nama destinasi minimal 2 karakter.', data: null };
  }
  if (location.length < 2) {
    return { valid: false, error: 'Lokasi minimal 2 karakter.', data: null };
  }
  if (description.length < 5) {
    return { valid: false, error: 'Deskripsi minimal 5 karakter.', data: null };
  }
  if (!VALID_TAGS.includes(tag)) {
    return { valid: false, error: 'Kategori tag tidak valid.', data: null };
  }
  if (image && !image.startsWith('http://') && !image.startsWith('https://')) {
    return { valid: false, error: 'URL foto harus diawali http:// atau https://.', data: null };
  }

  return {
    valid: true,
    error: '',
    data: {
      name,
      location,
      tag,
      image: image || DEFAULT_DESTINATION_IMAGE,
      description,
    },
  };
}

export function filterDestinations(list, tag = 'Semua', search = '') {
  if (!Array.isArray(list)) return [];

  const keyword = search.trim().toLowerCase();

  return list.filter((item) => {
    const matchTag = tag === 'Semua' || item.tag === tag;
    if (!matchTag) return false;
    if (!keyword) return true;

    return (
      item.name.toLowerCase().includes(keyword) ||
      item.location.toLowerCase().includes(keyword) ||
      item.description.toLowerCase().includes(keyword)
    );
  });
}

export function paginateDestinations(list, page = 1, pageSize = 6) {
  if (!Array.isArray(list) || pageSize < 1) {
    return { items: [], hasMore: false, remaining: 0 };
  }

  const safePage = page < 1 ? 1 : page;
  const limit = safePage * pageSize;
  const items = list.slice(0, limit);
  const remaining = Math.max(0, list.length - items.length);

  return {
    items,
    hasMore: remaining > 0,
    remaining,
  };
}
