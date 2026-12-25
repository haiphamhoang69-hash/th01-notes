TH01 — Giao diện ứng dụng ghi chú đa màn hình

1. Giới thiệu ứng dụng

Notes App là ứng dụng ghi chú cá nhân được xây dựng bằng React Native và Expo. Ứng dụng cho phép người dùng tạo, xem, chỉnh sửa và xóa các ghi chú một cách đơn giản.

Ứng dụng được chia thành các màn hình riêng biệt để dễ quản lý và sử dụng.

2. Các chức năng chính

Hiển thị danh sách ghi chú.

Thêm ghi chú mới.

Xem nội dung chi tiết của ghi chú.

Chỉnh sửa tiêu đề và nội dung ghi chú.

Xóa ghi chú có xác nhận trước khi thực hiện.

Kiểm tra dữ liệu đầu vào, không cho phép lưu tiêu đề hoặc nội dung trống.

Hiển thị thông báo khi danh sách chưa có ghi chú.

Sử dụng component NoteCard để tái sử dụng giao diện ghi chú.

3. Công nghệ sử dụng

React Native.

Expo.

JavaScript.

React Hooks: useState, useEffect.

FlatList để hiển thị danh sách.

TextInput để nhập dữ liệu.

Alert để hiển thị thông báo và xác nhận thao tác.

React Native Web để hỗ trợ chạy trên trình duyệt.

4. Cấu trúc thư mục

th01-notes/
│
├── App.js
├── app.json
├── index.js
├── package.json
├── README.md
│
└── src/
    ├── components/
    │   └── NoteCard.js
    │
    └── screens/
        ├── NotesListScreen.js
        ├── NoteDetailScreen.js
        └── NoteFormScreen.js

5. Hướng dẫn cài đặt và chạy ứng dụng

Bước 1: Cài đặt thư viện

npx create-expo-app@latest th01-notes --template blank
cd th01-notes

Bước 2: Chạy ứng dụng bằng Expo

npx expo start

Bước 3: Chạy trên điện thoại

Cài đặt ứng dụng Expo Go trên điện thoại.

Chạy lệnh npx expo start --tunnel --clear trong Terminal.

Dùng Camera điện thoại quét mã QR được hiển thị trong Terminal hoặc trình duyệt.

Chọn mở bằng Expo Go.


6. Những chức năng đã hoàn thành và hạn chế

Chức năng đã xây dựng

Giao diện danh sách ghi chú.

Giao diện chi tiết ghi chú.

Giao diện thêm và chỉnh sửa ghi chú.

Chức năng thêm, sửa và xóa.

Kiểm tra dữ liệu trống.

Component tái sử dụng.

Hạn chế hiện tại

Ứng dụng sử dụng useState để quản lý dữ liệu ghi chú trong bộ nhớ. Vì vậy, dữ liệu mới tạo sẽ không được lưu lại sau khi đóng ứng dụng hoặc tải lại ứng dụng.

7.hình ảnh

Ảnh 1: trang chủ


<img width="1170" height="2532" alt="image" src="https://github.com/user-attachments/assets/c7fe8651-c7a3-4695-a2da-347c219d2c7e" />

Ảnh 2: nút thêm


<img width="1170" height="2532" alt="image" src="https://github.com/user-attachments/assets/0d70d783-5e13-40ae-9606-1e0ae2578ce6" />


Ảnh 3: nút xóa


<img width="1170" height="2532" alt="image" src="https://github.com/user-attachments/assets/6924da83-c22f-4303-986c-35aa66038249" />


Ảnh 4: nút sửa


<img width="1170" height="2532" alt="image" src="https://github.com/user-attachments/assets/ed012d24-523c-40cd-af98-a12068301c3e" />


8. Quá trình sử dụng AI và tự giải quyết vấn đề

Trong quá trình thực hiện bài thực hành, em có sử dụng AI để hỗ trợ tìm hiểu cấu trúc ứng dụng React Native, cách chia màn hình, xử lý dữ liệu bằng useState và sửa lỗi trong quá trình chạy ứng dụng.

Một vấn đề gặp phải là chức năng xác nhận xóa ghi chú chưa hoạt động đúng khi chạy trên trình duyệt Web. Em đã tìm hiểu nguyên nhân và điều chỉnh cách xác nhận xóa bằng window.confirm() cho Web, đồng thời giữ Alert.alert() cho thiết bị di động.

Sau khi nhận được hướng dẫn, em trực tiếp chỉnh sửa mã nguồn trong Visual Studio Code và chạy ứng dụng để kiểm tra kết quả.
