import type { StatusLaporan, TipeLaporan } from './tipe';

/**
 * Bentuk baris hasil query Supabase (termasuk relasi) yang dipakai di route API.
 * Klien Supabase belum memakai tipe database hasil generate, jadi bentuknya ditulis di sini.
 */
interface RelasiLaporan {
  id: string;
  kategori: string | null;
  deskripsi_publik: string | null;
}

interface RelasiProfil {
  nama: string | null;
  nim: string | null;
  program_studi?: string | null;
}

export interface BarisLaporan {
  id: string;
  id_pengguna: string;
  id_zona: string;
  tipe: TipeLaporan;
  kategori: string;
  deskripsi_publik: string;
  waktu_kejadian: string;
  dibuat_pada: string;
  status: StatusLaporan;
  url_foto_utama?: string;
  zona?: { nama: string } | null;
  profil?: RelasiProfil | null;
  rahasia_temuan?: { kode_penitipan: string | null } | null;
}

export interface BarisKlaim {
  id: string;
  status: string;
  kode_pengambilan?: string | null;
  kecocokan?: { laporan_penemuan?: RelasiLaporan | null } | null;
  pemohon?: RelasiProfil | null;
}

export interface BarisKecocokan {
  id: string;
  id_laporan_kehilangan: string;
  id_laporan_penemuan: string;
  skor_teks: number;
  skor_visual: number;
  skor_lokasi: number;
  skor_waktu: number;
  skor_akhir: number;
  status: string;
  found_report?: BarisLaporan | null;
  lost_report?: BarisLaporan | null;
}
