# File Manager API

A small Backend project built with node/express for creating, reading, deleting, and searching files, and for managing folders in a local storage directory.

## Requirements

- Node.js
- npm

## Setup

```bash
npm install
npm run dev
```

## API Endpoints

### Files

| Method   | Endpoint            | Description                                | Request body / query                                 |
| -------- | ------------------- | ------------------------------------------ | ---------------------------------------------------- |
| `POST`   | `/files`            | إنشاء ملف جديد                             | JSON: `{"filename":"example.txt","content":"Hello"}` |
| `GET`    | `/files/:filename`  | قراءة محتوى ملف                            | استبدل `:filename` باسم الملف                        |
| `DELETE` | `/files/:filename`  | حذف ملف                                    | استبدل `:filename` باسم الملف                        |
| `GET`    | `/files?name=:name` | البحث عن ملفات يحتوي اسمها على النص المحدد | Query parameter: `name`                              |

### Folders

| Method   | Endpoint               | Description        | Request body                     |
| -------- | ---------------------- | ------------------ | -------------------------------- |
| `POST`   | `/folders`             | إنشاء مجلد جديد    | JSON: `{"foldername":"example"}` |
| `GET`    | `/folders/:foldername` | عرض محتويات مجلد   | استبدل `:foldername` باسم المجلد |
| `DELETE` | `/folders/:foldername` | حذف مجلد ومحتوياته | استبدل `:foldername` باسم المجلد |
