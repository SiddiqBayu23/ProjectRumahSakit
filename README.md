# HealthCare Plus - Hospital Management System

Sistem Manajemen Rumah Sakit yang komprehensif dan modern, dibangun dengan React, TypeScript, dan Tailwind CSS. Sistem ini menyediakan interface yang intuitif untuk berbagai role pengguna di rumah sakit.

## 🏥 Fitur Utama

### 🌟 Landing Page
- Informasi lengkap tentang rumah sakit
- Statistik layanan dan fasilitas
- Kontak dan informasi emergency
- Design responsive dan professional

### 👥 Multi-Role Authentication
- **Admin**: Kontrol penuh sistem rumah sakit
- **Dokter**: Manajemen jadwal praktik
- **Administrasi**: Manajemen data pasien
- **Apoteker**: Manajemen stock obat dan transaksi

### 📊 Dashboard Features

#### Admin Dashboard
- Overview statistik keseluruhan
- Monitoring total pasien, dokter, dan obat
- Laporan transaksi harian
- Daftar pasien terbaru
- Alert stock obat yang menipis

#### Doctor Dashboard
- Manajemen jadwal praktik pribadi
- Tambah/edit/hapus jadwal
- View jadwal hari ini dan mendatang
- Statistik jadwal tersedia

#### Administration Dashboard
- CRUD operasi untuk data pasien
- Pencarian pasien berdasarkan nama/telepon
- Informasi lengkap pasien (umur, gender, golongan darah)
- Tracking tanggal registrasi dan kunjungan terakhir

#### Pharmacy Dashboard
- Manajemen inventory obat lengkap
- CRUD operasi untuk data obat
- Tracking stock masuk dan keluar
- Laporan transaksi real-time
- Alert untuk stock yang menipis
- Informasi supplier dan tanggal kadaluarsa

## 🚀 Demo Accounts

Gunakan akun demo berikut untuk testing:

| Role | Username | Password |
|------|----------|----------|
| Admin | `admin` | `admin123` |
| Dokter | `doctor1` | `doctor123` |
| Administrasi | `admin1` | `admin123` |
| Apoteker | `pharma1` | `pharma123` |

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Storage**: LocalStorage (untuk demo)
- **State Management**: React Hooks

## 📦 Installation

1. Clone repository:
```bash
git clone <repository-url>
cd healthcare-plus
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

4. Open browser dan akses `http://localhost:5173`

## 🏗️ Project Structure

```
src/
├── components/
│   ├── common/           # Komponen umum (Navbar, Sidebar, LoginModal)
│   ├── admin/           # Dashboard Admin
│   ├── doctor/          # Dashboard Dokter
│   ├── administration/  # Dashboard Administrasi
│   ├── pharmacy/        # Dashboard Apoteker
│   └── LandingPage.tsx  # Halaman utama
├── types/               # TypeScript interfaces
├── utils/               # Utility functions (auth, storage)
└── App.tsx             # Main application component
```

## 🎨 Design System

### Color Palette
- **Primary**: Blue (#2563eb) - Kepercayaan dan profesionalisme
- **Secondary**: Teal (#0d9488) - Kesehatan dan ketenangan
- **Accent**: Green (#059669) - Kesembuhan dan pertumbuhan
- **Success**: Green (#10b981)
- **Warning**: Orange (#f59e0b)
- **Error**: Red (#ef4444)

### Typography
- **Font Family**: Inter (system font fallback)
- **Heading Scale**: 2xl, xl, lg dengan font-weight bold
- **Body Text**: Base size dengan line-height 1.5
- **Small Text**: sm size untuk metadata

### Components
- **Cards**: Rounded corners (8px), subtle shadows
- **Buttons**: Consistent padding, hover states
- **Forms**: Focus states dengan blue ring
- **Tables**: Zebra striping, hover effects

## 📱 Responsive Design

- **Mobile First**: Optimized untuk mobile devices
- **Breakpoints**: 
  - sm: 640px
  - md: 768px
  - lg: 1024px
  - xl: 1280px

## 🔐 Security Features

- Role-based access control
- Protected routes berdasarkan user role
- Input validation pada semua forms
- Secure localStorage untuk session management

## 📊 Data Management

### Demo Data Included:
- **Dokter**: 3 dokter dengan spesialisasi berbeda
- **Pasien**: 2 pasien dengan data lengkap
- **Obat**: 3 jenis obat dengan stock dan harga
- **Transaksi**: Template untuk tracking stock

### Storage Structure:
- `currentUser`: Session data pengguna aktif
- `doctors`: Array data dokter
- `patients`: Array data pasien
- `medicines`: Array data obat
- `schedules`: Array jadwal dokter
- `transactions`: Array transaksi obat

## 🚀 Deployment

### Build untuk production:
```bash
npm run build
```

### Preview build:
```bash
npm run preview
```

## 🔄 Future Enhancements

- [ ] Integrasi dengan database real (PostgreSQL/MySQL)
- [ ] Sistem appointment booking
- [ ] Laporan dan analytics advanced
- [ ] Notifikasi real-time
- [ ] Export data ke PDF/Excel
- [ ] Multi-language support
- [ ] Dark mode theme
- [ ] Mobile app version

## 🤝 Contributing

1. Fork repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

## 📞 Support

Untuk pertanyaan atau dukungan:
- Email: support@healthcareplus.com
- Phone: (021) 123-4567
- Website: https://healthcareplus.com

---

**HealthCare Plus** - Sistem Manajemen Rumah Sakit Modern untuk Pelayanan Kesehatan yang Lebih Baik 🏥✨