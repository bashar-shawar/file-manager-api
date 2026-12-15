import fs from 'node:fs/promises'
import path from 'node:path'
import storageDirectoryPath from '../config/paths.js'

function getFullFilePath(filename) {
  return path.join(storageDirectoryPath, filename)
}

export async function createFile(filename, content) {
  const fullFilePath = getFullFilePath(filename)

  await fs.writeFile(fullFilePath, content, { flag: 'wx' }) // wx means: create the file and write on it, but only if the file does not exist
}

export async function getFileContent(filename) {
  const fullFilePath = getFullFilePath(filename)

  return await fs.readFile(fullFilePath, 'utf-8')
}

export async function deleteFile(filename) {
  const fullFilePath = getFullFilePath(filename)

  await fs.rm(fullFilePath)
}

export async function searchFilesByName(name) {
  name = name.trim().toLowerCase()

  const files = await fs.readdir(storageDirectoryPath, { recursive: true })

  const searchResult = []

  for (const file of files) {
    const filename = path.basename(file).toLowerCase()

    if (filename.includes(name)) {
      searchResult.push(file)
    }
  }

  return searchResult
}
