export type SqlLabDifficulty = 'easy' | 'medium' | 'hard';

export interface SqlLabColumnMeta {
  name: string;
  type: string;
  pk?: boolean;
  fk?: string;
  nullable?: boolean;
}

export interface SqlLabTableMeta {
  name: string;
  description: string;
  columns: SqlLabColumnMeta[];
}

export interface SqlLabDataset {
  id: string;
  name: string;
  shortName: string;
  description: string;
  tables: SqlLabTableMeta[];
  schemaSql: string;
  seedSql: string;
}

export interface SqlLabTopic {
  id: string;
  label: string;
  description: string;
}

export interface SqlConstraintCheck {
  sql: string;
  errorMessage: string;
}

export interface SqlLabExercise {
  id: string;
  order: number;
  datasetId: string;
  topicId: string;
  difficulty: SqlLabDifficulty;
  title: string;
  prompt: string;
  expectedColumns: string[];
  starterSql: string;
  hints: string[];
  solutionSql: string;
  verifySql?: string;
  ddlTargetTables?: string[];
  constraintChecks?: SqlConstraintCheck[];
  orderMatters: boolean;
  requiresMssql?: boolean;
}

export const SQL_LAB_TOPICS: SqlLabTopic[] = [
  {
    id: 'select-basic',
    label: 'SELECT cơ bản & Hàm T-SQL',
    description: 'SELECT, WHERE, ORDER BY, TOP N, DISTINCT, LIKE, BETWEEN, ISNULL, YEAR',
  },
  {
    id: 'join',
    label: 'JOIN & Tự kết nối',
    description: 'INNER JOIN nhiều bảng, LEFT JOIN tìm dữ liệu thiếu, SELF JOIN quản lý',
  },
  {
    id: 'group-having',
    label: 'GROUP BY & HAVING',
    description: 'Hàm gộp COUNT, SUM, AVG, MAX, thống kê theo nhóm và lọc điều kiện nhóm',
  },
  {
    id: 'subquery-window',
    label: 'Truy vấn lồng, CTE & Window',
    description: 'Subquery tương quan, NOT EXISTS, phép chia quan hệ, CTE, DENSE_RANK',
  },
  {
    id: 'dml',
    label: 'DML (INSERT / UPDATE / DELETE)',
    description: 'Thêm mới, cập nhật theo điều kiện và xóa bản ghi an toàn',
  },
  {
    id: 'view-ddl',
    label: 'VIEW, DDL & Ràng buộc ERD',
    description:
      'Tạo khung nhìn CREATE VIEW và ánh xạ ERD sang CREATE TABLE với NOT NULL, FOREIGN KEY, khóa chính ghép',
  },
  {
    id: 'tsql-advanced',
    label: 'T-SQL nâng cao (SQL Server thật)',
    description: 'Stored Procedure, Function, Trigger, biến DECLARE @var trên SQL Server',
  },
];

export const SQL_LAB_DATASETS: SqlLabDataset[] = [
  {
    id: 'qlsv',
    name: 'Quản lý Sinh viên – Môn học – Điểm',
    shortName: 'QL Sinh viên',
    description:
      'CSDL đào tạo gồm Khoa, SinhVien, MonHoc, KetQua. Có khoa chưa có sinh viên (DTVT), sinh viên chưa thi môn nào (SV06) và môn chưa có điểm thi (MH05) để luyện LEFT JOIN và phép chia.',
    tables: [
      {
        name: 'Khoa',
        description: 'Danh mục các khoa đào tạo',
        columns: [
          { name: 'MaKhoa', type: 'NVARCHAR(10)', pk: true },
          { name: 'TenKhoa', type: 'NVARCHAR(100)' },
        ],
      },
      {
        name: 'SinhVien',
        description: 'Hồ sơ sinh viên',
        columns: [
          { name: 'MaSV', type: 'NVARCHAR(10)', pk: true },
          { name: 'HoTen', type: 'NVARCHAR(100)' },
          { name: 'GioiTinh', type: 'NVARCHAR(10)' },
          { name: 'NgaySinh', type: 'DATE' },
          { name: 'MaKhoa', type: 'NVARCHAR(10)', fk: 'Khoa(MaKhoa)' },
        ],
      },
      {
        name: 'MonHoc',
        description: 'Danh mục môn học theo khoa',
        columns: [
          { name: 'MaMH', type: 'NVARCHAR(10)', pk: true },
          { name: 'TenMH', type: 'NVARCHAR(100)' },
          { name: 'SoTinChi', type: 'INT' },
          { name: 'MaKhoa', type: 'NVARCHAR(10)', fk: 'Khoa(MaKhoa)' },
        ],
      },
      {
        name: 'KetQua',
        description: 'Bảng điểm thi từng lần của sinh viên',
        columns: [
          { name: 'MaSV', type: 'NVARCHAR(10)', pk: true, fk: 'SinhVien(MaSV)' },
          { name: 'MaMH', type: 'NVARCHAR(10)', pk: true, fk: 'MonHoc(MaMH)' },
          { name: 'LanThi', type: 'INT', pk: true },
          { name: 'Diem', type: 'DECIMAL(4,2)' },
        ],
      },
    ],
    schemaSql: `
CREATE TABLE Khoa (
  MaKhoa NVARCHAR(10) PRIMARY KEY,
  TenKhoa NVARCHAR(100) NOT NULL
);

CREATE TABLE SinhVien (
  MaSV NVARCHAR(10) PRIMARY KEY,
  HoTen NVARCHAR(100) NOT NULL,
  GioiTinh NVARCHAR(10) NOT NULL,
  NgaySinh DATE NOT NULL,
  MaKhoa NVARCHAR(10) NOT NULL REFERENCES Khoa(MaKhoa)
);

CREATE TABLE MonHoc (
  MaMH NVARCHAR(10) PRIMARY KEY,
  TenMH NVARCHAR(100) NOT NULL,
  SoTinChi INT NOT NULL,
  MaKhoa NVARCHAR(10) NOT NULL REFERENCES Khoa(MaKhoa)
);

CREATE TABLE KetQua (
  MaSV NVARCHAR(10) NOT NULL REFERENCES SinhVien(MaSV),
  MaMH NVARCHAR(10) NOT NULL REFERENCES MonHoc(MaMH),
  LanThi INT NOT NULL,
  Diem DECIMAL(4,2) NOT NULL,
  PRIMARY KEY (MaSV, MaMH, LanThi)
);`,
    seedSql: `
INSERT INTO Khoa (MaKhoa, TenKhoa) VALUES
(N'CNTT', N'Công nghệ thông tin'),
(N'ATTT', N'An toàn thông tin'),
(N'KT', N'Kinh tế'),
(N'DTVT', N'Điện tử viễn thông');

INSERT INTO SinhVien (MaSV, HoTen, GioiTinh, NgaySinh, MaKhoa) VALUES
(N'SV01', N'Nguyễn Văn An', N'Nam', '2004-03-15', N'CNTT'),
(N'SV02', N'Trần Thị Bình', N'Nữ', '2004-07-22', N'CNTT'),
(N'SV03', N'Lê Minh Cường', N'Nam', '2003-11-05', N'ATTT'),
(N'SV04', N'Phạm Thu Dung', N'Nữ', '2004-01-19', N'ATTT'),
(N'SV05', N'Hoàng Quốc Đạt', N'Nam', '2004-09-30', N'KT'),
(N'SV06', N'Vũ Ngọc Hà', N'Nữ', '2005-02-12', N'CNTT');

INSERT INTO MonHoc (MaMH, TenMH, SoTinChi, MaKhoa) VALUES
(N'MH01', N'Cơ sở dữ liệu', 3, N'CNTT'),
(N'MH02', N'Mạng máy tính', 3, N'CNTT'),
(N'MH03', N'Hệ điều hành', 3, N'CNTT'),
(N'MH04', N'Mật mã học cơ sở', 3, N'ATTT'),
(N'MH05', N'Kinh tế vi mô', 2, N'KT');

INSERT INTO KetQua (MaSV, MaMH, LanThi, Diem) VALUES
(N'SV01', N'MH01', 1, 8.5),
(N'SV01', N'MH02', 1, 7.5),
(N'SV01', N'MH03', 1, 9.0),
(N'SV02', N'MH01', 1, 6.0),
(N'SV02', N'MH01', 2, 8.0),
(N'SV02', N'MH02', 1, 8.5),
(N'SV02', N'MH03', 1, 7.5),
(N'SV03', N'MH01', 1, 7.0),
(N'SV03', N'MH04', 1, 9.5),
(N'SV04', N'MH04', 1, 8.5),
(N'SV05', N'MH01', 1, 5.5);`,
  },
  {
    id: 'qlns',
    name: 'Quản lý Nhân sự – Phòng ban – Đề án',
    shortName: 'QL Nhân sự',
    description:
      'CSDL doanh nghiệp gồm PhongBan, NhanVien (có MaNQL tự tham chiếu và giá trị NULL cho giám đốc), DeAn, PhanCong.',
    tables: [
      {
        name: 'PhongBan',
        description: 'Các phòng ban trong công ty',
        columns: [
          { name: 'MaPB', type: 'NVARCHAR(10)', pk: true },
          { name: 'TenPB', type: 'NVARCHAR(100)' },
          { name: 'DiaDiem', type: 'NVARCHAR(100)' },
        ],
      },
      {
        name: 'NhanVien',
        description: 'Thông tin nhân viên và người quản lý trực tiếp',
        columns: [
          { name: 'MaNV', type: 'NVARCHAR(10)', pk: true },
          { name: 'HoTen', type: 'NVARCHAR(100)' },
          { name: 'GioiTinh', type: 'NVARCHAR(10)' },
          { name: 'NgaySinh', type: 'DATE' },
          { name: 'Luong', type: 'INT' },
          { name: 'MaNQL', type: 'NVARCHAR(10)', fk: 'NhanVien(MaNV)', nullable: true },
          { name: 'MaPB', type: 'NVARCHAR(10)', fk: 'PhongBan(MaPB)' },
        ],
      },
      {
        name: 'DeAn',
        description: 'Danh sách đề án theo phòng ban chủ trì',
        columns: [
          { name: 'MaDA', type: 'NVARCHAR(10)', pk: true },
          { name: 'TenDA', type: 'NVARCHAR(100)' },
          { name: 'DiaDiem', type: 'NVARCHAR(100)' },
          { name: 'MaPB', type: 'NVARCHAR(10)', fk: 'PhongBan(MaPB)' },
        ],
      },
      {
        name: 'PhanCong',
        description: 'Phân công nhân viên tham gia đề án',
        columns: [
          { name: 'MaNV', type: 'NVARCHAR(10)', pk: true, fk: 'NhanVien(MaNV)' },
          { name: 'MaDA', type: 'NVARCHAR(10)', pk: true, fk: 'DeAn(MaDA)' },
          { name: 'SoGio', type: 'INT' },
        ],
      },
    ],
    schemaSql: `
CREATE TABLE PhongBan (
  MaPB NVARCHAR(10) PRIMARY KEY,
  TenPB NVARCHAR(100) NOT NULL,
  DiaDiem NVARCHAR(100) NOT NULL
);

CREATE TABLE NhanVien (
  MaNV NVARCHAR(10) PRIMARY KEY,
  HoTen NVARCHAR(100) NOT NULL,
  GioiTinh NVARCHAR(10) NOT NULL,
  NgaySinh DATE NOT NULL,
  Luong INT NOT NULL,
  MaNQL NVARCHAR(10) NULL,
  MaPB NVARCHAR(10) NOT NULL REFERENCES PhongBan(MaPB)
);

CREATE TABLE DeAn (
  MaDA NVARCHAR(10) PRIMARY KEY,
  TenDA NVARCHAR(100) NOT NULL,
  DiaDiem NVARCHAR(100) NOT NULL,
  MaPB NVARCHAR(10) NOT NULL REFERENCES PhongBan(MaPB)
);

CREATE TABLE PhanCong (
  MaNV NVARCHAR(10) NOT NULL REFERENCES NhanVien(MaNV),
  MaDA NVARCHAR(10) NOT NULL REFERENCES DeAn(MaDA),
  SoGio INT NOT NULL,
  PRIMARY KEY (MaNV, MaDA)
);`,
    seedSql: `
INSERT INTO PhongBan (MaPB, TenPB, DiaDiem) VALUES
(N'PB01', N'Phát triển phần mềm', N'Hà Nội'),
(N'PB02', N'An ninh mạng', N'Hà Nội'),
(N'PB03', N'Kinh doanh', N'TP.HCM'),
(N'PB04', N'Nghiên cứu AI', N'Đà Nẵng');

INSERT INTO NhanVien (MaNV, HoTen, GioiTinh, NgaySinh, Luong, MaNQL, MaPB) VALUES
(N'NV01', N'Nguyễn Mạnh Hùng', N'Nam', '1988-05-10', 30000000, NULL, N'PB01'),
(N'NV02', N'Trần Lan Anh', N'Nữ', '1994-08-21', 22000000, N'NV01', N'PB01'),
(N'NV03', N'Lê Đức Anh', N'Nam', '1996-12-03', 18000000, N'NV01', N'PB01'),
(N'NV04', N'Phạm Minh Tuấn', N'Nam', '1990-04-17', 26000000, NULL, N'PB02'),
(N'NV05', N'Đỗ Thị Mai', N'Nữ', '1997-02-14', 19000000, N'NV04', N'PB02'),
(N'NV06', N'Vũ Hoàng Nam', N'Nam', '1995-09-09', 15000000, N'NV04', N'PB03');

INSERT INTO DeAn (MaDA, TenDA, DiaDiem, MaPB) VALUES
(N'DA01', N'Cổng dịch vụ công', N'Hà Nội', N'PB01'),
(N'DA02', N'Hệ thống giám sát SOC', N'Hà Nội', N'PB02'),
(N'DA03', N'Sàn thương mại B2B', N'TP.HCM', N'PB03');

INSERT INTO PhanCong (MaNV, MaDA, SoGio) VALUES
(N'NV01', N'DA01', 20),
(N'NV02', N'DA01', 35),
(N'NV02', N'DA02', 10),
(N'NV03', N'DA01', 30),
(N'NV04', N'DA02', 40),
(N'NV05', N'DA02', 25),
(N'NV06', N'DA03', 32);`,
  },
  {
    id: 'qlbh',
    name: 'Quản lý Bán hàng – Hóa đơn',
    shortName: 'QL Bán hàng',
    description:
      'CSDL bán lẻ gồm KhachHang, SanPham (có SoLuongTon và SP05 chưa từng bán), HoaDon (năm 2025), CTHoaDon.',
    tables: [
      {
        name: 'KhachHang',
        description: 'Danh sách khách hàng',
        columns: [
          { name: 'MaKH', type: 'NVARCHAR(10)', pk: true },
          { name: 'HoTen', type: 'NVARCHAR(100)' },
          { name: 'ThanhPho', type: 'NVARCHAR(50)' },
          { name: 'HangTV', type: 'NVARCHAR(20)' },
        ],
      },
      {
        name: 'SanPham',
        description: 'Danh mục sản phẩm và tồn kho',
        columns: [
          { name: 'MaSP', type: 'NVARCHAR(10)', pk: true },
          { name: 'TenSP', type: 'NVARCHAR(100)' },
          { name: 'LoaiSP', type: 'NVARCHAR(50)' },
          { name: 'DonGia', type: 'INT' },
          { name: 'SoLuongTon', type: 'INT' },
        ],
      },
      {
        name: 'HoaDon',
        description: 'Thông tin hóa đơn bán hàng',
        columns: [
          { name: 'MaHD', type: 'NVARCHAR(10)', pk: true },
          { name: 'MaKH', type: 'NVARCHAR(10)', fk: 'KhachHang(MaKH)' },
          { name: 'NgayLap', type: 'DATE' },
        ],
      },
      {
        name: 'CTHoaDon',
        description: 'Chi tiết số lượng và đơn giá bán từng mặt hàng',
        columns: [
          { name: 'MaHD', type: 'NVARCHAR(10)', pk: true, fk: 'HoaDon(MaHD)' },
          { name: 'MaSP', type: 'NVARCHAR(10)', pk: true, fk: 'SanPham(MaSP)' },
          { name: 'SoLuong', type: 'INT' },
          { name: 'DonGiaBan', type: 'INT' },
        ],
      },
    ],
    schemaSql: `
CREATE TABLE KhachHang (
  MaKH NVARCHAR(10) PRIMARY KEY,
  HoTen NVARCHAR(100) NOT NULL,
  ThanhPho NVARCHAR(50) NOT NULL,
  HangTV NVARCHAR(20) NOT NULL
);

CREATE TABLE SanPham (
  MaSP NVARCHAR(10) PRIMARY KEY,
  TenSP NVARCHAR(100) NOT NULL,
  LoaiSP NVARCHAR(50) NOT NULL,
  DonGia INT NOT NULL,
  SoLuongTon INT NOT NULL
);

CREATE TABLE HoaDon (
  MaHD NVARCHAR(10) PRIMARY KEY,
  MaKH NVARCHAR(10) NOT NULL REFERENCES KhachHang(MaKH),
  NgayLap DATE NOT NULL
);

CREATE TABLE CTHoaDon (
  MaHD NVARCHAR(10) NOT NULL REFERENCES HoaDon(MaHD),
  MaSP NVARCHAR(10) NOT NULL REFERENCES SanPham(MaSP),
  SoLuong INT NOT NULL,
  DonGiaBan INT NOT NULL,
  PRIMARY KEY (MaHD, MaSP)
);`,
    seedSql: `
INSERT INTO KhachHang (MaKH, HoTen, ThanhPho, HangTV) VALUES
(N'KH01', N'Nguyễn Văn Minh', N'Hà Nội', N'Vàng'),
(N'KH02', N'Trần Thị Hương', N'Hà Nội', N'Bạc'),
(N'KH03', N'Lê Hoàng Phúc', N'TP.HCM', N'Kim cương'),
(N'KH04', N'Phạm Gia Bảo', N'Đà Nẵng', N'Thường');

INSERT INTO SanPham (MaSP, TenSP, LoaiSP, DonGia, SoLuongTon) VALUES
(N'SP01', N'Laptop Pro 14', N'Laptop', 22000000, 15),
(N'SP02', N'Bàn phím cơ K8', N'Phụ kiện', 1500000, 40),
(N'SP03', N'Chuột không dây M3', N'Phụ kiện', 600000, 60),
(N'SP04', N'Màn hình 27 inch', N'Màn hình', 5500000, 20),
(N'SP05', N'Tai nghe Studio', N'Âm thanh', 2500000, 12);

INSERT INTO HoaDon (MaHD, MaKH, NgayLap) VALUES
(N'HD01', N'KH01', '2025-01-12'),
(N'HD02', N'KH02', '2025-01-25'),
(N'HD03', N'KH03', '2025-02-10'),
(N'HD04', N'KH01', '2025-02-18');

INSERT INTO CTHoaDon (MaHD, MaSP, SoLuong, DonGiaBan) VALUES
(N'HD01', N'SP01', 1, 22000000),
(N'HD01', N'SP02', 2, 1500000),
(N'HD02', N'SP03', 3, 600000),
(N'HD03', N'SP01', 2, 21500000),
(N'HD03', N'SP04', 1, 5500000),
(N'HD04', N'SP02', 1, 1500000),
(N'HD04', N'SP03', 2, 600000);`,
  },
  {
    id: 'qlsx',
    name: 'Quản lý Xưởng – Máy – Phân công ca',
    shortName: 'QL Xưởng – Máy',
    description:
      'Mô hình ánh xạ từ ERD gồm WORKSHOP (1) — (N) MACHINE (bắt buộc NOT NULL) và quan hệ tam phân ASSIGN nối EMPLOYEE – MACHINE – SHIFT. Có xưởng W03 chưa có máy và máy M04 chưa được phân công để luyện LEFT JOIN.',
    tables: [
      {
        name: 'WORKSHOP',
        description: 'Danh mục phân xưởng sản xuất',
        columns: [
          { name: 'WorkshopID', type: 'NVARCHAR(10)', pk: true },
          { name: 'Name', type: 'NVARCHAR(100)' },
        ],
      },
      {
        name: 'MACHINE',
        description: 'Máy móc thuộc từng phân xưởng (tham gia bắt buộc NOT NULL)',
        columns: [
          { name: 'MachineID', type: 'NVARCHAR(10)', pk: true },
          { name: 'Model', type: 'NVARCHAR(100)' },
          { name: 'WorkshopID', type: 'NVARCHAR(10)', fk: 'WORKSHOP(WorkshopID)' },
        ],
      },
      {
        name: 'EMPLOYEE',
        description: 'Công nhân / kỹ thuật viên vận hành máy',
        columns: [
          { name: 'EmpID', type: 'NVARCHAR(10)', pk: true },
          { name: 'Name', type: 'NVARCHAR(100)' },
        ],
      },
      {
        name: 'SHIFT',
        description: 'Danh mục ca làm việc',
        columns: [
          { name: 'ShiftID', type: 'NVARCHAR(10)', pk: true },
          { name: 'ShiftName', type: 'NVARCHAR(50)' },
        ],
      },
      {
        name: 'ASSIGN',
        description: 'Bảng quan hệ tam phân phân công (EmpID, MachineID, ShiftID)',
        columns: [
          { name: 'EmpID', type: 'NVARCHAR(10)', pk: true, fk: 'EMPLOYEE(EmpID)' },
          { name: 'MachineID', type: 'NVARCHAR(10)', pk: true, fk: 'MACHINE(MachineID)' },
          { name: 'ShiftID', type: 'NVARCHAR(10)', pk: true, fk: 'SHIFT(ShiftID)' },
          { name: 'Hours', type: 'INT' },
        ],
      },
    ],
    schemaSql: `
CREATE TABLE WORKSHOP (
  WorkshopID NVARCHAR(10) PRIMARY KEY,
  Name NVARCHAR(100) NOT NULL
);

CREATE TABLE MACHINE (
  MachineID NVARCHAR(10) PRIMARY KEY,
  Model NVARCHAR(100) NOT NULL,
  WorkshopID NVARCHAR(10) NOT NULL REFERENCES WORKSHOP(WorkshopID)
);

CREATE TABLE EMPLOYEE (
  EmpID NVARCHAR(10) PRIMARY KEY,
  Name NVARCHAR(100) NOT NULL
);

CREATE TABLE SHIFT (
  ShiftID NVARCHAR(10) PRIMARY KEY,
  ShiftName NVARCHAR(50) NOT NULL
);

CREATE TABLE ASSIGN (
  EmpID NVARCHAR(10) NOT NULL REFERENCES EMPLOYEE(EmpID),
  MachineID NVARCHAR(10) NOT NULL REFERENCES MACHINE(MachineID),
  ShiftID NVARCHAR(10) NOT NULL REFERENCES SHIFT(ShiftID),
  Hours INT NOT NULL,
  PRIMARY KEY (EmpID, MachineID, ShiftID)
);`,
    seedSql: `
INSERT INTO WORKSHOP (WorkshopID, Name) VALUES
(N'W01', N'Xưởng Cơ khí A'),
(N'W02', N'Xưởng Tự động B'),
(N'W03', N'Xưởng Kiểm thử C');

INSERT INTO MACHINE (MachineID, Model, WorkshopID) VALUES
(N'M01', N'CNC-200', N'W01'),
(N'M02', N'Lathe-X1', N'W01'),
(N'M03', N'Laser-Pro', N'W02'),
(N'M04', N'Press-500', N'W02');

INSERT INTO EMPLOYEE (EmpID, Name) VALUES
(N'E01', N'Nguyễn Văn An'),
(N'E02', N'Trần Thị Bình'),
(N'E03', N'Lê Minh Cường'),
(N'E04', N'Phạm Thu Dung');

INSERT INTO SHIFT (ShiftID, ShiftName) VALUES
(N'S01', N'Ca sáng'),
(N'S02', N'Ca chiều'),
(N'S03', N'Ca đêm');

INSERT INTO ASSIGN (EmpID, MachineID, ShiftID, Hours) VALUES
(N'E01', N'M01', N'S01', 4),
(N'E01', N'M02', N'S02', 6),
(N'E02', N'M01', N'S01', 8),
(N'E02', N'M01', N'S02', 5),
(N'E01', N'M03', N'S01', 3),
(N'E03', N'M03', N'S03', 7);`,
  },
  {
    id: 'sukien',
    name: 'Quản lý Sự kiện – Điểm danh',
    shortName: 'QL Sự kiện',
    description:
      'Mô hình ánh xạ từ ERD gồm quan hệ N:M ATTENDS (STUDENT – EVENT) và bảng tách thuộc tính đa trị phức hợp ATTENDANCE_RECORD(TimeIn, TimeOut). Có cặp (S03, E01) đã đăng ký nhưng chưa điểm danh.',
    tables: [
      {
        name: 'STUDENT',
        description: 'Danh sách sinh viên',
        columns: [
          { name: 'SID', type: 'NVARCHAR(10)', pk: true },
          { name: 'Name', type: 'NVARCHAR(100)' },
        ],
      },
      {
        name: 'EVENT',
        description: 'Danh mục sự kiện',
        columns: [
          { name: 'EID', type: 'NVARCHAR(10)', pk: true },
          { name: 'Title', type: 'NVARCHAR(100)' },
        ],
      },
      {
        name: 'ATTENDS',
        description: 'Bảng quan hệ N:M ghi nhận sinh viên đăng ký tham gia sự kiện',
        columns: [
          { name: 'SID', type: 'NVARCHAR(10)', pk: true, fk: 'STUDENT(SID)' },
          { name: 'EID', type: 'NVARCHAR(10)', pk: true, fk: 'EVENT(EID)' },
        ],
      },
      {
        name: 'ATTENDANCE_RECORD',
        description: 'Bảng tách từ thuộc tính đa trị phức hợp AttendanceRecord(TimeIn, TimeOut)',
        columns: [
          { name: 'SID', type: 'NVARCHAR(10)', pk: true, fk: 'ATTENDS(SID, EID)' },
          { name: 'EID', type: 'NVARCHAR(10)', pk: true, fk: 'ATTENDS(SID, EID)' },
          { name: 'TimeIn', type: 'VARCHAR(10)', pk: true },
          { name: 'TimeOut', type: 'VARCHAR(10)' },
        ],
      },
    ],
    schemaSql: `
CREATE TABLE STUDENT (
  SID NVARCHAR(10) PRIMARY KEY,
  Name NVARCHAR(100) NOT NULL
);

CREATE TABLE EVENT (
  EID NVARCHAR(10) PRIMARY KEY,
  Title NVARCHAR(100) NOT NULL
);

CREATE TABLE ATTENDS (
  SID NVARCHAR(10) NOT NULL REFERENCES STUDENT(SID),
  EID NVARCHAR(10) NOT NULL REFERENCES EVENT(EID),
  PRIMARY KEY (SID, EID)
);

CREATE TABLE ATTENDANCE_RECORD (
  SID NVARCHAR(10) NOT NULL,
  EID NVARCHAR(10) NOT NULL,
  TimeIn VARCHAR(10) NOT NULL,
  TimeOut VARCHAR(10) NOT NULL,
  FOREIGN KEY (SID, EID) REFERENCES ATTENDS(SID, EID),
  PRIMARY KEY (SID, EID, TimeIn)
);`,
    seedSql: `
INSERT INTO STUDENT (SID, Name) VALUES
(N'S01', N'Nguyễn Hải Nam'),
(N'S02', N'Trần Lan Anh'),
(N'S03', N'Lê Quốc Bảo'),
(N'S04', N'Phạm Minh Châu'),
(N'S05', N'Vũ Gia Huy');

INSERT INTO EVENT (EID, Title) VALUES
(N'E01', N'Workshop CSDL'),
(N'E02', N'Hackathon T-SQL'),
(N'E03', N'Hội thảo AI');

INSERT INTO ATTENDS (SID, EID) VALUES
(N'S01', N'E01'),
(N'S01', N'E02'),
(N'S02', N'E01'),
(N'S03', N'E01'),
(N'S04', N'E01');

INSERT INTO ATTENDANCE_RECORD (SID, EID, TimeIn, TimeOut) VALUES
(N'S01', N'E01', '08:00', '10:00'),
(N'S01', N'E01', '13:00', '15:00'),
(N'S02', N'E01', '08:10', '11:00'),
(N'S01', N'E02', '09:00', '11:30'),
(N'S04', N'E01', '14:00', '16:00');`,
  },
];

export const SQL_LAB_EXERCISES: SqlLabExercise[] = [
  // 1. SELECT cơ bản
  {
    id: 'ex-01',
    order: 1,
    datasetId: 'qlsv',
    topicId: 'select-basic',
    difficulty: 'easy',
    title: 'Lọc sinh viên khoa CNTT theo họ tên',
    prompt:
      'Liệt kê `MaSV`, `HoTen`, `NgaySinh` của các sinh viên thuộc khoa có `MaKhoa = N\'CNTT\'`, sắp xếp tăng dần theo `HoTen`.',
    expectedColumns: ['MaSV', 'HoTen', 'NgaySinh'],
    starterSql: '',
    hints: [
      "Dùng mệnh đề WHERE MaKhoa = N'CNTT' để lọc đúng sinh viên khoa CNTT.",
      'Thêm ORDER BY HoTen ASC để sắp xếp theo thứ tự bảng chữ cái.',
    ],
    solutionSql:
      "SELECT MaSV, HoTen, NgaySinh\nFROM SinhVien\nWHERE MaKhoa = N'CNTT'\nORDER BY HoTen ASC;",
    orderMatters: true,
  },
  {
    id: 'ex-02',
    order: 2,
    datasetId: 'qlns',
    topicId: 'select-basic',
    difficulty: 'easy',
    title: 'TOP 3 nhân viên lương cao nhất',
    prompt:
      'Sử dụng `SELECT TOP 3` trong T-SQL để lấy `MaNV`, `HoTen`, `Luong` của 3 nhân viên có mức lương cao nhất, sắp xếp `Luong` giảm dần.',
    expectedColumns: ['MaNV', 'HoTen', 'Luong'],
    starterSql: '',
    hints: [
      'Trong T-SQL dùng SELECT TOP 3 kết hợp ORDER BY Luong DESC.',
    ],
    solutionSql: 'SELECT TOP 3 MaNV, HoTen, Luong\nFROM NhanVien\nORDER BY Luong DESC;',
    orderMatters: true,
  },
  {
    id: 'ex-03',
    order: 3,
    datasetId: 'qlbh',
    topicId: 'select-basic',
    difficulty: 'easy',
    title: 'Sản phẩm giá từ 1 triệu đến 6 triệu',
    prompt:
      'Tìm `MaSP`, `TenSP`, `DonGia` của các sản phẩm có `DonGia` nằm trong khoảng `1000000` đến `6000000`, sắp xếp theo `DonGia` tăng dần.',
    expectedColumns: ['MaSP', 'TenSP', 'DonGia'],
    starterSql: '',
    hints: [
      'Có thể dùng BETWEEN 1000000 AND 6000000 hoặc >= AND <=.',
    ],
    solutionSql:
      'SELECT MaSP, TenSP, DonGia\nFROM SanPham\nWHERE DonGia BETWEEN 1000000 AND 6000000\nORDER BY DonGia ASC;',
    orderMatters: true,
  },
  {
    id: 'ex-04',
    order: 4,
    datasetId: 'qlns',
    topicId: 'select-basic',
    difficulty: 'easy',
    title: 'Hàm ISNULL và YEAR trong T-SQL',
    prompt:
      'Liệt kê `MaNV`, `HoTen`, `NamSinh` (dùng `YEAR(NgaySinh)`) và `QuanLy` (dùng `ISNULL(MaNQL, N\'Không có\')`) của toàn bộ nhân viên, sắp xếp theo `MaNV`.',
    expectedColumns: ['MaNV', 'HoTen', 'NamSinh', 'QuanLy'],
    starterSql: '',
    hints: [
      'YEAR(NgaySinh) trích xuất năm sinh từ kiểu DATE.',
      "ISNULL(MaNQL, N'Không có') thay thế giá trị NULL thành chuỗi N'Không có'.",
    ],
    solutionSql:
      "SELECT MaNV, HoTen, YEAR(NgaySinh) AS NamSinh, ISNULL(MaNQL, N'Không có') AS QuanLy\nFROM NhanVien\nORDER BY MaNV;",
    orderMatters: true,
  },

  // 2. JOIN
  {
    id: 'ex-05',
    order: 5,
    datasetId: 'qlsv',
    topicId: 'join',
    difficulty: 'easy',
    title: 'Bảng điểm chi tiết lần thi 1',
    prompt:
      'Hiển thị `HoTen` sinh viên, `TenMH`, `Diem` của các kết quả thi lần 1 (`LanThi = 1`) có `Diem >= 8.0`, sắp xếp theo `Diem` giảm dần rồi `HoTen` tăng dần.',
    expectedColumns: ['HoTen', 'TenMH', 'Diem'],
    starterSql: '',
    hints: [
      'Kết nối 3 bảng KetQua, SinhVien và MonHoc qua MaSV và MaMH.',
      'Lọc LanThi = 1 AND Diem >= 8.0 trước khi ORDER BY.',
    ],
    solutionSql:
      'SELECT sv.HoTen, mh.TenMH, kq.Diem\nFROM KetQua kq\nJOIN SinhVien sv ON kq.MaSV = sv.MaSV\nJOIN MonHoc mh ON kq.MaMH = mh.MaMH\nWHERE kq.LanThi = 1 AND kq.Diem >= 8.0\nORDER BY kq.Diem DESC, sv.HoTen ASC;',
    orderMatters: true,
  },
  {
    id: 'ex-06',
    order: 6,
    datasetId: 'qlsv',
    topicId: 'join',
    difficulty: 'medium',
    title: 'Sinh viên chưa có điểm thi nào (LEFT JOIN)',
    prompt:
      'Tìm `MaSV`, `HoTen`, `TenKhoa` của những sinh viên chưa có bất kỳ bản ghi nào trong bảng `KetQua`.',
    expectedColumns: ['MaSV', 'HoTen', 'TenKhoa'],
    starterSql: '',
    hints: [
      'Dùng LEFT JOIN từ SinhVien sang KetQua theo MaSV.',
      'Giữ lại những dòng có kq.MaSV IS NULL và JOIN thêm bảng Khoa để lấy TenKhoa.',
    ],
    solutionSql:
      'SELECT sv.MaSV, sv.HoTen, k.TenKhoa\nFROM SinhVien sv\nJOIN Khoa k ON sv.MaKhoa = k.MaKhoa\nLEFT JOIN KetQua kq ON sv.MaSV = kq.MaSV\nWHERE kq.MaSV IS NULL;',
    orderMatters: false,
  },
  {
    id: 'ex-07',
    order: 7,
    datasetId: 'qlns',
    topicId: 'join',
    difficulty: 'medium',
    title: 'Tự kết nối (SELF JOIN) tìm người quản lý',
    prompt:
      'Liệt kê `MaNV`, `TenNV` (họ tên nhân viên) và `TenQuanLy` (họ tên người quản lý trực tiếp; nếu không có người quản lý thì để `NULL`), sắp xếp theo `MaNV`.',
    expectedColumns: ['MaNV', 'TenNV', 'TenQuanLy'],
    starterSql: '',
    hints: [
      'LEFT JOIN bảng NhanVien (bí danh nv) với chính NhanVien (bí danh ql) theo điều kiện nv.MaNQL = ql.MaNV.',
    ],
    solutionSql:
      'SELECT nv.MaNV, nv.HoTen AS TenNV, ql.HoTen AS TenQuanLy\nFROM NhanVien nv\nLEFT JOIN NhanVien ql ON nv.MaNQL = ql.MaNV\nORDER BY nv.MaNV;',
    orderMatters: true,
  },
  {
    id: 'ex-08',
    order: 8,
    datasetId: 'qlbh',
    topicId: 'join',
    difficulty: 'easy',
    title: 'Chi tiết hóa đơn kèm thành tiền',
    prompt:
      'Liệt kê `MaHD`, `HoTen` (tên khách hàng), `TenSP`, `SoLuong`, `ThanhTien` (`SoLuong * DonGiaBan`) cho các hóa đơn trong tháng 2/2025, sắp xếp theo `MaHD`, `TenSP`.',
    expectedColumns: ['MaHD', 'HoTen', 'TenSP', 'SoLuong', 'ThanhTien'],
    starterSql: '',
    hints: [
      'JOIN HoaDon, KhachHang, CTHoaDon và SanPham.',
      'Lọc YEAR(hd.NgayLap) = 2025 AND MONTH(hd.NgayLap) = 2.',
    ],
    solutionSql:
      'SELECT hd.MaHD, kh.HoTen, sp.TenSP, ct.SoLuong, (ct.SoLuong * ct.DonGiaBan) AS ThanhTien\nFROM HoaDon hd\nJOIN KhachHang kh ON hd.MaKH = kh.MaKH\nJOIN CTHoaDon ct ON hd.MaHD = ct.MaHD\nJOIN SanPham sp ON ct.MaSP = sp.MaSP\nWHERE YEAR(hd.NgayLap) = 2025 AND MONTH(hd.NgayLap) = 2\nORDER BY hd.MaHD, sp.TenSP;',
    orderMatters: true,
  },
  {
    id: 'ex-09',
    order: 9,
    datasetId: 'qlbh',
    topicId: 'join',
    difficulty: 'medium',
    title: 'Sản phẩm chưa từng được bán',
    prompt:
      'Tìm `MaSP`, `TenSP`, `SoLuongTon` của các sản phẩm chưa xuất hiện trong bảng `CTHoaDon`.',
    expectedColumns: ['MaSP', 'TenSP', 'SoLuongTon'],
    starterSql: '',
    hints: [
      'Dùng LEFT JOIN SanPham với CTHoaDon và kiểm tra ct.MaSP IS NULL.',
    ],
    solutionSql:
      'SELECT sp.MaSP, sp.TenSP, sp.SoLuongTon\nFROM SanPham sp\nLEFT JOIN CTHoaDon ct ON sp.MaSP = ct.MaSP\nWHERE ct.MaSP IS NULL;',
    orderMatters: false,
  },
  {
    id: 'ex-29',
    order: 10,
    datasetId: 'qlsx',
    topicId: 'join',
    difficulty: 'medium',
    title: 'Phân công vận hành theo ca và xưởng (JOIN nhiều bảng)',
    prompt:
      'Từ bảng tam phân `ASSIGN`, kết nối các bảng liên quan để liệt kê `EmpName` (`EMPLOYEE.Name`), `ShiftName`, `MachineModel` (`MACHINE.Model`), `WorkshopName` (`WORKSHOP.Name`), `Hours` của những lượt phân công có `Hours >= 5`, sắp xếp `Hours` giảm dần rồi `EmpName` tăng dần.',
    expectedColumns: ['EmpName', 'ShiftName', 'MachineModel', 'WorkshopName', 'Hours'],
    starterSql: '',
    hints: [
      'JOIN bảng ASSIGN với EMPLOYEE, SHIFT, MACHINE và tiếp tục JOIN MACHINE với WORKSHOP qua WorkshopID.',
      'Lọc WHERE a.Hours >= 5 rồi ORDER BY a.Hours DESC, e.Name ASC.',
    ],
    solutionSql:
      'SELECT e.Name AS EmpName, s.ShiftName, m.Model AS MachineModel, w.Name AS WorkshopName, a.Hours\nFROM ASSIGN a\nJOIN EMPLOYEE e ON a.EmpID = e.EmpID\nJOIN SHIFT s ON a.ShiftID = s.ShiftID\nJOIN MACHINE m ON a.MachineID = m.MachineID\nJOIN WORKSHOP w ON m.WorkshopID = w.WorkshopID\nWHERE a.Hours >= 5\nORDER BY a.Hours DESC, e.Name ASC;',
    orderMatters: true,
  },
  {
    id: 'ex-30',
    order: 11,
    datasetId: 'qlsx',
    topicId: 'join',
    difficulty: 'medium',
    title: 'Máy chưa từng được phân công vận hành (LEFT JOIN)',
    prompt:
      'Tìm `MachineID`, `Model`, `WorkshopName` (`WORKSHOP.Name`) của các máy chưa từng xuất hiện trong bảng `ASSIGN`, sắp xếp theo `MachineID` tăng dần.',
    expectedColumns: ['MachineID', 'Model', 'WorkshopName'],
    starterSql: '',
    hints: [
      'JOIN MACHINE với WORKSHOP để lấy tên xưởng, sau đó LEFT JOIN sang ASSIGN theo MachineID.',
      'Giữ lại những máy có a.MachineID IS NULL.',
    ],
    solutionSql:
      'SELECT m.MachineID, m.Model, w.Name AS WorkshopName\nFROM MACHINE m\nJOIN WORKSHOP w ON m.WorkshopID = w.WorkshopID\nLEFT JOIN ASSIGN a ON m.MachineID = a.MachineID\nWHERE a.MachineID IS NULL\nORDER BY m.MachineID ASC;',
    orderMatters: true,
  },
  {
    id: 'ex-31',
    order: 12,
    datasetId: 'sukien',
    topicId: 'join',
    difficulty: 'medium',
    title: 'Sinh viên đã đăng ký sự kiện nhưng chưa điểm danh (LEFT JOIN khóa ghép)',
    prompt:
      'Liệt kê `SID`, `StudentName` (`STUDENT.Name`), `EID`, `EventTitle` (`EVENT.Title`) của các lượt đã đăng ký trong `ATTENDS` nhưng chưa có dòng nào trong bảng đa trị `ATTENDANCE_RECORD`, sắp xếp theo `SID`, `EID`.',
    expectedColumns: ['SID', 'StudentName', 'EID', 'EventTitle'],
    starterSql: '',
    hints: [
      'Vì khóa liên kết là cặp (SID, EID), hãy LEFT JOIN ATTENDS với ATTENDANCE_RECORD theo điều kiện att.SID = ar.SID AND att.EID = ar.EID.',
      'Lọc WHERE ar.SID IS NULL và JOIN thêm STUDENT, EVENT để lấy tên.',
    ],
    solutionSql:
      'SELECT att.SID, s.Name AS StudentName, att.EID, ev.Title AS EventTitle\nFROM ATTENDS att\nJOIN STUDENT s ON att.SID = s.SID\nJOIN EVENT ev ON att.EID = ev.EID\nLEFT JOIN ATTENDANCE_RECORD ar ON att.SID = ar.SID AND att.EID = ar.EID\nWHERE ar.SID IS NULL\nORDER BY att.SID ASC, att.EID ASC;',
    orderMatters: true,
  },

  // 3. GROUP BY & HAVING
  {
    id: 'ex-10',
    order: 13,
    datasetId: 'qlsv',
    topicId: 'group-having',
    difficulty: 'medium',
    title: 'Đếm số sinh viên từng khoa (kể cả khoa có 0 SV)',
    prompt:
      'Thống kê `MaKhoa`, `TenKhoa`, `SoSinhVien` của tất cả các khoa (khoa chưa có sinh viên phải hiện `0`), sắp xếp `SoSinhVien` giảm dần rồi `MaKhoa` tăng dần.',
    expectedColumns: ['MaKhoa', 'TenKhoa', 'SoSinhVien'],
    starterSql: '',
    hints: [
      'Dùng LEFT JOIN từ Khoa sang SinhVien.',
      'Đếm bằng COUNT(sv.MaSV) (không dùng COUNT(*)) để khoa chưa có SV trả về 0.',
    ],
    solutionSql:
      'SELECT k.MaKhoa, k.TenKhoa, COUNT(sv.MaSV) AS SoSinhVien\nFROM Khoa k\nLEFT JOIN SinhVien sv ON k.MaKhoa = sv.MaKhoa\nGROUP BY k.MaKhoa, k.TenKhoa\nORDER BY SoSinhVien DESC, k.MaKhoa ASC;',
    orderMatters: true,
  },
  {
    id: 'ex-11',
    order: 14,
    datasetId: 'qlsv',
    topicId: 'group-having',
    difficulty: 'medium',
    title: 'Sinh viên có điểm trung bình >= 8.0',
    prompt:
      'Tính điểm trung bình tất cả các lượt thi của từng sinh viên; chỉ lấy những sinh viên có `DiemTB >= 8.0`. Hiển thị `MaSV`, `HoTen`, `DiemTB` (làm tròn 2 chữ số với `ROUND(AVG(kq.Diem), 2)`), sắp xếp `DiemTB` giảm dần.',
    expectedColumns: ['MaSV', 'HoTen', 'DiemTB'],
    starterSql: '',
    hints: [
      'JOIN SinhVien và KetQua, GROUP BY sv.MaSV, sv.HoTen.',
      'Dùng HAVING AVG(kq.Diem) >= 8.0 để lọc sau khi gom nhóm.',
    ],
    solutionSql:
      'SELECT sv.MaSV, sv.HoTen, ROUND(AVG(kq.Diem), 2) AS DiemTB\nFROM SinhVien sv\nJOIN KetQua kq ON sv.MaSV = kq.MaSV\nGROUP BY sv.MaSV, sv.HoTen\nHAVING AVG(kq.Diem) >= 8.0\nORDER BY DiemTB DESC;',
    orderMatters: true,
  },
  {
    id: 'ex-12',
    order: 15,
    datasetId: 'qlns',
    topicId: 'group-having',
    difficulty: 'medium',
    title: 'Quỹ lương phòng ban có từ 2 nhân viên trở lên',
    prompt:
      'Liệt kê `MaPB`, `TenPB`, `SoNV`, `TongLuong` của các phòng ban có ít nhất 2 nhân viên (`COUNT(nv.MaNV) >= 2`), sắp xếp theo `TongLuong` giảm dần.',
    expectedColumns: ['MaPB', 'TenPB', 'SoNV', 'TongLuong'],
    starterSql: '',
    hints: [
      'JOIN PhongBan và NhanVien, GROUP BY pb.MaPB, pb.TenPB.',
      'Dùng HAVING COUNT(nv.MaNV) >= 2.',
    ],
    solutionSql:
      'SELECT pb.MaPB, pb.TenPB, COUNT(nv.MaNV) AS SoNV, SUM(nv.Luong) AS TongLuong\nFROM PhongBan pb\nJOIN NhanVien nv ON pb.MaPB = nv.MaPB\nGROUP BY pb.MaPB, pb.TenPB\nHAVING COUNT(nv.MaNV) >= 2\nORDER BY TongLuong DESC;',
    orderMatters: true,
  },
  {
    id: 'ex-13',
    order: 16,
    datasetId: 'qlbh',
    topicId: 'group-having',
    difficulty: 'medium',
    title: 'TOP 3 khách hàng chi tiêu nhiều nhất',
    prompt:
      'Tìm 3 khách hàng (`MaKH`, `HoTen`, `TongChiTieu`) có tổng tiền mua hàng (`SUM(SoLuong * DonGiaBan)`) cao nhất, sắp xếp `TongChiTieu` giảm dần.',
    expectedColumns: ['MaKH', 'HoTen', 'TongChiTieu'],
    starterSql: '',
    hints: [
      'JOIN KhachHang, HoaDon và CTHoaDon.',
      'Dùng SELECT TOP 3 ... GROUP BY kh.MaKH, kh.HoTen ORDER BY TongChiTieu DESC.',
    ],
    solutionSql:
      'SELECT TOP 3 kh.MaKH, kh.HoTen, SUM(ct.SoLuong * ct.DonGiaBan) AS TongChiTieu\nFROM KhachHang kh\nJOIN HoaDon hd ON kh.MaKH = hd.MaKH\nJOIN CTHoaDon ct ON hd.MaHD = ct.MaHD\nGROUP BY kh.MaKH, kh.HoTen\nORDER BY TongChiTieu DESC;',
    orderMatters: true,
  },
  {
    id: 'ex-14',
    order: 17,
    datasetId: 'qlbh',
    topicId: 'group-having',
    difficulty: 'medium',
    title: 'Doanh thu theo từng tháng năm 2025',
    prompt:
      'Thống kê `Thang` (`MONTH(hd.NgayLap)`), `SoHoaDon` (`COUNT(DISTINCT hd.MaHD)`), `DoanhThu` (`SUM(ct.SoLuong * ct.DonGiaBan)`) trong năm 2025, sắp xếp tăng dần theo `Thang`.',
    expectedColumns: ['Thang', 'SoHoaDon', 'DoanhThu'],
    starterSql: '',
    hints: [
      'Lọc WHERE YEAR(hd.NgayLap) = 2025.',
      'GROUP BY MONTH(hd.NgayLap) và dùng COUNT(DISTINCT hd.MaHD) vì một hóa đơn có nhiều chi tiết.',
    ],
    solutionSql:
      'SELECT MONTH(hd.NgayLap) AS Thang, COUNT(DISTINCT hd.MaHD) AS SoHoaDon, SUM(ct.SoLuong * ct.DonGiaBan) AS DoanhThu\nFROM HoaDon hd\nJOIN CTHoaDon ct ON hd.MaHD = ct.MaHD\nWHERE YEAR(hd.NgayLap) = 2025\nGROUP BY MONTH(hd.NgayLap)\nORDER BY Thang ASC;',
    orderMatters: true,
  },
  {
    id: 'ex-32',
    order: 18,
    datasetId: 'qlsx',
    topicId: 'group-having',
    difficulty: 'medium',
    title: 'Tổng giờ vận hành theo từng xưởng (kể cả xưởng 0 giờ)',
    prompt:
      'Thống kê `WorkshopID`, `WorkshopName` (`WORKSHOP.Name`), `SoLuotPhanCong` (`COUNT(a.EmpID)`), `TongGio` (`ISNULL(SUM(a.Hours), 0)`) cho tất cả các phân xưởng, sắp xếp `TongGio` giảm dần rồi `WorkshopID` tăng dần.',
    expectedColumns: ['WorkshopID', 'WorkshopName', 'SoLuotPhanCong', 'TongGio'],
    starterSql: '',
    hints: [
      'Dùng LEFT JOIN nối tiếp: WORKSHOP -> MACHINE -> ASSIGN để không làm mất xưởng chưa có máy.',
      'Dùng COUNT(a.EmpID) (không dùng COUNT(*)) và ISNULL(SUM(a.Hours), 0) cho xưởng chưa phát sinh giờ làm.',
    ],
    solutionSql:
      'SELECT w.WorkshopID, w.Name AS WorkshopName, COUNT(a.EmpID) AS SoLuotPhanCong, ISNULL(SUM(a.Hours), 0) AS TongGio\nFROM WORKSHOP w\nLEFT JOIN MACHINE m ON w.WorkshopID = m.WorkshopID\nLEFT JOIN ASSIGN a ON m.MachineID = a.MachineID\nGROUP BY w.WorkshopID, w.Name\nORDER BY TongGio DESC, w.WorkshopID ASC;',
    orderMatters: true,
  },
  {
    id: 'ex-33',
    order: 19,
    datasetId: 'qlsx',
    topicId: 'group-having',
    difficulty: 'hard',
    title: 'Thống kê số máy và tổng giờ làm việc của nhân viên (HAVING >= 10)',
    prompt:
      'Thống kê `EmpID`, `EmpName` (`EMPLOYEE.Name`), `SoMayKhacNhau` (`COUNT(DISTINCT a.MachineID)`), `TongGio` (`SUM(a.Hours)`) của những nhân viên có tổng giờ làm việc từ `10` trở lên, sắp xếp `TongGio` giảm dần rồi `EmpID` tăng dần.',
    expectedColumns: ['EmpID', 'EmpName', 'SoMayKhacNhau', 'TongGio'],
    starterSql: '',
    hints: [
      'Do một nhân viên có thể vận hành cùng một máy ở nhiều ca trong ASSIGN, hãy dùng COUNT(DISTINCT a.MachineID).',
      'Lọc điều kiện nhóm bằng HAVING SUM(a.Hours) >= 10.',
    ],
    solutionSql:
      'SELECT e.EmpID, e.Name AS EmpName, COUNT(DISTINCT a.MachineID) AS SoMayKhacNhau, SUM(a.Hours) AS TongGio\nFROM EMPLOYEE e\nJOIN ASSIGN a ON e.EmpID = a.EmpID\nGROUP BY e.EmpID, e.Name\nHAVING SUM(a.Hours) >= 10\nORDER BY TongGio DESC, e.EmpID ASC;',
    orderMatters: true,
  },
  {
    id: 'ex-34',
    order: 20,
    datasetId: 'sukien',
    topicId: 'group-having',
    difficulty: 'medium',
    title: 'Đếm số lượt điểm danh của từng sinh viên theo sự kiện',
    prompt:
      'Thống kê `SID`, `StudentName` (`STUDENT.Name`), `EID`, `EventTitle` (`EVENT.Title`), `SoLuotDiemDanh` (`COUNT(ar.TimeIn)`) cho mọi lượt đã đăng ký trong `ATTENDS` (chưa điểm danh hiện `0`), sắp xếp `SoLuotDiemDanh` giảm dần rồi `SID`, `EID` tăng dần.',
    expectedColumns: ['SID', 'StudentName', 'EID', 'EventTitle', 'SoLuotDiemDanh'],
    starterSql: '',
    hints: [
      'JOIN ATTENDS với STUDENT và EVENT, sau đó LEFT JOIN sang ATTENDANCE_RECORD theo (SID, EID).',
      'Đếm bằng COUNT(ar.TimeIn) để cặp chưa check-in trả về 0.',
    ],
    solutionSql:
      'SELECT att.SID, s.Name AS StudentName, att.EID, ev.Title AS EventTitle, COUNT(ar.TimeIn) AS SoLuotDiemDanh\nFROM ATTENDS att\nJOIN STUDENT s ON att.SID = s.SID\nJOIN EVENT ev ON att.EID = ev.EID\nLEFT JOIN ATTENDANCE_RECORD ar ON att.SID = ar.SID AND att.EID = ar.EID\nGROUP BY att.SID, s.Name, att.EID, ev.Title\nORDER BY SoLuotDiemDanh DESC, att.SID ASC, att.EID ASC;',
    orderMatters: true,
  },
  {
    id: 'ex-35',
    order: 21,
    datasetId: 'sukien',
    topicId: 'group-having',
    difficulty: 'medium',
    title: 'Sinh viên điểm danh từ 2 lượt trở lên trong cùng sự kiện (HAVING)',
    prompt:
      'Tìm `SID`, `StudentName` (`STUDENT.Name`), `EID`, `EventTitle` (`EVENT.Title`), `SoLuotCheckIn` (`COUNT(*)`) của những sinh viên check-in từ `2` lượt trở lên tại cùng một sự kiện trong bảng `ATTENDANCE_RECORD`, sắp xếp theo `SID`, `EID`.',
    expectedColumns: ['SID', 'StudentName', 'EID', 'EventTitle', 'SoLuotCheckIn'],
    starterSql: '',
    hints: [
      'JOIN ATTENDANCE_RECORD với STUDENT và EVENT rồi GROUP BY theo (ar.SID, s.Name, ar.EID, ev.Title).',
      'Dùng HAVING COUNT(*) >= 2.',
    ],
    solutionSql:
      'SELECT ar.SID, s.Name AS StudentName, ar.EID, ev.Title AS EventTitle, COUNT(*) AS SoLuotCheckIn\nFROM ATTENDANCE_RECORD ar\nJOIN STUDENT s ON ar.SID = s.SID\nJOIN EVENT ev ON ar.EID = ev.EID\nGROUP BY ar.SID, s.Name, ar.EID, ev.Title\nHAVING COUNT(*) >= 2\nORDER BY ar.SID ASC, ar.EID ASC;',
    orderMatters: true,
  },

  // 4. Truy vấn lồng, CTE & Window
  {
    id: 'ex-15',
    order: 22,
    datasetId: 'qlns',
    topicId: 'subquery-window',
    difficulty: 'medium',
    title: 'Nhân viên lương cao hơn trung bình công ty',
    prompt:
      'Tìm `MaNV`, `HoTen`, `Luong` của những nhân viên có mức lương lớn hơn mức lương trung bình của toàn bộ công ty, sắp xếp `Luong` giảm dần.',
    expectedColumns: ['MaNV', 'HoTen', 'Luong'],
    starterSql: '',
    hints: [
      'Dùng truy vấn con ở WHERE: Luong > (SELECT AVG(Luong) FROM NhanVien).',
    ],
    solutionSql:
      'SELECT MaNV, HoTen, Luong\nFROM NhanVien\nWHERE Luong > (SELECT AVG(Luong) FROM NhanVien)\nORDER BY Luong DESC;',
    orderMatters: true,
  },
  {
    id: 'ex-16',
    order: 23,
    datasetId: 'qlns',
    topicId: 'subquery-window',
    difficulty: 'hard',
    title: 'Nhân viên lương cao hơn TB phòng ban mình (Correlated Subquery)',
    prompt:
      'Tìm `MaNV`, `HoTen`, `MaPB`, `Luong` của những nhân viên có lương lớn hơn lương trung bình của chính phòng ban họ đang làm việc, sắp xếp theo `MaNV`.',
    expectedColumns: ['MaNV', 'HoTen', 'MaPB', 'Luong'],
    starterSql: '',
    hints: [
      'Dùng truy vấn con tương quan: WHERE nv.Luong > (SELECT AVG(nv2.Luong) FROM NhanVien nv2 WHERE nv2.MaPB = nv.MaPB).',
    ],
    solutionSql:
      'SELECT nv.MaNV, nv.HoTen, nv.MaPB, nv.Luong\nFROM NhanVien nv\nWHERE nv.Luong > (\n  SELECT AVG(nv2.Luong)\n  FROM NhanVien nv2\n  WHERE nv2.MaPB = nv.MaPB\n)\nORDER BY nv.MaNV;',
    orderMatters: true,
  },
  {
    id: 'ex-17',
    order: 24,
    datasetId: 'qlbh',
    topicId: 'subquery-window',
    difficulty: 'hard',
    title: 'Khách hàng chưa từng mua sản phẩm loại Laptop',
    prompt:
      'Sử dụng `NOT EXISTS` tìm `MaKH`, `HoTen`, `ThanhPho` của những khách hàng chưa từng mua bất kỳ sản phẩm nào thuộc `LoaiSP = N\'Laptop\'`.',
    expectedColumns: ['MaKH', 'HoTen', 'ThanhPho'],
    starterSql: '',
    hints: [
      'Trong NOT EXISTS kiểm tra tồn tại dòng ghép HoaDon, CTHoaDon, SanPham với hd.MaKH = kh.MaKH AND sp.LoaiSP = N\'Laptop\'.',
    ],
    solutionSql:
      "SELECT kh.MaKH, kh.HoTen, kh.ThanhPho\nFROM KhachHang kh\nWHERE NOT EXISTS (\n  SELECT 1\n  FROM HoaDon hd\n  JOIN CTHoaDon ct ON hd.MaHD = ct.MaHD\n  JOIN SanPham sp ON ct.MaSP = sp.MaSP\n  WHERE hd.MaKH = kh.MaKH AND sp.LoaiSP = N'Laptop'\n);",
    orderMatters: false,
  },
  {
    id: 'ex-18',
    order: 25,
    datasetId: 'qlsv',
    topicId: 'subquery-window',
    difficulty: 'hard',
    title: 'Phép chia quan hệ: SV đã thi TẤT CẢ môn của khoa CNTT',
    prompt:
      'Tìm `MaSV`, `HoTen` của các sinh viên đã tham gia thi ít nhất 1 lần ở **tất cả** các môn học do khoa `N\'CNTT\'` phụ trách.',
    expectedColumns: ['MaSV', 'HoTen'],
    starterSql: '',
    hints: [
      'Cách 1 (NOT EXISTS lồng): Không tồn tại môn học thuộc CNTT mà sinh viên đó chưa có dòng điểm nào trong KetQua.',
      'Cách 2 (GROUP BY + HAVING): Đếm số môn CNTT phân biệt mà SV đã thi bằng tổng số môn của khoa CNTT.',
    ],
    solutionSql:
      "SELECT sv.MaSV, sv.HoTen\nFROM SinhVien sv\nWHERE NOT EXISTS (\n  SELECT 1\n  FROM MonHoc mh\n  WHERE mh.MaKhoa = N'CNTT'\n    AND NOT EXISTS (\n      SELECT 1\n      FROM KetQua kq\n      WHERE kq.MaSV = sv.MaSV AND kq.MaMH = mh.MaMH\n    )\n);",
    orderMatters: false,
  },
  {
    id: 'ex-19',
    order: 26,
    datasetId: 'qlns',
    topicId: 'subquery-window',
    difficulty: 'hard',
    title: 'CTE & DENSE_RANK xếp hạng lương theo phòng ban',
    prompt:
      'Dùng CTE và hàm cửa sổ `DENSE_RANK() OVER (PARTITION BY MaPB ORDER BY Luong DESC)` để tìm nhân viên có mức lương cao thứ 2 (`HangLuong = 2`) trong mỗi phòng ban. Trả về `MaPB`, `MaNV`, `HoTen`, `Luong`, sắp xếp theo `MaPB`.',
    expectedColumns: ['MaPB', 'MaNV', 'HoTen', 'Luong'],
    starterSql: '',
    hints: [
      'Khai báo WITH XepHang AS (SELECT MaPB, MaNV, HoTen, Luong, DENSE_RANK() OVER (PARTITION BY MaPB ORDER BY Luong DESC) AS HangLuong FROM NhanVien)',
      'Sau CTE chỉ cần SELECT MaPB, MaNV, HoTen, Luong FROM XepHang WHERE HangLuong = 2 ORDER BY MaPB.',
    ],
    solutionSql:
      'WITH XepHang AS (\n  SELECT MaPB, MaNV, HoTen, Luong,\n         DENSE_RANK() OVER (PARTITION BY MaPB ORDER BY Luong DESC) AS HangLuong\n  FROM NhanVien\n)\nSELECT MaPB, MaNV, HoTen, Luong\nFROM XepHang\nWHERE HangLuong = 2\nORDER BY MaPB;',
    orderMatters: true,
  },

  // 5. DML
  {
    id: 'ex-20',
    order: 27,
    datasetId: 'qlsv',
    topicId: 'dml',
    difficulty: 'easy',
    title: 'INSERT thêm môn học mới',
    prompt:
      'Thêm một môn học mới vào bảng `MonHoc` với `MaMH = N\'MH06\'`, `TenMH = N\'Trí tuệ nhân tạo\'`, `SoTinChi = 3`, `MaKhoa = N\'CNTT\'`. (Hệ thống sẽ tự truy vấn bảng `MonHoc` để kiểm tra sau khi bạn chạy).',
    expectedColumns: ['MaMH', 'TenMH', 'SoTinChi', 'MaKhoa'],
    starterSql: '',
    hints: [
      'Dùng INSERT INTO MonHoc (MaMH, TenMH, SoTinChi, MaKhoa) VALUES (...).',
    ],
    solutionSql:
      "INSERT INTO MonHoc (MaMH, TenMH, SoTinChi, MaKhoa)\nVALUES (N'MH06', N'Trí tuệ nhân tạo', 3, N'CNTT');",
    verifySql: 'SELECT MaMH, TenMH, SoTinChi, MaKhoa FROM MonHoc ORDER BY MaMH;',
    orderMatters: true,
  },
  {
    id: 'ex-21',
    order: 28,
    datasetId: 'qlns',
    topicId: 'dml',
    difficulty: 'medium',
    title: 'UPDATE tăng lương theo phòng ban',
    prompt:
      'Tăng thêm `10%` lương (`Luong = Luong * 1.1`) cho tất cả nhân viên thuộc phòng `N\'PB01\'` có mức lương hiện tại nhỏ hơn `25000000`.',
    expectedColumns: ['MaNV', 'HoTen', 'Luong', 'MaPB'],
    starterSql: '',
    hints: [
      "Dùng UPDATE NhanVien SET Luong = Luong * 1.1 WHERE MaPB = N'PB01' AND Luong < 25000000;",
    ],
    solutionSql:
      "UPDATE NhanVien\nSET Luong = Luong * 1.1\nWHERE MaPB = N'PB01' AND Luong < 25000000;",
    verifySql: 'SELECT MaNV, HoTen, Luong, MaPB FROM NhanVien ORDER BY MaNV;',
    orderMatters: true,
  },
  {
    id: 'ex-22',
    order: 29,
    datasetId: 'qlbh',
    topicId: 'dml',
    difficulty: 'medium',
    title: 'DELETE xóa sản phẩm chưa từng bán',
    prompt:
      'Xóa khỏi bảng `SanPham` tất cả các sản phẩm chưa từng xuất hiện trong bảng `CTHoaDon`.',
    expectedColumns: ['MaSP', 'TenSP'],
    starterSql: '',
    hints: [
      'Dùng DELETE FROM SanPham WHERE MaSP NOT IN (SELECT DISTINCT MaSP FROM CTHoaDon);',
    ],
    solutionSql:
      'DELETE FROM SanPham\nWHERE MaSP NOT IN (SELECT DISTINCT MaSP FROM CTHoaDon);',
    verifySql: 'SELECT MaSP, TenSP FROM SanPham ORDER BY MaSP;',
    orderMatters: true,
  },

  // 6. VIEW & DDL
  {
    id: 'ex-23',
    order: 30,
    datasetId: 'qlsv',
    topicId: 'view-ddl',
    difficulty: 'medium',
    title: 'Tạo VIEW tổng hợp điểm trung bình sinh viên',
    prompt:
      'Tạo khung nhìn `V_DiemTB` gồm 3 cột `(MaSV, HoTen, DiemTB)` tính `ROUND(AVG(kq.Diem), 2)` cho các sinh viên đã có điểm thi.',
    expectedColumns: ['MaSV', 'HoTen', 'DiemTB'],
    starterSql: '',
    hints: [
      'Cú pháp: CREATE VIEW V_DiemTB AS SELECT ... FROM SinhVien JOIN KetQua ... GROUP BY ...',
    ],
    solutionSql:
      'CREATE VIEW V_DiemTB AS\nSELECT sv.MaSV, sv.HoTen, ROUND(AVG(kq.Diem), 2) AS DiemTB\nFROM SinhVien sv\nJOIN KetQua kq ON sv.MaSV = kq.MaSV\nGROUP BY sv.MaSV, sv.HoTen;',
    verifySql: 'SELECT MaSV, HoTen, DiemTB FROM V_DiemTB ORDER BY MaSV;',
    orderMatters: true,
  },
  {
    id: 'ex-24',
    order: 31,
    datasetId: 'qlsv',
    topicId: 'view-ddl',
    difficulty: 'medium',
    title: 'Tạo bảng mới KhenThuong và thêm dữ liệu',
    prompt:
      'Tạo bảng `KhenThuong(MaKT INT PRIMARY KEY, MaSV NVARCHAR(10), LyDo NVARCHAR(100))` và chèn 1 dòng: `(1, N\'SV01\', N\'Sinh viên xuất sắc\')`.',
    expectedColumns: ['MaKT', 'MaSV', 'LyDo'],
    starterSql: '',
    hints: [
      'Viết 2 câu lệnh cách nhau bởi dấu chấm phẩy (;): CREATE TABLE KhenThuong(...) và INSERT INTO KhenThuong VALUES (...).',
    ],
    solutionSql:
      "CREATE TABLE KhenThuong (\n  MaKT INT PRIMARY KEY,\n  MaSV NVARCHAR(10) NOT NULL,\n  LyDo NVARCHAR(100) NOT NULL\n);\n\nINSERT INTO KhenThuong (MaKT, MaSV, LyDo)\nVALUES (1, N'SV01', N'Sinh viên xuất sắc');",
    verifySql: 'SELECT MaKT, MaSV, LyDo FROM KhenThuong ORDER BY MaKT;',
    orderMatters: true,
  },
  {
    id: 'ex-36',
    order: 32,
    datasetId: 'qlsx',
    topicId: 'view-ddl',
    difficulty: 'medium',
    title: 'DDL: Tạo bảng WORKSHOP & MACHINE (quan hệ 1:N bắt buộc NOT NULL)',
    prompt:
      'Ánh xạ quan hệ `1:N` tham gia bắt buộc (mỗi `MACHINE` phải thuộc đúng 1 `WORKSHOP`): tạo bảng `WORKSHOP(WorkshopID NVARCHAR(10) PRIMARY KEY, Name NVARCHAR(100) NOT NULL)` và `MACHINE(MachineID NVARCHAR(10) PRIMARY KEY, Model NVARCHAR(100) NOT NULL, WorkshopID NVARCHAR(10) NOT NULL REFERENCES WORKSHOP(WorkshopID))`. Sau đó chèn `(\'W01\', N\'Xưởng A\')`, `(\'W02\', N\'Xưởng B\')` vào `WORKSHOP` và `(\'M01\', N\'CNC-200\', \'W01\')`, `(\'M02\', N\'Laser-Pro\', \'W02\')` vào `MACHINE`.',
    expectedColumns: ['WorkshopID', 'MachineID', 'Model'],
    starterSql: '',
    hints: [
      'Tạo bảng WORKSHOP trước rồi mới tạo MACHINE để đặt khóa ngoại REFERENCES WORKSHOP(WorkshopID).',
      'Vì tham gia bắt buộc phía MACHINE, cột WorkshopID phải vừa có NOT NULL vừa có REFERENCES WORKSHOP(WorkshopID).',
    ],
    solutionSql:
      "CREATE TABLE WORKSHOP (\n  WorkshopID NVARCHAR(10) PRIMARY KEY,\n  Name NVARCHAR(100) NOT NULL\n);\n\nCREATE TABLE MACHINE (\n  MachineID NVARCHAR(10) PRIMARY KEY,\n  Model NVARCHAR(100) NOT NULL,\n  WorkshopID NVARCHAR(10) NOT NULL REFERENCES WORKSHOP(WorkshopID)\n);\n\nINSERT INTO WORKSHOP (WorkshopID, Name) VALUES\n(N'W01', N'Xưởng A'),\n(N'W02', N'Xưởng B');\n\nINSERT INTO MACHINE (MachineID, Model, WorkshopID) VALUES\n(N'M01', N'CNC-200', N'W01'),\n(N'M02', N'Laser-Pro', N'W02');",
    verifySql: 'SELECT WorkshopID, MachineID, Model FROM MACHINE ORDER BY MachineID;',
    ddlTargetTables: ['ASSIGN', 'MACHINE', 'WORKSHOP'],
    constraintChecks: [
      {
        sql: "INSERT INTO MACHINE (MachineID, Model, WorkshopID) VALUES (N'M99', N'TestNull', NULL);",
        errorMessage:
          'Thiếu ràng buộc NOT NULL trên cột WorkshopID của bảng MACHINE (mọi Machine bắt buộc phải thuộc 1 Workshop).',
      },
      {
        sql: "INSERT INTO MACHINE (MachineID, Model, WorkshopID) VALUES (N'M98', N'TestFK', N'W99');",
        errorMessage:
          'Thiếu ràng buộc khóa ngoại FOREIGN KEY từ MACHINE(WorkshopID) tham chiếu tới WORKSHOP(WorkshopID).',
      },
      {
        sql: "INSERT INTO WORKSHOP (WorkshopID, Name) VALUES (N'W01', N'Trùng khóa chính');",
        errorMessage: 'Bảng WORKSHOP cần khai báo khóa chính PRIMARY KEY cho cột WorkshopID.',
      },
      {
        sql: "INSERT INTO MACHINE (MachineID, Model, WorkshopID) VALUES (N'M01', N'Trùng khóa chính', N'W01');",
        errorMessage: 'Bảng MACHINE cần khai báo khóa chính PRIMARY KEY cho cột MachineID.',
      },
    ],
    orderMatters: true,
  },
  {
    id: 'ex-37',
    order: 33,
    datasetId: 'qlsx',
    topicId: 'view-ddl',
    difficulty: 'hard',
    title: 'DDL: Tạo bảng quan hệ tam phân ASSIGN (khóa chính ghép 3 cột)',
    prompt:
      'Dựa trên các bảng `EMPLOYEE`, `MACHINE`, `SHIFT` đã có sẵn, hãy tạo bảng quan hệ tam phân `ASSIGN(EmpID NVARCHAR(10) NOT NULL, MachineID NVARCHAR(10) NOT NULL, ShiftID NVARCHAR(10) NOT NULL, Hours INT NOT NULL)` có 3 khóa ngoại tham chiếu `EMPLOYEE(EmpID)`, `MACHINE(MachineID)`, `SHIFT(ShiftID)` và khóa chính ghép `PRIMARY KEY (EmpID, MachineID, ShiftID)`. Sau đó chèn 4 dòng ví dụ: `(\'E01\',\'M01\',\'S01\',4)`, `(\'E01\',\'M02\',\'S02\',6)`, `(\'E02\',\'M01\',\'S01\',8)`, `(\'E02\',\'M01\',\'S02\',5)`.',
    expectedColumns: ['EmpID', 'MachineID', 'ShiftID', 'Hours'],
    starterSql: '',
    hints: [
      'Khai báo cả 3 khóa ngoại: REFERENCES EMPLOYEE(EmpID), REFERENCES MACHINE(MachineID), REFERENCES SHIFT(ShiftID).',
      'Đặt khóa chính ghép ở cuối định nghĩa bảng: PRIMARY KEY (EmpID, MachineID, ShiftID). Nếu thiếu MachineID, hệ thống sẽ từ chối khi 1 nhân viên làm 2 máy khác nhau trong cùng 1 ca.',
    ],
    solutionSql:
      "CREATE TABLE ASSIGN (\n  EmpID NVARCHAR(10) NOT NULL REFERENCES EMPLOYEE(EmpID),\n  MachineID NVARCHAR(10) NOT NULL REFERENCES MACHINE(MachineID),\n  ShiftID NVARCHAR(10) NOT NULL REFERENCES SHIFT(ShiftID),\n  Hours INT NOT NULL,\n  PRIMARY KEY (EmpID, MachineID, ShiftID)\n);\n\nINSERT INTO ASSIGN (EmpID, MachineID, ShiftID, Hours) VALUES\n(N'E01', N'M01', N'S01', 4),\n(N'E01', N'M02', N'S02', 6),\n(N'E02', N'M01', N'S01', 8),\n(N'E02', N'M01', N'S02', 5);",
    verifySql:
      "INSERT INTO ASSIGN (EmpID, MachineID, ShiftID, Hours) VALUES (N'E01', N'M02', N'S01', 3);\nSELECT EmpID, MachineID, ShiftID, Hours FROM ASSIGN ORDER BY EmpID, MachineID, ShiftID;",
    ddlTargetTables: ['ASSIGN'],
    constraintChecks: [
      {
        sql: "INSERT INTO ASSIGN (EmpID, MachineID, ShiftID, Hours) VALUES (N'E01', N'M01', N'S01', 9);",
        errorMessage:
          'Bảng ASSIGN chưa có khóa chính ghép PRIMARY KEY (EmpID, MachineID, ShiftID) nên vẫn cho phép chèn trùng bộ 3 khóa.',
      },
      {
        sql: "INSERT INTO ASSIGN (EmpID, MachineID, ShiftID, Hours) VALUES (N'E99', N'M01', N'S01', 4);",
        errorMessage: 'Thiếu khóa ngoại tham chiếu EMPLOYEE(EmpID) trên bảng ASSIGN.',
      },
      {
        sql: "INSERT INTO ASSIGN (EmpID, MachineID, ShiftID, Hours) VALUES (N'E01', N'M99', N'S01', 4);",
        errorMessage: 'Thiếu khóa ngoại tham chiếu MACHINE(MachineID) trên bảng ASSIGN.',
      },
      {
        sql: "INSERT INTO ASSIGN (EmpID, MachineID, ShiftID, Hours) VALUES (N'E01', N'M01', N'S99', 4);",
        errorMessage: 'Thiếu khóa ngoại tham chiếu SHIFT(ShiftID) trên bảng ASSIGN.',
      },
      {
        sql: "INSERT INTO ASSIGN (EmpID, MachineID, ShiftID, Hours) VALUES (N'E03', N'M03', N'S03', NULL);",
        errorMessage: 'Cột Hours trên bảng ASSIGN cần ràng buộc NOT NULL.',
      },
    ],
    orderMatters: true,
  },
  {
    id: 'ex-38',
    order: 34,
    datasetId: 'sukien',
    topicId: 'view-ddl',
    difficulty: 'medium',
    title: 'DDL: Tạo bảng quan hệ N:M ATTENDS (khóa chính ghép 2 cột)',
    prompt:
      'Dựa trên hai bảng `STUDENT` và `EVENT` đã có sẵn, hãy tạo bảng trung gian cho quan hệ `N:M`: `ATTENDS(SID NVARCHAR(10) NOT NULL, EID NVARCHAR(10) NOT NULL)` với 2 khóa ngoại tham chiếu `STUDENT(SID)`, `EVENT(EID)` và khóa chính ghép `PRIMARY KEY (SID, EID)`. Sau đó chèn 3 lượt đăng ký: `(\'S01\',\'E01\')`, `(\'S01\',\'E02\')`, `(\'S02\',\'E01\')`.',
    expectedColumns: ['SID', 'EID'],
    starterSql: '',
    hints: [
      'Khai báo SID REFERENCES STUDENT(SID), EID REFERENCES EVENT(EID) và PRIMARY KEY (SID, EID).',
    ],
    solutionSql:
      "CREATE TABLE ATTENDS (\n  SID NVARCHAR(10) NOT NULL REFERENCES STUDENT(SID),\n  EID NVARCHAR(10) NOT NULL REFERENCES EVENT(EID),\n  PRIMARY KEY (SID, EID)\n);\n\nINSERT INTO ATTENDS (SID, EID) VALUES\n(N'S01', N'E01'),\n(N'S01', N'E02'),\n(N'S02', N'E01');",
    verifySql: 'SELECT SID, EID FROM ATTENDS ORDER BY SID, EID;',
    ddlTargetTables: ['ATTENDANCE_RECORD', 'ATTENDS'],
    constraintChecks: [
      {
        sql: "INSERT INTO ATTENDS (SID, EID) VALUES (N'S01', N'E01');",
        errorMessage:
          'Bảng ATTENDS chưa có khóa chính ghép PRIMARY KEY (SID, EID) để chặn đăng ký trùng.',
      },
      {
        sql: "INSERT INTO ATTENDS (SID, EID) VALUES (N'S99', N'E01');",
        errorMessage: 'Thiếu khóa ngoại tham chiếu STUDENT(SID) trên bảng ATTENDS.',
      },
      {
        sql: "INSERT INTO ATTENDS (SID, EID) VALUES (N'S01', N'E99');",
        errorMessage: 'Thiếu khóa ngoại tham chiếu EVENT(EID) trên bảng ATTENDS.',
      },
    ],
    orderMatters: true,
  },
  {
    id: 'ex-39',
    order: 35,
    datasetId: 'sukien',
    topicId: 'view-ddl',
    difficulty: 'hard',
    title: 'DDL: Tách thuộc tính đa trị phức hợp ATTENDANCE_RECORD',
    prompt:
      'Dựa trên bảng `ATTENDS(SID, EID)` đã có sẵn, hãy ánh xạ thuộc tính đa trị phức hợp `AttendanceRecord(TimeIn, TimeOut)` bằng cách tạo bảng `ATTENDANCE_RECORD(SID NVARCHAR(10) NOT NULL, EID NVARCHAR(10) NOT NULL, TimeIn VARCHAR(10) NOT NULL, TimeOut VARCHAR(10) NOT NULL)` với khóa ngoại ghép `FOREIGN KEY (SID, EID) REFERENCES ATTENDS(SID, EID)` và khóa chính ghép `PRIMARY KEY (SID, EID, TimeIn)`. Sau đó chèn 3 bản ghi như tài liệu: `(\'S01\',\'E01\',\'08:00\',\'10:00\')`, `(\'S01\',\'E01\',\'13:00\',\'15:00\')`, `(\'S02\',\'E01\',\'08:10\',\'11:00\')`.',
    expectedColumns: ['SID', 'EID', 'TimeIn', 'TimeOut'],
    starterSql: '',
    hints: [
      'Dùng ràng buộc mức bảng: FOREIGN KEY (SID, EID) REFERENCES ATTENDS(SID, EID) và PRIMARY KEY (SID, EID, TimeIn).',
      'Đưa TimeIn vào khóa chính ghép để cùng cặp (S01, E01) có thể lưu nhiều lượt check-in ở các khung giờ khác nhau.',
    ],
    solutionSql:
      "CREATE TABLE ATTENDANCE_RECORD (\n  SID NVARCHAR(10) NOT NULL,\n  EID NVARCHAR(10) NOT NULL,\n  TimeIn VARCHAR(10) NOT NULL,\n  TimeOut VARCHAR(10) NOT NULL,\n  FOREIGN KEY (SID, EID) REFERENCES ATTENDS(SID, EID),\n  PRIMARY KEY (SID, EID, TimeIn)\n);\n\nINSERT INTO ATTENDANCE_RECORD (SID, EID, TimeIn, TimeOut) VALUES\n(N'S01', N'E01', '08:00', '10:00'),\n(N'S01', N'E01', '13:00', '15:00'),\n(N'S02', N'E01', '08:10', '11:00');",
    verifySql: 'SELECT SID, EID, TimeIn, TimeOut FROM ATTENDANCE_RECORD ORDER BY SID, EID, TimeIn;',
    ddlTargetTables: ['ATTENDANCE_RECORD'],
    constraintChecks: [
      {
        sql: "INSERT INTO ATTENDANCE_RECORD (SID, EID, TimeIn, TimeOut) VALUES (N'S01', N'E01', '08:00', '10:30');",
        errorMessage:
          'Khóa chính bảng ATTENDANCE_RECORD phải là PRIMARY KEY (SID, EID, TimeIn) để chặn trùng cùng thời điểm TimeIn.',
      },
      {
        sql: "INSERT INTO ATTENDANCE_RECORD (SID, EID, TimeIn, TimeOut) VALUES (N'S04', N'E02', '09:00', '10:00');",
        errorMessage:
          'Thiếu khóa ngoại ghép FOREIGN KEY (SID, EID) REFERENCES ATTENDS(SID, EID) (cặp S04 - E02 chưa đăng ký trong ATTENDS phải bị từ chối).',
      },
    ],
    orderMatters: true,
  },

  // 7. T-SQL nâng cao (chỉ chạy trên SQL Server thật)
  {
    id: 'ex-25',
    order: 36,
    datasetId: 'qlsv',
    topicId: 'tsql-advanced',
    difficulty: 'hard',
    title: 'Stored Procedure lọc sinh viên theo mã khoa',
    prompt:
      'Tạo Stored Procedure `sp_SinhVienTheoKhoa @MaKhoa NVARCHAR(10)` trả về `MaSV, HoTen, GioiTinh` của các sinh viên thuộc `@MaKhoa`, sắp xếp theo `MaSV`. (Hệ thống sẽ gọi `EXEC sp_SinhVienTheoKhoa N\'CNTT\'` để chấm).',
    expectedColumns: ['MaSV', 'HoTen', 'GioiTinh'],
    starterSql: '',
    hints: [
      'Dùng CREATE PROCEDURE sp_SinhVienTheoKhoa @MaKhoa NVARCHAR(10) AS BEGIN ... END.',
      'Chuyển sang chế độ "SQL Server thật" ở thanh công cụ phía trên để chạy và nộp bài này.',
    ],
    solutionSql:
      "CREATE PROCEDURE sp_SinhVienTheoKhoa\n  @MaKhoa NVARCHAR(10)\nAS\nBEGIN\n  SELECT MaSV, HoTen, GioiTinh\n  FROM SinhVien\n  WHERE MaKhoa = @MaKhoa\n  ORDER BY MaSV;\nEND;",
    verifySql: "EXEC sp_SinhVienTheoKhoa N'CNTT';",
    orderMatters: true,
    requiresMssql: true,
  },
  {
    id: 'ex-26',
    order: 37,
    datasetId: 'qlbh',
    topicId: 'tsql-advanced',
    difficulty: 'hard',
    title: 'Scalar Function tính tổng chi tiêu khách hàng',
    prompt:
      'Tạo hàm vô hướng `dbo.fn_TongChiTieu(@MaKH NVARCHAR(10))` trả về `INT` là tổng tiền đã mua (`SUM(SoLuong * DonGiaBan)`, dùng `ISNULL(..., 0)`) của khách hàng `@MaKH`. (Hệ thống kiểm tra với `KH01` và `KH04`).',
    expectedColumns: ['MaKH', 'TongTien'],
    starterSql: '',
    hints: [
      'Khai báo biến DECLARE @Tong INT; gán bằng SELECT @Tong = ISNULL(SUM(...), 0); rồi RETURN @Tong.',
    ],
    solutionSql:
      'CREATE FUNCTION dbo.fn_TongChiTieu(@MaKH NVARCHAR(10))\nRETURNS INT\nAS\nBEGIN\n  DECLARE @Tong INT;\n  SELECT @Tong = ISNULL(SUM(ct.SoLuong * ct.DonGiaBan), 0)\n  FROM HoaDon hd\n  JOIN CTHoaDon ct ON hd.MaHD = ct.MaHD\n  WHERE hd.MaKH = @MaKH;\n  RETURN @Tong;\nEND;',
    verifySql:
      "SELECT MaKH, dbo.fn_TongChiTieu(MaKH) AS TongTien FROM KhachHang WHERE MaKH IN (N'KH01', N'KH04') ORDER BY MaKH;",
    orderMatters: true,
    requiresMssql: true,
  },
  {
    id: 'ex-27',
    order: 38,
    datasetId: 'qlbh',
    topicId: 'tsql-advanced',
    difficulty: 'hard',
    title: 'Trigger AFTER INSERT trừ tồn kho sản phẩm',
    prompt:
      'Tạo Trigger `trg_TruTonKho` trên bảng `CTHoaDon` (`AFTER INSERT`) để tự động trừ `SanPham.SoLuongTon` theo số lượng vừa bán trong bảng `INSERTED`. (Hệ thống sẽ thử chèn `HD04, SP04, SoLuong = 3` để kiểm tra tồn kho `SP04`).',
    expectedColumns: ['MaSP', 'TenSP', 'SoLuongTon'],
    starterSql: '',
    hints: [
      'JOIN bảng SanPham với bảng ảo INSERTED theo MaSP rồi cập nhật sp.SoLuongTon = sp.SoLuongTon - i.SoLuong.',
    ],
    solutionSql:
      'CREATE TRIGGER trg_TruTonKho\nON CTHoaDon\nAFTER INSERT\nAS\nBEGIN\n  UPDATE sp\n  SET sp.SoLuongTon = sp.SoLuongTon - i.SoLuong\n  FROM SanPham sp\n  JOIN INSERTED i ON sp.MaSP = i.MaSP;\nEND;',
    verifySql:
      "INSERT INTO CTHoaDon (MaHD, MaSP, SoLuong, DonGiaBan) VALUES (N'HD04', N'SP04', 3, 5500000);\nSELECT MaSP, TenSP, SoLuongTon FROM SanPham WHERE MaSP = N'SP04';",
    orderMatters: true,
    requiresMssql: true,
  },
  {
    id: 'ex-28',
    order: 39,
    datasetId: 'qlns',
    topicId: 'tsql-advanced',
    difficulty: 'medium',
    title: 'Biến T-SQL (DECLARE @AvgLuong)',
    prompt:
      'Viết khối lệnh T-SQL khai báo biến `@AvgLuong DECIMAL(18,2)`, gán giá trị lương trung bình công ty vào `@AvgLuong`, sau đó liệt kê `MaNV`, `HoTen`, `Luong` của những nhân viên có `Luong >= @AvgLuong`, sắp xếp theo `MaNV`.',
    expectedColumns: ['MaNV', 'HoTen', 'Luong'],
    starterSql: '',
    hints: [
      'Dùng DECLARE @AvgLuong DECIMAL(18,2); rồi SELECT @AvgLuong = AVG(CAST(Luong AS DECIMAL(18,2))) FROM NhanVien.',
    ],
    solutionSql:
      'DECLARE @AvgLuong DECIMAL(18,2);\nSELECT @AvgLuong = AVG(CAST(Luong AS DECIMAL(18,2))) FROM NhanVien;\nSELECT MaNV, HoTen, Luong FROM NhanVien WHERE Luong >= @AvgLuong ORDER BY MaNV;',
    orderMatters: true,
    requiresMssql: true,
  },
];
