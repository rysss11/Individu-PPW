import { describe, expect, it } from 'vitest';
import {
  DEFAULT_DESTINATION_IMAGE,
  filterDestinations,
  paginateDestinations,
  validateDestinationInput,
} from './destinationUtils';

describe('validateDestinationInput', () => {
  it('menerima input valid dan memberi gambar default jika kosong', () => {
    const input = {
      name: '  Labuan Bajo  ',
      location: '  NTT ',
      tag: 'Laut',
      image: '',
      description: 'Gerbang menuju Taman Nasional Komodo.',
    };

    const result = validateDestinationInput(input);

    expect(result.valid).toBe(true);
    expect(result.data.name).toBe('Labuan Bajo');
    expect(result.data.image).toBe(DEFAULT_DESTINATION_IMAGE);
  });

  it('menolak jika nama atau deskripsi terlalu pendek', () => {
    const result = validateDestinationInput({
      name: 'A',
      location: 'Bali',
      tag: 'Alam',
      description: 'Bagus',
    });

    expect(result.valid).toBe(false);
    expect(result.error).toBe('Nama destinasi minimal 2 karakter.');
  });

  it('menolak tag tidak valid dan URL foto bukan http/https', () => {
    const badTag = validateDestinationInput({
      name: 'Pantai Kuta',
      location: 'Bali',
      tag: 'Pantai',
      description: 'Pantai terkenal di Bali.',
    });
    const badUrl = validateDestinationInput({
      name: 'Pantai Kuta',
      location: 'Bali',
      tag: 'Laut',
      image: 'javascript:alert(1)',
      description: 'Pantai terkenal di Bali.',
    });

    expect(badTag.valid).toBe(false);
    expect(badUrl.valid).toBe(false);
  });
});

describe('filterDestinations', () => {
  const data = [
    {
      id: 1,
      name: 'Raja Ampat',
      location: 'Papua Barat Daya',
      tag: 'Laut',
      description: 'Spot snorkeling terbaik.',
    },
    {
      id: 2,
      name: 'Gunung Merapi',
      location: 'Jawa Tengah',
      tag: 'Gunung',
      description: 'Gunung berapi aktif.',
    },
  ];

  it('memfilter berdasarkan tag dan kata kunci pencarian', () => {
    const result = filterDestinations(data, 'Gunung', 'merapi');

    expect(result).toHaveLength(1);
    expect(result[0].name).toBe('Gunung Merapi');
  });

  it('menampilkan semua data jika tag Semua dan search kosong', () => {
    const result = filterDestinations(data, 'Semua', '');

    expect(result).toHaveLength(2);
  });

  it('mengembalikan array kosong jika input bukan array', () => {
    const result = filterDestinations(null, 'Laut', 'raja');

    expect(result).toEqual([]);
  });
});

describe('paginateDestinations', () => {
  const items = Array.from({ length: 8 }, (_, i) => ({
    id: i + 1,
    name: `Destinasi ${i + 1}`,
  }));

  it('mengambil sejumlah data sesuai halaman dan menghitung sisa', () => {
    const result = paginateDestinations(items, 1, 6);

    expect(result.items).toHaveLength(6);
    expect(result.hasMore).toBe(true);
    expect(result.remaining).toBe(2);
  });

  it('menampilkan semua data saat halaman mencakup seluruh daftar', () => {
    const result = paginateDestinations(items, 2, 6);

    expect(result.items).toHaveLength(8);
    expect(result.hasMore).toBe(false);
    expect(result.remaining).toBe(0);
  });

  it('mengembalikan hasil kosong jika input bukan array atau pageSize tidak valid', () => {
    expect(paginateDestinations(null, 1, 6)).toEqual({
      items: [],
      hasMore: false,
      remaining: 0,
    });
    expect(paginateDestinations(items, 1, 0)).toEqual({
      items: [],
      hasMore: false,
      remaining: 0,
    });
  });
});
