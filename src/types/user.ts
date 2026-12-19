
export interface Jabatan {
  id: number
  name: string
}

export interface User {
  id: number
  name: string
  username: string
  nip: string
  group: string
  jabatan_id: number
  jabatans: Jabatan
  tugas: string
  target: string
  laporan: string

}
