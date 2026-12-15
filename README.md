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

### Health Check

| Method | Endpoint | Description                      |
| ------ | -------- | -------------------------------- |
| `GET`  | `/`      | Check whether the API is running |

### Files

| Method   | Endpoint            | Description              | Parameters                                                |
| -------- | ------------------- | ------------------------ | --------------------------------------------------------- |
| `POST`   | `/files`            | Create a file            | JSON body: `{"filename":"example.txt","content":"Hello"}` |
| `GET`    | `/files/:filename`  | Read a file's content    | `filename` path parameter                                 |
| `DELETE` | `/files/:filename`  | Delete a file            | `filename` path parameter                                 |
| `GET`    | `/files?name=:name` | Search for files by name | `name` query parameter                                    |

### Folders

| Method   | Endpoint               | Description                      | Parameters                            |
| -------- | ---------------------- | -------------------------------- | ------------------------------------- |
| `POST`   | `/folders`             | Create a folder                  | JSON body: `{"foldername":"example"}` |
| `GET`    | `/folders/:foldername` | List a folder's contents         | `foldername` path parameter           |
| `DELETE` | `/folders/:foldername` | Delete a folder and its contents | `foldername` path parameter           |
